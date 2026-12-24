// course.js — 課程頁
// Day 1–126 課程頁：對話播放、測驗、錄音、階段擋關與跨裝置同步。

const TOTAL_DAYS = 91;
const TRAVEL_START_DAY = 92;
const TRAVEL_END_DAY = 126;
const COURSE_TRACK_KEY = "course_track_v1";
let courseTrack = localStorage.getItem(COURSE_TRACK_KEY) === "travel" ? "travel" : "main";

function isTravelDay(day) { return day >= TRAVEL_START_DAY && day <= TRAVEL_END_DAY; }
function isTravelUnlocked() { return isDayPassed(70); }
function trackStart(day) { return isTravelDay(day) ? TRAVEL_START_DAY : 1; }
function trackEnd(day) { return isTravelDay(day) ? TRAVEL_END_DAY : TOTAL_DAYS; }
function nextDayForTrack(day) { return isTravelDay(day) ? courseState.travelNextDay : courseState.nextLearningDay; }
function canEnterDay(day) {
  if (!Number.isInteger(day) || day < 1 || day > TRAVEL_END_DAY) return false;
  if (isTravelDay(day) && !isTravelUnlocked()) return false;
  return day <= nextDayForTrack(day);
}
function restoreTrackDay() {
  if (courseTrack === "travel" && !isTravelUnlocked()) courseTrack = "main";
  localStorage.setItem(COURSE_TRACK_KEY, courseTrack);
  currentDay = courseTrack === "travel" ? courseState.travelNextDay : courseState.nextLearningDay;
}
function enterDay(day) {
  if (!canEnterDay(day)) {
    $("navNote").textContent = isTravelDay(day) && !isTravelUnlocked()
      ? "旅遊課程要先通過 Day 70 階段考（80 分）。"
      : `Day ${day} 尚未解鎖，請先完成 Day ${nextDayForTrack(day)} 並達到 ${requiredScoreForDay(nextDayForTrack(day))} 分。`;
    return false;
  }
  if (activeRecorder) stopActiveRecording();
  courseTrack = isTravelDay(day) ? "travel" : "main";
  localStorage.setItem(COURSE_TRACK_KEY, courseTrack);
  currentDay = day;
  render(currentDay);
  return true;
}
const PHASE_NAMES = { 1: "國小", 2: "國中", 3: "高中", 4: "旅遊" };

// ---------- 角色聲音 ----------
// 對話有兩個角色時，聽起來要分得出誰在講。裝置有兩個以上英文語音就用不同音色，
// 只有一個就用語速差別頂著 —— 音色分不開，至少節奏分得開。
let voicePair = null;
function pickVoicePair() {
  const en = allVoices().filter((v) => /^en(-|_)/i.test(v.lang) || /english/i.test(v.name));
  if (!en.length) { voicePair = null; return; }
  const female = en.find((v) => /(aria|jenny|emma|libby|samantha|karen|moira|zira|female|woman)/i.test(v.name));
  const male = en.find((v) => /(guy|daniel|alex|david|mark|george|male|man)/i.test(v.name));
  const f = female || en[0];
  const m = male || en.find((v) => v !== f) || en[0];
  voicePair = { f, m, distinct: f !== m };
}

function voiceFor(role) {
  if (!voicePair) return { voice: getEnVoice(), rate: speechRate };
  const voice = role === "f" ? voicePair.f : voicePair.m;
  if (voicePair.distinct) return { voice, rate: speechRate };
  // 同一個聲音：女角稍快、男角稍慢，拉開辨識度（夾在 Web Speech 合理範圍內）
  const rate = role === "f" ? Math.min(1.5, speechRate * 1.12) : Math.max(0.5, speechRate * 0.92);
  return { voice, rate };
}

function checkVoiceAvailability() {
  const warn = document.getElementById("voiceWarn");
  if (!warn) return;
  if (!("speechSynthesis" in window)) {
    warn.textContent = "⚠️ 這台裝置不支援語音發音，對話沒辦法唸出來。";
    warn.classList.remove("hidden");
    return;
  }
  if (!hasEnglishVoice()) {
    // 沒英文語音時，speech.js 的 fallback 會抓中文語音去唸英文，整段課會完全不能聽。
    warn.innerHTML = "⚠️ <b>這台裝置沒有安裝英文語音</b>，現在會用中文語音唸英文，聽起來會完全不對。" +
      "請到系統設定安裝英文（美式）語音包：Android → 設定 → 語言與輸入 → 文字轉語音；Windows → 設定 → 時間與語言 → 語音。";
    warn.classList.remove("hidden");
  } else {
    warn.classList.add("hidden");
  }
}

// ---------- 目前是第幾天 ----------
function loadDay() {
  const d = parseInt(localStorage.getItem("course_day"), 10);
  if (!isFinite(d)) return 1;
  return Math.min(TOTAL_DAYS, Math.max(1, d));
}
let currentDay = loadDay();

// ---------- 課程進度 ----------
const COURSE_STATE_KEY = "course_progress_v1";
let courseDb = null;
let courseUid = null;
let courseStorage = null;

function loadCourseState() {
  const fallback = {
    currentDay, completed: [], checkScores: {}, weeklyScores: {},
    exitExams: {}, blockedAt: null, recordings: {}, daySlots: {}, injectedDays: [],
    wrongItems: {}, weeklyAttempts: {}, nextLearningDay: 1, highestReachedDay: 1, courseCompleted: false,
  };
  try {
    const saved = JSON.parse(localStorage.getItem(COURSE_STATE_KEY) || "null");
    if (!saved || typeof saved !== "object") return fallback;
    return {
      ...fallback, ...saved,
      completed: Array.isArray(saved.completed) ? saved.completed : [],
      checkScores: saved.checkScores || {}, weeklyScores: saved.weeklyScores || {},
      exitExams: saved.exitExams || {}, recordings: saved.recordings || {},
      daySlots: saved.daySlots || {},
      injectedDays: Array.isArray(saved.injectedDays) ? saved.injectedDays : [],
      wrongItems: saved.wrongItems || {}, weeklyAttempts: saved.weeklyAttempts || {},
    };
  } catch { return fallback; }
}

let courseState = loadCourseState();

const PHASE_EXAM_BY_DAY = { 35: 1, 70: 2, 91: 3 };
function isWeeklyExamDay(day) { return day % 7 === 0 && !PHASE_EXAM_BY_DAY[day]; }
function requiredScoreForDay(day) { return day % 7 === 0 ? 80 : 100; }
function savedScoreForDay(day) {
  if (PHASE_EXAM_BY_DAY[day]) return Number(courseState.exitExams[PHASE_EXAM_BY_DAY[day]]);
  if (isWeeklyExamDay(day)) return Number(courseState.weeklyScores[day]);
  return Number(courseState.checkScores[day]);
}
function isDayPassed(day) {
  const score = savedScoreForDay(day);
  return Number.isFinite(score) && score >= requiredScoreForDay(day);
}
function refreshProgressState() {
  const passed = [];
  for (let day = 1; day <= TRAVEL_END_DAY; day += 1) if (isDayPassed(day)) passed.push(day);
  let next = 1;
  while (next <= TOTAL_DAYS && isDayPassed(next)) next += 1;
  const finished = next > TOTAL_DAYS;
  courseState.completed = passed;
  courseState.nextLearningDay = finished ? TOTAL_DAYS : next;
  courseState.highestReachedDay = courseState.nextLearningDay;
  courseState.courseCompleted = finished;
  courseState.currentDay = courseState.nextLearningDay;
  let travelNext = TRAVEL_START_DAY;
  while (travelNext <= TRAVEL_END_DAY && isDayPassed(travelNext)) travelNext += 1;
  courseState.travelCompleted = travelNext > TRAVEL_END_DAY;
  courseState.travelNextDay = Math.min(travelNext, TRAVEL_END_DAY);
}

refreshProgressState();
restoreTrackDay();

function gateForDay(day) {
  return canEnterDay(day) ? null : nextDayForTrack(day);
}

function saveCourseState() {
  refreshProgressState();
  localStorage.setItem("course_day", courseState.nextLearningDay);
  localStorage.setItem(COURSE_STATE_KEY, JSON.stringify(courseState));
  if (courseDb && courseUid) {
    courseDb.collection("users").doc(courseUid).collection("data").doc("main")
      .set({ course: courseState }, { merge: true })
      .catch(() => setSyncNote("已存本機；目前無法同步雲端。"));
  }
}

