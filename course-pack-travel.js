// 第 92～126 課旅遊與職場：實用對話、替換練習與累積週考。
// © 何朋哲

COURSE_PACK.push(
  makeLesson({
    day: 92, phase: 4, week: 14, title: "報到與選位", scene: "Ben 和太太 May 到機場報到，請櫃台安排座位並確認登機資訊。",
    dialogue: [
      ["Agent", "f", "May I see your passports, please?"],
      ["Ben", "m", "Here are our passports for the Tokyo flight."],
      ["Agent", "f", "Is Tokyo your final destination today?"],
      ["Ben", "m", "Yes, my wife May and I will stay there."],
      ["Agent", "f", "Would you like a window or an aisle seat?"],
      ["Ben", "m", "We would like two aisle seats, please."],
      ["Agent", "f", "Here are your boarding passes for both seats."],
      ["Ben", "m", "Which gate will we leave from today?"],
      ["Agent", "f", "Your flight will leave from gate twelve."],
      ["Ben", "m", "What time will boarding start for our flight?"],
      ["Agent", "f", "Boarding will start at nine thirty this morning."],
      ["Ben", "m", "We will be at the gate before then."],
    ],
    contractions: [
      { full: "We would like two aisle seats, please.", short: "We'd like two aisle seats, please." },
      { full: "We will be at the gate before then.", short: "We'll be at the gate before then." },
    ],
    fixed: [{ en: "Would you like a window or an aisle seat?", zh: "你想要靠窗還是靠走道的座位？", note: "報到時詢問座位偏好的常用問法" }],
    drills: [
      { pattern: "We would like ___, please.", slots: ["two aisle seats", "two window seats", "seats together"] },
      { pattern: "Boarding will start at ___.", slots: ["nine thirty", "ten fifteen", "eleven"] },
    ],
    newWords: [["passports", "護照", 0], ["flight", "班機", 1], ["final", "最後的", 2], ["destination", "目的地", 2], ["window", "窗戶", 4], ["aisle", "走道", 4], ["boarding", "登機", 6], ["passes", "通行證", 6], ["gate", "登機門", 7]],
    speaking: ["這是我們的護照。", "我們想要兩個靠走道的座位。", "我們的班機幾點開始登機？"],
    passage: { en: "Ben and May will fly to Tokyo today. They would like two aisle seats on the plane. Their flight will leave from gate twelve this morning. Boarding will start at nine thirty at that gate.", zh: "Ben 和 May 今天要搭飛機去東京。他們想要機上兩個靠走道的座位。班機今天早上會從十二號登機門出發。那個登機門會在九點半開始登機。" },
  }),
  makeLesson({
    day: 93, phase: 4, week: 14, title: "託運行李", scene: "Ben 和 May 託運行李，一個箱子超重，需要拿出部分物品。",
    dialogue: [
      ["Agent", "f", "How many bags would you like to check?"],
      ["Ben", "m", "We have two suitcases to check today."],
      ["Agent", "f", "Please put this suitcase on the scale."],
      ["Ben", "m", "Is this bag over the weight limit?"],
      ["Agent", "f", "Yes, it is two kilograms over the limit."],
      ["Ben", "m", "I will take some clothes out now."],
      ["Agent", "f", "Do you have any power banks inside?"],
      ["Ben", "m", "Yes, there is one in this suitcase."],
      ["Agent", "f", "You cannot put power banks in checked bags."],
      ["Ben", "m", "I will keep it in my carry-on bag."],
      ["Agent", "f", "Here are your baggage tags for both bags."],
      ["Ben", "m", "I will keep the tags with our passports."],
    ],
    contractions: [
      { full: "I will take some clothes out now.", short: "I'll take some clothes out now." },
      { full: "You cannot put power banks in checked bags.", short: "You can't put power banks in checked bags." },
    ],
    fixed: [{ en: "How many bags would you like to check?", zh: "你要託運幾件行李？", note: "check 在這裡是託運行李" }],
    drills: [
      { pattern: "I will take ___ out now.", slots: ["some clothes", "my shoes", "the power bank"] },
      { pattern: "I will keep ___ in my carry-on bag.", slots: ["my power bank", "my phone", "my passport"] },
    ],
    newWords: [["suitcases", "行李箱", 1], ["scale", "磅秤", 2], ["weight", "重量", 3], ["limit", "上限", 3], ["kilograms", "公斤", 4], ["clothes", "衣服", 5], ["power", "電力", 6], ["checked", "已託運的", 8], ["baggage", "行李", 10], ["tags", "行李條", 10]],
    speaking: ["我們有兩個行李箱要託運。", "我現在會拿出一些衣服。", "我會把行動電源放在隨身行李裡。"],
    passage: { en: "Ben and May have two suitcases to check today. One suitcase is two kilograms over the weight limit. Ben takes some clothes out of that suitcase. He keeps his power bank in his carry-on bag.", zh: "Ben 和 May 今天有兩個行李箱要託運。其中一個行李箱超重兩公斤。Ben 從那個行李箱拿出一些衣服。他把行動電源放在隨身行李裡。" },
  }),
  makeLesson({
    day: 94, phase: 4, week: 14, title: "通過安檢", scene: "Ben 和 May 到安檢處，Ben 依照安檢人員的指示整理物品。",
    dialogue: [
      ["Officer", "f", "Please take your laptop out of your bag."],
      ["Ben", "m", "Can I put it in this tray?"],
      ["Officer", "f", "Yes, and please empty all your pockets."],
      ["Ben", "m", "I have some coins and my phone."],
      ["Officer", "f", "Please put them in the tray too."],
      ["Ben", "m", "Can I bring this bottle of water through?"],
      ["Officer", "f", "No, you cannot take the water through security."],
      ["Ben", "m", "I will empty the bottle before I go through."],
      ["Officer", "f", "Please walk through the scanner once again."],
      ["Ben", "m", "Do I need to remove my belt?"],
      ["Officer", "f", "Yes, please take it off and try again."],
      ["Ben", "m", "I will collect my things after the check."],
    ],
    contractions: [
      { full: "No, you cannot take the water through security.", short: "No, you can't take the water through security." },
      { full: "I will collect my things after the check.", short: "I'll collect my things after the check." },
    ],
    fixed: [{ en: "Please take your laptop out of your bag.", zh: "請把筆電從包包裡拿出來。", note: "安檢時常聽到的指示" }],
    drills: [
      { pattern: "Please put ___ in the tray.", slots: ["your phone", "your belt", "your coins"] },
      { pattern: "Do I need to remove ___?", slots: ["my belt", "my shoes", "my jacket"] },
    ],
    newWords: [["laptop", "筆電", 0], ["tray", "托盤", 1], ["empty", "清空", 2], ["pockets", "口袋", 2], ["coins", "硬幣", 3], ["bottle", "瓶子", 5], ["security", "安檢", 6], ["scanner", "掃描設備", 8], ["belt", "皮帶", 9], ["collect", "拿回", 11]],
    speaking: ["我可以把筆電放在這個托盤裡嗎？", "我會先把瓶子裡的水倒掉再過去。", "我需要脫掉皮帶嗎？"],
    passage: { en: "Ben takes his laptop out of his bag. He puts his phone and coins in a tray. He empties his water bottle before the security check. He removes his belt and walks through the scanner again.", zh: "Ben 把筆電從包包裡拿出來。他把手機和硬幣放進托盤。他在安檢前倒掉水瓶裡的水。他脫掉皮帶，再走過掃描設備一次。" },
  }),
  makeLesson({
    day: 95, phase: 4, week: 14, title: "尋找登機門", scene: "Ben 和 May 通過安檢後，發現登機門更改，向服務人員問路。",
    dialogue: [
      ["Ben", "m", "Excuse me, how can we get to gate twelve?"],
      ["Staff", "f", "Your flight has moved to gate twenty instead."],
      ["Ben", "m", "Could you show us the way there?"],
      ["Staff", "f", "Go straight and turn left after the bookstore."],
      ["Ben", "m", "How far is it from here on foot?"],
      ["Staff", "f", "It is about a ten-minute walk from here."],
      ["Ben", "m", "Can we use the moving walkway over there?"],
      ["Staff", "f", "Yes, that will be faster than walking."],
      ["Ben", "m", "What time will boarding start at the new gate?"],
      ["Staff", "f", "It will still start at nine thirty."],
      ["Ben", "m", "Will the signs show the new gate number?"],
      ["Staff", "f", "Yes, please follow the signs to gate twenty."],
    ],
    contractions: [
      { full: "Your flight has moved to gate twenty instead.", short: "Your flight's moved to gate twenty instead." },
      { full: "It will still start at nine thirty.", short: "It'll still start at nine thirty." },
    ],
    fixed: [{ en: "Could you show us the way there?", zh: "可以告訴我們怎麼走嗎？", note: "問路時的禮貌說法" }],
    drills: [
      { pattern: "Go straight and turn left after ___.", slots: ["the bookstore", "the cafe", "the restroom"] },
      { pattern: "It will still start at ___.", slots: ["nine thirty", "ten forty", "noon"] },
    ],
    newWords: [["moved", "改到", 1], ["instead", "改為", 1], ["straight", "直走", 3], ["bookstore", "書店", 3], ["far", "遠", 4], ["walkway", "步道", 6], ["faster", "更快", 7], ["signs", "指示牌", 10], ["follow", "跟著", 11]],
    speaking: ["可以告訴我們怎麼走嗎？", "從這裡走過去有多遠？", "新登機門幾點開始登機？"],
    passage: { en: "The flight has moved to gate twenty instead. Ben and May turn left after the bookstore. They use the moving walkway to get there faster. Boarding will still start at nine thirty this morning.", zh: "班機改到二十號登機門。Ben 和 May 在書店後面左轉。他們使用電動步道，好快一點到達。今天早上仍然是九點半開始登機。" },
  }),
  makeLesson({
    day: 96, phase: 4, week: 14, title: "在機場買東西", scene: "Ben 和 May 通過安檢後，到登機門附近的商店買水和點心。",
    dialogue: [
      ["Clerk", "f", "Hello, what would you like to buy today?"],
      ["Ben", "m", "I would like two bottles of water, please."],
      ["Clerk", "f", "Would you like a snack for the flight?"],
      ["Ben", "m", "Yes, how much is this box of crackers?"],
      ["Clerk", "f", "It is cheaper today at eighty Taiwan dollars."],
      ["Ben", "m", "I will take one box for my wife May."],
      ["Clerk", "f", "Your total is one hundred and forty Taiwan dollars."],
      ["Ben", "m", "Can I pay by credit card here?"],
      ["Clerk", "f", "Yes, please show me your boarding pass first."],
      ["Ben", "m", "Here it is, along with my card."],
      ["Clerk", "f", "Please tap your card and take your receipt."],
      ["Ben", "m", "Thank you, could I have a bag too?"],
    ],
    contractions: [
      { full: "I would like two bottles of water, please.", short: "I'd like two bottles of water, please." },
      { full: "I will take one box for my wife May.", short: "I'll take one box for my wife May." },
    ],
    fixed: [{ en: "Can I pay by credit card here?", zh: "這裡可以刷卡嗎？", note: "結帳時詢問付款方式" }],
    drills: [
      { pattern: "I would like ___, please.", slots: ["two bottles of water", "a box of crackers", "a small gift"] },
      { pattern: "How much is ___?", slots: ["this box of crackers", "this bottle of water", "this gift"] },
    ],
    newWords: [["bottles", "瓶", 1], ["snack", "點心", 2], ["crackers", "脆餅", 3], ["cheaper", "比較便宜", 4], ["dollars", "元", 4], ["total", "總金額", 6], ["credit", "信用", 7], ["tap", "感應", 10], ["receipt", "收據", 10]],
    speaking: ["我想買兩瓶水。", "這盒脆餅多少錢？", "這裡可以刷卡嗎？"],
    passage: { en: "Ben buys two bottles of water after security. He also buys a box of crackers for May. The total is one hundred and forty Taiwan dollars. He shows his boarding pass and pays by credit card.", zh: "Ben 通過安檢後買了兩瓶水。他也買了一盒脆餅給 May。總共是一百四十元台幣。他出示登機證並刷卡付款。" },
  }),
  makeLesson({
    day: 97, phase: 4, week: 14, title: "詢問班機延誤", scene: "Ben 和 May 改天搭機轉機時遇到延誤，向登機門人員詢問安排。",
    dialogue: [
      ["Ben", "m", "How long will our flight be delayed today?"],
      ["Agent", "f", "The delay will be about two hours."],
      ["Ben", "m", "What is the reason for the delay?"],
      ["Agent", "f", "There is heavy rain at the destination airport."],
      ["Ben", "m", "Will we miss our connecting flight to London?"],
      ["Agent", "f", "You have four hours between your flights."],
      ["Ben", "m", "Can we still make the connection on time?"],
      ["Agent", "f", "Yes, but please check with us again later."],
      ["Ben", "m", "Can we get meal vouchers during the wait?"],
      ["Agent", "f", "Yes, here are two vouchers for the cafe."],
      ["Ben", "m", "Will you announce the new boarding time here?"],
      ["Agent", "f", "Yes, we will announce it at this gate."],
    ],
    contractions: [
      { full: "There is heavy rain at the destination airport.", short: "There's heavy rain at the destination airport." },
      { full: "Yes, we will announce it at this gate.", short: "Yes, we'll announce it at this gate." },
    ],
    fixed: [{ en: "Can we still make the connection on time?", zh: "我們還來得及轉機嗎？", note: "make the connection 表示趕上轉機班機" }],
    drills: [
      { pattern: "The delay will be about ___.", slots: ["two hours", "thirty minutes", "one hour"] },
      { pattern: "Will we miss ___?", slots: ["our connecting flight", "our flight to London", "the last flight"] },
    ],
    newWords: [["delayed", "延誤", 0], ["delay", "延誤", 1], ["reason", "原因", 2], ["heavy", "很大的", 3], ["connecting", "轉機的", 4], ["connection", "轉機", 6], ["meal", "餐點", 8], ["vouchers", "兌換券", 8], ["announce", "廣播通知", 10]],
    speaking: ["我們的班機今天會延誤多久？", "我們還來得及轉機嗎？", "等候時可以領餐券嗎？"],
    passage: { en: "Heavy rain has delayed the flight for two hours. Ben and May have a connecting flight to London. They ask about the connection and get meal vouchers. The agent will announce the new boarding time later.", zh: "大雨讓班機延誤了兩個小時。Ben 和 May 要轉機去倫敦。他們詢問轉機的安排，也領到餐券。服務人員稍後會廣播通知新的登機時間。" },
  }),
  makeLesson({
    day: 98, phase: 4, week: 14, title: "W14 週考：機場出發", scene: "Teacher 請 Ben 完成六項機場口說任務，複習報到到班機延誤的實用句。",
    dialogue: [
      ["Teacher", "f", "Ask for two aisle seats at check-in."],
      ["Ben", "m", "We would like two aisle seats, please."],
      ["Teacher", "f", "Say where you will keep your power bank."],
      ["Ben", "m", "I will keep it in my carry-on bag."],
      ["Teacher", "f", "Ask about your belt at the security check."],
      ["Ben", "m", "Do I need to remove my belt?"],
      ["Teacher", "f", "Ask how far the new gate is."],
      ["Ben", "m", "How far is it from here on foot?"],
      ["Teacher", "f", "Ask about payment at the airport shop."],
      ["Ben", "m", "Can I pay by credit card here?"],
      ["Teacher", "f", "Ask about meal vouchers during a flight delay."],
      ["Ben", "m", "Can we get meal vouchers during the wait?"],
    ],
    contractions: [
      { full: "We would like two aisle seats, please.", short: "We'd like two aisle seats, please." },
      { full: "I will keep it in my carry-on bag.", short: "I'll keep it in my carry-on bag." },
    ],
    fixed: [{ en: "We would like two aisle seats, please.", zh: "我們想要兩個靠走道的座位。", note: "複習報到時的座位需求" }],
    drills: [
      { pattern: "We would like ___, please.", slots: ["two aisle seats", "two window seats", "a meal voucher"] },
      { pattern: "Can I pay by ___ here?", slots: ["credit card", "debit card"] },
      { pattern: "How long will our flight be delayed ___?", slots: ["today", "this morning", "this afternoon"] },
    ],
    newWords: [],
    speaking: ["報到時要求兩個靠走道的座位。", "詢問從這裡走到登機門有多遠。", "班機延誤時詢問能否領餐券。"],
    passage: { en: "Ben and May can check in at the airport. They can follow instructions and find the right gate. Ben can buy snacks and pay by credit card. He can also ask for help during a flight delay.", zh: "Ben 和 May 能在機場辦理報到。他們能照著指示做，也能找到正確的登機門。Ben 能買點心並刷卡付款。他也能在班機延誤時尋求協助。" },
  }),
);

// 第 99～112 課：抵達與交通、買東西。
// © 何朋哲

COURSE_PACK.push(
  makeLesson({
    "day": 99,
    "phase": 4,
    "week": 15,
    "title": "入境問答",
    "scene": "Ben 和太太 May 剛從台灣抵達新加坡，Ben 回答入境人員的問題。",
    "dialogue": [
      ["Officer", "f", "What is the purpose of your visit?"],
      ["Ben", "m", "We are here for a vacation together."],
      ["Officer", "f", "How many days will you stay here?"],
      ["Ben", "m", "We will stay for five days altogether."],
      ["Officer", "f", "What is your accommodation address in Singapore?"],
      ["Ben", "m", "Our hotel is at ten Beach Road."],
      ["Officer", "f", "Do you have tickets for your return journey?"],
      ["Ben", "m", "Yes, here is our booking confirmation email."],
      ["Officer", "f", "Have you been to Singapore before today?"],
      ["Ben", "m", "No, this is our first visit here."],
      ["Officer", "f", "Thank you, and enjoy your holiday together."],
      ["Ben", "m", "Thank you for your help this morning."]
    ],
    "contractions": [
      {"full": "We will stay for five days altogether.", "short": "We'll stay for five days altogether."},
      {"full": "Yes, here is our booking confirmation email.", "short": "Yes, here's our booking confirmation email."}
    ],
    "fixed": [
      {"en": "What is the purpose of your visit?", "zh": "請問你這次來的目的是什麼？", "note": "入境時詢問來訪目的的常見問法"}
    ],
    "drills": [
      {"pattern": "We are here for ___.", "slots": ["a vacation", "a business trip", "a family visit"]},
      {"pattern": "We will stay for ___.", "slots": ["five days", "one week", "three nights"]}
    ],
    "newWords": [
      ["purpose", "目的", 0],
      ["booking", "訂位；預訂", 7],
      ["vacation", "度假；假期", 1],
      ["altogether", "總共", 3],
      ["accommodation", "住宿", 4],
      ["return", "回程的", 6],
      ["journey", "旅程", 6],
      ["confirmation", "確認", 7]
    ],
    "speaking": ["我們是一起來度假的。", "我們總共會待五天。", "有，這是我們的訂位確認信。"],
    "passage": {"en": "Ben and May arrive in Singapore from Taiwan. They will stay for five days on vacation. Their hotel is at ten Beach Road. Ben shows an email for their return tickets.", "zh": "Ben 和 May 從台灣抵達新加坡。他們會在這裡度假五天。他們的飯店在美芝路十號。Ben 出示了回程機票的電子郵件。"}
  }),
  makeLesson({
    "day": 100,
    "phase": 4,
    "week": 15,
    "title": "行李沒到",
    "scene": "Ben 在新加坡機場找不到行李，向服務櫃台說明並安排送到飯店。",
    "dialogue": [
      ["Ben", "m", "Is this the counter for missing luggage?"],
      ["Agent", "f", "Yes, please describe your bag for me."],
      ["Ben", "m", "It is a large black suitcase with wheels."],
      ["Agent", "f", "Does it have a ribbon on the handle?"],
      ["Ben", "m", "Yes, the ribbon is bright orange, not red."],
      ["Agent", "f", "Please complete this form with your contact details."],
      ["Ben", "m", "Can you deliver the suitcase to our hotel?"],
      ["Agent", "f", "Yes, we will call before the delivery."],
      ["Ben", "m", "I will write our hotel address here."],
      ["Agent", "f", "Please keep this report until your bag arrives."],
      ["Ben", "m", "Can I track my bag with this number?"],
      ["Agent", "f", "Yes, you can track it on our website."]
    ],
    "contractions": [
      {"full": "It is a large black suitcase with wheels.", "short": "It's a large black suitcase with wheels."},
      {"full": "I will write our hotel address here.", "short": "I'll write our hotel address here."}
    ],
    "fixed": [
      {"en": "Can you deliver the suitcase to our hotel?", "zh": "你們可以把行李箱送到我們的飯店嗎？", "note": "請求將行李送到住宿地點"}
    ],
    "drills": [
      {"pattern": "It is a ___ suitcase.", "slots": ["large black", "small blue", "large gray"]},
      {"pattern": "Please complete this form with ___.", "slots": ["your contact details", "your hotel address", "your phone number"]}
    ],
    "newWords": [
      ["counter", "櫃台", 0],
      ["missing", "遺失的；不見的", 0],
      ["luggage", "行李", 0],
      ["describe", "描述", 1],
      ["wheels", "輪子", 2],
      ["ribbon", "緞帶", 3],
      ["handle", "提把", 3],
      ["deliver", "送達；運送", 6]
    ],
    "speaking": ["這裡是處理遺失行李的櫃台嗎？", "那是一個有輪子的大黑色行李箱。", "你們可以把行李箱送到我們的飯店嗎？"],
    "passage": {"en": "Ben cannot find his suitcase at the airport. He describes a black suitcase with an orange ribbon. He writes his hotel address on a form. The agent will arrange delivery to the hotel.", "zh": "Ben 在機場找不到他的行李箱。他描述了一個綁著橘色緞帶的黑色行李箱。他在表格上寫下飯店地址。服務人員會安排把行李送到飯店。"}
  }),
  makeLesson({
    "day": 101,
    "phase": 4,
    "week": 15,
    "title": "換錢",
    "scene": "Ben 在機場換錢櫃台詢問台幣兌換新幣的匯率與手續費。",
    "dialogue": [
      ["Ben", "m", "Can I exchange Taiwan dollars for Singapore dollars?"],
      ["Clerk", "f", "Yes, the current rate is on this board."],
      ["Ben", "m", "Is there a fee for this transaction?"],
      ["Clerk", "f", "No, there is no commission at this counter."],
      ["Ben", "m", "I would like to exchange three thousand Taiwan dollars."],
      ["Clerk", "f", "Please check the amount on the screen first."],
      ["Ben", "m", "Can I have smaller notes for daily expenses?"],
      ["Clerk", "f", "Yes, I can include some ten-dollar notes."],
      ["Ben", "m", "That is helpful for buses and small shops."],
      ["Clerk", "f", "Please count your money before you leave."],
      ["Ben", "m", "The amount is correct, thank you very much."],
      ["Clerk", "f", "Please keep this slip with your money."]
    ],
    "contractions": [
      {"full": "I would like to exchange three thousand Taiwan dollars.", "short": "I'd like to exchange three thousand Taiwan dollars."},
      {"full": "That is helpful for buses and small shops.", "short": "That's helpful for buses and small shops."}
    ],
    "fixed": [
      {"en": "Can I have smaller notes for daily expenses?", "zh": "可以給我日常花費用的小鈔嗎？", "note": "換錢時請對方提供小面額鈔票"}
    ],
    "drills": [
      {"pattern": "Can I exchange ___ for Singapore dollars?", "slots": ["Taiwan dollars", "US dollars", "Japanese yen"]},
      {"pattern": "I would like to exchange ___ Taiwan dollars.", "slots": ["three thousand", "two thousand", "five thousand"]}
    ],
    "newWords": [
      ["exchange", "兌換", 0],
      ["current", "目前的", 1],
      ["rate", "匯率", 1],
      ["fee", "手續費", 2],
      ["transaction", "交易", 2],
      ["commission", "手續費；佣金", 3],
      ["notes", "鈔票", 6],
      ["expenses", "花費；支出", 6]
    ],
    "speaking": ["我可以把台幣換成新幣嗎？", "這筆交易需要手續費嗎？", "可以給我日常花費用的小鈔嗎？"],
    "passage": {"en": "Ben exchanges Taiwan dollars for Singapore dollars. He checks the rate and asks about fees. There is no commission at this counter. He asks for smaller notes for daily expenses.", "zh": "Ben 把台幣換成新幣。他確認匯率並詢問手續費。這個櫃台不收手續費。他要求換一些日常花費用的小鈔。"}
  }),
  makeLesson({
    "day": 102,
    "phase": 4,
    "week": 15,
    "title": "買網卡",
    "scene": "Ben 想在新加坡用手機上網，向店員購買網卡並請對方協助安裝。",
    "dialogue": [
      ["Ben", "m", "I need a SIM card for five days."],
      ["Clerk", "f", "This prepaid plan includes twenty gigabytes of data."],
      ["Ben", "m", "What is the price for that plan?"],
      ["Clerk", "f", "It is fifteen Singapore dollars, including installation."],
      ["Ben", "m", "Will the coverage be good around the city?"],
      ["Clerk", "f", "Yes, and activation only takes a few minutes."],
      ["Ben", "m", "Could you install it in my phone now?"],
      ["Clerk", "f", "Yes, please unlock your phone for me."],
      ["Ben", "m", "I would like to test the internet connection."],
      ["Clerk", "f", "Please open a website in your browser."],
      ["Ben", "m", "The page loads quickly on my phone."],
      ["Clerk", "f", "Your phone is ready for use now."]
    ],
    "contractions": [
      {"full": "It is fifteen Singapore dollars, including installation.", "short": "It's fifteen Singapore dollars, including installation."},
      {"full": "I would like to test the internet connection.", "short": "I'd like to test the internet connection."}
    ],
    "fixed": [
      {"en": "Could you install it in my phone now?", "zh": "你可以現在幫我裝進手機嗎？", "note": "購買網卡時請店員協助安裝"}
    ],
    "drills": [
      {"pattern": "I need a SIM card for ___.", "slots": ["five days", "one week", "ten days"]},
      {"pattern": "I would like to test ___.", "slots": ["the internet connection", "the mobile data", "the phone"]}
    ],
    "newWords": [
      ["prepaid", "預付的", 1],
      ["plan", "方案", 1],
      ["gigabytes", "GB；十億位元組", 1],
      ["data", "上網流量；行動數據", 1],
      ["installation", "安裝", 3],
      ["coverage", "訊號涵蓋範圍", 4],
      ["activation", "開通；啟用", 5],
      ["unlock", "解鎖", 7]
    ],
    "speaking": ["我需要一張用五天的網卡。", "那個方案的價格是多少？", "你可以現在幫我裝進手機嗎？"],
    "passage": {"en": "Ben buys a prepaid SIM card for five days. The plan includes twenty gigabytes of mobile data. It costs fifteen Singapore dollars with installation included. The clerk installs it, and Ben tests the connection.", "zh": "Ben 買了一張用五天的預付網卡。方案包含二十GB的上網流量。含安裝的價格是十五元新幣。店員幫忙安裝後，Ben 測試了網路連線。"}
  }),
  makeLesson({
    "day": 103,
    "phase": 4,
    "week": 15,
    "title": "搭地鐵",
    "scene": "Ben 和 May 準備從機場搭地鐵前往飯店，Ben 向站務人員詢問路線。",
    "dialogue": [
      ["Ben", "m", "Which MRT line goes towards the city centre?"],
      ["Staff", "f", "Take the train to Tanah Merah first."],
      ["Ben", "m", "Is that a direct service to Bugis?"],
      ["Staff", "f", "No, you need to transfer at Tanah Merah."],
      ["Ben", "m", "Which direction do we take after the transfer?"],
      ["Staff", "f", "Choose the westbound train towards the city centre."],
      ["Ben", "m", "How can we find the right platform there?"],
      ["Staff", "f", "Check the route map beside the platform signs."],
      ["Ben", "m", "Will there be an announcement before each stop?"],
      ["Staff", "f", "Yes, the next station appears on the display too."],
      ["Ben", "m", "I will check the map before we board."],
      ["Staff", "f", "That is helpful when you change trains."]
    ],
    "contractions": [
      {"full": "I will check the map before we board.", "short": "I'll check the map before we board."},
      {"full": "That is helpful when you change trains.", "short": "That's helpful when you change trains."}
    ],
    "fixed": [
      {"en": "Which direction do we take after the transfer?", "zh": "換車後我們要搭哪個方向？", "note": "轉乘時確認下一段列車的行進方向"}
    ],
    "drills": [
      {"pattern": "Take the train to ___ first.", "slots": ["Tanah Merah", "Bugis", "City Hall"]},
      {"pattern": "I will check ___ before we board.", "slots": ["the map", "the direction", "the route"]}
    ],
    "newWords": [
      ["direct", "直達的", 2],
      ["service", "列車班次", 2],
      ["transfer", "換車；轉乘", 3],
      ["direction", "方向", 4],
      ["westbound", "往西的；西行的", 5],
      ["platform", "月台", 6],
      ["route", "路線", 7],
      ["announcement", "廣播", 8]
    ],
    "speaking": ["哪一條地鐵路線往市中心？", "換車後我們要搭哪個方向？", "我們在那裡怎麼找到正確的月台？"],
    "passage": {"en": "Ben and May take the MRT towards the city. They need to change trains at Tanah Merah. They take a westbound train to Bugis. Ben will check the map before they board.", "zh": "Ben 和 May 搭地鐵前往市區。他們需要在丹那美拉站換車。他們搭往西的列車到武吉士站。Ben 會在上車前確認路線圖。"}
  }),
  makeLesson({
    "day": 104,
    "phase": 4,
    "week": 15,
    "title": "問路",
    "scene": "Ben 和 May 出站後找不到飯店，Ben 拿出地址向路人問路。",
    "dialogue": [
      ["Ben", "m", "Excuse me, I cannot find our hotel entrance."],
      ["Local", "f", "What hotel name is on your reservation?"],
      ["Ben", "m", "The hotel is Seaside Inn on Beach Road."],
      ["Local", "f", "Walk ahead, then turn right at the crossroads."],
      ["Ben", "m", "Is there a landmark near that corner?"],
      ["Local", "f", "Yes, a pharmacy is opposite a bakery there."],
      ["Ben", "m", "Do we cross the street at that junction?"],
      ["Local", "f", "Yes, use the crossing beside the traffic lights."],
      ["Ben", "m", "How many minutes does the walk take?"],
      ["Local", "f", "It takes about eight minutes from here."],
      ["Ben", "m", "We will look for the pharmacy first."],
      ["Local", "f", "Your hotel entrance is just past that pharmacy."]
    ],
    "contractions": [
      {"full": "Excuse me, I cannot find our hotel entrance.", "short": "Excuse me, I can't find our hotel entrance."},
      {"full": "We will look for the pharmacy first.", "short": "We'll look for the pharmacy first."}
    ],
    "fixed": [
      {"en": "How many minutes does the walk take?", "zh": "走路要幾分鐘？", "note": "問路時詢問步行所需時間"}
    ],
    "drills": [
      {"pattern": "Turn right at ___.", "slots": ["the crossroads", "the traffic lights", "the next corner"]},
      {"pattern": "It takes about ___ minutes from here.", "slots": ["eight", "ten", "fifteen"]}
    ],
    "newWords": [
      ["entrance", "入口", 0],
      ["reservation", "訂房資料；預訂", 1],
      ["ahead", "往前", 3],
      ["crossroads", "十字路口", 3],
      ["landmark", "地標", 4],
      ["pharmacy", "藥局", 5],
      ["opposite", "在對面", 5],
      ["crossing", "人行穿越道", 7]
    ],
    "speaking": ["不好意思，我找不到我們飯店的入口。", "那個轉角附近有地標嗎？", "走路要幾分鐘？"],
    "passage": {"en": "Ben and May cannot find their hotel entrance. A local tells Ben to turn right ahead. They cross the street near a pharmacy. The walk takes about eight minutes from there.", "zh": "Ben 和 May 找不到飯店入口。一位當地人告訴 Ben 往前走再右轉。他們在藥局附近過馬路。從那裡走過去大約需要八分鐘。"}
  }),
  makeLesson({
    "day": 105,
    "phase": 4,
    "week": 15,
    "title": "W15 週考：抵達與交通",
    "scene": "Teacher 用六個情境請 Ben 作答，依序複習入境、行李、換錢、網卡、地鐵與問路。",
    "dialogue": [
      ["Teacher", "f", "Tell the officer how many days you will stay."],
      ["Ben", "m", "We will stay for five days altogether."],
      ["Teacher", "f", "Ask for suitcase delivery to your hotel."],
      ["Ben", "m", "Can you deliver the suitcase to our hotel?"],
      ["Teacher", "f", "Ask for smaller notes for everyday spending."],
      ["Ben", "m", "Can I have smaller notes for daily expenses?"],
      ["Teacher", "f", "Ask the clerk to install your SIM card now."],
      ["Ben", "m", "Could you install it in my phone now?"],
      ["Teacher", "f", "Ask which direction to take after changing trains."],
      ["Ben", "m", "Which direction do we take after the transfer?"],
      ["Teacher", "f", "Say you cannot find your hotel entrance."],
      ["Ben", "m", "Excuse me, I cannot find our hotel entrance."]
    ],
    "contractions": [
      {"full": "We will stay for five days altogether.", "short": "We'll stay for five days altogether."},
      {"full": "Excuse me, I cannot find our hotel entrance.", "short": "Excuse me, I can't find our hotel entrance."}
    ],
    "fixed": [
      {"en": "We will stay for five days altogether.", "zh": "我們總共會待五天。", "note": "複習入境時說明停留天數"}
    ],
    "drills": [
      {"pattern": "We are here for ___.", "slots": ["a vacation", "a business trip", "a family visit"]},
      {"pattern": "Can I have smaller notes for ___?", "slots": ["daily expenses", "bus fares", "small purchases"]}
    ],
    "newWords": [],
    "speaking": ["我們總共會待五天。", "可以給我日常花費用的小鈔嗎？", "不好意思，我找不到我們飯店的入口。"],
    "passage": {"en": "Ben practices six tasks after arriving in Singapore. He states his stay length and requests luggage delivery. He practices exchanging money and buying a SIM card. He asks about trains and reports trouble finding his hotel.", "zh": "Ben 練習抵達新加坡後的六項任務。他說明停留天數，並請對方把行李送到飯店。他練習換錢和購買網卡。他也詢問地鐵並說明找不到飯店。"}
  }),
  makeLesson({
    "day": 106,
    "phase": 4,
    "week": 16,
    "title": "隨意看看",
    "scene": "Ben 和 May 逛紀念品店，Ben 先隨意看看，再請店員拿商品。",
    "dialogue": [
      ["Clerk", "f", "Welcome, please have a look around our shop."],
      ["Ben", "m", "Thank you, we are just browsing for now."],
      ["Clerk", "f", "Our souvenir collection is on these shelves."],
      ["Ben", "m", "I am looking for a gift for my sister."],
      ["Clerk", "f", "Does she prefer something useful or decorative?"],
      ["Ben", "m", "She likes handmade items for her home."],
      ["Clerk", "f", "These ceramic cups are popular with our customers."],
      ["Ben", "m", "Could you show me that one, please?"],
      ["Clerk", "f", "Of course, the display sample is right here."],
      ["Ben", "m", "Can I hold it for a closer look?"],
      ["Clerk", "f", "Yes, please handle it gently with both hands."],
      ["Ben", "m", "I would like to compare the designs first."]
    ],
    "contractions": [
      {"full": "I am looking for a gift for my sister.", "short": "I'm looking for a gift for my sister."},
      {"full": "I would like to compare the designs first.", "short": "I'd like to compare the designs first."}
    ],
    "fixed": [
      {"en": "Could you show me that one, please?", "zh": "可以拿那個給我看嗎？", "note": "請店員拿出指定商品給自己看"}
    ],
    "drills": [
      {"pattern": "I am looking for a gift for ___.", "slots": ["my sister", "my wife", "a friend"]},
      {"pattern": "Could you show me ___, please?", "slots": ["that cup", "the blue design", "this handmade item"]}
    ],
    "newWords": [
      ["browsing", "隨意看看；逛逛", 1],
      ["souvenir", "紀念品", 2],
      ["shelves", "架子", 2],
      ["decorative", "裝飾用的", 4],
      ["handmade", "手工製作的", 5],
      ["ceramic", "陶瓷的", 6],
      ["sample", "樣品", 8],
      ["gently", "輕輕地", 10]
    ],
    "speaking": ["謝謝，我們現在只是隨意看看。", "我在找要送給姊姊的禮物。", "可以拿那個給我看嗎？"],
    "passage": {"en": "Ben and May browse in a souvenir shop. Ben wants a gift for his sister. She likes handmade items for her home. He asks to see a ceramic cup more closely.", "zh": "Ben 和 May 在紀念品店隨意看看。Ben 想買禮物送給姊姊。她喜歡可以放在家裡的手工製品。他請店員拿陶瓷杯給他仔細看。"}
  }),
  makeLesson({
    "day": 107,
    "phase": 4,
    "week": 16,
    "title": "問價格與折扣",
    "scene": "Ben 在服飾店看中襯衫，詢問價格與兩件一起買的折扣。",
    "dialogue": [
      ["Ben", "m", "How much is this cotton shirt, please?"],
      ["Clerk", "f", "The regular price is forty Singapore dollars."],
      ["Ben", "m", "Is there a discount on these shirts today?"],
      ["Clerk", "f", "Yes, our promotion gives you ten percent off."],
      ["Ben", "m", "Does the offer apply if I buy two?"],
      ["Clerk", "f", "Yes, both shirts qualify for the same discount."],
      ["Ben", "m", "What is the combined price after the reduction?"],
      ["Clerk", "f", "Two shirts cost seventy-two Singapore dollars altogether."],
      ["Ben", "m", "That is within my budget for today."],
      ["Clerk", "f", "You can choose different styles for this offer."],
      ["Ben", "m", "I will take this one and that striped one."],
      ["Clerk", "f", "Certainly, I will bring both to the checkout."]
    ],
    "contractions": [
      {"full": "That is within my budget for today.", "short": "That's within my budget for today."},
      {"full": "I will take this one and that striped one.", "short": "I'll take this one and that striped one."}
    ],
    "fixed": [
      {"en": "Is there a discount on these shirts today?", "zh": "這些襯衫今天有打折嗎？", "note": "購物時詢問當天是否有折扣"}
    ],
    "drills": [
      {"pattern": "The regular price is ___ Singapore dollars.", "slots": ["forty", "fifty", "sixty"]},
      {"pattern": "I will take this one and ___.", "slots": ["that striped one", "the blue one", "the white one"]}
    ],
    "newWords": [
      ["cotton", "棉質的", 0],
      ["regular", "原來的；一般的", 1],
      ["discount", "折扣", 2],
      ["promotion", "促銷活動", 3],
      ["percent", "百分比", 3],
      ["combined", "合計的", 6],
      ["budget", "預算", 8],
      ["striped", "條紋的", 10]
    ],
    "speaking": ["這件棉質襯衫賣多少錢？", "這些襯衫今天有打折嗎？", "折價後兩件合計多少錢？"],
    "passage": {"en": "Ben asks about two cotton shirts in a shop. Each shirt costs forty Singapore dollars before the discount. The promotion gives him ten percent off both shirts. He chooses two shirts for seventy-two Singapore dollars.", "zh": "Ben 在店裡詢問兩件棉質襯衫的價格。每件襯衫折扣前是四十元新幣。促銷活動讓兩件都可以打九折。他挑了兩件襯衫，合計七十二元新幣。"}
  }),
  makeLesson({
    "day": 108,
    "phase": 4,
    "week": 16,
    "title": "找尺寸試穿",
    "scene": "May 在新加坡服飾店向男店員詢問外套尺寸與顏色並試穿。",
    "dialogue": [
      ["Clerk", "m", "This jacket comes in several sizes and colors."],
      ["May", "f", "I usually wear medium, but this looks narrow."],
      ["Clerk", "m", "You can try a larger size if you like."],
      ["May", "f", "Do you have a larger size in blue?"],
      ["Clerk", "m", "Yes, here is a large with adjustable sleeves."],
      ["May", "f", "Where is the fitting room in this shop?"],
      ["Clerk", "m", "It is behind that curtain near the mirror."],
      ["May", "f", "This feels too tight around my shoulders."],
      ["Clerk", "m", "Try this larger jacket with a wider cut."],
      ["May", "f", "The fit is better, and I can move easily."],
      ["Clerk", "m", "The zipper works smoothly on this jacket too."],
      ["May", "f", "I will take the blue one, thank you."]
    ],
    "contractions": [
      {"full": "It is behind that curtain near the mirror.", "short": "It's behind that curtain near the mirror."},
      {"full": "I will take the blue one, thank you.", "short": "I'll take the blue one, thank you."}
    ],
    "fixed": [
      {"en": "This feels too tight around my shoulders.", "zh": "這件穿起來肩膀太緊了。", "note": "試穿時說明肩膀太緊"}
    ],
    "drills": [
      {"pattern": "Do you have a larger size in ___?", "slots": ["blue", "black", "green"]},
      {"pattern": "This feels too tight around my ___.", "slots": ["shoulders", "waist", "arms"]}
    ],
    "newWords": [
      ["medium", "中號", 1],
      ["narrow", "偏窄的；窄的", 1],
      ["adjustable", "可調整的", 4],
      ["sleeves", "袖子", 4],
      ["fitting", "試穿", 5],
      ["curtain", "簾子", 6],
      ["tight", "緊的；太緊的", 7],
      ["shoulders", "肩膀", 7]
    ],
    "speaking": ["你有大一號的藍色款嗎？", "這間店的試衣間在哪裡？", "這件穿起來肩膀太緊了。"],
    "passage": {"en": "May asks for a larger jacket in blue. She tries it on behind the shop curtain. It feels too tight around her shoulders. A wider jacket fits better, so she chooses it.", "zh": "May 詢問有沒有大一號的藍色外套。她在店裡的簾子後面試穿。那件穿起來肩膀太緊。另一件版型較寬的比較合身，所以她選了那件。"}
  }),
  makeLesson({
    "day": 109,
    "phase": 4,
    "week": 16,
    "title": "結帳與退稅",
    "scene": "Ben 在可辦理旅客退稅的商店結帳，詢問刷卡與退稅手續。",
    "dialogue": [
      ["Ben", "m", "Can I use my card for this purchase?"],
      ["Clerk", "f", "Yes, please insert it into the card machine."],
      ["Ben", "m", "Do I need to enter my PIN here?"],
      ["Clerk", "f", "Yes, then press the green button to confirm."],
      ["Ben", "m", "Could you give me a receipt, please?"],
      ["Clerk", "f", "Certainly, do you need a tourist tax refund?"],
      ["Ben", "m", "Yes, what do I need to show you?"],
      ["Clerk", "f", "Please show me your passport and this receipt."],
      ["Ben", "m", "Here is my passport, and here is the receipt."],
      ["Clerk", "f", "Thank you, I will register this purchase for you."],
      ["Ben", "m", "Where do I complete the refund process?"],
      ["Clerk", "f", "At the airport, please follow the refund instructions."]
    ],
    "contractions": [
      {"full": "Here is my passport, and here is the receipt.", "short": "Here's my passport, and here's the receipt."},
      {"full": "Thank you, I will register this purchase for you.", "short": "Thank you, I'll register this purchase for you."}
    ],
    "fixed": [
      {"en": "Where do I complete the refund process?", "zh": "我要在哪裡完成退稅手續？", "note": "詢問完成退稅手續的地點"}
    ],
    "drills": [
      {"pattern": "Could you give me ___, please?", "slots": ["a receipt", "a bag", "a copy of the receipt"]},
      {"pattern": "Please show me ___.", "slots": ["your passport and this receipt", "your passport", "this receipt"]}
    ],
    "newWords": [
      ["purchase", "消費；購買", 0],
      ["insert", "插入", 1],
      ["PIN", "密碼", 2],
      ["press", "按", 3],
      ["confirm", "確認", 3],
      ["tourist", "旅客；觀光客", 5],
      ["tax", "稅", 5],
      ["refund", "退稅", 5],
      ["register", "登錄", 9]
    ],
    "speaking": ["這筆消費可以刷卡嗎？", "可以給我一張收據嗎？", "我要在哪裡完成退稅手續？"],
    "passage": {"en": "Ben pays by card at a participating shop. He asks for a receipt and tax refund help. The clerk checks his passport and registers the purchase. Ben will complete the refund process at the airport.", "zh": "Ben 在參與退稅的商店刷卡付款。他索取收據，並請店員協助退稅。店員查看他的護照並登錄這筆消費。Ben 會在機場完成退稅手續。"}
  }),
  makeLesson({
    "day": 110,
    "phase": 4,
    "week": 16,
    "title": "退換貨",
    "scene": "Ben 發現新買的包包有瑕疵，帶著收據回店裡要求更換。",
    "dialogue": [
      ["Ben", "m", "I bought this bag here yesterday afternoon."],
      ["Clerk", "f", "I am sorry, what is wrong with it?"],
      ["Ben", "m", "The strap is torn near the buckle."],
      ["Clerk", "f", "Yes, I can see the damage here."],
      ["Ben", "m", "Here is my receipt as proof of purchase."],
      ["Clerk", "f", "Thank you, would you like a repair?"],
      ["Ben", "m", "Can I get a new one instead of a repair?"],
      ["Clerk", "f", "Yes, we have the same model in stock."],
      ["Ben", "m", "Can I get a refund if this happens again?"],
      ["Clerk", "f", "You can return it and request a refund."],
      ["Ben", "m", "I will check the new bag before I leave."],
      ["Clerk", "f", "Of course, please inspect the strap carefully."]
    ],
    "contractions": [
      {"full": "I am sorry, what is wrong with it?", "short": "I'm sorry, what is wrong with it?"},
      {"full": "I will check the new bag before I leave.", "short": "I'll check the new bag before I leave."}
    ],
    "fixed": [
      {"en": "Can I get a new one instead of a repair?", "zh": "我可以換新品，不用維修嗎？", "note": "商品有瑕疵時詢問是否能直接換新品"}
    ],
    "drills": [
      {"pattern": "The strap is torn near ___.", "slots": ["the buckle", "the handle", "the top"]},
      {"pattern": "Can I get a new one instead of ___?", "slots": ["a repair", "a refund", "store credit"]}
    ],
    "newWords": [
      ["strap", "背帶", 2],
      ["torn", "破損的；撕裂的", 2],
      ["buckle", "扣環", 2],
      ["damage", "損壞", 3],
      ["proof", "證明", 4],
      ["repair", "維修", 5],
      ["stock", "現貨；庫存", 7],
      ["inspect", "檢查", 11]
    ],
    "speaking": ["背帶在扣環附近破了。", "這是我的收據，可以作為購買證明。", "我可以換新品，不用維修嗎？"],
    "passage": {"en": "Ben returns to the shop with a damaged bag. The strap is torn near the buckle. He shows his proof of purchase to the clerk. He chooses a new bag and will inspect it carefully.", "zh": "Ben 帶著有瑕疵的包包回到店裡。背帶在扣環附近破了。他向店員出示購買證明。他選擇換新品，並會仔細檢查。"}
  }),
  makeLesson({
    "day": 111,
    "phase": 4,
    "week": 16,
    "title": "買伴手禮",
    "scene": "Ben 想帶新加坡點心回台灣送人，向店員詢問保存方式與包裝。",
    "dialogue": [
      ["Ben", "m", "What local treats do you recommend as gifts?"],
      ["Clerk", "f", "These pineapple tarts are a popular choice."],
      ["Ben", "m", "Do they contain nuts or dairy products?"],
      ["Clerk", "f", "The ingredients include butter, but there are no nuts."],
      ["Ben", "m", "How long do they stay fresh?"],
      ["Clerk", "f", "They keep until the expiry date on the box."],
      ["Ben", "m", "Can I keep them at room temperature?"],
      ["Clerk", "f", "Yes, please store them somewhere cool and dry."],
      ["Ben", "m", "Could you wrap each box separately for gifts?"],
      ["Clerk", "f", "Yes, I can add a gift bag for each."],
      ["Ben", "m", "I would like four boxes for my coworkers."],
      ["Clerk", "f", "Certainly, I will pack them separately for you."]
    ],
    "contractions": [
      {"full": "I would like four boxes for my coworkers.", "short": "I'd like four boxes for my coworkers."},
      {"full": "Certainly, I will pack them separately for you.", "short": "Certainly, I'll pack them separately for you."}
    ],
    "fixed": [
      {"en": "Could you wrap each box separately for gifts?", "zh": "可以把每盒分開包裝，方便送人嗎？", "note": "買伴手禮時請店員分開包裝"}
    ],
    "drills": [
      {"pattern": "Do they contain ___?", "slots": ["nuts", "dairy products", "eggs"]},
      {"pattern": "I would like four boxes for ___.", "slots": ["my coworkers", "my family", "my neighbors"]}
    ],
    "newWords": [
      ["treats", "點心", 0],
      ["pineapple", "鳳梨", 1],
      ["tarts", "塔；小餡餅", 1],
      ["dairy", "乳製的", 2],
      ["ingredients", "成分", 3],
      ["fresh", "新鮮的", 4],
      ["expiry", "有效期限；到期日", 5],
      ["separately", "分開地", 8]
    ],
    "speaking": ["你推薦哪些當地點心當伴手禮？", "可以保存多久？", "可以把每盒分開包裝，方便送人嗎？"],
    "passage": {"en": "Ben asks about local treats for his coworkers. The clerk recommends pineapple tarts and explains their ingredients. Ben checks the expiry dates and storage advice. He buys four boxes and asks for separate wrapping.", "zh": "Ben 詢問適合送同事的當地點心。店員推薦鳳梨塔，並說明成分。Ben 確認有效期限與保存方式。他買了四盒，並請店員分開包裝。"}
  }),
  makeLesson({
    "day": 112,
    "phase": 4,
    "week": 16,
    "title": "W16 週考：買東西",
    "scene": "Teacher 用六個購物情境請 Ben 作答，依序複習看商品、折扣、試穿、退稅、換貨與伴手禮。",
    "dialogue": [
      ["Teacher", "f", "Ask the clerk to show you that item."],
      ["Ben", "m", "Could you show me that one, please?"],
      ["Teacher", "f", "Ask about a discount on these shirts today."],
      ["Ben", "m", "Is there a discount on these shirts today?"],
      ["Teacher", "f", "Say the jacket feels tight around your shoulders."],
      ["Ben", "m", "This feels too tight around my shoulders."],
      ["Teacher", "f", "Ask where to finish the tax refund process."],
      ["Ben", "m", "Where do I complete the refund process?"],
      ["Teacher", "f", "Say you will check the new bag before you leave."],
      ["Ben", "m", "I will check the new bag before I leave."],
      ["Teacher", "f", "Order four boxes of treats for your coworkers."],
      ["Ben", "m", "I would like four boxes for my coworkers."]
    ],
    "contractions": [
      {"full": "I will check the new bag before I leave.", "short": "I'll check the new bag before I leave."},
      {"full": "I would like four boxes for my coworkers.", "short": "I'd like four boxes for my coworkers."}
    ],
    "fixed": [
      {"en": "Could you show me that one, please?", "zh": "可以拿那個給我看嗎？", "note": "複習本週實際情境中的實用句"}
    ],
    "drills": [
      {"pattern": "This feels too tight around my ___.", "slots": ["shoulders", "waist", "arms"]},
      {"pattern": "I would like ___ for my coworkers.", "slots": ["four boxes", "six gift bags", "two boxes of tarts"]}
    ],
    "newWords": [],
    "speaking": ["可以拿那個給我看嗎？", "這件穿起來肩膀太緊了。", "離開前我會先檢查新的包包。"],
    "passage": {"en": "Ben practices six shopping tasks with his teacher. He asks about products, discounts, and tax refunds. He describes a tight jacket and checks a new bag. He also orders four boxes of treats for coworkers.", "zh": "Ben 跟老師練習六項購物任務。他詢問商品、折扣與退稅。他說明外套太緊，也檢查新的包包。他還訂購四盒點心送給同事。"}
  })
);