function setSyncNote(message) {
  const note = document.getElementById("checkNote");
  if (note && message) note.textContent = message;
}

function dayData(day) {
  return COURSE_PACK.find((d) => d.day === day) || null;
}

function dialogueEnglishText(line) {
  return String(line.en);
}

function dialogueEnglishHtml(line) {
  return dialogueEnglishText(line).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function reviewItemKey(type, prompt) {
  return `${type}:${normalizeEnglish(prompt)}`;
}

function reviewResultKey(item) {
  return `${isTravelDay(Number(item.sourceDay)) ? "travel:" : ""}${reviewItemKey(item.type, item.prompt)}`;
}

function reviewItemsBetween(firstDay, lastDay) {
  const items = [];
  for (const lesson of COURSE_PACK) {
    if (lesson.day < firstDay || lesson.day > lastDay) continue;
    const vocab = (lesson.check && lesson.check.vocab) || [];
    for (const prompt of vocab) {
      const word = (lesson.newWords || []).find((entry) => entry.t.toLowerCase() === prompt.toLowerCase()) || wordInfo(prompt);
      if (word && word.zh) items.push({ type: "vocab", prompt, answer: word.zh, sourceDay: lesson.day });
    }
    for (const sentence of ((lesson.check && lesson.check.dictation) || [])) {
      items.push({ type: "dictation", prompt: sentence, answer: sentence, sourceDay: lesson.day });
    }
  }
  const unique = new Map();
  for (const item of items) if (!unique.has(reviewItemKey(item.type, item.prompt))) unique.set(reviewItemKey(item.type, item.prompt), item);
  return [...unique.values()];
}

function spreadPick(items, count, seed) {
  if (!items.length || count <= 0) return [];
  const start = Math.abs(seed * 17) % items.length;
  const rotated = [...items.slice(start), ...items.slice(0, start)];
  return rotated.slice(0, Math.min(count, rotated.length));
}

function weeklyQuizFor(day) {
  const firstDay = trackStart(day);
  const weekStart = Math.max(firstDay, day - 6);
  const selected = [];
  const keys = new Set();
  const add = (item) => {
    if (!item) return;
    const key = reviewItemKey(item.type, item.prompt);
    if (!keys.has(key)) { keys.add(key); selected.push(item); }
  };
  spreadPick(reviewItemsBetween(weekStart, day), 7, day).forEach(add);
  const oldWrong = Object.values(courseState.wrongItems || {})
    .filter((item) => !item.resolvedDay && Number(item.sourceDay) >= firstDay && Number(item.sourceDay) < weekStart)
    .sort((a, b) => Number(b.wrongCount || 0) - Number(a.wrongCount || 0) || Number(b.lastWrongDay || 0) - Number(a.lastWrongDay || 0));
  oldWrong.slice(0, 2).forEach(add);
  spreadPick(reviewItemsBetween(firstDay, weekStart - 1).filter((item) => !keys.has(reviewItemKey(item.type, item.prompt))), 1, day + 3).forEach(add);
  for (const item of reviewItemsBetween(firstDay, day)) {
    if (selected.length >= 10) break;
    add(item);
  }
  return selected.slice(0, 10);
}

function recordReviewResult(item, correct, day) {
  const key = reviewResultKey(item);
  const old = courseState.wrongItems[key];
  if (!correct) {
    courseState.wrongItems[key] = {
      type: item.type, prompt: item.prompt, answer: item.answer, sourceDay: item.sourceDay,
      wrongCount: Number(old && old.wrongCount || 0) + 1, lastWrongDay: day, resolvedDay: null, updatedAt: Date.now(),
    };
  } else if (old) {
    courseState.wrongItems[key] = { ...old, resolvedDay: day, updatedAt: Date.now() };
  }
}

function renderWeeklyReview(day) {
  const box = $("weeklyReviewBox");
  const isReviewDay = day % 7 === 0;
  box.classList.toggle("hidden", !isReviewDay);
  if (!isReviewDay) return;
  const firstDay = trackStart(day);
  const weekStart = Math.max(firstDay, day - 6);
  const scores = [];
  for (let value = weekStart; value <= day; value += 1) {
    const score = Number(courseState.checkScores[value]);
    if (Number.isFinite(score)) scores.push(score);
  }
  const average = scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : null;
  const unresolved = Object.values(courseState.wrongItems || {}).filter((item) => !item.resolvedDay && Number(item.sourceDay) >= firstDay && Number(item.sourceDay) <= day);
  const resolved = Object.values(courseState.wrongItems || {}).filter((item) => Number(item.sourceDay) >= firstDay && Number(item.sourceDay) <= day && Number(item.resolvedDay) >= weekStart && Number(item.resolvedDay) <= day);
  $("weeklyReviewRange").textContent = `Day ${firstDay}～${day}`;
  $("weeklySummary").innerHTML = `
    <div><b>${scores.length}</b><span>本週已測天數</span></div>
    <div><b>${average === null ? "—" : average}</b><span>本週平均分</span></div>
    <div><b>${unresolved.length}</b><span>待補強錯題</span></div>
    <div><b>${resolved.length}</b><span>本週已修正</span></div>`;
  const reviewWords = reviewItemsBetween(weekStart, day).filter((item) => item.type === "vocab").slice(0, 14);
  $("weeklyReviewList").innerHTML = reviewWords.length
    ? reviewWords.map((item) => `<div class="weekly-review-item"><b>${item.prompt}</b><span>${item.answer}</span><small>Day ${item.sourceDay}</small></div>`).join("")
    : `<p class="course-hint">本週沒有新增核心單字，請複習對話與舊錯題。</p>`;
  const quiz = weeklyQuizFor(day);
  $("weeklyQuiz").innerHTML = quiz.map((item, index) => item.type === "dictation"
    ? `<div class="check-row weekly-question" data-type="${item.type}" data-prompt="${encodeURIComponent(item.prompt)}" data-answer="${encodeURIComponent(item.answer)}" data-day="${item.sourceDay}"><button class="icon-btn weekly-listen" type="button">🔊</button><input class="check-input weekly-answer" placeholder="輸入聽到的英文" /></div>`
    : `<div class="check-row weekly-question" data-type="${item.type}" data-prompt="${encodeURIComponent(item.prompt)}" data-answer="${encodeURIComponent(item.answer)}" data-day="${item.sourceDay}"><span class="check-zh">${index + 1}. ${item.prompt}</span><input class="check-input weekly-answer" placeholder="中文" /></div>`).join("");
  document.querySelectorAll(".weekly-listen").forEach((button) => button.addEventListener("click", () => {
    const row = button.closest(".weekly-question");
    speakAsync(contract(decodeURIComponent(row.dataset.prompt)), getEnVoice(), "en-US");
  }));
  const saved = courseState.weeklyScores[day];
  $("weeklyResult").className = "course-hint";
  $("weeklyResult").textContent = Number.isFinite(Number(saved))
    ? `上次累積週考：${saved} 分。重新送出會更新紀錄。`
    : `80 分通過。題目來源：本週 70%、歷史錯題 20%、舊內容抽查 10%；舊錯題不足時由累積內容補足。`;
}

// ---------- 渲染 ----------
const $ = (id) => document.getElementById(id);

function updateProgressUi(day) {
  const travel = isTravelDay(day);
  const first = trackStart(day);
  const last = trackEnd(day);
  const next = nextDayForTrack(day);
  const completed = travel ? courseState.travelCompleted : courseState.courseCompleted;
  $("dayBadge").textContent = "Day " + day;
  $("dayJumpInput").value = day;
  $("dayJumpInput").max = TRAVEL_END_DAY;
  $("dayTotal").textContent = `／${last}`;
  $("dayLimitNote").textContent = `可到 Day ${completed ? last : next}`;
  $("progressFill").style.width = Math.max(1, ((day - first + 1) / (last - first + 1)) * 100) + "%";
  $("progressNote").textContent = travel
    ? (completed ? "旅遊課程已完成" : `第 ${day} 天 / 旅遊進度 Day ${next}`)
    : (completed ? `第 ${day} 天 / 課程已完成` : `第 ${day} 天 / 正式進度 Day ${next}`);
  $("prevDay").disabled = day <= first || !canEnterDay(day - 1);
  $("nextDay").disabled = day >= last;
  const locked = day < last && !canEnterDay(day + 1);
  $("nextDay").classList.toggle("locked", locked);
  $("nextDay").setAttribute("aria-disabled", locked ? "true" : "false");
  $("courseTracks").querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.track === (travel ? "travel" : "main") ? "true" : "false");
  });
}