// 第 113～126 課：住宿與用餐、職場日常。
// © 何朋哲

COURSE_PACK.push(
  makeLesson({
    "day": 113,
    "phase": 4,
    "week": 17,
    "title": "飯店入住",
    "scene": "Ben 和太太 May 抵達新加坡飯店，辦理入住並詢問早餐與房間位置。",
    "dialogue": [
      ["Receptionist", "f", "Welcome, do you have a reservation with us?"],
      ["Ben", "m", "Yes, the reservation is under my surname, Chen."],
      ["Receptionist", "f", "May I see your passport, please?"],
      ["Ben", "m", "Here it is, and what time is breakfast?"],
      ["Receptionist", "f", "Breakfast starts at seven, beside the elevator."],
      ["Ben", "m", "When is checkout at this hotel tomorrow?"],
      ["Receptionist", "f", "Checkout is at noon, and here is your key."],
      ["Ben", "m", "Which floor is our room on, please?"],
      ["Receptionist", "f", "Your room is on the eighth floor."],
      ["Ben", "m", "Can we use this key for the elevator?"],
      ["Receptionist", "f", "Yes, it will also open your room door."],
      ["Ben", "m", "We will keep the key with us."]
    ],
    "contractions": [
      {
        "full": "Your room is on the eighth floor.",
        "short": "Your room's on the eighth floor."
      },
      {
        "full": "We will keep the key with us.",
        "short": "We'll keep the key with us."
      }
    ],
    "fixed": [
      {"en": "Which floor is our room on, please?", "zh": "請問我們的房間在幾樓？", "note": "辦理入住時詢問房間所在樓層"}
    ],
    "drills": [
      {
        "pattern": "The reservation is under ___.",
        "slots": [
          "my surname, Chen",
          "the name Ben Chen",
          "my wife May Chen"
        ]
      },
      {
        "pattern": "Your room is on the ___ floor.",
        "slots": [
          "third",
          "fifth",
          "eighth"
        ]
      }
    ],
    "newWords": [
      ["eighth", "第八", 8],
      ["surname", "姓氏", 1],
      ["noon", "中午", 6],
      ["breakfast", "早餐", 3],
      ["elevator", "電梯", 4],
      ["checkout", "退房", 5],
      ["key", "房卡", 6],
      ["floor", "樓層", 7]
    ],
    "speaking": [
      "有，訂房姓氏是陳。",
      "這是我的護照，請問早餐幾點開始？",
      "請問我們的房間在幾樓？"
    ],
    "passage": {
      "en": "Ben and May check in at their Singapore hotel. Ben shows his passport at the front desk. Breakfast starts at seven, and checkout is at noon. Their room is on the eighth floor.",
      "zh": "Ben 和 May 在新加坡的飯店辦理入住。Ben 在櫃台出示護照。早餐七點開始，中午退房。他們的房間在八樓。"
    }
  }),
  makeLesson({
    "day": 114,
    "phase": 4,
    "week": 17,
    "title": "房間有問題",
    "scene": "Ben 在新加坡飯店打電話給櫃台，反映冷氣與熱水問題並要求換房。",
    "dialogue": [
      [
        "Receptionist",
        "f",
        "Hello, how can I help with your room?"
      ],
      [
        "Ben",
        "m",
        "The air conditioner is not cooling the room."
      ],
      [
        "Receptionist",
        "f",
        "I will send a technician to check it."
      ],
      [
        "Ben",
        "m",
        "The shower has no hot water either."
      ],
      [
        "Receptionist",
        "f",
        "I will call maintenance about both problems now."
      ],
      [
        "Ben",
        "m",
        "Can we switch to another room instead?"
      ],
      [
        "Receptionist",
        "f",
        "Yes, a quieter room is available upstairs."
      ],
      [
        "Ben",
        "m",
        "Does that room have hot water now?"
      ],
      [
        "Receptionist",
        "f",
        "Yes, and the air conditioner works well too."
      ],
      [
        "Ben",
        "m",
        "We would like to move there now."
      ],
      [
        "Receptionist",
        "f",
        "I will bring the new key upstairs."
      ],
      [
        "Ben",
        "m",
        "Thank you for helping us change rooms."
      ]
    ],
    "contractions": [
      {
        "full": "The air conditioner is not cooling the room.",
        "short": "The air conditioner isn't cooling the room."
      },
      {
        "full": "We would like to move there now.",
        "short": "We'd like to move there now."
      }
    ],
    "fixed": [
      {"en": "Can we switch to another room instead?", "zh": "我們可以改換另一間房嗎？", "note": "房間設備有問題時請求更換房間"}
    ],
    "drills": [
      {
        "pattern": "The room has no ___.",
        "slots": [
          "hot water",
          "clean towels",
          "working lights"
        ]
      },
      {
        "pattern": "Can we switch to ___?",
        "slots": [
          "another room",
          "a quieter room",
          "a room upstairs"
        ]
      }
    ],
    "newWords": [
      [
        "conditioner",
        "冷氣機",
        1
      ],
      [
        "cooling",
        "使變涼",
        1
      ],
      [
        "technician",
        "技術人員",
        2
      ],
      [
        "shower",
        "淋浴",
        3
      ],
      [
        "maintenance",
        "維修人員",
        4
      ],
      [
        "switch",
        "更換",
        5
      ],
      [
        "quieter",
        "比較安靜的",
        6
      ],
      [
        "available",
        "可使用的",
        6
      ]
    ],
    "speaking": [
      "房間的冷氣不冷。",
      "淋浴也沒有熱水。",
      "我們可以改換另一間房嗎？"
    ],
    "passage": {
      "en": "The air conditioner does not cool their hotel room. The shower has no hot water either. Ben asks to switch to a quieter room upstairs. The receptionist will bring them a new key.",
      "zh": "飯店房間的冷氣不冷。淋浴也沒有熱水。Ben 要求換到樓上比較安靜的房間。櫃台人員會送新房卡過來。"
    }
  }),
  makeLesson({
    "day": 115,
    "phase": 4,
    "week": 17,
    "title": "餐廳訂位",
    "scene": "Ben 在新加坡打電話到餐廳，為自己和 May 訂晚餐座位。",
    "dialogue": [
      [
        "Host",
        "f",
        "Hello, would you like to make a booking?"
      ],
      [
        "Ben",
        "m",
        "Yes, do you have a table for tonight?"
      ],
      [
        "Host",
        "f",
        "How many people are in your party?"
      ],
      [
        "Ben",
        "m",
        "There are two of us for dinner."
      ],
      [
        "Host",
        "f",
        "What time would you like to come?"
      ],
      [
        "Ben",
        "m",
        "We would like seven, with seating near a window."
      ],
      [
        "Host",
        "f",
        "Our indoor tables are full until seven thirty."
      ],
      [
        "Ben",
        "m",
        "Seven thirty is fine, but not the terrace, please."
      ],
      [
        "Host",
        "f",
        "Certainly, may I have your name and phone number?"
      ],
      [
        "Ben",
        "m",
        "Ben Chen, six two three four five six seven eight."
      ],
      [
        "Host",
        "f",
        "Let me confirm those digits and your indoor table."
      ],
      [
        "Ben",
        "m",
        "Yes, that is correct, and we will arrive then."
      ]
    ],
    "contractions": [
      {
        "full": "Yes, that is correct, and we will arrive then.",
        "short": "Yes, that's correct, and we will arrive then."
      },
      {
        "full": "We would like seven, with seating near a window.",
        "short": "We'd like seven, with seating near a window."
      }
    ],
    "fixed": [
      {"en": "We would like seven, with seating near a window.", "zh": "我們想訂七點，座位要靠窗。", "note": "訂餐廳座位時說明時間與靠窗需求"}
    ],
    "drills": [
      {
        "pattern": "We would like ___, with seating near a window.",
        "slots": [
          "six thirty",
          "seven",
          "eight"
        ]
      },
      {
        "pattern": "There are ___ of us for dinner.",
        "slots": [
          "two",
          "three",
          "four"
        ]
      }
    ],
    "newWords": [
      ["table", "桌位", 1],
      ["tonight", "今晚", 1],
      ["party", "一行人", 2],
      ["seating", "座位安排", 5],
      ["indoor", "室內的", 6],
      ["terrace", "露台", 7],
      ["arrive", "到達", 11],
      ["digits", "數字", 10]
    ],
    "speaking": [
      "我們兩位要吃晚餐。",
      "我們想訂七點，座位要靠窗。",
      "七點半可以，但請不要安排露台的座位。"
    ],
    "passage": {
      "en": "Ben books a restaurant table for himself and May. He asks for indoor seating near a window. The indoor tables are full until seven thirty. He accepts that time and gives his phone number.",
      "zh": "Ben 為自己和 May 訂餐廳座位。他想要室內靠窗的座位。室內桌位要到七點半才有空。他接受這個時間並留下電話號碼。"
    }
  }),
  makeLesson({
    "day": 116,
    "phase": 4,
    "week": 17,
    "title": "點餐與忌口",
    "scene": "Ben 和 May 在新加坡餐廳用餐，Ben 告知服務人員飲食限制。",
    "dialogue": [
      [
        "Server",
        "f",
        "Would you like a recommendation from our menu?"
      ],
      [
        "Ben",
        "m",
        "Yes, but I do not eat beef."
      ],
      [
        "Server",
        "f",
        "Our grilled chicken is a popular dish."
      ],
      [
        "Ben",
        "m",
        "Does the sauce have any peanuts in it?"
      ],
      [
        "Server",
        "f",
        "Yes, do you have a peanut allergy?"
      ],
      [
        "Ben",
        "m",
        "Yes, I am allergic to peanuts, so no sauce."
      ],
      [
        "Server",
        "f",
        "I will tell the kitchen about your allergy."
      ],
      [
        "Ben",
        "m",
        "Could you also make the chicken less spicy?"
      ],
      [
        "Server",
        "f",
        "Yes, the chef can prepare it without chili."
      ],
      [
        "Ben",
        "m",
        "Please use clean pans and utensils for my food."
      ],
      [
        "Server",
        "f",
        "Of course, we can do that for you."
      ],
      [
        "Ben",
        "m",
        "Thank you, I would like that chicken, please."
      ]
    ],
    "contractions": [
      {
        "full": "Yes, but I do not eat beef.",
        "short": "Yes, but I don't eat beef."
      },
      {
        "full": "I will tell the kitchen about your allergy.",
        "short": "I'll tell the kitchen about your allergy."
      }
    ],
    "fixed": [
      {"en": "Yes, I am allergic to peanuts, so no sauce.", "zh": "有，我對花生過敏，所以不要加醬料。", "note": "點餐時說明花生過敏並要求不加醬料"}
    ],
    "drills": [
      {
        "pattern": "I am allergic to ___.",
        "slots": [
          "peanuts",
          "eggs",
          "milk"
        ]
      },
      {
        "pattern": "Could you make the ___ less spicy?",
        "slots": [
          "chicken",
          "soup",
          "noodles"
        ]
      }
    ],
    "newWords": [
      [
        "recommendation",
        "推薦",
        0
      ],
      [
        "beef",
        "牛肉",
        1
      ],
      [
        "grilled",
        "烤的",
        2
      ],
      [
        "sauce",
        "醬料",
        3
      ],
      [
        "allergy",
        "過敏",
        4
      ],
      [
        "allergic",
        "過敏的",
        5
      ],
      [
        "spicy",
        "辣的",
        7
      ],
      [
        "utensils",
        "餐具；用具",
        9
      ]
    ],
    "speaking": [
      "想，但我不吃牛肉。",
      "有，我對花生過敏，所以不要加醬料。",
      "雞肉也可以做得不那麼辣嗎？"
    ],
    "passage": {
      "en": "Ben does not eat beef and asks about chicken. He is allergic to peanuts and wants no sauce. He asks for less spicy chicken and clean cooking utensils. The server will tell the kitchen about his allergy.",
      "zh": "Ben 不吃牛肉，便詢問雞肉料理。他對花生過敏，所以不要醬料。他請店家把雞肉做得不那麼辣，並使用乾淨的料理用具。服務人員會告知廚房他的過敏狀況。"
    }
  }),
  makeLesson({
    "day": 117,
    "phase": 4,
    "week": 17,
    "title": "點餐送錯與買單",
    "scene": "Ben 在新加坡餐廳收到錯誤餐點，請服務人員更換後再結帳。",
    "dialogue": [
      ["Server", "f", "Here is your fried fish with vegetables."],
      ["Ben", "m", "Sorry, this is not my order."],
      ["Server", "f", "Did you order the steamed fish instead?"],
      ["Ben", "m", "Yes, could you replace this plate, please?"],
      ["Server", "f", "Of course, I will bring the correct dish."],
      ["Ben", "m", "Thank you, and we would like the bill afterward."],
      ["Server", "f", "Certainly, I will bring it after your meal."],
      ["Ben", "m", "Does the bill include a service charge?"],
      ["Server", "f", "Yes, the amount includes service and tax."],
      ["Ben", "m", "Can I use my card for payment?"],
      ["Server", "f", "Yes, please insert it into this machine."],
      ["Ben", "m", "I will check the amount before I pay."]
    ],
    "contractions": [
      {"full": "Sorry, this is not my order.", "short": "Sorry, this isn't my order."},
      {"full": "I will check the amount before I pay.", "short": "I'll check the amount before I pay."}
    ],
    "fixed": [
      {"en": "Yes, could you replace this plate, please?", "zh": "對，可以幫我換掉這盤嗎？", "note": "餐點送錯時請服務人員更換"}
    ],
    "drills": [
      {
        "pattern": "Does the bill include ___?",
        "slots": [
          "a service charge",
          "tax",
          "our drinks"
        ]
      },
      {
        "pattern": "Could you replace ___, please?",
        "slots": [
          "this plate",
          "this fork",
          "this glass"
        ]
      }
    ],
    "newWords": [
      ["fried", "油炸的", 0],
      ["vegetables", "蔬菜", 0],
      ["steamed", "清蒸的", 2],
      ["replace", "更換", 3],
      ["bill", "帳單", 5],
      ["charge", "費用", 7],
      ["payment", "付款", 9],
      ["machine", "機器", 10]
    ],
    "speaking": [
      "對，可以幫我換掉這盤嗎？",
      "帳單裡有包含服務費嗎？",
      "我可以刷卡付款嗎？"
    ],
    "passage": {
      "en": "Ben receives fried fish instead of steamed fish. The server agrees to bring the correct dish. The bill includes a service charge and tax. Ben can pay by card after checking the amount.",
      "zh": "Ben 收到炸魚，但他點的是清蒸魚。服務人員答應送來正確的餐點。帳單已包含服務費和稅金。Ben 確認金額後可以刷卡付款。"
    }
  }),
  makeLesson({
    "day": 118,
    "phase": 4,
    "week": 17,
    "title": "東西不見求助",
    "scene": "Ben 在新加坡飯店找不到手機，向櫃台描述遺失經過並留下聯絡方式。",
    "dialogue": [
      [
        "Receptionist",
        "f",
        "Hello, what have you lost at our hotel?"
      ],
      [
        "Ben",
        "m",
        "I have lost my phone near the lounge."
      ],
      [
        "Receptionist",
        "f",
        "When did you last have it with you?"
      ],
      [
        "Ben",
        "m",
        "I left it on a sofa around noon."
      ],
      [
        "Receptionist",
        "f",
        "Can you describe its color and case?"
      ],
      [
        "Ben",
        "m",
        "It is silver, with a purple case."
      ],
      [
        "Receptionist",
        "f",
        "Is there anything unusual about the case?"
      ],
      [
        "Ben",
        "m",
        "There is a scratch beside the camera."
      ],
      [
        "Receptionist",
        "f",
        "Please leave a contact number on this form."
      ],
      [
        "Ben",
        "m",
        "I will write my wife May's number here."
      ],
      [
        "Receptionist",
        "f",
        "We will contact her if we find it."
      ],
      [
        "Ben",
        "m",
        "Thank you for helping me search for it."
      ]
    ],
    "contractions": [
      {
        "full": "I have lost my phone near the lounge.",
        "short": "I've lost my phone near the lounge."
      },
      {
        "full": "We will contact her if we find it.",
        "short": "We'll contact her if we find it."
      }
    ],
    "fixed": [
      {"en": "I have lost my phone near the lounge.", "zh": "我的手機在休息區附近不見了。", "note": "向飯店人員說明手機遺失的位置"}
    ],
    "drills": [
      {
        "pattern": "I left it on ___ around noon.",
        "slots": [
          "a sofa",
          "a bench",
          "a table"
        ]
      },
      {
        "pattern": "It is silver, with a ___ case.",
        "slots": [
          "purple",
          "black",
          "blue"
        ]
      }
    ],
    "newWords": [
      ["lounge", "休息區", 1],
      ["sofa", "沙發", 3],
      ["unusual", "特別的；不尋常的", 6],
      ["silver", "銀色的", 5],
      ["purple", "紫色的", 5],
      ["case", "保護殼", 4],
      ["scratch", "刮痕", 7],
      ["contact", "聯絡", 8]
    ],
    "speaking": [
      "我的手機在休息區附近不見了。",
      "它是銀色的，有紫色的保護殼。",
      "我會在這裡寫我太太 May 的電話。"
    ],
    "passage": {
      "en": "Ben has lost his phone near the hotel lounge. He left it on a sofa around noon. The silver phone has a purple case with a scratch. He leaves May's number so the hotel can contact her.",
      "zh": "Ben 的手機在飯店休息區附近不見了。他中午左右把手機放在沙發上。銀色手機裝著有刮痕的紫色保護殼。他留下 May 的電話，方便飯店聯絡她。"
    }
  }),
  makeLesson({
    "day": 119,
    "phase": 4,
    "week": 17,
    "title": "W17 週考：住宿與用餐",
    "scene": "Teacher 在新加坡請 Ben 完成六項口說任務，複習入住、用餐與遺失物求助。",
    "dialogue": [
      ["Teacher", "f", "Tell hotel staff the surname for your reservation."],
      ["Ben", "m", "The reservation is under my surname, Chen."],
      ["Teacher", "f", "Ask to change rooms because of two problems."],
      ["Ben", "m", "Can we switch to another room instead?"],
      ["Teacher", "f", "Book a table for seven o'clock near a window."],
      ["Ben", "m", "We would like seven, with seating near a window."],
      ["Teacher", "f", "Explain your peanut allergy and refuse the sauce."],
      ["Ben", "m", "I am allergic to peanuts, so no sauce."],
      ["Teacher", "f", "Ask whether the restaurant bill includes service."],
      ["Ben", "m", "Does the bill include a service charge?"],
      ["Teacher", "f", "Tell hotel staff where your phone went missing."],
      ["Ben", "m", "I have lost my phone near the lounge."]
    ],
    "contractions": [
      {
        "full": "We would like seven, with seating near a window.",
        "short": "We'd like seven, with seating near a window."
      },
      {
        "full": "I have lost my phone near the lounge.",
        "short": "I've lost my phone near the lounge."
      }
    ],
    "fixed": [
      {"en": "Does the bill include a service charge?", "zh": "帳單裡有包含服務費嗎？", "note": "複習結帳時詢問帳單是否包含服務費"}
    ],
    "drills": [
      {
        "pattern": "Can we switch to ___ instead?",
        "slots": [
          "another room",
          "a quieter room",
          "a room upstairs"
        ]
      },
      {
        "pattern": "I have lost my ___ near the lounge.",
        "slots": [
          "phone",
          "wallet",
          "bag"
        ]
      }
    ],
    "newWords": [],
    "speaking": [
      "訂房姓氏是陳。",
      "我們想訂七點，座位要靠窗。",
      "我的手機在休息區附近不見了。"
    ],
    "passage": {
      "en": "Ben practices checking in and asking to change rooms. He books a table and explains his peanut allergy. He asks about the service charge on the bill. He also explains where his phone went missing.",
      "zh": "Ben 練習辦理入住與要求換房。他訂餐廳座位，也說明自己對花生過敏。他詢問帳單上的服務費。他也說明手機在哪裡不見。"
    }
  }),
  makeLesson({
    "day": 120,
    "phase": 4,
    "week": 18,
    "title": "接待訪客",
    "scene": "Ben 回到台灣公司，接待來訪的國外客戶並帶她前往會議室。",
    "dialogue": [
      ["Client", "f", "Hello, I am here for the factory visit."],
      ["Ben", "m", "Welcome to Taiwan, please sign our visitor register."],
      ["Client", "f", "Do you need my company name as well?"],
      ["Ben", "m", "Yes, then please wear this badge during your visit."],
      ["Client", "f", "Can I leave my coat at the entrance?"],
      ["Ben", "m", "Yes, the cupboard beside you is for coats."],
      ["Client", "f", "Thank you, where is the meeting room?"],
      ["Ben", "m", "It is down this corridor, beside the showroom."],
      ["Client", "f", "Could I have something to drink first?"],
      ["Ben", "m", "I will bring some refreshments to the meeting room."],
      ["Client", "f", "Thank you, some tea would be great."],
      ["Ben", "m", "Please come with me to the meeting room."]
    ],
    "contractions": [
      {
        "full": "Hello, I am here for the factory visit.",
        "short": "Hello, I'm here for the factory visit."
      },
      {
        "full": "I will bring some refreshments to the meeting room.",
        "short": "I'll bring some refreshments to the meeting room."
      }
    ],
    "fixed": [
      {"en": "Welcome to Taiwan, please sign our visitor register.", "zh": "歡迎來台灣，請在訪客登記簿上簽名。", "note": "接待訪客時請對方填寫訪客登記簿"}
    ],
    "drills": [
      {
        "pattern": "Please sign ___ before your visit.",
        "slots": [
          "our visitor register",
          "this form",
          "the register here"
        ]
      },
      {
        "pattern": "I will bring ___ to the meeting room.",
        "slots": [
          "some refreshments",
          "some tea",
          "some water"
        ]
      }
    ],
    "newWords": [
      ["factory", "工廠", 0],
      ["visitor", "訪客", 1],
      ["sign", "簽名", 1],
      ["badge", "識別證；訪客證", 3],
      ["showroom", "展示間", 7],
      ["cupboard", "櫃子", 5],
      ["corridor", "走廊", 7],
      ["refreshments", "茶點", 9]
    ],
    "speaking": [
      "歡迎來台灣，請在訪客登記簿上簽名。",
      "我會把一些茶點送到會議室。",
      "請跟我一起到會議室。"
    ],
    "passage": {
      "en": "Ben welcomes a foreign client to his company in Taiwan. She signs the visitor register and wears a badge. Ben will bring refreshments to the meeting room. He takes her down the corridor to that room.",
      "zh": "Ben 在台灣的公司接待國外客戶。她在訪客登記簿上簽名並戴上訪客證。Ben 會把茶點送到會議室。他帶她沿著走廊前往會議室。"
    }
  }),
  makeLesson({
    "day": 121,
    "phase": 4,
    "week": 18,
    "title": "簡短自我介紹",
    "scene": "Ben 在台灣公司的會議室，向國外客戶介紹自己的機械工程工作。",
    "dialogue": [
      [
        "Client",
        "f",
        "Could you tell me about your role here?"
      ],
      [
        "Ben",
        "m",
        "I am a mechanical engineer on the design team."
      ],
      [
        "Client",
        "f",
        "How long have you worked at this company?"
      ],
      [
        "Ben",
        "m",
        "I have worked here for five years."
      ],
      [
        "Client",
        "f",
        "What are you responsible for on this project?"
      ],
      [
        "Ben",
        "m",
        "I design machine parts and check the drawings."
      ],
      [
        "Client",
        "f",
        "Do you also work with the production team?"
      ],
      [
        "Ben",
        "m",
        "Yes, we discuss assembly and test each prototype."
      ],
      [
        "Client",
        "f",
        "Who handles technical questions from our company?"
      ],
      [
        "Ben",
        "m",
        "I handle those questions and explain design changes."
      ],
      [
        "Client",
        "f",
        "That is helpful, so I can email you directly?"
      ],
      [
        "Ben",
        "m",
        "Yes, I will be your contact for this project."
      ]
    ],
    "contractions": [
      {
        "full": "I am a mechanical engineer on the design team.",
        "short": "I'm a mechanical engineer on the design team."
      },
      {
        "full": "I have worked here for five years.",
        "short": "I've worked here for five years."
      }
    ],
    "fixed": [
      {"en": "I handle those questions and explain design changes.", "zh": "我負責處理那些問題，並說明設計變更。", "note": "自我介紹時說明負責技術問題與設計變更"}
    ],
    "drills": [
      {
        "pattern": "I have worked here for ___.",
        "slots": [
          "two years",
          "five years",
          "ten years"
        ]
      },
      {
        "pattern": "I am responsible for ___.",
        "slots": [
          "machine design",
          "assembly tests",
          "technical questions"
        ]
      }
    ],
    "newWords": [
      [
        "role",
        "職務",
        0
      ],
      [
        "mechanical",
        "機械的",
        1
      ],
      [
        "design",
        "設計",
        1
      ],
      [
        "responsible",
        "負責的",
        4
      ],
      [
        "drawings",
        "圖面",
        5
      ],
      [
        "production",
        "生產",
        6
      ],
      [
        "assembly",
        "組裝",
        7
      ],
      [
        "prototype",
        "原型",
        7
      ]
    ],
    "speaking": [
      "我是設計團隊的機械工程師。",
      "我在這裡工作五年了。",
      "我設計機器零件，也檢查圖面。"
    ],
    "passage": {
      "en": "Ben is a mechanical engineer on the design team. He has worked at the company for five years. He designs machine parts and works with the production team. He also handles technical questions from this client.",
      "zh": "Ben 是設計團隊的機械工程師。他在這間公司工作五年了。他設計機器零件，也和生產團隊合作。他也負責處理這位客戶的技術問題。"
    }
  }),
  makeLesson({
    "day": 122,
    "phase": 4,
    "week": 18,
    "title": "簡單開會",
    "scene": "Ben 在台灣公司與國外客戶開會，討論測試結果與下一步。",
    "dialogue": [
      [
        "Client",
        "f",
        "Are we ready to start the discussion now?"
      ],
      [
        "Ben",
        "m",
        "Yes, we have two items on the agenda."
      ],
      [
        "Client",
        "f",
        "What are those two items for today?"
      ],
      [
        "Ben",
        "m",
        "First, the test results, then the next steps."
      ],
      [
        "Client",
        "f",
        "The results look good, except for the noise."
      ],
      [
        "Ben",
        "m",
        "What is your opinion of the noise level?"
      ],
      [
        "Client",
        "f",
        "It is louder than our target level."
      ],
      [
        "Ben",
        "m",
        "I agree, and we can test a different motor."
      ],
      [
        "Client",
        "f",
        "Can we set a deadline for that test?"
      ],
      [
        "Ben",
        "m",
        "We will finish it by Wednesday afternoon."
      ],
      [
        "Client",
        "f",
        "Please send a summary after this discussion."
      ],
      [
        "Ben",
        "m",
        "I will include the test plan and deadline."
      ]
    ],
    "contractions": [
      {
        "full": "I will include the test plan and deadline.",
        "short": "I'll include the test plan and deadline."
      },
      {
        "full": "We will finish it by Wednesday afternoon.",
        "short": "We'll finish it by Wednesday afternoon."
      }
    ],
    "fixed": [
      {"en": "What is your opinion of the noise level?", "zh": "您覺得噪音程度如何？", "note": "開會時詢問對方對噪音程度的看法"}
    ],
    "drills": [
      {
        "pattern": "We have ___ on the agenda.",
        "slots": [
          "two items",
          "three items",
          "one item"
        ]
      },
      {
        "pattern": "We will finish it by ___.",
        "slots": [
          "Wednesday afternoon",
          "Friday morning",
          "next Monday"
        ]
      }
    ],
    "newWords": [
      [
        "discussion",
        "討論",
        0
      ],
      [
        "items",
        "事項",
        1
      ],
      [
        "agenda",
        "議程",
        1
      ],
      [
        "results",
        "結果",
        3
      ],
      [
        "opinion",
        "意見；看法",
        5
      ],
      [
        "target",
        "目標",
        6
      ],
      [
        "deadline",
        "期限",
        8
      ],
      [
        "summary",
        "摘要",
        10
      ]
    ],
    "speaking": [
      "可以，我們今天有兩個討論事項。",
      "您覺得噪音程度如何？",
      "我們會在星期三下午前完成。"
    ],
    "passage": {
      "en": "Ben and the client discuss results and next steps. The noise is louder than their target level. Ben agrees to test a different motor by Wednesday afternoon. He will send a summary with the plan and deadline.",
      "zh": "Ben 和客戶討論測試結果與後續步驟。噪音比他們的目標音量大。Ben 同意在星期三下午前測試另一款馬達。他會寄出摘要，寫明計畫和期限。"
    }
  }),
  makeLesson({
    "day": 123,
    "phase": 4,
    "week": 18,
    "title": "約時間與改時間",
    "scene": "Ben 在台灣公司聯絡國外客戶，將原訂會議改到星期四並寄出邀請。",
    "dialogue": [
      [
        "Client",
        "f",
        "Are you free for a call next Tuesday?"
      ],
      [
        "Ben",
        "m",
        "I have an appointment that day, unfortunately."
      ],
      [
        "Client",
        "f",
        "Would Thursday morning fit your schedule better?"
      ],
      [
        "Ben",
        "m",
        "Yes, I am free from ten to eleven."
      ],
      [
        "Client",
        "f",
        "Can we reschedule our call for Thursday at ten?"
      ],
      [
        "Ben",
        "m",
        "Yes, that time is convenient for our team."
      ],
      [
        "Client",
        "f",
        "Which time zone is that, just to clarify?"
      ],
      [
        "Ben",
        "m",
        "Taiwan time, so please check your local time."
      ],
      [
        "Client",
        "f",
        "Will you send an invitation with the link?"
      ],
      [
        "Ben",
        "m",
        "I will email the invitation after this call."
      ],
      [
        "Client",
        "f",
        "Please add a reminder for the new time."
      ],
      [
        "Ben",
        "m",
        "Certainly, I will add one for Thursday morning."
      ]
    ],
    "contractions": [
      {
        "full": "Yes, I am free from ten to eleven.",
        "short": "Yes, I'm free from ten to eleven."
      },
      {
        "full": "I will email the invitation after this call.",
        "short": "I'll email the invitation after this call."
      }
    ],
    "fixed": [
      {"en": "I will email the invitation after this call.", "zh": "我會在這通電話結束後寄出邀請。", "note": "約好通話時間後告知會寄出邀請"}
    ],
    "drills": [
      {
        "pattern": "Can we reschedule our call for ___?",
        "slots": [
          "Thursday at ten",
          "Friday at two",
          "next Monday morning"
        ]
      },
      {
        "pattern": "I am free from ___.",
        "slots": [
          "ten to eleven",
          "two to three",
          "nine to ten"
        ]
      }
    ],
    "newWords": [
      [
        "appointment",
        "約定；預約",
        1
      ],
      [
        "unfortunately",
        "很可惜",
        1
      ],
      [
        "schedule",
        "行程",
        2
      ],
      [
        "reschedule",
        "改期",
        4
      ],
      [
        "convenient",
        "方便的",
        5
      ],
      [
        "clarify",
        "釐清；確認",
        6
      ],
      [
        "invitation",
        "邀請",
        8
      ],
      [
        "reminder",
        "提醒",
        10
      ]
    ],
    "speaking": [
      "很可惜，我那天已經有約了。",
      "是，我十點到十一點有空。",
      "我會在這通電話結束後寄出邀請。"
    ],
    "passage": {
      "en": "The client first suggests a call next Tuesday. Ben has an appointment, so they choose Thursday instead. They agree on ten in the morning, Taiwan time. Ben will email an invitation and add a reminder.",
      "zh": "客戶先提議下星期二通話。Ben 已經有約，所以改選星期四。他們約好台灣時間早上十點。Ben 會寄出邀請並設定提醒。"
    }
  }),
  makeLesson({
    "day": 124,
    "phase": 4,
    "week": 18,
    "title": "請人幫忙",
    "scene": "Ben 在台灣公司請國外客戶協助檢查檔案，確認尺寸並約定回覆時間。",
    "dialogue": [
      [
        "Client",
        "f",
        "You mentioned a file in your email."
      ],
      [
        "Ben",
        "m",
        "Could you review the attachment for me, please?"
      ],
      [
        "Client",
        "f",
        "Of course, which details need my attention?"
      ],
      [
        "Ben",
        "m",
        "Please check the dimensions and the material list."
      ],
      [
        "Client",
        "f",
        "Do you need comments on the whole document?"
      ],
      [
        "Ben",
        "m",
        "No, just mark any errors on page two."
      ],
      [
        "Client",
        "f",
        "When do you need my feedback on this?"
      ],
      [
        "Ben",
        "m",
        "I would like it by tomorrow afternoon."
      ],
      [
        "Client",
        "f",
        "I can review it before lunch tomorrow."
      ],
      [
        "Ben",
        "m",
        "Thank you, your feedback will help us finish."
      ],
      [
        "Client",
        "f",
        "I will reply to your email with comments."
      ],
      [
        "Ben",
        "m",
        "I appreciate your help with this document."
      ]
    ],
    "contractions": [
      {
        "full": "I would like it by tomorrow afternoon.",
        "short": "I'd like it by tomorrow afternoon."
      },
      {
        "full": "I will reply to your email with comments.",
        "short": "I'll reply to your email with comments."
      }
    ],
    "fixed": [
      {"en": "Could you review the attachment for me, please?", "zh": "可以麻煩您幫我看附件嗎？", "note": "請對方協助檢查電子郵件附件"}
    ],
    "drills": [
      {
        "pattern": "Could you review ___ for me, please?",
        "slots": [
          "the attachment",
          "this document",
          "the material list"
        ]
      },
      {
        "pattern": "I would like it by ___.",
        "slots": [
          "tomorrow afternoon",
          "Friday morning",
          "noon tomorrow"
        ]
      }
    ],
    "newWords": [
      [
        "review",
        "檢查；審閱",
        1
      ],
      [
        "attachment",
        "附件",
        1
      ],
      [
        "details",
        "細節",
        2
      ],
      [
        "dimensions",
        "尺寸",
        3
      ],
      [
        "material",
        "材料",
        3
      ],
      [
        "document",
        "文件",
        4
      ],
      [
        "errors",
        "錯誤",
        5
      ],
      [
        "feedback",
        "回饋；意見",
        6
      ]
    ],
    "speaking": [
      "可以麻煩您幫我看附件嗎？",
      "請檢查尺寸和材料清單。",
      "感謝您協助處理這份文件。"
    ],
    "passage": {
      "en": "Ben asks the client to review an attachment. She will check the dimensions and the material list. Ben needs her feedback by tomorrow afternoon. She can review it before lunch and email her comments.",
      "zh": "Ben 請客戶協助檢查附件。她會檢查尺寸和材料清單。Ben 需要在明天下午前收到回饋。她可以在午餐前看完並寄送意見。"
    }
  }),
  makeLesson({
    "day": 125,
    "phase": 4,
    "week": 18,
    "title": "確認交期",
    "scene": "Ben 在台灣公司回覆國外客戶的交期詢問，說明延後出貨並確認到貨安排。",
    "dialogue": [
      [
        "Client",
        "f",
        "When will our order ship from Taiwan?"
      ],
      [
        "Ben",
        "m",
        "The shipment will leave on Friday, not Wednesday."
      ],
      [
        "Client",
        "f",
        "So the dispatch date is two days later?"
      ],
      [
        "Ben",
        "m",
        "Yes, we need extra time for inspection."
      ],
      [
        "Client",
        "f",
        "Will delivery still be on time next week?"
      ],
      [
        "Ben",
        "m",
        "Yes, express shipping will keep the original arrival date."
      ],
      [
        "Client",
        "f",
        "Can you guarantee arrival by next Friday?"
      ],
      [
        "Ben",
        "m",
        "I will check with the carrier before I promise."
      ],
      [
        "Client",
        "f",
        "Please send written confirmation after you check."
      ],
      [
        "Ben",
        "m",
        "I will email you the confirmed dates today."
      ],
      [
        "Client",
        "f",
        "Please include the tracking number when it ships."
      ],
      [
        "Ben",
        "m",
        "Of course, I will send that number too."
      ]
    ],
    "contractions": [
      {
        "full": "I will check with the carrier before I promise.",
        "short": "I'll check with the carrier before I promise."
      },
      {
        "full": "I will email you the confirmed dates today.",
        "short": "I'll email you the confirmed dates today."
      }
    ],
    "fixed": [
      {"en": "I will check with the carrier before I promise.", "zh": "我會先和貨運公司確認再承諾。", "note": "回覆交期時說明會先向貨運公司確認"}
    ],
    "drills": [
      {
        "pattern": "The shipment will leave on ___.",
        "slots": [
          "Friday",
          "Monday",
          "Thursday"
        ]
      },
      {
        "pattern": "Please send written confirmation ___.",
        "slots": [
          "today",
          "after you check",
          "before Friday"
        ]
      }
    ],
    "newWords": [
      ["shipment", "這批貨；貨件", 1],
      ["dispatch", "出貨", 2],
      ["inspection", "檢驗", 3],
      ["delivery", "到貨；交貨", 4],
      ["express", "快遞的", 5],
      ["carrier", "貨運公司", 7],
      ["guarantee", "保證", 6],
      ["tracking", "追蹤", 10]
    ],
    "speaking": [
      "我會先和貨運公司確認再承諾。",
      "我今天會寄電子郵件告知您確認好的日期。",
      "當然，我也會寄出那個號碼。"
    ],
    "passage": {
      "en": "The shipment will leave Taiwan two days later than planned. Ben says express shipping will keep the original arrival date. He will check with the carrier before guaranteeing arrival. He will then email confirmed dates and later send tracking information.",
      "zh": "這批貨會比原訂時間晚兩天從台灣出貨。Ben 說快遞運送可以維持原定到貨日期。他會先和貨運公司確認，再保證到貨時間。他之後會寄出確認好的日期，出貨後再提供追蹤資訊。"
    }
  }),
  makeLesson({
    "day": 126,
    "phase": 4,
    "week": 18,
    "title": "總複習考：旅行與職場",
    "scene": "Ben 回到台灣後，Teacher 請他完成機場、交通、購物、飯店、餐廳與職場的六項口說任務。",
    "dialogue": [
      [
        "Teacher",
        "f",
        "Ask airport staff where to check in."
      ],
      [
        "Ben",
        "m",
        "Where can I check in for my flight?"
      ],
      [
        "Teacher",
        "f",
        "Tell a taxi driver your hotel destination."
      ],
      [
        "Ben",
        "m",
        "Please take us to the hotel near City Hall."
      ],
      [
        "Teacher",
        "f",
        "Ask a shop assistant about a larger shirt."
      ],
      [
        "Ben",
        "m",
        "Do you have this shirt in a larger size?"
      ],
      [
        "Teacher",
        "f",
        "Tell hotel staff you need another room key."
      ],
      [
        "Ben",
        "m",
        "I would like another key for our room."
      ],
      [
        "Teacher",
        "f",
        "Tell a server you cannot eat peanuts."
      ],
      [
        "Ben",
        "m",
        "I cannot eat peanuts because of my allergy."
      ],
      [
        "Teacher",
        "f",
        "Promise a client an email with confirmed dates."
      ],
      [
        "Ben",
        "m",
        "I will email you the confirmed dates today."
      ]
    ],
    "contractions": [
      {
        "full": "I would like another key for our room.",
        "short": "I'd like another key for our room."
      },
      {
        "full": "I will email you the confirmed dates today.",
        "short": "I'll email you the confirmed dates today."
      }
    ],
    "fixed": [
      {"en": "I will email you the confirmed dates today.", "zh": "我今天會寄電子郵件告知您確認好的日期。", "note": "總複習時練習承諾寄出確認好的日期"}
    ],
    "drills": [
      {
        "pattern": "Do you have this shirt in a ___ size?",
        "slots": [
          "larger",
          "smaller",
          "medium"
        ]
      },
      {
        "pattern": "I will email you ___ today.",
        "slots": [
          "the confirmed dates",
          "the test results",
          "the meeting invitation"
        ]
      }
    ],
    "newWords": [],
    "speaking": [
      "我要在哪裡辦理班機報到？",
      "我想要另一張我們房間的房卡。",
      "我今天會寄電子郵件告知您確認好的日期。"
    ],
    "passage": {
      "en": "Ben practices airport, taxi, and shopping conversations. He asks hotel staff for another room key. He tells a server he cannot eat peanuts. He also promises a client an email with confirmed dates.",
      "zh": "Ben 練習機場、計程車與購物對話。他向飯店人員要求另一張房卡。他告訴服務人員自己不能吃花生。他也向客戶承諾會寄電子郵件告知確認好的日期。"
    }
  })
);