function render(day) {
  const d = dayData(day);
  const made = COURSE_PACK.map((x) => x.day);

  updateProgressUi(day);
  $("navNote").textContent = "";
  renderExitExam(day);
  renderSlotProgress(day);
  renderWeeklyReview(day);

  if (!d) {
    // 內容還沒做到這一天
    $("phaseTag").textContent = "內容尚未製作";
    $("todayTitle").textContent = "";
    $("sceneNote").textContent = `Day ${day} 的內容還沒做。目前已完成 Day ${Math.min(...made)}–${Math.max(...made)}。`;
    $("dialogue").innerHTML = "";
    $("todayWordList").innerHTML = "";
    $("relatedWordGroups").innerHTML = "";
    $("ctrBox").classList.add("hidden");
    $("ctrList").innerHTML = "";
    $("fixedBox").classList.add("hidden");
    $("fixedList").innerHTML = "";
    $("passageBox").classList.add("hidden");
    $("passageEn").textContent = "";
    $("passageZh").textContent = "";
    $("drillArea").innerHTML = "";
    $("aiPromptText").textContent = "";
    $("checkDictation").innerHTML = "";
    $("checkVocab").innerHTML = "";
    $("hideScript").checked = false;
    $("dialogue").classList.remove("hide-script");
    return;
  }

  const phaseName = PHASE_NAMES[d.phase];
  $("phaseTag").textContent = `Phase ${d.phase} · ${phaseName} · W${d.week}`;
  $("todayTitle").textContent = d.title;
  $("sceneNote").textContent = d.scene || "";

  // 對話
  $("dialogue").innerHTML = d.dialogue.map((l, i) => `
    <div class="dlg-line" data-i="${i}">
      <span class="dlg-who who-${l.v}">${l.who}</span>
      <span class="dlg-en">${dialogueEnglishHtml(l)}</span>
      <button class="icon-btn speak-btn" title="唸這句">🔊</button>
    </div>`).join("");

  renderTodayWords(d);

  // 縮寫提示
  const ctr = d.contractions || [];
  $("ctrBox").classList.toggle("hidden", !ctr.length);
  $("ctrList").innerHTML = ctr.map((c) => `<li><code>${c.full}</code> → <b>${c.short}</b></li>`).join("");

  // 固定說法
  const fx = d.fixed || [];
  $("fixedBox").classList.toggle("hidden", !fx.length);
  $("fixedList").innerHTML = fx.map((f) =>
    `<li><b>${f.en}</b> ${f.zh}<span class="fixed-note">${f.note || ""}</span></li>`).join("");

  // 短文
  const hasPassage = !!(d.passage && d.passage.en);
  $("passageBox").classList.toggle("hidden", !hasPassage);
  if (hasPassage) {
    $("passageEn").textContent = d.passage.en;
    $("passageZh").textContent = d.passage.zh || "";
  }

  // 句型替換
  $("drillArea").innerHTML = (d.drills || []).map((dr, i) => `
    <div class="drill" data-i="${i}">
      <div class="drill-pattern">${dr.pattern.replace("___", '<span class="drill-slot">___</span>')}</div>
      <div class="drill-slots">${dr.slots.map((s) => `<button class="slot-chip">${s}</button>`).join("")}</div>
    </div>`).join("");

  // AI prompt
  $("aiPromptText").textContent = d.aiPrompt || "";

  // Daily Check（P3 只把題目排出來，計分是 P4）
  const c = d.check || {};
  $("checkDictation").innerHTML = (c.dictation || []).map((s) => `
    <div class="check-row">
      <button class="icon-btn speak-btn dict-btn" data-text="${s.replace(/"/g, "&quot;")}">🔊</button>
      <input type="text" class="check-input dictation-answer" data-answer="${encodeURIComponent(s)}" placeholder="聽到什麼就打什麼" />
    </div>`).join("");
  $("checkVocab").innerHTML = (c.vocab || []).map((w) => {
    const word = (d.newWords || []).find((item) => item.t.toLowerCase() === w.toLowerCase());
    const answer = word ? word.zh : "";
    return `
    <div class="check-row"><span class="check-zh">${w}</span>
    <input type="text" class="check-input vocab-answer" data-answer="${encodeURIComponent(answer)}" placeholder="中文" /></div>`;
  }).join("");

  const previousScore = courseState.checkScores[day];
  $("checkNote").className = "course-hint";
  $("checkNote").textContent = Number.isFinite(Number(previousScore))
    ? `上次成績：${previousScore} 分。重新送出會更新紀錄。`
    : (day % 7 === 0
      ? "本日以累積週考或階段考 80 分作為解鎖標準；Daily Check 保留為練習。"
      : "填完兩區後送出，必須 100 分才能進入下一天。未滿 100 分可以重新測驗。");

  // 換天要把蓋稿狀態重置，否則新對話會莫名其妙是蓋住的
  $("hideScript").checked = false;
  $("dialogue").classList.remove("hide-script");

  bindDynamic();
}

// ---------- 動態內容的事件（每次 render 後重綁）----------
function bindDynamic() {
  document.querySelectorAll(".word-speak-btn").forEach((btn) => {
    btn.addEventListener("click", () => speak(btn.dataset.word));
  });
  document.querySelectorAll(".dlg-line .speak-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const line = btn.closest(".dlg-line");
      const d = dayData(currentDay);
      const role = d.dialogue[+line.dataset.i].v;
      const { voice, rate } = voiceFor(role);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      line.classList.add("speaking");
      speakAsync(line.querySelector(".dlg-en").textContent, voice, "en-US", rate)
        .then(() => line.classList.remove("speaking"));
    });
  });

  document.querySelectorAll(".dict-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      // 聽寫題照母語者的自然縮寫唸（課程計畫 7.1 的規定）
      speakAsync(contract(btn.dataset.text), getEnVoice(), "en-US");
    });
  });

  document.querySelectorAll(".drill").forEach((drill) => {
    const slot = drill.querySelector(".drill-slot");
    drill.querySelectorAll(".slot-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        drill.querySelectorAll(".slot-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        slot.textContent = chip.textContent;
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        speak(drill.querySelector(".drill-pattern").textContent.trim());
        const drills = [...document.querySelectorAll(".drill")];
        if (drills.length && drills.every((item) => item.querySelector(".slot-chip.active"))) markSlotDone("drill");
      });
    });
  });

}

function wordInfo(text) {
  const key = String(text || "").toLowerCase();
  for (const lesson of COURSE_PACK) {
    const found = (lesson.newWords || []).find((word) => word.t.toLowerCase() === key);
    if (found) return found;
  }
  return null;
}

function renderTodayWords(d) {
  const core = new Set(((d.check && d.check.vocab) || []).map((word) => word.toLowerCase()));
  const words = (d.newWords || []).filter((word) => core.has(word.t.toLowerCase()));
  $("exportWordsBtn").disabled = !words.length;
  $("todayWordList").innerHTML = words.length ? words.map((word) => {
    const line = d.dialogue[Number.isInteger(word.from) ? word.from : 0];
    return `<article class="today-word-card">
      <div class="today-word-main"><b>${word.t}</b><span>${word.ph || ""}</span><button class="icon-btn word-speak-btn" data-word="${word.t}" title="播放單字">🔊</button></div>
      <div class="today-word-zh">${word.zh}</div>
      <div class="today-word-example">${line ? line.en : ""}</div>
    </article>`;
  }).join("") : `<p class="course-hint">本日是綜合複習，不新增核心單字。</p>`;

  const groupIds = (typeof COURSE_DAY_WORD_GROUPS === "object" && COURSE_DAY_WORD_GROUPS[d.day]) || [];
  $("relatedWordGroups").innerHTML = groupIds.length
    ? `<h3 class="word-group-heading">同類單字提醒</h3>` + groupIds.map((id) => {
      const group = COURSE_WORD_GROUPS[id];
      const chips = group.words.map(([text, zh, firstDay]) => {
        const state = firstDay === d.day ? "today" : firstDay < d.day ? "learned" : "future";
        const note = state === "today" ? "今天" : state === "learned" ? `Day ${firstDay} 已學` : `Day ${firstDay} 學`;
        const info = wordInfo(text);
        return `<li class="related-word-item ${state}"><b>${text}</b><span>${zh}</span>${info && info.ph ? `<em>${info.ph}</em>` : ""}<small>${note}</small></li>`;
      }).join("");
      return `<details class="word-group-card"><summary>${group.label}</summary><ul class="related-word-list">${chips}</ul></details>`;
    }).join("")
    : `<p class="course-hint">本日沒有新增的同類字群。</p>`;
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || "").split(/\s+/).filter(Boolean).flatMap((word) => {
    if (ctx.measureText(word).width <= maxWidth) return [word];
    const parts = [];
    let part = "";
    for (const char of Array.from(word)) {
      if (part && ctx.measureText(part + char).width > maxWidth) { parts.push(part); part = char; }
      else part += char;
    }
    if (part) parts.push(part);
    return parts;
  });
  if (!words.length) return [""];
  const lines = [];
  let line = words.shift();
  for (const word of words) {
    const next = `${line} ${word}`;
    if (ctx.measureText(next).width <= maxWidth) line = next;
    else { lines.push(line); line = word; }
  }
  lines.push(line);
  return lines;
}

async function exportTodayWordsImage() {
  const d = dayData(currentDay);
  if (!d) return;
  const core = new Set(((d.check && d.check.vocab) || []).map((word) => word.toLowerCase()));
  const words = (d.newWords || []).filter((word) => core.has(word.t.toLowerCase()));
  if (!words.length) return;

  const btn = $("exportWordsBtn");
  const originalText = btn.textContent;
  btn.disabled = true;
  btn.textContent = "圖片製作中";
  try {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const scale = 2;
    const width = 1080;
    const outer = 18;
    const gap = 18;
    const cardWidth = (width - outer * 2 - gap) / 2;
    const inner = 20;
    const contentWidth = cardWidth - inner * 2;
    const probe = document.createElement("canvas").getContext("2d");
    const cards = words.map((word) => {
      const dialogueLine = d.dialogue[Number.isInteger(word.from) ? word.from : 0];
      probe.font = "22px Arial, sans-serif";
      const exampleLines = wrapCanvasText(probe, dialogueLine ? dialogueLine.en : "", contentWidth);
      probe.font = "700 26px Arial, 'Microsoft JhengHei', sans-serif";
      const zhLines = wrapCanvasText(probe, word.zh, contentWidth);
      return { word, zhLines, exampleLines, height: 20 + 36 + 14 + zhLines.length * 34 + 12 + exampleLines.length * 30 + 18 };
    });

    const rowHeights = [];
    for (let i = 0; i < cards.length; i += 2) rowHeights.push(Math.max(cards[i].height, cards[i + 1] ? cards[i + 1].height : 0));
    const height = outer * 2 + rowHeights.reduce((sum, value) => sum + value, 0) + gap * Math.max(0, rowHeights.length - 1);
    const canvas = document.createElement("canvas");
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);
    ctx.fillStyle = "#e7edf5";
    ctx.fillRect(0, 0, width, height);

    let y = outer;
    for (let row = 0; row < rowHeights.length; row += 1) {
      const cardHeight = rowHeights[row];
      for (let col = 0; col < 2; col += 1) {
        const card = cards[row * 2 + col];
        if (!card) continue;
        const x = outer + col * (cardWidth + gap);
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.roundRect(x, y, cardWidth, cardHeight, 16);
        ctx.fill();

        let textY = y + 42;
        ctx.fillStyle = "#2563eb";
        ctx.font = "700 30px Arial, sans-serif";
        ctx.fillText(card.word.t, x + inner, textY);
        const wordWidth = ctx.measureText(card.word.t).width;
        ctx.fillStyle = "#64748b";
        ctx.font = "22px Arial, sans-serif";
        ctx.fillText(card.word.ph || "", x + inner + wordWidth + 13, textY);
        textY += 51;
        ctx.fillStyle = "#0f172a";
        ctx.font = "700 26px Arial, 'Microsoft JhengHei', sans-serif";
        for (const line of card.zhLines) {
          ctx.fillText(line, x + inner, textY);
          textY += 34;
        }
        textY += 9;
        ctx.fillStyle = "#64748b";
        ctx.font = "22px Arial, sans-serif";
        for (const line of card.exampleLines) {
          ctx.fillText(line, x + inner, textY);
          textY += 30;
        }
      }
      y += cardHeight + gap;
    }

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("PNG 產生失敗");
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Day${String(currentDay).padStart(2, "0")}_今日對話單字.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    btn.textContent = "圖片已輸出";
  } catch (error) {
    console.error(error);
    btn.textContent = "輸出失敗";
  } finally {
    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
    }, 1800);
  }
}

// 把完整形式轉成母語者的自然縮寫（只用在聽寫音檔，畫面上的字不動）
function contract(s) {
  return s
    .replace(/\bI am\b/g, "I'm").replace(/\bwhat is\b/gi, (m) => m[0] === "W" ? "What's" : "what's")
    .replace(/\bIt is\b/g, "It's").replace(/\bthat is\b/gi, (m) => m[0] === "T" ? "That's" : "that's")
    .replace(/\bHere is\b/g, "Here's").replace(/\bdo not\b/g, "don't")
    .replace(/\bis not\b/g, "isn't").replace(/\bare not\b/g, "aren't")
    .replace(/\bI will\b/g, "I'll").replace(/\bI have\b/g, "I've")
    .replace(/\bcould not\b/g, "couldn't").replace(/\bwould not\b/g, "wouldn't")
    .replace(/\bhe is\b/gi, (m) => m[0] === "H" ? "He's" : "he's");
}

// ---------- P4：Daily Check 計分 ----------
function normalizeEnglish(value) {
  return String(value || "").toLowerCase()
    .replace(/[’]/g, "'")
    .replace(/\bi'm\b/g, "i am").replace(/\bwhat's\b/g, "what is")
    .replace(/\bit's\b/g, "it is").replace(/\bthat's\b/g, "that is")
    .replace(/\bhere's\b/g, "here is").replace(/\bdon't\b/g, "do not")
    .replace(/\bisn't\b/g, "is not").replace(/\baren't\b/g, "are not")
    .replace(/\bi'll\b/g, "i will").replace(/\bi've\b/g, "i have")
    .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function chineseAnswers(value) {
  const raw = String(value || "").toLowerCase().trim();
  const noNote = raw.replace(/[（(][^）)]*[）)]/g, "").trim();
  return [raw, noNote]
    .flatMap((s) => [s, ...s.split(/[；;、，,／/]/)])
    .map((s) => s.replace(/\s+/g, "").trim()).filter(Boolean);
}

function markAnswer(input, correct, answerText) {
  input.classList.toggle("correct", correct);
  input.classList.toggle("wrong", !correct);
  const row = input.closest(".check-row");
  let note = row.nextElementSibling;
  if (!note || !note.classList.contains("answer-note")) {
    note = document.createElement("span");
    note.className = "answer-note";
    row.insertAdjacentElement("afterend", note);
  }
  note.textContent = correct ? "答對" : `正確答案：${answerText}`;
}

async function injectNewWords(d) {
  if (!d) return 0;
  const itemsKey = "my_vocab_items_v1";
  const foldersKey = "my_vocab_folders_v1";
  const checkedKey = "my_vocab_checked_folders_v1";
  let localItems = [], localFolders = [];
  try { localItems = JSON.parse(localStorage.getItem(itemsKey) || "[]"); } catch { localItems = []; }
  try { localFolders = JSON.parse(localStorage.getItem(foldersKey) || "[]"); } catch { localFolders = []; }

  let cloudItems = [], cloudFolders = [];
  let mainRef = null;
  if (courseDb && courseUid) {
    mainRef = courseDb.collection("users").doc(courseUid).collection("data").doc("main");
    try {
      const snap = await mainRef.get();
      if (snap.exists) {
        cloudItems = snap.data().items || [];
        cloudFolders = snap.data().folders || [];
      }
    } catch { /* 離線時仍先寫本機 */ }
  }

  const byId = new Map([...cloudItems, ...localItems].map((item) => [item.id, item]));
  const items = [...byId.values()];
  const folderName = `${isTravelDay(d.day) ? "旅遊課程" : "三個月課程"} Day ${d.day}`;
  const folders = [...cloudFolders, ...localFolders].filter((folder, index, list) =>
    list.findIndex((other) => other.id === folder.id) === index);
  let folder = folders.find((item) => item.name === folderName);
  if (!folder) {
    folder = { id: `course-day-${d.day}`, name: folderName, cat: "日常生活常用" };
    folders.push(folder);
  }

  const known = new Set(items.map((item) => String(item.text || "").toLowerCase()));
  let added = 0;
  (d.newWords || []).forEach((word, index) => {
    if (known.has(word.t.toLowerCase())) return;
    const lineIndex = Number.isInteger(word.from) ? word.from : 0;
    const example = word.example || (d.dialogue[lineIndex] ? d.dialogue[lineIndex].en : "");
    const reply = word.reply || (d.dialogue[lineIndex + 1] ? d.dialogue[lineIndex + 1].en : "");
    items.unshift({
      id: `course-${d.day}-${index}-${word.t.toLowerCase()}`,
      text: word.t, zh: word.zh, phonetic: word.ph || null,
      example, exampleZh: word.exampleZh || "", reply, replyZh: word.replyZh || "",
      sentence: false, folderId: folder.id, box: 0, due: Date.now(),
      source: "three-month-course", courseDay: d.day,
    });
    known.add(word.t.toLowerCase());
    added++;
  });

  localStorage.setItem(itemsKey, JSON.stringify(items));
  localStorage.setItem(foldersKey, JSON.stringify(folders));
  let checked = [];
  try { checked = JSON.parse(localStorage.getItem(checkedKey) || "[]"); } catch { checked = []; }
  if (!checked.includes(folder.id)) checked.push(folder.id);
  localStorage.setItem(checkedKey, JSON.stringify(checked));

  if (!courseState.injectedDays.includes(d.day)) courseState.injectedDays.push(d.day);
  courseState.injectedDays.sort((a, b) => a - b);
  saveCourseState();
  if (mainRef) {
    try { await mainRef.set({ items, folders, course: courseState }, { merge: true }); }
    catch { setSyncNote("新字已存本機；目前無法同步雲端。"); }
  }
  return added;
}

$("submitCheckBtn").addEventListener("click", async () => {
  const d = dayData(currentDay);
  if (!d) return;
  const dictInputs = [...document.querySelectorAll(".dictation-answer")];
  const vocabInputs = [...document.querySelectorAll(".vocab-answer")];

  let dictCorrect = 0;
  dictInputs.forEach((input) => {
    const answer = decodeURIComponent(input.dataset.answer || "");
    const correct = normalizeEnglish(input.value) === normalizeEnglish(answer);
    if (correct) dictCorrect++;
    markAnswer(input, correct, answer);
    recordReviewResult({ type: "dictation", prompt: answer, answer, sourceDay: currentDay }, correct, currentDay);
  });

  let vocabCorrect = 0;
  vocabInputs.forEach((input) => {
    const answer = decodeURIComponent(input.dataset.answer || "");
    const expected = chineseAnswers(answer);
    const given = input.value.replace(/\s+/g, "").toLowerCase();
    const correct = !!given && expected.some((item) => given === item);
    if (correct) vocabCorrect++;
    markAnswer(input, correct, answer);
    const prompt = input.closest(".check-row").querySelector(".check-zh").textContent.trim();
    recordReviewResult({ type: "vocab", prompt, answer, sourceDay: currentDay }, correct, currentDay);
  });

  const dictScore = dictInputs.length ? dictCorrect / dictInputs.length * 50 : 0;
  const vocabScore = vocabInputs.length ? vocabCorrect / vocabInputs.length * 50 : 0;
  const score = Math.round(dictScore + vocabScore);

  courseState.checkScores[currentDay] = Math.max(Number(courseState.checkScores[currentDay]) || 0, score);
  saveCourseState();
  markSlotDone("check");
  const addedWords = await injectNewWords(d);

  const isUnlockCheck = currentDay % 7 !== 0;
  const passed = isUnlockCheck && courseState.checkScores[currentDay] >= 100;
  $("checkNote").className = `check-result ${passed ? "pass" : "fail"}`;
  if (!isUnlockCheck) {
    $("checkNote").className = "check-result";
    $("checkNote").textContent = `本次 ${score} 分，最高 ${courseState.checkScores[currentDay]} 分。此日以累積週考或階段考 80 分作為解鎖標準。`;
  } else {
    $("checkNote").textContent = passed
      ? `本次 ${score} 分，最高成績 100 分，已解鎖下一天${addedWords ? `，並加入 ${addedWords} 個新字` : ""}。`
      : `本次 ${score} 分，最高 ${courseState.checkScores[currentDay]} 分。必須 100 分才能進入下一天，請修正錯題後重測。`;
  }
  updateProgressUi(currentDay);
});

$("submitWeeklyBtn").addEventListener("click", () => {
  if (currentDay % 7 !== 0) return;
  const rows = [...document.querySelectorAll(".weekly-question")];
  if (!rows.length) return;
  let correctCount = 0;
  const details = [];
  for (const row of rows) {
    const item = {
      type: row.dataset.type,
      prompt: decodeURIComponent(row.dataset.prompt || ""),
      answer: decodeURIComponent(row.dataset.answer || ""),
      sourceDay: Number(row.dataset.day) || currentDay,
    };
    const input = row.querySelector(".weekly-answer");
    const given = input.value.trim();
    const correct = item.type === "dictation"
      ? normalizeEnglish(given) === normalizeEnglish(item.answer)
      : !!given && chineseAnswers(item.answer).some((answer) => given.replace(/\s+/g, "").toLowerCase() === answer);
    if (correct) correctCount += 1;
    markAnswer(input, correct, item.answer);
    recordReviewResult(item, correct, currentDay);
    details.push({ key: reviewResultKey(item), correct });
  }
  const score = Math.round(correctCount / rows.length * 100);
  courseState.weeklyScores[currentDay] = Math.max(Number(courseState.weeklyScores[currentDay]) || 0, score);
  courseState.weeklyAttempts[currentDay] = { score, correct: correctCount, total: rows.length, details, savedAt: Date.now() };
  saveCourseState();
  const phasePractice = !!PHASE_EXAM_BY_DAY[currentDay];
  const passed = !phasePractice && courseState.weeklyScores[currentDay] >= 80;
  $("weeklyResult").className = `check-result ${passed ? "pass" : "fail"}`;
  $("weeklyResult").textContent = phasePractice
    ? `累積複習測驗 ${score} 分，最高 ${courseState.weeklyScores[currentDay]} 分；本日需完成下方階段考並達到 80 分。`
    : passed
      ? (currentDay === TRAVEL_END_DAY
        ? `累積週考 ${score} 分，最高 ${courseState.weeklyScores[currentDay]} 分，旅遊課程已完成。`
        : `累積週考 ${score} 分，最高 ${courseState.weeklyScores[currentDay]} 分，已達 80 分並解鎖下一天。`)
      : `累積週考 ${score} 分，最高 ${courseState.weeklyScores[currentDay]} 分；未達 80 分，錯題已加入下一次複習。`;
  updateProgressUi(currentDay);
});

// ---------- 階段考／期末考：80 分擋關 ----------
function renderExitExam(day) {
  const phase = PHASE_EXAM_BY_DAY[day];
  const box = $("exitExamBox");
  box.classList.toggle("hidden", !phase);
  if (!phase) return;
  const saved = courseState.exitExams[phase];
  $("exitExamNote").textContent = `Day ${day} 是 Phase ${phase} ${day === 91 ? "期末考" : "階段考"}。80 分才能完成本日。`;
  $("exitExamScore").value = Number.isFinite(Number(saved)) ? saved : "";
  $("exitExamResult").textContent = Number.isFinite(Number(saved))
    ? (Number(saved) >= 80 ? `已通過：${saved} 分。` : `目前最高 ${saved} 分，需達到 80 分。`)
    : "尚未輸入成績。";
}

$("saveExitExamBtn").addEventListener("click", () => {
  const phase = PHASE_EXAM_BY_DAY[currentDay];
  const score = Number($("exitExamScore").value);
  if (!phase || !Number.isFinite(score) || score < 0 || score > 100) {
    $("exitExamResult").textContent = "請輸入 0～100 的有效分數。";
    return;
  }
  courseState.exitExams[phase] = Math.max(Number(courseState.exitExams[phase]) || 0, score);
  courseState.blockedAt = courseState.exitExams[phase] >= 80 ? null : currentDay;
  saveCourseState();
  $("exitExamResult").textContent = courseState.exitExams[phase] >= 80
    ? (currentDay === 91 ? `最高 ${courseState.exitExams[phase]} 分，期末考已完成。` : `最高 ${courseState.exitExams[phase]} 分，已解鎖下一階段。`)
    : `本次 ${score} 分，最高 ${courseState.exitExams[phase]} 分，未達 80 分。`;
  updateProgressUi(currentDay);
});

// ---------- P5：錄音（每日存在 IndexedDB，里程碑另同步 Firebase Storage） ----------
let recorderDbPromise = null;
let activeRecorder = null;
let activeRecordKey = "";
let activeRecordChunks = [];
let activeRecordDone = null;

function openRecorderDb() {
  if (recorderDbPromise) return recorderDbPromise;
  recorderDbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open("english_course_recordings", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("recordings");
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return recorderDbPromise;
}

async function putRecording(key, blob) {
  const db = await openRecorderDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction("recordings", "readwrite");
    tx.objectStore("recordings").put(blob, key);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

async function getRecording(key) {
  const db = await openRecorderDb();
  return new Promise((resolve, reject) => {
    const req = db.transaction("recordings").objectStore("recordings").get(key);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

async function hasStoredRecording(key) {
  try { return !!(await getRecording(key)); } catch { return false; }
}

function recordKey(day, kind) { return `day-${day}-${kind}`; }

async function startRecording(key, onDone) {
  if (!navigator.mediaDevices || !window.MediaRecorder) throw new Error("unsupported");
  if (activeRecorder) throw new Error("busy");
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  activeRecordChunks = [];
  activeRecordKey = key;
  activeRecordDone = onDone;
  activeRecorder = new MediaRecorder(stream);
  activeRecorder.ondataavailable = (event) => { if (event.data.size) activeRecordChunks.push(event.data); };
  activeRecorder.onstop = async () => {
    const blob = new Blob(activeRecordChunks, { type: activeRecorder.mimeType || "audio/webm" });
    activeRecorder.stream.getTracks().forEach((track) => track.stop());
    await putRecording(activeRecordKey, blob);
    const done = activeRecordDone;
    activeRecorder = null; activeRecordKey = ""; activeRecordDone = null;
    if (typeof done === "function") done(blob);
  };
  activeRecorder.start();
}

function stopActiveRecording() {
  if (activeRecorder && activeRecorder.state !== "inactive") activeRecorder.stop();
}

async function playStoredRecording(key) {
  const blob = await getRecording(key);
  if (!blob) return;
  const url = URL.createObjectURL(blob);
  const audio = new Audio(url);
  audio.onended = () => URL.revokeObjectURL(url);
  audio.onerror = () => URL.revokeObjectURL(url);
  audio.play();
}

async function toggleSpeakingRecording(btn) {
  const key = recordKey(currentDay, btn.dataset.recKey);
  if (activeRecorder && activeRecordKey === key) { stopActiveRecording(); return; }
  try {
    await startRecording(key, () => {
      btn.textContent = "重新錄音";
      btn.classList.remove("recording");
      const play = document.querySelector(`.speaking-play[data-rec-key="${btn.dataset.recKey}"]`);
      if (play) play.disabled = false;
    });
    btn.textContent = "停止";
    btn.classList.add("recording");
  } catch {
    $("checkNote").textContent = "無法使用麥克風，請允許瀏覽器的麥克風權限。";
  }
}

// ---------- 固定元件的事件（只綁一次）----------
$("prevDay").addEventListener("click", () => goDay(-1));
$("nextDay").addEventListener("click", () => goDay(1));
function goDay(delta) {
  const target = currentDay + delta;
  if (target < trackStart(currentDay) || target > trackEnd(currentDay)) return;
  enterDay(target);
}

function jumpToDay() {
  const target = Number($("dayJumpInput").value.trim());
  if (!Number.isInteger(target) || target < 1 || target > TRAVEL_END_DAY) {
    $("navNote").textContent = `請輸入 1～${TRAVEL_END_DAY} 的整數天數。`;
    $("dayJumpInput").value = currentDay;
    return;
  }
  if (!enterDay(target)) $("dayJumpInput").value = currentDay;
}

$("courseTracks").querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => enterDay(button.dataset.track === "travel" ? courseState.travelNextDay : courseState.nextLearningDay));
});

$("dayJumpBtn").addEventListener("click", jumpToDay);
$("dayJumpInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") { event.preventDefault(); jumpToDay(); }
});

// 語速（與背單字頁共用同一個 localStorage key）
const $speed = $("courseSpeed"), $speedVal = $("courseSpeedVal");
$speed.value = speechRate;
$speedVal.textContent = speechRate.toFixed(1) + "×";
$speed.addEventListener("input", () => {
  speechRate = parseFloat($speed.value);
  localStorage.setItem("speech_rate", speechRate);
  $speedVal.textContent = speechRate.toFixed(1) + "×";
});

// ---------- 開車循環：純資料順序 ----------
function* driveSteps(from, to, cycles, options = {}) {
  const { sentenceRepeats, shadowSeconds, wholeRepeats } = normalizeDriveSettings(options);
  for (let cycle = 1; cycle <= cycles; cycle += 1) {
    for (let day = from; day <= to; day += 1) {
      const lesson = dayData(day);
      const base = { cycle, day, total: lesson.dialogue.length };
      yield { ...base, kind: "intro", lang: "zh", title: lesson.title,
        scene: cycle === 1 ? lesson.scene : "",
        text: `第 ${day} 課。${lesson.title}${cycle === 1 ? `。${lesson.scene}` : ""}`, waitMs: 1000 };
      for (let index = 0; index < lesson.dialogue.length; index += 1) {
        const line = lesson.dialogue[index];
        const sentence = { ...base, index, role: line.v, translation: COURSE_DIALOGUE_ZH[day][index] };
        yield { ...sentence, kind: "translation", lang: "zh", text: sentence.translation, waitMs: 1000 };
        for (let repeat = 1; repeat <= sentenceRepeats; repeat += 1) {
          const last = index === lesson.dialogue.length - 1 && repeat === sentenceRepeats && wholeRepeats === 0;
          yield { ...sentence, kind: "sentence", lang: "en", text: dialogueEnglishText(line),
            repeat, repeats: sentenceRepeats, shadow: shadowSeconds > 0,
            waitMs: shadowSeconds > 0 ? shadowSeconds * 1000 : 350,
            transitionMs: last && (day < to || cycle < cycles) ? 1000 : 0 };
        }
      }
      for (let repeat = 1; repeat <= wholeRepeats; repeat += 1) {
        for (let index = 0; index < lesson.dialogue.length; index += 1) {
          const line = lesson.dialogue[index];
          const last = repeat === wholeRepeats && index === lesson.dialogue.length - 1;
          yield { ...base, kind: "whole", lang: "en", text: dialogueEnglishText(line), role: line.v,
            index, repeat, repeats: wholeRepeats, waitMs: last ? (day < to || cycle < cycles ? 1000 : 0) : 350 };
        }
      }
    }
  }
}

// ---------- 開車循環：設定與播放 ----------
const DRIVE_SETTINGS_KEY = "drive_loop_v1";
let driveSession = 0;
let drivePlaying = false;
let driveWakeLock = null;
let driveWakeRequest = null;
let driveSpeech = null;
let driveFinishSpeech = null;
let driveFinishWait = null;

function driveLevels() {
  const phases = new Map();
  for (const lesson of COURSE_PACK) {
    const level = String(lesson.phase);
    const range = phases.get(level) || { level, name: PHASE_NAMES[lesson.phase] || `程度 ${lesson.phase}`, from: lesson.day, to: lesson.day };
    range.from = Math.min(range.from, lesson.day);
    range.to = Math.max(range.to, lesson.day);
    phases.set(level, range);
  }
  const levels = [...phases.values()].sort((a, b) => a.from - b.from);
  const days = COURSE_PACK.map((lesson) => lesson.day);
  return [...levels, { level: "all", name: "全部", from: Math.min(...days), to: Math.max(...days) }];
}
let driveLevel = "all";
function normalizeDriveSettings(values) {
  const levels = driveLevels();
  let range;
  if (values.level === undefined) {
    range = levels.find((item) => item.level !== "all" &&
      String(values.from ?? "").trim() && String(values.to ?? "").trim() &&
      Number(values.from) >= item.from && Number(values.from) <= item.to &&
      Number(values.to) >= item.from && Number(values.to) <= item.to);
  } else range = levels.find((item) => item.level === String(values.level));
  range = range || levels.at(-1);
  const clamp = (value, min, max, fallback) => {
    const number = Number(value);
    return String(value ?? "").trim() === "" || Number.isNaN(number)
      ? fallback : Math.min(max, Math.max(min, Math.round(number)));
  };
  let from = clamp(values.from, range.from, range.to, range.from);
  let to = clamp(values.to, range.from, range.to, range.to);
  if (from > to) [from, to] = [to, from];
  return { level: range.level, from, to, cycles: clamp(values.cycles, 1, 99, 1),
    sentenceRepeats: clamp(values.sentenceRepeats, 1, 5, 2),
    shadowSeconds: clamp(values.shadowSeconds, 0, 10, 3),
    wholeRepeats: clamp(values.wholeRepeats, 0, 5, 1) };
}
function driveOptionValues() {
  return Object.fromEntries(["sentenceRepeats", "shadowSeconds", "wholeRepeats"].map((id) => [id, $(id).value]));
}
function updateDriveSequence() {
  const settings = normalizeDriveSettings(driveOptionValues());
  $("sequence").textContent = `順序：情境介紹 → 每句中文 1 次、英文 ${settings.sentenceRepeats} 次` +
    (settings.wholeRepeats > 0 ? ` → 整段只播英文 ${settings.wholeRepeats} 次` : "");
}
function setDriveInputs(settings) {
  driveLevel = settings.level;
  const range = driveLevels().find((item) => item.level === driveLevel);
  for (const id of ["driveFrom", "driveTo"]) {
    $(id).min = range.from;
    $(id).max = range.to;
  }
  $("driveFrom").value = settings.from;
  $("driveTo").value = settings.to;
  $("driveCycles").value = settings.cycles;
  for (const id of ["sentenceRepeats", "shadowSeconds", "wholeRepeats"]) $(id).value = settings[id];
  updateDriveSequence();
  $("driveMaxNote").textContent = `最多到第 ${range.to} 課`;
  $("driveLevels").querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.level === driveLevel));
  });
}
function saveDriveSettings() {
  const settings = normalizeDriveSettings({ level: driveLevel, from: $("driveFrom").value, to: $("driveTo").value, cycles: $("driveCycles").value, ...driveOptionValues() });
  setDriveInputs(settings);
  try { localStorage.setItem(DRIVE_SETTINGS_KEY, JSON.stringify(settings)); } catch { /* 儲存或讀取失敗時仍使用本機設定。 */ }
  return settings;
}
function loadDriveSettings() {
  const levels = driveLevels();
  const range = levels.find((item) => item.level === String(dayData(currentDay)?.phase)) || levels.at(-1);
  let settings = { level: range.level, from: range.from, to: range.to, cycles: 2 };
  try {
    const saved = JSON.parse(localStorage.getItem(DRIVE_SETTINGS_KEY) || "null");
    if (saved && typeof saved === "object") settings = saved;
  } catch { /* 儲存或讀取失敗時仍使用本機設定。 */ }
  $("driveLevels").innerHTML = levels.map((item) =>
    `<button type="button" class="course-btn btn-ghost" data-level="${item.level}" aria-pressed="false">${item.name} ${item.from}～${item.to}</button>`).join("");
  $("driveLevels").querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
    const selected = levels.find((item) => item.level === button.dataset.level);
    setDriveInputs(normalizeDriveSettings({ ...selected, cycles: $("driveCycles").value, ...driveOptionValues() }));
    saveDriveSettings();
  }));
  setDriveInputs(normalizeDriveSettings(settings));
}
async function acquireDriveWakeLock(session) {
  if (!navigator.wakeLock || document.visibilityState === "hidden" || !drivePlaying || session !== driveSession || driveWakeLock) return;
  if (driveWakeRequest === session) return;
  driveWakeRequest = session;
  try {
    const lock = await navigator.wakeLock.request("screen");
    if (!drivePlaying || session !== driveSession || document.visibilityState === "hidden") {
      await lock.release();
      return;
    }
    driveWakeLock = lock;
    lock.addEventListener("release", () => { if (driveWakeLock === lock) driveWakeLock = null; });
  } catch { /* 裝置拒絕保持亮著時仍繼續播放。 */ }
  finally { if (driveWakeRequest === session) driveWakeRequest = null; }
}
function stopDriveLoop() {
  driveSession += 1;
  drivePlaying = false;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (driveFinishSpeech) driveFinishSpeech();
  if (driveFinishWait) driveFinishWait();
  $("drivePass").classList.remove("repeat-state");
  $("driveOverlay").classList.add("hidden");
  const lock = driveWakeLock;
  driveWakeLock = null;
  if (lock) Promise.resolve(lock.release()).catch(() => {});
}
function speakDriveStep(step, session) {
  return new Promise((resolve) => {
    if (!drivePlaying || session !== driveSession) { resolve(); return; }
    const { voice, rate } = step.lang === "en" ? voiceFor(step.role) : { voice: getZhVoice(), rate: speechRate };
    const utterance = new SpeechSynthesisUtterance(step.text);
    if (voice) utterance.voice = voice;
    utterance.lang = step.lang === "en" ? ((voice && voice.lang) || "en-US") : "zh-TW";
    utterance.rate = rate;
    // 保留參照，防止背景播放收不到結束事件而永久停住。
    driveSpeech = utterance;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      utterance.onend = utterance.onerror = null;
      if (driveSpeech === utterance) driveSpeech = null;
      if (driveFinishSpeech === finish) driveFinishSpeech = null;
      resolve();
    };
    const timer = setTimeout(() => {
      if (drivePlaying && session === driveSession) window.speechSynthesis.cancel();
      finish();
    }, Math.max(15000, step.text.length * 650 / Math.max(0.5, rate) + 8000));
    utterance.onend = utterance.onerror = finish;
    driveFinishSpeech = finish;
    try { window.speechSynthesis.speak(utterance); } catch { finish(); }
  });
}
function waitDriveStep(milliseconds, session) {
  return new Promise((resolve) => {
    if (!milliseconds || !drivePlaying || session !== driveSession) { resolve(); return; }
    const finish = () => {
      clearTimeout(timer);
      if (driveFinishWait === finish) driveFinishWait = null;
      resolve();
    };
    const timer = setTimeout(finish, milliseconds);
    driveFinishWait = finish;
  });
}
function renderDriveStep(step, settings) {
  $("driveDay").textContent = `第 ${step.day} 課`;
  $("driveCycle").textContent = `第 ${step.cycle}／${settings.cycles} 次循環`;
  $("drivePass").classList.remove("repeat-state");
  $("drivePass").textContent = step.kind === "intro" ? "情境介紹" : step.kind === "whole"
    ? `整段英文・第 ${step.repeat}／${step.repeats} 次`
    : `第 ${step.index + 1}／${step.total} 句・${step.lang === "zh" ? "中文" : `英文第 ${step.repeat}／${step.repeats} 次`}`;
  $("driveTitle").textContent = step.kind === "intro" ? step.title : step.text;
  $("driveTitle").className = step.kind === "intro" ? "scene-title" : "";
  $("driveTitle").lang = step.lang === "en" ? "en" : "zh-Hant";
  $("driveDetail").textContent = step.kind === "intro" ? step.scene : step.kind === "sentence" ? step.translation : "";
  $("driveDetail").className = step.kind === "intro" ? "scene-description" : "translation";
  $("driveDetail").hidden = !$("driveDetail").textContent;
  $("driveText").scrollTop = 0;
}
async function startDriveLoop() {
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
    alert("這台裝置不支援語音發音功能。");
    return;
  }
  const settings = saveDriveSettings();
  stopAllPlayback();
  stopDriveLoop();
  const session = ++driveSession;
  drivePlaying = true;
  $("driveOverlay").classList.remove("hidden");
  acquireDriveWakeLock(session);
  try {
    for (const step of driveSteps(settings.from, settings.to, settings.cycles, settings)) {
      if (!drivePlaying || session !== driveSession) return;
      renderDriveStep(step, settings);
      await speakDriveStep(step, session);
      if (!drivePlaying || session !== driveSession) return;
      if (step.shadow) {
        $("drivePass").textContent = "換你念";
        $("drivePass").classList.add("repeat-state");
      }
      await waitDriveStep(step.waitMs, session);
      if (!drivePlaying || session !== driveSession) return;
      $("drivePass").classList.remove("repeat-state");
      await waitDriveStep(step.transitionMs, session);
      if (!drivePlaying || session !== driveSession) return;
    }
  } finally { if (session === driveSession) stopDriveLoop(); }
}
loadDriveSettings();
for (const id of ["driveFrom", "driveTo", "driveCycles", "sentenceRepeats", "shadowSeconds", "wholeRepeats"]) $(id).addEventListener("change", saveDriveSettings);
for (const id of ["sentenceRepeats", "shadowSeconds", "wholeRepeats"]) $(id).addEventListener("input", updateDriveSequence);
$("driveLoopBtn").addEventListener("click", startDriveLoop);
$("driveStopBtn").addEventListener("click", stopDriveLoop);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && drivePlaying) acquireDriveWakeLock(driveSession);
});

// 整段播放 / 停止：取消後舊迴圈不可更新畫面或進度。
let playing = false;
let playSession = 0;
function stopAllPlayback() {
  playing = false;
  playSession += 1;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  document.querySelectorAll(".dlg-line.speaking").forEach((line) => line.classList.remove("speaking"));
}
$("playAllBtn").addEventListener("click", async () => {
  if (playing) return;
  stopDriveLoop();
  const d = dayData(currentDay);
  if (!d) return;
  const session = ++playSession;
  playing = true;
  const lines = [...document.querySelectorAll(".dlg-line")];
  for (const line of lines) {
    if (!playing || session !== playSession) return;
    const entry = d.dialogue[+line.dataset.i];
    const { voice, rate } = voiceFor(entry.v);
    line.classList.add("speaking");
    line.scrollIntoView({ block: "center", behavior: "smooth" });
    await speakAsync(dialogueEnglishText(entry), voice, "en-US", rate);
    if (!playing || session !== playSession) return;
    line.classList.remove("speaking");
    await new Promise((resolve) => setTimeout(resolve, 350));
    if (!playing || session !== playSession) return;
  }
  playing = false;
  markSlotDone("listen");
});
$("stopBtn").addEventListener("click", () => { stopAllPlayback(); stopDriveLoop(); });

// 蓋住逐字稿
$("hideScript").addEventListener("change", () => {
  const on = $("hideScript").checked;
  $("dialogue").classList.toggle("hide-script", on);
  if (!on) $("dialogue").querySelectorAll(".revealed").forEach((e) => e.classList.remove("revealed"));
});
$("dialogue").addEventListener("click", (e) => {
  if (!$("hideScript").checked) return;
  if (e.target.classList.contains("dlg-en")) e.target.classList.toggle("revealed");
});

// 短文發音
$("passageSpeak").addEventListener("click", () => {
  const d = dayData(currentDay);
  if (!d || !d.passage) return;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  speak(d.passage.en.replace(/\n/g, " "));
});

// 複製 AI prompt
$("copyPromptBtn").addEventListener("click", async () => {
  const btn = $("copyPromptBtn");
  const text = $("aiPromptText").textContent;
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = "✅ 已複製";
  } catch {
    // 剪貼簿 API 在非 https 或舊 WebView 會失敗，退回選取讓使用者長按複製
    const r = document.createRange();
    r.selectNodeContents($("aiPromptText"));
    const sel = window.getSelection();
    sel.removeAllRanges(); sel.addRange(r);
    btn.textContent = "請長按複製";
  }
  setTimeout(() => (btn.textContent = "📋 複製指令"), 2000);
});

// 今日課表打勾（P3 仍只有視覺，進度儲存是 P4）
function renderSlotProgress(day) {
  const done = new Set(courseState.daySlots[day] || []);
  document.querySelectorAll(".slot").forEach((slot) => {
    const isDone = done.has(slot.dataset.slot);
    slot.classList.toggle("done", isDone);
    slot.querySelector(".slot-check").textContent = isDone ? "●" : "○";
  });
}

function markSlotDone(name) {
  const done = new Set(courseState.daySlots[currentDay] || []);
  done.add(name);
  courseState.daySlots[currentDay] = [...done];
  saveCourseState();
  renderSlotProgress(currentDay);
}

document.querySelectorAll(".slot").forEach((slot) => {
  slot.addEventListener("click", () => {
    const done = new Set(courseState.daySlots[currentDay] || []);
    if (done.has(slot.dataset.slot)) done.delete(slot.dataset.slot); else done.add(slot.dataset.slot);
    courseState.daySlots[currentDay] = [...done];
    saveCourseState();
    renderSlotProgress(currentDay);
  });
});

$("aiDoneBtn").addEventListener("click", () => {
  markSlotDone("ai");
  $("aiDoneBtn").textContent = "已完成";
});

$("exportWordsBtn").addEventListener("click", exportTodayWordsImage);

// ---------- 啟動 ----------
setVoicesReadyCallback(() => { pickVoicePair(); checkVoiceAvailability(); });
render(currentDay);

function loadCourseScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

async function initCourseFirebase() {
  try {
    const base = "https://www.gstatic.com/firebasejs/10.14.1/";
    await loadCourseScript(base + "firebase-app-compat.js");
    await loadCourseScript(base + "firebase-auth-compat.js");
    await loadCourseScript(base + "firebase-firestore-compat.js");
    await loadCourseScript(base + "firebase-storage-compat.js");
    if (!firebase.apps.length) firebase.initializeApp({
      apiKey: "AIzaSyDq6JsRO2_FwoEsGtaiGvUcY2log58H_Js",
      authDomain: "english-e754f.firebaseapp.com",
      projectId: "english-e754f",
      storageBucket: "english-e754f.firebasestorage.app",
      messagingSenderId: "958567119066",
      appId: "1:958567119066:web:d1bd3be1cd7b7fa03d4de3",
    });
    courseDb = firebase.firestore();
    courseStorage = firebase.storage();
    courseDb.enablePersistence({ synchronizeTabs: true }).catch(() => {});
    const auth = firebase.auth();
    const status = document.getElementById("courseAccountStatus");
    const login = document.getElementById("courseGoogleLogin");
    const logout = document.getElementById("courseLogout");

    function updateCourseAccountUi(user, message) {
      status.textContent = message || EnglishSync.userLabel(user);
      login.classList.toggle("hidden", !!user && !user.isAnonymous);
      logout.classList.toggle("hidden", !user || user.isAnonymous);
    }

    login.addEventListener("click", async () => {
      login.disabled = true;
      updateCourseAccountUi(auth.currentUser, "正在開啟 Google 登入");
      try { await EnglishSync.signInWithGoogle(auth); }
      catch (error) {
        console.error(error);
        updateCourseAccountUi(auth.currentUser, "Google 登入未完成");
      } finally { login.disabled = false; }
    });
    logout.addEventListener("click", async () => {
      await auth.signOut();
      await auth.signInAnonymously();
    });

    auth.onAuthStateChanged(async (user) => {
      try {
        if (!user) { await auth.signInAnonymously(); return; }
        courseUid = user.uid;
        updateCourseAccountUi(user, user.isAnonymous ? "目前只存在這台裝置" : `已同步：${EnglishSync.userLabel(user)}`);
        const ref = courseDb.collection("users").doc(courseUid).collection("data").doc("main");
        const snap = await ref.get();
        const localItems = JSON.parse(localStorage.getItem("my_vocab_items_v1") || "[]");
        const localFolders = JSON.parse(localStorage.getItem("my_vocab_folders_v1") || "[]");
        const merged = EnglishSync.mergeMainData(snap.exists ? snap.data() : {}, {
          items: localItems, folders: localFolders, course: courseState,
        });
        courseState = merged.course;
        refreshProgressState();
        localStorage.setItem("my_vocab_items_v1", JSON.stringify(merged.items || []));
        localStorage.setItem("my_vocab_folders_v1", JSON.stringify(merged.folders || []));
        restoreTrackDay();
        await ref.set({ items: merged.items, folders: merged.folders, course: courseState }, { merge: true });
        localStorage.setItem(COURSE_STATE_KEY, JSON.stringify(courseState));
        localStorage.setItem("course_day", courseState.nextLearningDay);
        render(currentDay);
      } catch (error) {
        console.error(error);
        updateCourseAccountUi(user, "本機進度正常；雲端同步失敗");
      }
    });
  } catch (error) {
    console.error(error);
    setSyncNote("進度已存本機；目前離線，恢復網路後再同步雲端。");
  }
}

initCourseFirebase();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
