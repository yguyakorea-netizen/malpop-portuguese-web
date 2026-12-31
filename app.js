/* MalPop Portuguese v2.0 — app logic (16,000 items · 7,000 vocab in 13 lazy chunks + 4,300 patterns + 3,485 survival + 400 BR vs PT)
   Pure vanilla JS. No external requests, no CDN (Web Speech API only).
   Data files: data-pron.js (45) · data-vocab.js (500 base + 13 × 500 lazy chunks = 7,000 · 43 categories) · data-vibe.js (100) · data-rizz.js (200) ·
   data-patterns.js (300 base) + data-patterns-ext.js lazy (+3,000) + data-patterns-ext2.js lazy (+1,000 → 4,300) · data-survival.js (1,485 · 11 situations + Klook banner) + data-survival-2.js lazy (1,000 · 10 more) + data-survival-3.js lazy (1,000 · 8 more → 3,485 total · 29 situations) ·
   data-regional.js (400 · Brazil (BR) vs Portugal (PT)) · data-textbook.js (270) · data-connectors-100.js lazy (200 glue words) ·
   TTS: v2.7 MP3-first — 354 free-sample clips (audio/sample/*.mp3 · 24 kHz mono 48 kbps · loudnorm −16 LUFS · Sulafat) · 154 first-exposure Sounds/Vocab/Survival/Patterns/Vibe/Rizz/Regional/Textbook/Glue cards + 200 core-200 (2026-12-30 · Sulafat: Survival 29 situations × 3–4 front SAMPLE phrases (sv-*-03..06 · svx-*-003..005 · svy-*-001..004) · Patterns #05–#21 beginner/travel · #05–#20 polite = 50 patterns / 100 examples) (playbackRate 1.0x / 0.8x / 0.75x) → Web Speech API fallback (pt-BR / pt-PT smart voice picker + 10 UI-locale voices for hands-free meanings). */
(function () {
  'use strict';

  /* ═══════════════ i18n — 10 learner UI languages: en · ko · ja · zh · es · th · fr · de · id · pt ═══════════════ */
  var I18N = {
    "en": {"wpText": "pt.malpop.com · v2.0", "langAria": "Learner language", "searchBtn": "Search", "searchAria": "Search all tabs", "streakOne": "🔥 Day 1 streak", "streakMany": "🔥 {n}-day streak", "heroTitle": "Speak real Brazilian Portuguese,<br>one pop at a time.", "heroSub": "{pron} sounds · {voc} vocab · {vb} vibe · {rz} rizz · {pat} patterns · {surv} survival · {rg} Brazil vs Portugal · {tb} textbook vs real · {gw} glue words", "phonTitle": "Easy Phonetic", "phonSample": "« oh-LAH » style", "phonAria": "Easy Phonetic", "tabPron": "🔤 Sounds ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Patterns ({pat})", "tabSurvival": "🧳 Survival ({surv})", "tabRegional": "🇧🇷 BR vs PT ({rg})", "tabTextbook": "📚 Textbook vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 LV", "tabAria": "Modes", "pronTitle": "Pronunciation, nasal vowels & nh/lh/rr — {pron} sounds", "pronSub": "Nasal vowels (ã · õ · ão) · open & closed vowels · nh · lh · ç · r/rr · stress & accent marks · Brazil vs Portugal sounds — with 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "All · {n}", "pronIpa": "IPA", "pronSay": "Say it", "pronTip": "How to make the sound", "pronEx": "Example sentences", "pronPick": "Tap a sound tile to hear it.", "pronFoot": "Tip: don't try to say every word perfectly — link the words together like a native. Tap any tile to hear it at 1.0x or 0.8x, or loop it 3 times.", "pronG": "Sound group", "vocTitle": "Vocab — {voc} essential words", "vocSub": "{voc} high-frequency words in 43 categories. Tap 🔊 to hear the word, then the example at 1.0x or 0.8x. ⭐ saves for later.", "vocSearch": "Search Portuguese or your language…", "vocAll": "All · {n}", "vocSaved": "⭐ Saved · {n}", "vocCount": "{n} words", "vocCountOne": "1 word", "vocExLabel": "EXAMPLE", "vocEmptySearch": "No words match your search. Try another word.", "vocEmptySaved": "No saved words yet — tap ⭐ on any word to keep it here.", "vocEmptyCat": "No words in this category yet.", "metaHint": "{s} SAMPLE · {p} PRO · tap 🔊 to hear it", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIP", "noteTag": "NOTE", "vibeTag": "VIBE", "listen": "Listen 1.0x", "slow": "Slow 0.8x", "survLock": "🔒 Unlock with MalPop Pro", "survSavedOn": "Saved to your list ⭐", "survSavedOff": "Removed from saved", "survMore": "Show more · {n} left", "starAria": "Save", "starAriaOn": "Remove from saved", "catAllDesc": "Every category in one list — filter by situation or search in your language.", "catSavedDesc": "Your starred items stay on this device (localStorage).", "vibeTitle": "Vibe Slider — {vb} temperature trios", "vibeSub": "One situation at three temperatures: casual → polite → formal. Drag the slider and hear the difference.", "vibeSegAria": "Vibe section", "vibeSegSlider": "🌡️ Slider · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} situations", "vibeCountOne": "1 situation", "vibeEmpty": "No situations in this category yet.", "vibeLvCasual": "Lv 1 · Casual", "vibeLvPolite": "Lv 2 · Polite", "vibeLvFormal": "Lv 3 · Formal", "vibeLvCasualSub": "friends · relaxed", "vibeLvPoliteSub": "polite · everyday", "vibeLvFormalSub": "formal · business", "vibeSliderAria": "Temperature: casual, polite or formal", "rizzTitle": "💘 Compliments & Openers — {rz} lines", "rizzSub": "Wholesome compliments and openers in 3 vibes: cute · smooth · classy. Each card tells you when to use it.", "rizzAll": "All · {n}", "rizzSaved": "⭐ Saved · {n}", "rizzCount": "{n} lines", "rizzCountOne": "1 line", "rizzTip": "WHEN TO USE", "rizzEmpty": "No lines in this vibe yet.", "vibeLabBtn": "🌡️ Vibe Lab Quiz", "patTitle": "Core Patterns — {pat} formulas", "patSub": "Beginner {patB} · Travel/Daily {patT} · Polite/Business {patE}. Swap the slots and speak — every pattern comes with two plug-and-play examples.", "patPillAll": "All · {n}", "patSearch": "Search patterns or examples…", "patCount": "{n} patterns", "patCountOne": "1 pattern", "patSlotTag": "SLOT", "patNuanceTag": "NUANCE", "patAllDesc": "All three levels in one list — filter by level, or search in Portuguese or your language.", "patEmptySearch": "No patterns match your search. Try another word.", "survTitle": "Travel Survival — {surv} phrases", "survSub": "{surv} phrases in 29 real-life situations — airport, immigration, hotel, restaurant, taxi, café, shopping, hospital, emergency, transport, phone, bank, sightseeing, car rental, lost & found, long stay, nightlife, post office, tickets, salon, gym, Pix & bank desk, bus & metro, grocery store, hotel stay, pet & vet, school & parents, government & papers, eating out. Tap 🔊 to listen, 🐢 for slow, ⭐ to save.", "survAll": "All · {n}", "survSaved": "⭐ Saved · {n}", "survSearch": "Search Portuguese or your language…", "survClear": "Clear search", "survCount": "{n} phrases", "survCountOne": "1 phrase", "survEmptySearch": "No phrases match your search. Try another word.", "survEmptySaved": "No saved phrases yet — tap ⭐ on any phrase to keep it here.", "survEmptyCat": "No phrases in this category yet.", "dialTitle": "Brazil (BR) vs Portugal (PT) — {rg} comparisons", "dialSub": "Brazilian Portuguese (PT-BR) vs European Portuguese (PT-PT). Same meaning, different words — and sounds.", "dialAll": "All · {n}", "dialMeaning": "What it means", "dialEmpty": "No comparisons in this region yet.", "dialUs": "Brazilian Portuguese", "textbookTitle": "Textbook vs Real Portuguese — {tb} cards", "textbookSub": "What the textbook teaches… and what native speakers actually say. Original lines only.", "textbookTextbook": "Textbook", "textbookReal": "Real life", "quizTitle": "5-Level Survival Quiz", "quizSub": "Five levels, 8 questions each: vocab → café & shopping → travel & hotel → Brazil vs Portugal → textbook vs real. Instant feedback and a shareable result card.", "quizLvBadge": "LV {n}", "quizLv1Name": "Vocabulary", "quizLv2Name": "Café & Shopping", "quizLv3Name": "Travel & Hotels", "quizLv4Name": "Brazil vs Portugal", "quizLv5Name": "Textbook vs Real", "quizLv1Desc": "8 questions · what does this word mean?", "quizLv2Desc": "8 questions · order, pay and shop", "quizLv3Desc": "8 questions · airports, hotels and app rides", "quizLv4Desc": "8 questions · what would a Portuguese or a Brazilian speaker say?", "quizLv5Desc": "8 questions · what would a native really say?", "quizStart": "Start", "quizBest": "Best {s}/{n}", "quizNoBest": "Not played yet", "quizBack": "Back to levels", "quizQof": "{i} / {n}", "quizScore": "Score {s}", "quizPromptMeaning": "What does this mean?", "quizPromptPhrase": "Which phrase do you use here?", "quizPromptWord": "Which word means “{m}”?", "quizPromptRegional": "How would a {r} speaker say this?", "quizPromptTextbook": "What would a native speaker really say?", "quizCorrect": "Correct! 🎉", "quizWrong": "Not quite — the answer is highlighted.", "quizNext": "Next →", "quizSeeResult": "See result →", "quizResultTitle": "Level complete!", "quizResultScore": "{s} / {n} correct", "quizResultPerfect": "Flawless! You speak like a local.", "quizResultGreat": "Great — your Portuguese is really growing.", "quizResultGood": "Nice work — review the SAMPLE cards and try again.", "quizResultTry": "Good start — browse the tab and come back stronger.", "quizShare": "Share result", "quizShareCopied": "Copied to clipboard!", "quizPlayAgain": "Play again", "quizNextLevel": "Next level →", "quizAllLevels": "← All levels", "quizShareTitle": "MalPop Portuguese — Survival Quiz", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Perfect Score", "quizRankGreat": "Almost Perfect", "quizRankGood": "Travel Ready", "quizRankLow": "Rookie Explorer", "proTitle": "MalPop Pro", "proSub": "Unlock every PRO word, phrase, pattern, regional card, textbook-vs-real card, vibe set and rizz line.", "priceMonthly": "Monthly", "priceMonthlySub": "Cancel anytime", "priceYearly": "Yearly", "priceYearlySub": "7-day trial at launch · $4.17/mo", "saveBadge": "SAVE 40%", "priceLifetime": "Launch Lifetime", "priceLifetimeSub": "Launch price · keep forever", "perMo": "/mo", "perYr": "/yr", "once": "once", "proCta": "Pro opens at Google Play launch", "proFine": "This web preview is open to browse. Pro unlocks with Google Play billing when the app launches.", "proNoteGeneric": "PRO items unlock with MalPop Pro at launch. Everything marked SAMPLE is yours to explore now.", "qaUnlock": "QA preview: unlock everything on this device", "qaLock": "QA preview: lock again", "proUnlockedToast": "Pro preview is on — every PRO item is unlocked.", "proLockedToast": "Pro preview off — SAMPLE limits restored.", "soonToast": "Pro opens at launch — enjoy the SAMPLE items for now.", "close": "Close", "footTerms": "Terms: educational preview. SAMPLE items are open to browse; PRO items unlock with MalPop Pro. All phrases are original content, not copied from textbooks, shows or any publisher.", "footPrivacy": "Privacy Policy", "footContact": "Contact", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Portuguese v2.0", "ttsUnsupported": "Speech is not available on this browser — read the phonetic guide aloud instead.", "ttsNoVoice": "🔈 No voice for this language on this device yet — using the default. Add voices in your device's text-to-speech settings.", "loop3": "🔁 3x", "loop3Aria": "Play 3 times: 1.0x, 0.8x, 1.0x", "loopStopAria": "Stop repeat", "gsearchTitle": "🔍 Search everything", "gsearchPh": "Search Portuguese or your language…", "gsearchHint": "{n} matches across all tabs", "gsearchEmpty": "No matches — try another word.", "gsearchStart": "Search all {all} items across every tab — type a word in Portuguese or your language.", "gsearchGo": "Open tab", "gsPron": "🔤 Sounds", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Patterns", "gsSurvival": "🧳 Survival", "gsRegional": "🌍 Brazil vs Portugal", "gsTextbook": "📚 Textbook vs Real", "srcPron": "Sounds", "srcVocab": "Vocab", "srcSurvival": "Survival", "srcPatterns": "Patterns", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Brazil vs Portugal", "srcTextbook": "Textbook vs Real", "srcQuiz": "Quiz", "proNoteVocab": "PRO words ({vocP} of {voc}) unlock with MalPop Pro. {vocS} SAMPLE words are open now.", "proNoteVibe": "PRO vibe sets ({vbP} of {vb}) unlock with MalPop Pro. {vbS} SAMPLE sets — the first in every category — are open now.", "proNoteRizz": "PRO rizz lines ({rzP} of {rz}) open with MalPop Pro. The {rzS} SAMPLE lines (2 per group) are open right now.", "proNotePatterns": "PRO patterns ({patP} of {pat}) unlock with MalPop Pro. {patS} SAMPLE patterns are open now.", "proNoteSurvival": "PRO phrases ({survP} of {surv}) unlock with MalPop Pro. {survS} SAMPLE phrases — 5–6 in every category — are open now.", "proNoteRegional": "PRO regional cards ({rgP} of {rg}) unlock with MalPop Pro. The {rgS} SAMPLE cards — 6 in every region — are open now.", "proNoteTextbook": "PRO textbook-vs-real cards ({tbP} of {tb}) unlock with MalPop Pro. {tbS} SAMPLE cards are open now.", "proF8t": "Vocabulary · Patterns · Survival · Regional · Textbook vs Real — every PRO card", "proF8s": "SAMPLE items are open now", "emgTitle": "Emergency numbers — tap to call", "emg911": "US · Police · Fire · Ambulance", "emg999": "UK · Emergency (Police · Fire · Ambulance)", "emg112": "Portugal & Europe (112)", "emgNote": "Tap to call from your phone. If you are in danger right now, call the local emergency number first.", "ewTitle": "9:16 travel emergency wallpaper", "ewSub": "Lock-screen size (1080×1920) with the emergency numbers, your allergies and your hotel address — saved as a PNG.", "ewPeanut": "No peanuts", "ewPork": "No pork", "ewShellfish": "No shellfish", "ewMild": "Mild · not spicy", "ewVeg": "Vegetarian", "ewPlacePh": "Hotel or address (optional)", "ewGen": "Generate wallpaper · save PNG", "ewPreviewAlt": "Emergency wallpaper preview", "ewSavedToast": "Emergency wallpaper PNG saved.", "ewDownload": "Download PNG", "ewShare": "Share", "ewShareTitle": "Share travel emergency wallpaper", "pronCount": "{n} sounds", "pronCountOne": "1 sound", "questAria": "Daily 3-minute quest", "questTitle": "🔥 Daily 3-Min Quest", "questProgress": "{n} / 3 done", "questListen": "Listen 3 times", "questSave": "Save 1 bookmark", "questQuiz": "Finish 1 quiz", "questDoneMsg": "🎉 Malpopi: today's 3-minute course is done! See you tomorrow.", "questStreak": "🔥 {n}-day streak", "questStreakZero": "🔥 Start today", "questFreezeTitle": "Weekly flame freeze — refills every Monday, used automatically if you miss a day", "questWeekAria": "This week's flame calendar", "questDays": "Mon,Tue,Wed,Thu,Fri,Sat,Sun", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Review", "questSrsDue": "Due today: {n}", "questNoDue": "Nothing due today", "srsKicker": "🔁 REVIEW NOTEBOOK · 1 · 3 · 7 · 14 DAYS", "srsTitle": "Meet it again", "srsSub": "Cards you miss or save come back on the right day — 1, 3, 7 and 14 days later.", "srsEmptyTitle": "No cards to review yet", "srsEmptyBody": "Tap ＋ Review on a card or miss a quiz question and it lands here automatically.", "srsDue": "Due today: {n}", "srsTotal": "{n} in your notebook", "srsProgress": "{i} / {n}", "srsShow": "Show meaning", "srsGood": "I remembered ✓", "srsForgot": "Still fuzzy ✗", "srsNext": "Next review in {n} days", "srsWrongNote": "It's okay — see you again tomorrow.", "srsDoneTitle": "Review complete!", "srsDoneBody": "You reviewed {n} cards today.", "srsClose": "Done", "srsMore": "Review more", "srsLimit": "Today's {n} reviews are done — Pro is unlimited.", "srsAdd": "＋ Review", "srsAdded": "✓ Review", "srsAddAria": "Add to Review Notebook", "srsToast": "Added to your Review Notebook — first review in 1 day.", "srsAlready": "Already in your Review Notebook.", "srsStep": "Step {b}/4 · next in {d} days", "srsFront": "Try to recall the meaning", "proNoteSrs": "Review Notebook: try 10 cards a day — Pro is unlimited.", "proF9t": "Review Notebook (1 · 3 · 7 · 14 days) — unlimited", "proF9s": "10 reviews a day to try · Pro unlimited", "tqLaunch": "🌡️ Vibe Lab Quiz", "tqKicker": "🌡️ VIBE LAB · TEMPERATURE QUIZ", "tqTitle": "Which temperature is right?", "tqSub": "Read the situation, pick the right Portuguese — misses go straight to your Review Notebook.", "tqQTemp": "What temperature is this line?", "tqQPick": "Pick the Portuguese line that fits this temperature", "tqSituation": "Situation", "tqCorrect": "Correct!", "tqWrong": "Not quite — the answer is highlighted.", "tqWhy": "👃 Vibe note", "tqCompare": "Compare the three temperatures", "tqSaveSet": "⭐ Save this set", "tqSavedSet": "✓ Saved to review", "tqNext": "Next →", "tqSeeResult": "See result", "tqDoneTitle": "Vibe Lab complete!", "tqDoneScore": "{s} of {n} correct", "tqDoneBest": "Today's best: {n} / 5", "tqPractice": "5 more questions (Pro)", "tqClose": "Done", "tqDaily": "Today: {n} / 5 answered · Pro unlimited", "tqLimitTitle": "You've finished today's 5 questions", "tqLimitBody": "Pro lets you practise unlimited on all {vb} situations.", "tqWrongAdded": "Added to your Review Notebook.", "tqSayIn": "How would you say it {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Saved to your Review Notebook.", "proNoteToneQuiz": "Vibe Lab: 5 questions a day to try — Pro is unlimited across all {vb} sets.", "proF10t": "Vibe Lab Quiz — unlimited", "proF10s": "5 questions a day · {vb} situations · Pro unlimited", "micAria": "Voice search", "micStopAria": "Stop the mic", "micHint": "🎙️ Tap the mic and say a word", "micListening": "Listening…", "micUnsupported": "Voice search is not supported on this browser — type your search instead.", "micDenied": "Microphone access was blocked — allow the mic or type your search.", "micError": "Couldn’t hear that — please try again or type your search.", "micNoSpeech": "Didn't catch that — try again.", "micResultToast": "Voice search: “{q}”", "handsfreeBtn": "🎧 Handsfree listening", "handsfreeStop": "Stop handsfree", "handsfreeNow": "Now playing · {i}/{n}", "handsfreeNextAria": "Next line", "handsfreeCloseAria": "Close player", "handsfreeDone": "Handsfree done! Nice work.", "handsfreeEmpty": "No lines to listen to in this list.", "handsfreeTrialToast": "You've heard the 3-line handsfree taste — Pro is unlimited.", "proNoteMic": "🎙️ Voice search is a MalPop Pro feature. Unlock it with MalPop Pro at launch.", "proNoteHandsfree": "🎧 Handsfree listening is unlimited with Pro — without Pro, a 3-line taste opens the Pro note.", "klookTitle": "🎟️ Travel tickets & tours · Klook", "klookSub": "Airport transfers, train & bus tickets, attraction tickets, day tours and eSIM — book ahead on Klook.", "klookBtn": "🎟️ Book on Klook ↗", "klookNote": "Affiliate link: we may earn a small commission at no extra cost to you.", "vocLoading": "Loading words…", "tabBusiness": "💼 Business ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Glue Words ({gw})", "bizTitle": "Business Portuguese — {bz} lines", "bizSub": "Email & messages, meetings & presentations, scheduling & requests, negotiation & titles — 5 categories × 28. Listen, save and review.", "bizTipTag": "How to use it", "proNoteBusiness": "PRO business lines ({bzP} of {bz}) open with MalPop Pro. The {bzS} SAMPLE lines (4 per category) are open right now.", "humTitle": "Humor & Hidden Meaning — {hm}", "humSub": "What they say vs what they really mean — soft no, understatement, irony, banter, idioms and social subtext, with a nunchi tip.", "humSaid": "What they say", "humLiteral": "Literal", "humReal": "Real meaning", "humNunchi": "Nunchi tip", "proNoteHumor": "PRO humor cards ({hmP} of {hm}) open with MalPop Pro. The {hmS} SAMPLE cards (5 per category) are open right now.", "litTitle": "Literal → Natural — {lt} pairs", "litSub": "❌ literal or textbook Portuguese → ✅ the natural Portuguese natives actually use, with a one-line reason.", "litWrong": "Literal (awkward)", "litRight": "Natural Portuguese", "litWhy": "Why", "litCount": "{n} pairs", "litCountOne": "1 pair", "proNoteLiteral": "PRO natural pairs ({ltP} of {lt}) open with MalPop Pro. The {ltS} SAMPLE pairs (4 per category) are open right now.", "connTitle": "Glue Words — {gw} pack", "connSub": "mas · né · tá · tipo · então · valeu · nossa · ônibus ↔ autocarro… {gw} sentence glue words with a beginner one-line meaning and one example.", "connGuideTitle": "🔗 What are glue words?", "connGuideBody": "They're the « glue » words that join sentences together. Learn just one and your speech sounds far more natural.", "connEasy": "Easy meaning", "connExample": "Example", "gwCount": "{n} words", "gwCountOne": "1 word", "proNoteConnectors": "PRO glue words ({gwP} of {gw}) open with MalPop Pro. The {gwS} SAMPLE words (3 per category) are open right now.", "gsBusiness": "💼 Business", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Natural", "gsConnectors": "🔗 Glue Words", "srcBusiness": "Business", "srcHumor": "Humor", "srcLiteral": "Natural", "srcConnectors": "Glue Words", "emg190": "Police (190)", "emg192": "Ambulance (192)", "emg193": "Fire (193)", "dialBr": "Brazil (PT-BR)", "dialPt": "Portugal (PT-PT)"},
    "ko": {"wpText": "pt.malpop.com · v2.0", "langAria": "학습자 언어", "searchBtn": "검색", "searchAria": "전체 탭 검색", "streakOne": "🔥 1일 연속", "streakMany": "🔥 {n}일 연속", "heroTitle": "진짜 브라질 포르투갈어로 말해요,<br>한 번에 한 팝씩.", "heroSub": "{pron} 발음 · {voc} 단어 · {vb} 바이브 · {rz} 리즈 · {pat} 패턴 · {surv} 생존 · {rg} 브라질 vs 포르투갈 · {tb} 교과서 vs 현실 · {gw} 연결어", "phonTitle": "이지 포네틱", "phonSample": "« oh-LAH » 스타일", "phonAria": "이지 포네틱", "tabPron": "🔤 발음 ({pron})", "tabVocab": "📚 단어 ({voc})", "tabVibe": "🌡️ 바이브 ({vb})", "tabPatterns": "🧩 패턴 ({pat})", "tabSurvival": "🧳 생존 ({surv})", "tabRegional": "🇧🇷 브라질 vs 포르투갈 ({rg})", "tabTextbook": "📚 교과서 vs 현실 ({tb})", "tabQuiz": "🎮 퀴즈 · 5단계", "tabAria": "모드", "pronTitle": "발음, 비음 모음 및 nh/lh/rr — {pron} 소리", "pronSub": "비음 모음(ã · õ · ão) · 개방 및 폐쇄 모음 · nh · lh · ç · r/rr · 강세 및 악센트 표시 · 브라질 대 포르투갈 소리 — 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "전체 · {n}", "pronIpa": "IPA", "pronSay": "이렇게 발음", "pronTip": "소리 내는 법", "pronEx": "예문", "pronPick": "소리 타일을 눌러 들어 보세요.", "pronFoot": "팁: 모든 단어를 완벽하게 발음하려 하지 말고 원어민처럼 이어서 말해 보세요. 타일을 누르면 1.0x/0.8x로 듣고, 3회 반복도 할 수 있어요.", "pronG": "소리 그룹", "vocTitle": "Vocab — {voc} 필수 단어", "vocSub": "43개 카테고리의 {voc} 빈도가 높은 단어입니다. 🔊을 탭하여 단어를 듣고 예를 1.0x 또는 0.8x로 들어보세요. ⭐ 나중을 위해 저장합니다.", "vocSearch": "포르투갈어 또는 귀하의 언어를 검색하세요…", "vocAll": "전체 · {n}", "vocSaved": "⭐ 저장됨 · {n}", "vocCount": "{n}개 단어", "vocCountOne": "1개 단어", "vocExLabel": "예문", "vocEmptySearch": "검색과 맞는 단어가 없어요. 다른 단어로 해 보세요.", "vocEmptySaved": "저장한 단어가 아직 없어요 — 단어의 ⭐를 누르면 여기 모여요.", "vocEmptyCat": "이 카테고리에는 아직 단어가 없어요.", "metaHint": "{s} SAMPLE · {p} PRO · 🔊 눌러 듣기", "sample": "SAMPLE", "pro": "PRO", "tipTag": "팁", "noteTag": "노트", "vibeTag": "바이브", "listen": "듣기 1.0x", "slow": "천천히 0.8x", "survLock": "🔒 MalPop Pro로 열기", "survSavedOn": "내 목록에 저장 ⭐", "survSavedOff": "저장을 취소했어요", "survMore": "더 보기 · {n}개 남음", "starAria": "저장", "starAriaOn": "저장 취소", "catAllDesc": "모든 카테고리를 한 목록에 — 상황으로 걸러 보거나 내 언어로 검색하세요.", "catSavedDesc": "⭐ 저장한 항목은 이 기기에 남습니다(localStorage).", "vibeTitle": "Vibe 슬라이더 — {vb}개 온도 세트", "vibeSub": "같은 상황을 세 가지 온도로: 캐주얼 → 공손 → 포멀. 슬라이더를 밀고 차이를 들어 보세요.", "vibeSegAria": "바이브 구역", "vibeSegSlider": "🌡️ 슬라이더 · {vb}", "vibeSegRizz": "💘 리즈 · {rz}", "rizzChip": "💘 리즈 · {rz}", "vibeCount": "{n}개 상황", "vibeCountOne": "1개 상황", "vibeEmpty": "이 카테고리에는 아직 상황이 없어요.", "vibeLvCasual": "1단계 · 캐주얼", "vibeLvPolite": "2단계 · 공손", "vibeLvFormal": "3단계 · 포멀", "vibeLvCasualSub": "친구 · 편하게", "vibeLvPoliteSub": "공손 · 일상", "vibeLvFormalSub": "격식 · 비즈니스", "vibeSliderAria": "온도: 캐주얼, 공손 또는 포멀", "rizzTitle": "💘 칭찬 & 오프너 — {rz}문장", "rizzSub": "건전한 칭찬과 3가지 느낌의 오프닝: 귀엽고 부드러우며 고급스럽습니다. 각 카드는 언제 사용해야 하는지 알려줍니다.", "rizzAll": "전체 · {n}", "rizzSaved": "⭐ 저장됨 · {n}", "rizzCount": "{n}문장", "rizzCountOne": "1문장", "rizzTip": "이럴 때 사용", "rizzEmpty": "이 바이브에는 아직 문장이 없어요.", "vibeLabBtn": "🌡️ Vibe Lab 퀴즈", "patTitle": "핵심 패턴 — {pat}개 공식", "patSub": "입문 {patB} · 여행/일상 {patT} · 공손/비즈니스 {patE}. 빈칸에 단어를 끼워 바로 말해 보세요 — 패턴마다 활용 예문이 2개씩 있어요.", "patPillAll": "전체 · {n}", "patSearch": "패턴이나 예문 검색…", "patCount": "{n}개 패턴", "patCountOne": "1개 패턴", "patSlotTag": "빈칸", "patNuanceTag": "뉘앙스", "patAllDesc": "하나의 목록에 세 가지 레벨이 모두 포함되어 있습니다. 레벨별로 필터링하거나 포르투갈어 또는 귀하의 언어로 검색하세요.", "patEmptySearch": "검색과 맞는 패턴이 없어요. 다른 단어로 해 보세요.", "survTitle": "여행 생존 회화 — {surv}문장", "survSub": "공항, 입국 심사, 호텔, 식당, 택시, 카페, 쇼핑, 병원, 응급 상황, 교통, 전화, 은행, 관광, 렌터카, 분실·신고, 장기 숙소, 나이트라이프, 우체국, 티켓, 미용실, 헬스장, 은행·Pix, 버스·지하철, 마트, 호텔 숙박, 반려동물·동물병원, 학교·학부모, 행정·서류, 외식 등 29가지 실제 상황에 대한 {surv} 문구. 들으려면 🔊, 천천히 들으려면 🐢, 저장하려면 ⭐를 탭하세요.", "survAll": "전체 · {n}", "survSaved": "⭐ 저장됨 · {n}", "survSearch": "포르투갈어 또는 귀하의 언어를 검색하세요…", "survClear": "검색 지우기", "survCount": "{n}문장", "survCountOne": "1문장", "survEmptySearch": "검색과 맞는 문장이 없어요. 다른 단어로 해 보세요.", "survEmptySaved": "저장한 문장이 아직 없어요 — 문장의 ⭐를 누르면 여기 모여요.", "survEmptyCat": "이 카테고리에는 아직 문장이 없어요.", "dialTitle": "브라질(BR) vs 포르투갈(PT) — {rg}개 비교", "dialSub": "브라질 포르투갈어(PT-BR) vs 포르투갈 본토 포르투갈어(PT-PT). 같은 뜻, 다른 단어와 소리.", "dialAll": "전체 · {n}", "dialMeaning": "뜻", "dialEmpty": "이 지역에는 아직 비교가 없어요.", "dialUs": "브라질 포르투갈어", "textbookTitle": "교과서 대 실제 포르투갈어 — {tb} 카드", "textbookSub": "교과서가 가르치는 말… 그리고 원어민이 실제로 쓰는 말. 전부 오리지널 문장.", "textbookTextbook": "교과서", "textbookReal": "현실", "quizTitle": "5단계 생존 퀴즈", "quizSub": "5개 레벨, 각 8개 질문: 어휘 → 카페 및 쇼핑 → 여행 및 호텔 → 브라질 vs 포르투갈 → 교과서 vs 실제. 즉각적인 피드백과 공유 가능한 결과 카드.", "quizLvBadge": "LV {n}", "quizLv1Name": "단어", "quizLv2Name": "카페 & 쇼핑", "quizLv3Name": "여행 & 호텔", "quizLv4Name": "브라질 vs 포르투갈", "quizLv5Name": "교과서 vs 현실", "quizLv1Desc": "8문제 · 이 단어 무슨 뜻?", "quizLv2Desc": "8문제 · 주문하고 결제하고 쇼핑", "quizLv3Desc": "8문제 · 공항, 호텔, 앱 호출", "quizLv4Desc": "8문제 · 포르투갈 사람은 뭐라고 할까요?", "quizLv5Desc": "8문제 · 원어민은 정말 뭐라고 할까?", "quizStart": "시작", "quizBest": "최고 {s}/{n}", "quizNoBest": "아직 안 풀었어요", "quizBack": "단계로 돌아가기", "quizQof": "{i} / {n}", "quizScore": "점수 {s}", "quizPromptMeaning": "무슨 뜻일까요?", "quizPromptPhrase": "이 상황에서 쓰는 문장은?", "quizPromptWord": "“{m}”에 해당하는 단어는?", "quizPromptRegional": "{r} 사람은 이걸 어떻게 말할까요?", "quizPromptTextbook": "원어민은 정말 뭐라고 말할까요?", "quizCorrect": "정답! 🎉", "quizWrong": "아쉬워요 — 정답을 표시했어요.", "quizNext": "다음 →", "quizSeeResult": "결과 보기 →", "quizResultTitle": "단계 완료!", "quizResultScore": "{s} / {n} 정답", "quizResultPerfect": "완벽해요! 원어민 같아요.", "quizResultGreat": "좋습니다. 귀하의 포르투갈어가 정말 성장하고 있습니다.", "quizResultGood": "잘했어요 — SAMPLE 카드를 훑고 다시 도전해요.", "quizResultTry": "좋은 시작이에요 — 탭을 둘러보고 더 강해져서 돌아와요.", "quizShare": "결과 공유", "quizShareCopied": "클립보드에 복사했어요!", "quizPlayAgain": "다시 풀기", "quizNextLevel": "다음 단계 →", "quizAllLevels": "← 전체 단계", "quizShareTitle": "MalPop Portuguese — 생존 퀴즈", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "퍼펙트 스코어", "quizRankGreat": "거의 완벽", "quizRankGood": "여행 준비 완료", "quizRankLow": "루키 탐험가", "proTitle": "MalPop Pro", "proSub": "모든 PRO 단어·문장·패턴·지역 카드·교과서 vs 현실 카드·바이브 세트·리즈 문장을 열어요.", "priceMonthly": "월간", "priceMonthlySub": "언제든 해지", "priceYearly": "연간", "priceYearlySub": "출시 시 7일 체험 · 월 $4.17", "saveBadge": "40% 할인", "priceLifetime": "출시 평생권", "priceLifetimeSub": "출시 가격 · 영구 보관", "perMo": "/월", "perYr": "/년", "once": "1회", "proCta": "Pro는 Google Play 출시 때 열려요", "proFine": "이 웹 미리보기는 탐색용으로 열려 있어요. 앱 출시 때 Google Play 결제로 Pro가 열립니다.", "proNoteGeneric": "PRO 항목은 출시 때 MalPop Pro로 열립니다. SAMPLE 표시 항목은 지금 바로 볼 수 있어요.", "qaUnlock": "QA 미리보기: 이 기기에서 전부 열기", "qaLock": "QA 미리보기: 다시 잠그기", "proUnlockedToast": "Pro 미리보기 켜짐 — 모든 PRO 항목이 열렸어요.", "proLockedToast": "Pro 미리보기 꺼짐 — SAMPLE 제한이 돌아왔어요.", "soonToast": "Pro는 출시 때 열려요 — 지금은 SAMPLE 항목을 즐겨요.", "close": "닫기", "footTerms": "약관: 교육용 미리보기. SAMPLE 항목은 자유롭게 보고, PRO 항목은 MalPop Pro로 열립니다. 모든 문장은 교과서·방송·출판사의 내용을 옮기지 않은 오리지널 콘텐츠입니다.", "footPrivacy": "개인정보처리방침", "footContact": "문의", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop 포르투갈어 v2.0", "ttsUnsupported": "이 브라우저에서는 음성이 지원되지 않아요 — 발음 가이드를 소리 내어 읽어 보세요.", "ttsNoVoice": "🔈 이 기기에 이 언어의 음성이 아직 없어요 — 기본 음성으로 재생해요. 기기 설정의 텍스트 읽어주기에서 음성을 추가할 수 있어요.", "loop3": "🔁 3회", "loop3Aria": "3번 듣기: 1.0x, 0.8x, 1.0x", "loopStopAria": "반복 멈추기", "gsearchTitle": "🔍 전부 검색", "gsearchPh": "포르투갈어 또는 귀하의 언어를 검색하세요…", "gsearchHint": "전체 탭에서 {n}개 일치", "gsearchEmpty": "일치하는 항목이 없어요 — 다른 단어로 해 보세요.", "gsearchStart": "모든 탭에서 모든 {all} 항목을 검색하세요. 포르투갈어나 귀하의 언어로 단어를 입력하세요.", "gsearchGo": "탭 열기", "gsPron": "🔤 발음", "gsVocab": "📚 단어", "gsVibe": "🌡️ 바이브", "gsRizz": "💘 리즈", "gsPatterns": "🧩 패턴", "gsSurvival": "🧳 생존", "gsRegional": "🌍 브라질 vs 포르투갈", "gsTextbook": "📚 교과서 vs 현실", "srcPron": "발음", "srcVocab": "단어", "srcSurvival": "생존", "srcPatterns": "패턴", "srcVibe": "바이브", "srcRizz": "리즈", "srcRegional": "브라질 vs 포르투갈", "srcTextbook": "교과서 vs 현실", "srcQuiz": "퀴즈", "proNoteVocab": "PRO 단어({voc}개 중 {vocP}개)는 MalPop Pro로 열립니다. SAMPLE 단어 {vocS}개는 지금 바로 볼 수 있어요.", "proNoteVibe": "PRO 바이브 세트({vb}개 중 {vbP}개)는 MalPop Pro로 열립니다. SAMPLE 세트 {vbS}개(카테고리별 첫 세트)는 지금 바로 볼 수 있어요.", "proNoteRizz": "PRO 리즈 라인({rzP}/{rz})은 MalPop Pro에서 열립니다. 현재 {rzS} SAMPLE 라인(그룹당 2개)이 열려 있습니다.", "proNotePatterns": "PRO 패턴({pat}개 중 {patP}개)은 MalPop Pro로 열립니다. SAMPLE 패턴 {patS}개는 지금 바로 볼 수 있어요.", "proNoteSurvival": "PRO 문장({surv}개 중 {survP}개)은 MalPop Pro로 열립니다. SAMPLE 문장 {survS}개(카테고리별 5~6개)는 지금 바로 볼 수 있어요.", "proNoteRegional": "PRO 지역 카드({rg} 중 {rgP})는 MalPop Pro로 잠금 해제됩니다. 이제 모든 지역에 6개의 {rgS} 샘플 카드가 공개되었습니다.", "proNoteTextbook": "PRO 교과서 vs 현실 카드({tb}개 중 {tbP}개)는 MalPop Pro로 열립니다. SAMPLE 카드 {tbS}개는 지금 바로 볼 수 있어요.", "proF8t": "단어 · 패턴 · 생존 · 지역 · 교과서 vs 현실 — 모든 PRO 카드", "proF8s": "SAMPLE 항목은 지금 바로 볼 수 있어요", "emgTitle": "긴급 전화번호 — 누르면 바로 연결", "emg911": "미국 · 경찰 · 소방 · 구급", "emg999": "영국 · 긴급 (경찰 · 소방 · 구급)", "emg112": "포르투갈·유럽 (112)", "emgNote": "휴대폰에서 누르면 바로 전화가 연결됩니다. 지금 위험한 상황이라면 현지 긴급 번호로 먼저 전화하세요.", "ewTitle": "9:16 여행 비상 배경화면", "ewSub": "잠금화면 크기(1080×1920)에 긴급 번호, 알레르기, 호텔 주소를 담아 PNG로 저장해요.", "ewPeanut": "땅콩 없음", "ewPork": "돼지고기 없음", "ewShellfish": "갑각류 없음", "ewMild": "덜 맵게", "ewVeg": "채식", "ewPlacePh": "호텔·주소 (선택)", "ewGen": "배경화면 만들기 · PNG 저장", "ewPreviewAlt": "긴급 배경화면 미리보기", "ewSavedToast": "비상 배경화면 PNG를 저장했어요.", "ewDownload": "PNG 저장", "ewShare": "공유", "ewShareTitle": "여행 비상 배경화면 공유", "pronCount": "{n}개 소리", "pronCountOne": "1개 소리", "questAria": "매일 3분 코스", "questTitle": "🔥 오늘의 3분 코스", "questProgress": "{n} / 3 완료", "questListen": "3번 듣기", "questSave": "북마크 또는 복습 1회", "questQuiz": "퀴즈 1회", "questDoneMsg": "🎉 말팝이: 오늘의 3분 코스 완료! 내일 또 만나요.", "questStreak": "🔥 {n}일 연속", "questStreakZero": "🔥 오늘 시작", "questFreezeTitle": "주 1회 불꽃 냉동권 — 매주 월요일 충전, 하루 빠지면 자동 사용", "questWeekAria": "이번 주 불꽃 달력", "questDays": "월,화,수,목,금,토,일", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 복습", "questSrsDue": "오늘 복습: {n}개", "questNoDue": "오늘 복습 없음", "srsKicker": "🔁 다시 만날 날 · 1 · 3 · 7 · 14일", "srsTitle": "또 만나요", "srsSub": "틀리거나 저장한 카드가 1·3·7·14일 뒤 가장 좋은 날에 돌아옵니다.", "srsEmptyTitle": "아직 복습할 카드가 없어요", "srsEmptyBody": "카드의 ＋복습을 누르거나 퀴즈에서 틀리면 여기에 자동으로 모입니다.", "srsDue": "오늘 복습: {n}개", "srsTotal": "노트에 {n}개", "srsProgress": "{i} / {n}", "srsShow": "뜻 보기", "srsGood": "기억했어요 ✓", "srsForgot": "아직 헷갈려요 ✗", "srsNext": "다음 복습: {n}일 뒤", "srsWrongNote": "괜찮아요 — 내일 다시 만나요.", "srsDoneTitle": "복습 완료!", "srsDoneBody": "오늘 {n}장 복습했어요.", "srsClose": "완료", "srsMore": "더 복습하기", "srsLimit": "오늘 복습 {n}장을 마쳤어요 — Pro는 무제한.", "srsAdd": "＋ 복습", "srsAdded": "✓ 복습", "srsAddAria": "복습 노트에 담기", "srsToast": "복습 노트에 담았어요 — 첫 복습은 1일 뒤.", "srsAlready": "이미 복습 노트에 있어요.", "srsStep": "단계 {b}/4 · 다음은 {d}일 뒤", "srsFront": "뜻을 떠올려 보세요", "proNoteSrs": "복습 노트: 하루 10장까지 체험 — Pro는 무제한.", "proF9t": "복습 노트 (1 · 3 · 7 · 14일) — 무제한", "proF9s": "하루 10장 복습 체험 · Pro는 무제한", "tqLaunch": "🌡️ Vibe Lab 퀴즈", "tqKicker": "🌡️ VIBE LAB · 온도 퀴즈", "tqTitle": "이 표현, 몇 도일까요?", "tqSub": "상황을 읽고 올바른 포르투갈어를 선택하세요. 놓친 부분은 검토 노트로 바로 이동됩니다.", "tqQTemp": "이 문장은 어떤 온도일까요?", "tqQPick": "이 온도에 맞는 포르투갈어 문장을 고르세요", "tqSituation": "상황", "tqCorrect": "정답!", "tqWrong": "아쉬워요 — 정답을 표시했어요.", "tqWhy": "👃 뉘앙스 포인트", "tqCompare": "세 가지 온도 비교", "tqSaveSet": "⭐ 이 세트 담기", "tqSavedSet": "✓ 복습에 담김", "tqNext": "다음 →", "tqSeeResult": "결과 보기", "tqDoneTitle": "Vibe Lab 완료!", "tqDoneScore": "{n}문제 중 {s}문제 정답", "tqDoneBest": "오늘 최고: {n} / 5", "tqPractice": "5문제 더 풀기 (Pro)", "tqClose": "완료", "tqDaily": "오늘: {n} / 5 답함 · Pro 무제한", "tqLimitTitle": "오늘의 5문제를 다 풀었어요", "tqLimitBody": "Pro는 {vb}개 상황 전체에서 무제한으로 연습할 수 있어요.", "tqWrongAdded": "복습 노트에 담았어요.", "tqSayIn": "{level}로 말하면?", "tqProgress": "{i} / {n}", "tqSaveToast": "복습 노트에 저장했어요.", "proNoteToneQuiz": "Vibe Lab: 하루 5문제 체험 — Pro는 {vb}개 세트 전체 무제한.", "proF10t": "Vibe Lab 퀴즈 — 무제한", "proF10s": "하루 5문제 · {vb}개 상황 · Pro는 무제한", "micAria": "마이크로 찾기", "micStopAria": "마이크 끄기", "micHint": "🎙️ 마이크로 말해 보세요", "micListening": "듣는 중… 말해 보세요", "micUnsupported": "이 브라우저는 음성 검색을 지원하지 않아요.", "micDenied": "마이크 권한이 거부됐어요.", "micError": "마이크 오류 — 다시 해 보세요.", "micNoSpeech": "잘 안 들렸어요 — 다시 말해 보세요.", "micResultToast": "음성 검색: “{q}”", "handsfreeBtn": "🎧 핸즈프리 연속 듣기", "handsfreeStop": "핸즈프리 멈추기", "handsfreeNow": "지금 듣는 중 · {i}/{n}", "handsfreeNextAria": "다음 문장", "handsfreeCloseAria": "플레이어 닫기", "handsfreeDone": "연속 듣기 끝! 수고했어요.", "handsfreeEmpty": "이 목록에는 들을 문장이 없어요.", "handsfreeTrialToast": "핸즈프리 맛보기 3문장을 다 들었어요 — Pro는 무제한이에요.", "proNoteMic": "🎙️ 마이크 음성 검색은 MalPop Pro 전용이에요 — 말한 단어를 10개 언어 음성 인식으로 찾아 검색창에 바로 넣어요.", "proNoteHandsfree": "🎧 핸즈프리 연속 듣기는 Pro 무제한이에요 — 비Pro는 3문장 맛보기 후 Pro 안내가 열려요.", "klookTitle": "🎟️ 여행 티켓 & 투어 · 클룩(Klook)", "klookSub": "공항 교통편, 기차 및 버스 티켓, 명소 티켓, 일일 투어, eSIM 등을 클룩에서 미리 예약하세요.", "klookBtn": "🎟️ 클룩에서 예약 ↗", "klookNote": "제휴 링크: 추가 비용 없이 소액의 수수료를 받을 수 있어요.", "vocLoading": "단어를 불러오는 중…", "tabBusiness": "💼 비즈니스 ({bz})", "tabHumor": "😂 유머·속뜻 ({hm})", "tabLiteral": "🔄 직역→자연 ({lt})", "tabConnectors": "🔗 연결어 ({gw})", "bizTitle": "비즈니스 포르투갈어 — {bz}문장", "bizSub": "이메일·메시지, 회의·발표, 일정·거절, 협상·요청, 호칭·매너 5가지 × 28. 🔊 듣기, ⭐ 저장, 🔁 복습.", "bizTipTag": "이렇게 쓰세요", "proNoteBusiness": "PRO 비즈니스 문장({bz}개 중 {bzP}개)은 MalPop Pro로 열립니다. SAMPLE {bzS}개(카테고리별 4개)는 지금 바로 볼 수 있어요.", "humTitle": "유머 & 속뜻 — {hm}개", "humSub": "겉뜻과 진짜 뜻이 다른 표현 — 완곡한 거절, 절제된 표현, 반어, 농담, 관용구, 상황별 속뜻. 눈치 팁까지.", "humSaid": "이렇게 말해요", "humLiteral": "겉뜻", "humReal": "진짜 뜻", "humNunchi": "눈치 팁", "proNoteHumor": "PRO 유머·속뜻({hm}개 중 {hmP}개)은 MalPop Pro로 열립니다. SAMPLE {hmS}개(카테고리별 5개)는 지금 바로 볼 수 있어요.", "litTitle": "직역 → 자연스러운 포르투갈어 — {lt}쌍", "litSub": "❌ 직역·교과서식 표현을 ✅ 원어민이 실제로 쓰는 자연스러운 포르투갈어로. 한 줄 이유까지.", "litWrong": "직역 (어색해요)", "litRight": "자연스러운 포르투갈어", "litWhy": "이유", "litCount": "{n}쌍", "litCountOne": "1쌍", "proNoteLiteral": "PRO 자연 포르투갈어({lt}쌍 중 {ltP}쌍)는 MalPop Pro로 열립니다. SAMPLE {ltS}쌍(카테고리별 4쌍)은 지금 바로 볼 수 있어요.", "connTitle": "연결어 — {gw}팩", "connSub": "mas · né · tá · tipo · então · valeu · nossa · ônibus ← autocarro… {gw} 초보자용 한 줄 의미와 한 예를 갖춘 문장 연결 단어입니다.", "connGuideTitle": "🔗 연결어가 뭐예요?", "connGuideBody": "문장과 문장을 이어 주는 ‘풀’ 같은 말이에요. 하나만 알아도 말이 훨씬 자연스러워져요.", "connEasy": "쉬운 뜻", "connExample": "예문", "gwCount": "{n}개", "gwCountOne": "1개", "proNoteConnectors": "PRO 글루 단어({gwP}/{gw})는 MalPop Pro로 열립니다. 현재 {gwS} SAMPLE 단어(카테고리당 3개)가 열려 있습니다.", "gsBusiness": "💼 비즈니스", "gsHumor": "😂 유머·속뜻", "gsLiteral": "🔄 자연 포르투갈어", "gsConnectors": "🔗 연결어", "srcBusiness": "비즈니스", "srcHumor": "유머·속뜻", "srcLiteral": "자연 포르투갈어", "srcConnectors": "연결어", "emg190": "경찰 (190)", "emg192": "구급 (192)", "emg193": "소방 (193)", "dialBr": "브라질(PT-BR)", "dialPt": "포르투갈(PT-PT)"},
    "ja": {"wpText": "pt.malpop.com · v2.0", "langAria": "学習者の言語", "searchBtn": "検索", "searchAria": "全タブを検索", "streakOne": "🔥 1日連続", "streakMany": "🔥 {n}日連続", "heroTitle": "本物のブラジル・ポルトガル語を、<br>ポップにひと口ずつ。", "heroSub": "{pron} 音 · {voc} 単語 · {vb} バイブ · {rz} リズ · {pat} パターン · {surv} サバイバル · {rg} ブラジル vs ポルトガル · {tb} 教科書 vs リアル · {gw} つなぎ言葉", "phonTitle": "イージー・フォネティック", "phonSample": "« oh-LAH » スタイル", "phonAria": "イージー・フォネティック", "tabPron": "🔤 発音 ({pron})", "tabVocab": "📚 単語 ({voc})", "tabVibe": "🌡️ バイブ ({vb})", "tabPatterns": "🧩 パターン ({pat})", "tabSurvival": "🧳 サバイバル ({surv})", "tabRegional": "🇧🇷 ブラジル vs ポルトガル ({rg})", "tabTextbook": "📚 教科書 vs リアル ({tb})", "tabQuiz": "🎮 クイズ · 5段", "tabAria": "モード", "pronTitle": "発音、鼻母音、nh/lh/rr — {pron} の音", "pronSub": "鼻母音 (ã · õ · ão) · 開放母音と閉鎖母音 · nh · lh · ç · r/rr · 強勢記号とアクセント記号 · ブラジル対ポルトガルの音 — 1.0x / 0.8x / 🔁 3x TTS。", "pronAll": "すべて · {n}", "pronIpa": "IPA", "pronSay": "こう言う", "pronTip": "音の出し方", "pronEx": "例文", "pronPick": "音のタイルをタップして聞いてみましょう。", "pronFoot": "ヒント: すべての単語を完璧に言おうとせず、ネイティブのように音をつなげてみましょう。タイルを押すと1.0x/0.8xで聞け、3回ループもできます。", "pronG": "音のグループ", "vocTitle": "語彙 — {voc} 必須の単語", "vocSub": "{voc} の高頻度単語を 43 のカテゴリーに分類。 🔊 をタップして単語を聞いてから、1.0x または 0.8x で例を聞きます。 ⭐ 後で使用するために保存します。", "vocSearch": "ポルトガル語またはあなたの言語を検索してください…", "vocAll": "すべて · {n}", "vocSaved": "⭐ 保存済み · {n}", "vocCount": "{n}語", "vocCountOne": "1語", "vocExLabel": "例文", "vocEmptySearch": "検索に合う単語がありません。別の単語で試してください。", "vocEmptySaved": "保存した単語はまだありません — 単語の⭐を押すとここに集まります。", "vocEmptyCat": "このカテゴリーにはまだ単語がありません。", "metaHint": "{s} SAMPLE · {p} PRO · 🔊で聞く", "sample": "SAMPLE", "pro": "PRO", "tipTag": "ヒント", "noteTag": "メモ", "vibeTag": "バイブ", "listen": "1.0xで聞く", "slow": "ゆっくり 0.8x", "survLock": "🔒 MalPop Proで解放", "survSavedOn": "リストに保存 ⭐", "survSavedOff": "保存を解除しました", "survMore": "もっと見る · 残り{n}", "starAria": "保存", "starAriaOn": "保存を解除", "catAllDesc": "全カテゴリーを1つのリストに — 状況で絞るか、自分の言語で検索。", "catSavedDesc": "⭐を付けた項目はこの端末に残ります(localStorage)。", "vibeTitle": "Vibeスライダー — {vb}セット", "vibeSub": "同じ場面を3つの温度で: カジュアル → 丁寧 → フォーマル。スライダーを動かして違いを聞きましょう。", "vibeSegAria": "バイブのセクション", "vibeSegSlider": "🌡️ スライダー · {vb}", "vibeSegRizz": "💘 リズ · {rz}", "rizzChip": "💘 リズ · {rz}", "vibeCount": "{n}場面", "vibeCountOne": "1場面", "vibeEmpty": "このカテゴリーにはまだ場面がありません。", "vibeLvCasual": "Lv 1 · カジュアル", "vibeLvPolite": "Lv 2 · 丁寧", "vibeLvFormal": "Lv 3 · フォーマル", "vibeLvCasualSub": "友達 · くだけた", "vibeLvPoliteSub": "丁寧 · 日常", "vibeLvFormalSub": "フォーマル · ビジネス", "vibeSliderAria": "温度: カジュアル、丁寧、フォーマル", "rizzTitle": "💘 褒め言葉＆オープナー — {rz}フレーズ", "rizzSub": "キュート、スムーズ、上品の 3 つの雰囲気で、健全な褒め言葉とオープナーを与えます。各カードには、それをいつ使用するかを示します。", "rizzAll": "すべて · {n}", "rizzSaved": "⭐ 保存済み · {n}", "rizzCount": "{n}フレーズ", "rizzCountOne": "1フレーズ", "rizzTip": "使う場面", "rizzEmpty": "このバイブにはまだフレーズがありません。", "vibeLabBtn": "🌡️ Vibe Lab クイズ", "patTitle": "コアパターン — {pat}公式", "patSub": "入門 {patB} · 旅行/日常 {patT} · 丁寧/ビジネス {patE}。空欄に単語を入れてすぐ話そう — パターンごとに例文2つ付き。", "patPillAll": "すべて · {n}", "patSearch": "パターンや例文を検索…", "patCount": "{n}パターン", "patCountOne": "1パターン", "patSlotTag": "空欄", "patNuanceTag": "ニュアンス", "patAllDesc": "3 つのレベルすべてを 1 つのリストにまとめています。レベルごとにフィルターするか、ポルトガル語または自分の言語で検索します。", "patEmptySearch": "検索に合うパターンがありません。別の単語で試してください。", "survTitle": "旅のサバイバル — {surv}フレーズ", "survSub": "空港、入国管理、ホテル、レストラン、タクシー、カフェ、ショッピング、病院、緊急事態、交通機関、電話、銀行、観光、レンタカー、紛失・警察、長期滞在、ナイトライフ、郵便局、チケット、美容室、ジム、銀行・Pix、バス・地下鉄、スーパー、ホテル滞在、ペット・動物病院、学校・保護者、行政・書類、外食など、29 の実際の状況での {surv} フレーズ。 🔊をタップして聞く、🐢をタップするとゆっくり、⭐をタップして保存します。", "survAll": "すべて · {n}", "survSaved": "⭐ 保存済み · {n}", "survSearch": "ポルトガル語またはあなたの言語を検索してください…", "survClear": "検索を消す", "survCount": "{n}フレーズ", "survCountOne": "1フレーズ", "survEmptySearch": "検索に合うフレーズがありません。別の単語で試してください。", "survEmptySaved": "保存したフレーズはまだありません — フレーズの⭐を押すとここに集まります。", "survEmptyCat": "このカテゴリーにはまだフレーズがありません。", "dialTitle": "ブラジル (BR) vs ポルトガル (PT) — {rg} の比較", "dialSub": "ブラジル・ポルトガル語 (PT-BR) vs ポルトガル本国のポルトガル語 (PT-PT)。同じ意味でも、言葉も音も違います。", "dialAll": "すべて · {n}", "dialMeaning": "意味", "dialEmpty": "この地域にはまだ比較がありません。", "dialUs": "ブラジル・ポルトガル語", "textbookTitle": "教科書 vs 本物のポルトガル語 — {tb} カード", "textbookSub": "教科書が教える言い方… そしてネイティブが実際に使う言い方。すべてオリジナル。", "textbookTextbook": "教科書", "textbookReal": "リアル", "quizTitle": "5段階サバイバルクイズ", "quizSub": "5 レベル、各 8 問: 語彙 → カフェとショッピング → 旅行とホテル → ブラジル vs ポルトガル → 教科書 vs 本物。即時フィードバックと共有可能な結果カード。", "quizLvBadge": "LV {n}", "quizLv1Name": "単語", "quizLv2Name": "カフェ＆買い物", "quizLv3Name": "旅行＆ホテル", "quizLv4Name": "ブラジル vs ポルトガル", "quizLv5Name": "教科書 vs リアル", "quizLv1Desc": "8問 · この単語の意味は？", "quizLv2Desc": "8問 · 注文・支払い・買い物", "quizLv3Desc": "8問 · 空港・ホテル・配車アプリ", "quizLv4Desc": "8問 · ポルトガルの人は何と言う？", "quizLv5Desc": "8問 · ネイティブは本当に何と言う？", "quizStart": "スタート", "quizBest": "ベスト {s}/{n}", "quizNoBest": "まだ未挑戦", "quizBack": "レベルへ戻る", "quizQof": "{i} / {n}", "quizScore": "スコア {s}", "quizPromptMeaning": "どういう意味？", "quizPromptPhrase": "この場面で使うフレーズは？", "quizPromptWord": "“{m}”を表す単語は？", "quizPromptRegional": "{r}の人はこれを何と言う？", "quizPromptTextbook": "ネイティブは本当に何と言う？", "quizCorrect": "正解！🎉", "quizWrong": "おしい — 正解をハイライトしました。", "quizNext": "次へ →", "quizSeeResult": "結果を見る →", "quizResultTitle": "レベルクリア！", "quizResultScore": "{s} / {n} 正解", "quizResultPerfect": "完璧！ネイティブみたいです。", "quizResultGreat": "素晴らしいです。あなたのポルトガル語は本当に成長しています。", "quizResultGood": "よくできました — SAMPLEカードを見直してもう一度。", "quizResultTry": "いいスタート — タブを見て、もっと強くなって戻ってきましょう。", "quizShare": "結果をシェア", "quizShareCopied": "クリップボードにコピーしました！", "quizPlayAgain": "もう一度", "quizNextLevel": "次のレベル →", "quizAllLevels": "← 全レベル", "quizShareTitle": "MalPop Portuguese — サバイバルクイズ", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "パーフェクト", "quizRankGreat": "ほぼ完璧", "quizRankGood": "旅の準備OK", "quizRankLow": "ルーキー探検家", "proTitle": "MalPop Pro", "proSub": "すべてのPRO単語・フレーズ・パターン・地域カード・教科書vsリアルカード・バイブセット・リズフレーズを解放。", "priceMonthly": "月額", "priceMonthlySub": "いつでも解約", "priceYearly": "年額", "priceYearlySub": "リリース時7日間トライアル · 月$4.17", "saveBadge": "40% OFF", "priceLifetime": "リリース限定 生涯版", "priceLifetimeSub": "リリース価格 · ずっと使える", "perMo": "/月", "perYr": "/年", "once": "一回", "proCta": "ProはGoogle Play公開時に解放", "proFine": "このウェブプレビューは閲覧用に開放されています。アプリ公開時にGoogle Playの課金でProが解放されます。", "proNoteGeneric": "PRO項目は公開時にMalPop Proで解放されます。SAMPLE表示の項目は今すぐ見られます。", "qaUnlock": "QAプレビュー: この端末ですべて解放", "qaLock": "QAプレビュー: もう一度ロック", "proUnlockedToast": "ProプレビューON — すべてのPRO項目が解放されました。", "proLockedToast": "ProプレビューOFF — SAMPLEの制限に戻りました。", "soonToast": "Proは公開時に解放 — 今はSAMPLE項目をお楽しみください。", "close": "閉じる", "footTerms": "規約: 教育用プレビュー。SAMPLE項目は自由に閲覧でき、PRO項目はMalPop Proで解放されます。すべてのフレーズは教科書・番組・出版社の内容を写さないオリジナルです。", "footPrivacy": "プライバシーポリシー", "footContact": "お問い合わせ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop ポルトガル語 v2.0", "ttsUnsupported": "このブラウザでは音声が使えません — 発音ガイドを声に出して読んでみてください。", "ttsNoVoice": "🔈 この端末にはこの言語の音声がまだありません — 既定の音声で再生します。端末の設定で音声を追加できます。", "loop3": "🔁 3回", "loop3Aria": "3回再生: 1.0x, 0.8x, 1.0x", "loopStopAria": "リピート停止", "gsearchTitle": "🔍 ぜんぶ検索", "gsearchPh": "ポルトガル語またはあなたの言語を検索してください…", "gsearchHint": "全タブで{n}件一致", "gsearchEmpty": "一致なし — 別の単語で試してください。", "gsearchStart": "すべてのタブですべての {all} アイテムを検索します。ポルトガル語またはお使いの言語で単語を入力します。", "gsearchGo": "タブを開く", "gsPron": "🔤 発音", "gsVocab": "📚 単語", "gsVibe": "🌡️ バイブ", "gsRizz": "💘 リズ", "gsPatterns": "🧩 パターン", "gsSurvival": "🧳 サバイバル", "gsRegional": "🌍 ブラジル vs ポルトガル", "gsTextbook": "📚 教科書 vs リアル", "srcPron": "発音", "srcVocab": "単語", "srcSurvival": "サバイバル", "srcPatterns": "パターン", "srcVibe": "バイブ", "srcRizz": "リズ", "srcRegional": "ブラジル vs ポルトガル", "srcTextbook": "教科書 vs リアル", "srcQuiz": "クイズ", "proNoteVocab": "PRO単語（{voc}語中{vocP}語）はMalPop Proで解放。SAMPLE単語{vocS}語は今すぐ見られます。", "proNoteVibe": "PROバイブセット（{vb}中{vbP}）はMalPop Proで解放。SAMPLEセット{vbS}（各カテゴリーの最初の1つ）は今すぐ見られます。", "proNoteRizz": "PRO リズ ライン ({rz} の {rzP}) は MalPop Pro で開きます。 {rzS} のサンプル ライン (グループごとに 2 つ) は現在オープン中です。", "proNotePatterns": "PROパターン（{pat}中{patP}）はMalPop Proで解放。SAMPLEパターン{patS}は今すぐ見られます。", "proNoteSurvival": "PROフレーズ（{surv}中{survP}）はMalPop Proで解放。SAMPLEフレーズ{survS}（各カテゴリー5〜6つ）は今すぐ見られます。", "proNoteRegional": "PRO 地域カード ({rg} の {rgP}) は、MalPop Pro でロックを解除します。 {rgS} サンプル カード (各地域に 6 枚) が現在公開されています。", "proNoteTextbook": "PRO教科書vsリアルカード（{tb}中{tbP}）はMalPop Proで解放。SAMPLEカード{tbS}は今すぐ見られます。", "proF8t": "単語・パターン・サバイバル・地域・教科書 vs リアル — すべてのPROカード", "proF8s": "SAMPLE項目は今すぐ見られます", "emgTitle": "緊急電話番号 — タップで発信", "emg911": "アメリカ · 警察 · 消防 · 救急", "emg999": "イギリス · 緊急（警察・消防・救急）", "emg112": "ポルトガル・ヨーロッパ (112)", "emgNote": "スマホでタップするとすぐ発信できます。今まさに危険なときは、現地の緊急番号に先に電話してください。", "ewTitle": "9:16 旅行緊急壁紙", "ewSub": "ロック画面サイズ（1080×1920）に緊急番号・アレルギー・ホテル住所を入れてPNGで保存。", "ewPeanut": "ピーナッツなし", "ewPork": "豚肉なし", "ewShellfish": "甲殻類なし", "ewMild": "辛くしないで", "ewVeg": "ベジタリアン", "ewPlacePh": "ホテル・住所（任意）", "ewGen": "壁紙を作成・PNG保存", "ewPreviewAlt": "緊急壁紙のプレビュー", "ewSavedToast": "緊急壁紙のPNGを保存しました。", "ewDownload": "PNG保存", "ewShare": "シェア", "ewShareTitle": "旅行緊急壁紙をシェア", "pronCount": "{n}音", "pronCountOne": "1音", "questAria": "毎日3分コース", "questTitle": "🔥 今日の3分コース", "questProgress": "{n} / 3 完了", "questListen": "3回聞く", "questSave": "ブックマーク・復習 1回", "questQuiz": "クイズ1回", "questDoneMsg": "🎉 マルポピ：今日の3分コース完了！また明日。", "questStreak": "🔥 {n}日連続", "questStreakZero": "🔥 今日からスタート", "questFreezeTitle": "週1回の連続フリーズ — 毎週月曜に補充、1日空くと自動で使われます", "questWeekAria": "今週のフレームカレンダー", "questDays": "月,火,水,木,金,土,日", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 復習", "questSrsDue": "今日の復習：{n}枚", "questNoDue": "今日の復習なし", "srsKicker": "🔁 復習ノート · 1 · 3 · 7 · 14日", "srsTitle": "また会いましょう", "srsSub": "間違えたカードや保存したカードが、1・3・7・14日後のベストな日に戻ってきます。", "srsEmptyTitle": "復習するカードはまだありません", "srsEmptyBody": "カードの「＋復習」を押すか、クイズで間違えると、ここに自動でたまります。", "srsDue": "今日の復習：{n}枚", "srsTotal": "ノートに{n}枚", "srsProgress": "{i} / {n}", "srsShow": "意味を見る", "srsGood": "覚えてた ✓", "srsForgot": "あいまい ✗", "srsNext": "次の復習：{n}日後", "srsWrongNote": "大丈夫 — 明日また会いましょう。", "srsDoneTitle": "復習完了！", "srsDoneBody": "今日は{n}枚復習しました。", "srsClose": "完了", "srsMore": "もっと復習する", "srsLimit": "今日の復習は{n}枚完了 — Proなら無制限です。", "srsAdd": "＋復習", "srsAdded": "✓復習", "srsAddAria": "復習ノートに追加", "srsToast": "復習ノートに追加 — 初回の復習は1日後です。", "srsAlready": "すでに復習ノートに入っています。", "srsStep": "ステップ {b}/4 · 次は{d}日後", "srsFront": "意味を思い出してみましょう", "proNoteSrs": "復習ノート：1日10枚まで復習できます — Proは無制限。", "proF9t": "復習ノート（1・3・7・14日）— 無制限", "proF9s": "1日10枚の復習がお試し · Proで無制限", "tqLaunch": "🌡️ Vibe Lab クイズ", "tqKicker": "🌡️ Vibe Lab · 温度クイズ", "tqTitle": "この温度、どれ？", "tqSub": "状況を読んで、適切なポルトガル語を選択してください。ミスした場合は、レビュー ノートブックに直接記入されます。", "tqQTemp": "この文はどの温度？", "tqQPick": "この温度に合うポルトガル語の文を選んでください", "tqSituation": "場面", "tqCorrect": "正解！", "tqWrong": "おしい — 正解をハイライトしました。", "tqWhy": "👃 バイブのポイント", "tqCompare": "3つの温度をくらべる", "tqSaveSet": "⭐ このセットを保存", "tqSavedSet": "✓ 復習に保存済み", "tqNext": "次へ →", "tqSeeResult": "結果を見る", "tqDoneTitle": "Vibe Lab完了！", "tqDoneScore": "{n}問中 {s}問正解", "tqDoneBest": "今日のベスト：{n} / 5", "tqPractice": "もう5問（Pro）", "tqClose": "完了", "tqDaily": "今日：{n} / 5 回答済み · Proは無制限", "tqLimitTitle": "今日の5問が終わりました", "tqLimitBody": "Proなら{vb}すべての場面で無制限に練習できます。", "tqWrongAdded": "復習ノートに追加しました。", "tqSayIn": "{level}で言うと？", "tqProgress": "{i} / {n}", "tqSaveToast": "復習ノートに保存しました。", "proNoteToneQuiz": "Vibe Lab：1日5問お試し — Proは{vb}セットすべてで無制限。", "proF10t": "Vibe Lab クイズ — 無制限", "proF10s": "1日5問・{vb}場面 · Proで無制限", "micAria": "マイクで検索", "micStopAria": "マイクを止める", "micHint": "🎙️ マイクに向かって話してね", "micListening": "聞いています…話してください", "micUnsupported": "このブラウザは音声検索に対応していません。", "micDenied": "マイクの許可が拒否されました。", "micError": "マイクのエラー — もう一度お試しください。", "micNoSpeech": "聞き取れませんでした — もう一度話してください。", "micResultToast": "音声検索: “{q}”", "handsfreeBtn": "🎧 ハンズフリー連続再生", "handsfreeStop": "ハンズフリー停止", "handsfreeNow": "再生中 · {i}/{n}", "handsfreeNextAria": "次のフレーズ", "handsfreeCloseAria": "プレーヤーを閉じる", "handsfreeDone": "連続再生おわり！お疲れさま。", "handsfreeEmpty": "このリストに再生できるフレーズがありません。", "handsfreeTrialToast": "ハンズフリーお試し3フレーズが終わりました — Proは無制限です。", "proNoteMic": "🎙️ マイク音声検索はMalPop Pro専用 — 話した単語を10言語の音声認識で検索欄にすぐ入れます。", "proNoteHandsfree": "🎧 ハンズフリー連続再生はProで無制限 — Pro以外は3フレーズのお試し後にProのご案内が開きます。", "klookTitle": "🎟️ 旅行チケット＆ツアー · Klook", "klookSub": "空港送迎、電車とバスのチケット、観光スポットのチケット、日帰りツアー、eSIM — KLOOKで事前予約してください。", "klookBtn": "🎟️ Klookで予約 ↗", "klookNote": "アフィリエイトリンク：追加費用なしで少額の手数料を受け取る場合があります。", "vocLoading": "単語を読み込み中…", "tabBusiness": "💼 ビジネス ({bz})", "tabHumor": "😂 ユーモア・本音 ({hm})", "tabLiteral": "🔄 直訳→自然 ({lt})", "tabConnectors": "🔗 つなぎ言葉 ({gw})", "bizTitle": "ビジネスポルトガル語 — {bz}フレーズ", "bizSub": "メール・メッセージ、会議・発表、日程・断り、交渉・依頼、敬称・マナーの5カテゴリー × 28。🔊 聞く、⭐ 保存、🔁 復習。", "bizTipTag": "使い方", "proNoteBusiness": "PROビジネスフレーズ（{bz}中{bzP}）はMalPop Proで解放。SAMPLE {bzS}つ（各カテゴリー4つ）は今すぐ見られます。", "humTitle": "ユーモア＆本音 — {hm}本", "humSub": "建前と本音が違う表現——やわらかい断り・控えめな表現・皮肉・冗談・慣用句・場面の本音。空気の読み方つき。", "humSaid": "こう言う", "humLiteral": "建前・表面の意味", "humReal": "本音・本当の意味", "humNunchi": "空気を読むヒント", "proNoteHumor": "PROユーモア・本音（{hm}中{hmP}）はMalPop Proで解放。SAMPLE {hmS}つ（各カテゴリー5つ）は今すぐ見られます。", "litTitle": "直訳→自然なポルトガル語 — {lt}組", "litSub": "❌ 直訳・教科書式を ✅ ネイティブが本当に使う自然なポルトガル語へ。理由もひとこと。", "litWrong": "直訳（不自然）", "litRight": "自然なポルトガル語", "litWhy": "理由", "litCount": "{n}組", "litCountOne": "1組", "proNoteLiteral": "PRO自然ポルトガル語（{lt}組中{ltP}組）はMalPop Proで解放。SAMPLE {ltS}組（各カテゴリー4組）は今すぐ見られます。", "connTitle": "つなぎ言葉 — {gw}パック", "connSub": "mas · né · tá ·tipo · então · valeu · nossa · ônibus ↔ autocarro… {gw} 初心者向けの 1 行の意味と 1 つの例を含む文の接着単語。", "connGuideTitle": "🔗 つなぎ言葉って？", "connGuideBody": "文と文をつなぐ「のり」のような言葉。ひとつ覚えるだけでぐっと自然になります。", "connEasy": "やさしい意味", "connExample": "例文", "gwCount": "{n}個", "gwCountOne": "1個", "proNoteConnectors": "PRO グルーワード ({gw} の {gwP}) は MalPop Pro で開きます。現在、{gwS} のサンプル単語 (カテゴリごとに 3 つ) が公開されています。", "gsBusiness": "💼 ビジネス", "gsHumor": "😂 ユーモア・本音", "gsLiteral": "🔄 自然なポルトガル語", "gsConnectors": "🔗 つなぎ言葉", "srcBusiness": "ビジネス", "srcHumor": "ユーモア・本音", "srcLiteral": "自然なポルトガル語", "srcConnectors": "つなぎ言葉", "emg190": "警察 (190)", "emg192": "救急 (192)", "emg193": "消防 (193)", "dialBr": "ブラジル (PT-BR)", "dialPt": "ポルトガル (PT-PT)"},
    "zh": {"wpText": "pt.malpop.com · v2.0", "langAria": "学习者语言", "searchBtn": "搜索", "searchAria": "搜索所有标签页", "streakOne": "🔥 连续 1 天", "streakMany": "🔥 连续 {n} 天", "heroTitle": "说真正的巴西葡萄牙语，<br>像汽水一样一口一个。", "heroSub": "{pron} 发音 · {voc} 单词 · {vb} 语气 · {rz} 撩人句 · {pat} 句型 · {surv} 生存 · {rg} 巴西 vs 葡萄牙 · {tb} 课本 vs 现实 · {gw} 连接词", "phonTitle": "简易音标", "phonSample": "« oh-LAH » 风格", "phonAria": "简易音标", "tabPron": "🔤 发音 ({pron})", "tabVocab": "📚 单词 ({voc})", "tabVibe": "🌡️ 语气 ({vb})", "tabPatterns": "🧩 句型 ({pat})", "tabSurvival": "🧳 生存 ({surv})", "tabRegional": "🇧🇷 巴西 vs 葡萄牙 ({rg})", "tabTextbook": "📚 课本 vs 现实 ({tb})", "tabQuiz": "🎮 测验 · 5 级", "tabAria": "模式", "pronTitle": "发音、鼻元音和 nh/lh/rr — {pron} 声音", "pronSub": "鼻元音 (ã · õ · ão) · 开元音和闭元音 · nh · lh · ç · r/rr · 重音和重音符号 · 巴西 vs 葡萄牙声音 — 1.0x / 0.8x / 🔁 3x TTS。", "pronAll": "全部 · {n}", "pronIpa": "IPA", "pronSay": "这样读", "pronTip": "怎么发音", "pronEx": "例句", "pronPick": "点一下音块就能听。", "pronFoot": "提示：不要每个词都追求完美，像母语者一样把词连起来说。点任意音块可以用 1.0x / 0.8x 听，也可以循环 3 次。", "pronG": "发音组", "vocTitle": "词汇 — {voc} 基本词汇", "vocSub": "43 个类别中的 {voc} 个高频词。点按 🔊 收听单词，然后点按 1.0x 或 0.8x 的示例。 ⭐ 保存以供日后使用。", "vocSearch": "搜索葡萄牙语或您的语言...", "vocAll": "全部 · {n}", "vocSaved": "⭐ 已收藏 · {n}", "vocCount": "{n} 个词", "vocCountOne": "1 个词", "vocExLabel": "例句", "vocEmptySearch": "没有匹配的单词，换一个词试试。", "vocEmptySaved": "还没有收藏的单词 — 点任意单词的 ⭐ 就会留在这里。", "vocEmptyCat": "这个类别还没有单词。", "metaHint": "{s} SAMPLE · {p} PRO · 点 🔊 听", "sample": "SAMPLE", "pro": "PRO", "tipTag": "提示", "noteTag": "注释", "vibeTag": "语气", "listen": "听 1.0x", "slow": "慢速 0.8x", "survLock": "🔒 用 MalPop Pro 解锁", "survSavedOn": "已加入收藏 ⭐", "survSavedOff": "已取消收藏", "survMore": "再看 · 还剩 {n} 个", "starAria": "收藏", "starAriaOn": "取消收藏", "catAllDesc": "所有类别在一个列表里 — 按情境筛选，或用你的语言搜索。", "catSavedDesc": "⭐ 收藏的项目保存在这台设备上(localStorage)。", "vibeTitle": "Vibe 滑杆 — {vb} 组温度", "vibeSub": "同一个情境，三种温度：随意 → 礼貌 → 正式。拖动滑杆听听区别。", "vibeSegAria": "语气分区", "vibeSegSlider": "🌡️ 滑杆 · {vb}", "vibeSegRizz": "💘 撩人句 · {rz}", "rizzChip": "💘 撩人句 · {rz}", "vibeCount": "{n} 个情境", "vibeCountOne": "1 个情境", "vibeEmpty": "这个类别还没有情境。", "vibeLvCasual": "Lv 1 · 随意", "vibeLvPolite": "Lv 2 · 礼貌", "vibeLvFormal": "Lv 3 · 正式", "vibeLvCasualSub": "朋友 · 放松", "vibeLvPoliteSub": "礼貌 · 日常", "vibeLvFormalSub": "正式 · 商务", "vibeSliderAria": "温度：随意、礼貌或正式", "rizzTitle": "💘 夸人与开场 — {rz} 句", "rizzSub": "有益健康的赞美和开场白有 3 种氛围：可爱·流畅·优雅。 Each card tells you when to use it..", "rizzAll": "全部 · {n}", "rizzSaved": "⭐ 已收藏 · {n}", "rizzCount": "{n} 句", "rizzCountOne": "1 句", "rizzTip": "什么时候用", "rizzEmpty": "这种气质还没有句子。", "vibeLabBtn": "🌡️ Vibe Lab 测验", "patTitle": "核心句型 — {pat} 个公式", "patSub": "入门 {patB} · 旅行/日常 {patT} · 礼貌/商务 {patE}。把词填进空格就能说 — 每个句型配两个现成例句。", "patPillAll": "全部 · {n}", "patSearch": "搜句型或例句…", "patCount": "{n} 个句型", "patCountOne": "1 个句型", "patSlotTag": "空格", "patNuanceTag": "语气", "patAllDesc": "一个列表中的所有三个级别 - 按级别过滤，或用葡萄牙语或您的语言进行搜索。", "patEmptySearch": "没有匹配的句型，换一个词试试。", "survTitle": "旅行生存 — {surv} 句", "survSub": "29 种现实生活中的 {surv} 短语 - 机场、入境、酒店、餐厅、出租车、咖啡馆、购物、医院、紧急情况、交通、电话、银行、观光、租车、失物招领、长租公寓、夜生活、邮局、门票、美发、健身房、银行与Pix、公交与地铁、超市、酒店住宿、宠物与兽医、学校与家长、政务与手续、外出就餐。点击 🔊 收听，🐢 慢速播放，⭐ 保存。", "survAll": "全部 · {n}", "survSaved": "⭐ 已收藏 · {n}", "survSearch": "搜索葡萄牙语或您的语言...", "survClear": "清除搜索", "survCount": "{n} 句", "survCountOne": "1 句", "survEmptySearch": "没有匹配的句子，换一个词试试。", "survEmptySaved": "还没有收藏的句子 — 点任意句子的 ⭐ 就会留在这里。", "survEmptyCat": "这个类别还没有句子。", "dialTitle": "巴西 (BR) vs 葡萄牙 (PT) — {rg} 个对比", "dialSub": "巴西葡萄牙语 (PT-BR) vs 葡萄牙本土葡萄牙语 (PT-PT)。同样的意思，不同的单词和发音。", "dialAll": "全部 · {n}", "dialMeaning": "意思", "dialEmpty": "这个地区还没有对比。", "dialUs": "巴西葡萄牙语", "textbookTitle": "教科书与真正的葡萄牙语 — {tb} 卡", "textbookSub": "课本教你怎么说… 母语者实际上怎么说。全部原创句子。", "textbookTextbook": "课本", "textbookReal": "现实", "quizTitle": "5 级生存测验", "quizSub": "五个级别，每个级别 8 个问题：词汇 → 咖啡馆和购物 → 旅行和酒店 → 巴西 vs 葡萄牙 → 教科书 vs 现实。即时反馈和可共享的结果卡。", "quizLvBadge": "LV {n}", "quizLv1Name": "单词", "quizLv2Name": "咖啡与购物", "quizLv3Name": "旅行与酒店", "quizLv4Name": "巴西 vs 葡萄牙", "quizLv5Name": "课本 vs 现实", "quizLv1Desc": "8 题 · 这个词什么意思？", "quizLv2Desc": "8 题 · 点单、付款、购物", "quizLv3Desc": "8 个问题 · 机场、酒店和网约车", "quizLv4Desc": "8 个问题 · 葡萄牙人怎么说？", "quizLv5Desc": "8 题 · 母语者真的怎么说？", "quizStart": "开始", "quizBest": "最好 {s}/{n}", "quizNoBest": "还没玩过", "quizBack": "回到级别", "quizQof": "{i} / {n}", "quizScore": "得分 {s}", "quizPromptMeaning": "这是什么意思？", "quizPromptPhrase": "这个情境用哪一句？", "quizPromptWord": "“{m}”对应哪个单词？", "quizPromptRegional": "{r} 人这句话怎么说？", "quizPromptTextbook": "母语者真的会怎么说？", "quizCorrect": "答对了！🎉", "quizWrong": "差一点 — 已高亮正确答案。", "quizNext": "下一题 →", "quizSeeResult": "看结果 →", "quizResultTitle": "过关！", "quizResultScore": "{s} / {n} 正确", "quizResultPerfect": "完美！你说得像本地人。", "quizResultGreat": "太棒了——你的葡萄牙语真的在进步。", "quizResultGood": "做得不错 — 复习一下 SAMPLE 卡片再来一次。", "quizResultTry": "好的开始 — 逛逛标签页，变强了再回来。", "quizShare": "分享结果", "quizShareCopied": "已复制到剪贴板！", "quizPlayAgain": "再玩一次", "quizNextLevel": "下一级 →", "quizAllLevels": "← 全部级别", "quizShareTitle": "MalPop Portuguese — 生存测验", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "满分", "quizRankGreat": "近乎完美", "quizRankGood": "旅行就绪", "quizRankLow": "新手探险家", "proTitle": "MalPop Pro", "proSub": "解锁所有 PRO 单词、句子、句型、地区卡、课本vs现实卡、语气组和撩人句。", "priceMonthly": "月付", "priceMonthlySub": "随时取消", "priceYearly": "年付", "priceYearlySub": "发布时 7 天试用 · 每月 $4.17", "saveBadge": "省 40%", "priceLifetime": "发布期终身版", "priceLifetimeSub": "发布价 · 永久使用", "perMo": "/月", "perYr": "/年", "once": "一次", "proCta": "Pro 将在 Google Play 发布时开放", "proFine": "这个网页预览开放浏览。应用发布时通过 Google Play 付费解锁 Pro。", "proNoteGeneric": "PRO 项目将在发布时用 MalPop Pro 解锁。标有 SAMPLE 的内容现在就能看。", "qaUnlock": "QA 预览：在这台设备上全部解锁", "qaLock": "QA 预览：重新锁定", "proUnlockedToast": "Pro 预览已开启 — 所有 PRO 项目已解锁。", "proLockedToast": "Pro 预览已关闭 — SAMPLE 限制恢复。", "soonToast": "Pro 发布时开放 — 先享受 SAMPLE 内容吧。", "close": "关闭", "footTerms": "条款：教育预览。SAMPLE 内容可自由浏览，PRO 内容用 MalPop Pro 解锁。所有句子均为原创，不摘自任何课本、节目或出版社。", "footPrivacy": "隐私政策", "footContact": "联系", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop 葡萄牙语 v2.0", "ttsUnsupported": "这个浏览器不支持语音 — 请把发音指南大声读出来。", "ttsNoVoice": "🔈 此设备还没有该语言的语音 — 使用默认语音播放。可在系统设置中添加语音。", "loop3": "🔁 3 次", "loop3Aria": "播放 3 次：1.0x、0.8x、1.0x", "loopStopAria": "停止重复", "gsearchTitle": "🔍 搜索全部", "gsearchPh": "搜索葡萄牙语或您的语言...", "gsearchHint": "所有标签页共 {n} 个匹配", "gsearchEmpty": "没有匹配 — 换一个词试试。", "gsearchStart": "搜索每个选项卡中的所有 {all} 项 - 用葡萄牙语或您的语言输入单词。", "gsearchGo": "打开标签页", "gsPron": "🔤 发音", "gsVocab": "📚 单词", "gsVibe": "🌡️ 语气", "gsRizz": "💘 撩人句", "gsPatterns": "🧩 句型", "gsSurvival": "🧳 生存", "gsRegional": "🌍 巴西 vs 葡萄牙", "gsTextbook": "📚 课本 vs 现实", "srcPron": "发音", "srcVocab": "单词", "srcSurvival": "生存", "srcPatterns": "句型", "srcVibe": "语气", "srcRizz": "撩人句", "srcRegional": "巴西 vs 葡萄牙", "srcTextbook": "课本 vs 现实", "srcQuiz": "测验", "proNoteVocab": "PRO 单词（{voc} 个中的 {vocP} 个）用 MalPop Pro 解锁。SAMPLE 单词 {vocS} 个现在可看。", "proNoteVibe": "PRO 语气组（{vb} 组中的 {vbP} 组）用 MalPop Pro 解锁。SAMPLE 组 {vbS}（每类第一组）现在可看。", "proNoteRizz": "PRO rizz 线（{rz} 的 {rzP}）用 MalPop Pro 打开。 {rzS} SAMPLE 线路（每组 2 条）现已开放。", "proNotePatterns": "PRO 句型（{pat} 个中的 {patP} 个）用 MalPop Pro 解锁。SAMPLE 句型 {patS} 个现在可看。", "proNoteSurvival": "PRO 句子（{surv} 句中的 {survP} 句）用 MalPop Pro 解锁。SAMPLE 句 {survS}（每类 5–6 句）现在可看。", "proNoteRegional": "PRO 区域卡（{rgP} 共 {rg}）使用 MalPop Pro 解锁。 {rgS} 样本卡（每个地区 6 张）现已开放。", "proNoteTextbook": "PRO 课本vs现实卡（{tb} 张中的 {tbP} 张）用 MalPop Pro 解锁。SAMPLE 卡 {tbS} 张现在可看。", "proF8t": "单词 · 句型 · 生存 · 地区 · 课本 vs 现实 — 所有 PRO 卡", "proF8s": "SAMPLE 内容现在可看", "emgTitle": "紧急电话 — 点击直接拨打", "emg911": "美国 · 警察 · 消防 · 救护车", "emg999": "英国 · 紧急（警察 · 消防 · 救护车）", "emg112": "葡萄牙与欧洲 (112)", "emgNote": "在手机上点击即可直接拨打。如果你现在正处于危险中，请先拨打当地紧急号码。", "ewTitle": "9:16 旅行紧急壁纸", "ewSub": "锁屏尺寸（1080×1920），包含紧急号码、过敏信息和酒店地址，保存为 PNG。", "ewPeanut": "不要花生", "ewPork": "不要猪肉", "ewShellfish": "不要贝类", "ewMild": "不辣", "ewVeg": "素食", "ewPlacePh": "酒店或地址（选填）", "ewGen": "生成壁纸 · 保存 PNG", "ewPreviewAlt": "紧急壁纸预览", "ewSavedToast": "已保存紧急壁纸 PNG。", "ewDownload": "保存 PNG", "ewShare": "分享", "ewShareTitle": "分享旅行紧急壁纸", "pronCount": "{n} 个音", "pronCountOne": "1 个音", "questAria": "每日3分钟课程", "questTitle": "🔥 今日3分钟课程", "questProgress": "{n} / 3 完成", "questListen": "听3次", "questSave": "收藏或复习 1次", "questQuiz": "完成1次测验", "questDoneMsg": "🎉 马尔波比：今天的3分钟课程完成！明天见。", "questStreak": "🔥 连续 {n} 天", "questStreakZero": "🔥 今天开始", "questFreezeTitle": "每周1次连续冻结 — 每周一自动补充，漏掉一天时自动使用", "questWeekAria": "本周火焰日历", "questDays": "一,二,三,四,五,六,日", "questToneBtn": "🌡️ 语气实验室", "questSrsBtn": "🔁 复习", "questSrsDue": "今日复习：{n} 张", "questNoDue": "今日无需复习", "srsKicker": "🔁 复习笔记本 · 1 · 3 · 7 · 14 天", "srsTitle": "再次相见", "srsSub": "答错或收藏的卡片会在 1、3、7、14 天后准时回来。", "srsEmptyTitle": "还没有要复习的卡片", "srsEmptyBody": "点击卡片上的「＋复习」，或者测验答错，就会自动收录在这里。", "srsDue": "今日复习：{n} 张", "srsTotal": "笔记本共 {n} 张", "srsProgress": "{i} / {n}", "srsShow": "显示意思", "srsGood": "记住了 ✓", "srsForgot": "有点模糊 ✗", "srsNext": "下次复习：{n} 天后", "srsWrongNote": "没关系 — 明天再见一次。", "srsDoneTitle": "复习完成！", "srsDoneBody": "今天复习了 {n} 张卡片。", "srsClose": "完成", "srsMore": "继续复习", "srsLimit": "今天已复习 {n} 张 — Pro 可无限复习。", "srsAdd": "＋复习", "srsAdded": "✓复习", "srsAddAria": "加入复习笔记本", "srsToast": "已加入复习笔记本 — 1 天后第一次复习。", "srsAlready": "已经在复习笔记本里了。", "srsStep": "阶段 {b}/4 · 下次 {d} 天后", "srsFront": "回想一下意思", "proNoteSrs": "复习笔记本：每天可复习 10 张 — Pro 无限。", "proF9t": "复习笔记本（1 · 3 · 7 · 14 天）— 无限", "proF9s": "每天可试 10 张 · Pro 无限", "tqLaunch": "🌡️ 语气实验室测验", "tqKicker": "🌡️ 语气实验室 · 温度测验", "tqTitle": "这句话是几度？", "tqSub": "阅读情况，选择正确的葡萄牙语 - 错过的内容会直接进入您的复习笔记本。", "tqQTemp": "这句话是什么温度？", "tqQPick": "选出符合这个温度的葡萄牙语句子", "tqSituation": "情境", "tqCorrect": "答对了！", "tqWrong": "差一点 — 已高亮正确答案。", "tqWhy": "👃 语感要点", "tqCompare": "三种温度对比", "tqSaveSet": "⭐ 收藏这一组", "tqSavedSet": "✓ 已存到复习", "tqNext": "下一题 →", "tqSeeResult": "查看结果", "tqDoneTitle": "语气实验室完成！", "tqDoneScore": "{n} 题答对 {s} 题", "tqDoneBest": "今日最佳：{n} / 5", "tqPractice": "再练 5 题（Pro）", "tqClose": "完成", "tqDaily": "今天：{n} / 5 已答 · Pro 无限", "tqLimitTitle": "今天的 5 题已完成", "tqLimitBody": "Pro 可在全部 {vb} 个情境中无限练习。", "tqWrongAdded": "已加入复习笔记本。", "tqSayIn": "用「{level}」怎么说？", "tqProgress": "{i} / {n}", "tqSaveToast": "已保存到复习笔记本。", "proNoteToneQuiz": "语气实验室：每天 5 题 — Pro 可在 {vb} 组全部无限练习。", "proF10t": "语气实验室测验 — 无限", "proF10s": "每天 5 题 · {vb} 个情境 · Pro 无限", "micAria": "语音搜索", "micStopAria": "停止语音", "micHint": "🎙️ 对着麦克风说", "micListening": "正在听…请说", "micUnsupported": "此浏览器不支持语音搜索。", "micDenied": "麦克风权限被拒绝。", "micError": "麦克风出错 — 请重试。", "micNoSpeech": "没听清 — 请再说一次。", "micResultToast": "语音搜索：“{q}”", "handsfreeBtn": "🎧 免提连续听", "handsfreeStop": "停止免提播放", "handsfreeNow": "正在播放 · {i}/{n}", "handsfreeNextAria": "下一句", "handsfreeCloseAria": "关闭播放器", "handsfreeDone": "连续听结束！辛苦了。", "handsfreeEmpty": "这个列表里没有可播放的句子。", "handsfreeTrialToast": "免提试用 3 句已听完 — Pro 可无限畅听。", "proNoteMic": "🎙️ 麦克风语音搜索是 MalPop Pro 专属 — 用 10 种语言的语音识别把你说的话填进搜索框。", "proNoteHandsfree": "🎧 免提连续听在 Pro 中无限畅听 — 非 Pro 用户试听 3 句后会弹出 Pro 提示。", "klookTitle": "🎟️ 旅行门票与一日游 · Klook", "klookSub": "机场接送、火车票和巴士票、景点门票、一日游和 eSIM 卡 — 在 Klook客路 上提前预订。", "klookBtn": "🎟️ 在 Klook 预订 ↗", "klookNote": "联盟推广链接：我们可能获得少量佣金，您无需额外付费。", "vocLoading": "正在加载单词…", "tabBusiness": "💼 商务 ({bz})", "tabHumor": "😂 幽默·潜台词 ({hm})", "tabLiteral": "🔄 直译→自然 ({lt})", "tabConnectors": "🔗 连接词 ({gw})", "bizTitle": "商务葡萄牙语 — {bz} 句", "bizSub": "邮件与消息、会议与汇报、日程与婉拒、谈判与请求、称呼与礼仪 5 类 × 28。🔊 听、⭐ 收藏、🔁 复习。", "bizTipTag": "用法", "proNoteBusiness": "PRO 商务句子（{bz} 句中 {bzP} 句）用 MalPop Pro 解锁。SAMPLE {bzS} 句（每类 4 句）现在就能看。", "humTitle": "幽默与潜台词 — {hm} 条", "humSub": "字面意思和真实含义不同的话——委婉拒绝、低调说法、反讽、玩笑、习语、场合潜台词，还有察言观色小贴士。", "humSaid": "他们会说", "humLiteral": "字面意思", "humReal": "真实含义", "humNunchi": "察言观色小贴士", "proNoteHumor": "PRO 幽默与潜台词（{hm} 条中 {hmP} 条）用 MalPop Pro 解锁。SAMPLE {hmS} 条（每类 5 条）现在就能看。", "litTitle": "直译→自然葡萄牙语 — {lt} 对", "litSub": "❌ 直译、课本式表达 → ✅ 母语者真正在用的自然葡萄牙语，附一句话理由。", "litWrong": "直译（别扭）", "litRight": "自然葡萄牙语", "litWhy": "原因", "litCount": "{n} 对", "litCountOne": "1 对", "proNoteLiteral": "PRO 自然葡萄牙语（{lt} 对中 {ltP} 对）用 MalPop Pro 解锁。SAMPLE {ltS} 对（每类 4 对）现在就能看。", "connTitle": "连接词 — {gw} 包", "connSub": "mas · né · tá · tipo · então · valeu · nossa · ônibus ↔ autocarro… {gw} 句子将单词与初学者的单行含义和一个示例粘合起来。", "connGuideTitle": "🔗 什么是连接词？", "connGuideBody": "它们是把句子连起来的“胶水词”。只学一个，说话就会自然得多。", "connEasy": "简单解释", "connExample": "例句", "gwCount": "{n} 个", "gwCountOne": "1 个", "proNoteConnectors": "PRO 胶水字（{gwP} of {gw}）使用 MalPop Pro 打开。 {gwS} 示例单词（每个类别 3 个）现已开放。", "gsBusiness": "💼 商务", "gsHumor": "😂 幽默·潜台词", "gsLiteral": "🔄 自然葡萄牙语", "gsConnectors": "🔗 连接词", "srcBusiness": "商务", "srcHumor": "幽默·潜台词", "srcLiteral": "自然葡萄牙语", "srcConnectors": "连接词", "emg190": "警察 (190)", "emg192": "救护车 (192)", "emg193": "消防 (193)", "dialBr": "巴西 (PT-BR)", "dialPt": "葡萄牙 (PT-PT)"},
    "es": {"wpText": "pt.malpop.com · v2.0", "langAria": "Idioma del aprendiz", "searchBtn": "Buscar", "searchAria": "Buscar en todas las pestañas", "streakOne": "🔥 Racha de 1 día", "streakMany": "🔥 Racha de {n} días", "heroTitle": "Habla portugués brasileño de verdad,<br>un pop a la vez.", "heroSub": "{pron} sonidos · {voc} vocabulario · {vb} vibra · {rz} rizz · {pat} patrones · {surv} supervivencia · {rg} Brasil vs Portugal · {tb} libro vs real · {gw} palabras de enlace", "phonTitle": "Fonética fácil", "phonSample": "estilo « oh-LAH »", "phonAria": "Fonética fácil", "tabPron": "🔤 Sonidos ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Patrones ({pat})", "tabSurvival": "🧳 Supervivencia ({surv})", "tabRegional": "🇧🇷 Brasil vs Portugal ({rg})", "tabTextbook": "📚 Libro vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modos", "pronTitle": "Pronunciación, vocales nasales y nh/lh/rr - sonidos {pron}", "pronSub": "Vocales nasales (ã · õ · ão) · vocales abiertas y cerradas · nh · lh · ç · r/rr · acentos y acentos · Sonidos de Brasil vs Portugal - con 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "Todos · {n}", "pronIpa": "IPA", "pronSay": "Dilo así", "pronTip": "Cómo hacer el sonido", "pronEx": "Frases de ejemplo", "pronPick": "Toca un azulejo de sonido para oírlo.", "pronFoot": "Consejo: no intentes decir cada palabra perfecta — une las palabras como un nativo. Toca cualquier azulejo para oírlo a 1.0x u 0.8x, o repítelo 3 veces.", "pronG": "Grupo de sonidos", "vocTitle": "Vocab — {voc} palabras esenciales", "vocSub": "{voc} palabras de alta frecuencia en 43 categorías. Toca 🔊 para escuchar la palabra y luego el ejemplo en 1,0x o 0,8x. ⭐ guarda para más tarde.", "vocSearch": "Busca portugués o tu idioma…", "vocAll": "Todas · {n}", "vocSaved": "⭐ Guardadas · {n}", "vocCount": "{n} palabras", "vocCountOne": "1 palabra", "vocExLabel": "EJEMPLO", "vocEmptySearch": "Ninguna palabra coincide. Prueba otra.", "vocEmptySaved": "Aún no hay palabras guardadas — toca ⭐ en cualquier palabra.", "vocEmptyCat": "Aún no hay palabras en esta categoría.", "metaHint": "{s} SAMPLE · {p} PRO · toca 🔊 para oírlo", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIP", "noteTag": "NOTA", "vibeTag": "VIBE", "listen": "Escuchar 1.0x", "slow": "Lento 0.8x", "survLock": "🔒 Desbloquea con MalPop Pro", "survSavedOn": "Guardado en tu lista ⭐", "survSavedOff": "Quitado de guardados", "survMore": "Ver más · quedan {n}", "starAria": "Guardar", "starAriaOn": "Quitar de guardados", "catAllDesc": "Todas las categorías en una lista — filtra por situación o busca en tu idioma.", "catSavedDesc": "Tus elementos con ⭐ se quedan en este dispositivo (localStorage).", "vibeTitle": "Vibe Slider — {vb} tríos de temperatura", "vibeSub": "Una situación en tres temperaturas: casual → educado → formal. Mueve el deslizador y oye la diferencia.", "vibeSegAria": "Sección Vibe", "vibeSegSlider": "🌡️ Deslizador · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} situaciones", "vibeCountOne": "1 situación", "vibeEmpty": "Aún no hay situaciones en esta categoría.", "vibeLvCasual": "Nv 1 · Casual", "vibeLvPolite": "Nv 2 · Educado", "vibeLvFormal": "Nv 3 · Formal", "vibeLvCasualSub": "amigos · relajado", "vibeLvPoliteSub": "educado · diario", "vibeLvFormalSub": "formal · negocios", "vibeSliderAria": "Temperatura: casual, educado o formal", "rizzTitle": "💘 Halagos y aperturas — {rz} frases", "rizzSub": "Elogios y abridores saludables en 3 vibraciones: lindo · suave · elegante. Cada tarjeta te indica cuándo usarla.", "rizzAll": "Todas · {n}", "rizzSaved": "⭐ Guardadas · {n}", "rizzCount": "{n} frases", "rizzCountOne": "1 frase", "rizzTip": "CUÁNDO USARLO", "rizzEmpty": "Aún no hay frases en este vibe.", "vibeLabBtn": "🌡️ Quiz de Vibe Lab", "patTitle": "Patrones clave — {pat} fórmulas", "patSub": "Principiante {patB} · Viaje/Día a día {patT} · Educado/Negocios {patE}. Cambia los huecos y habla — cada patrón trae dos ejemplos listos.", "patPillAll": "Todos · {n}", "patSearch": "Busca patrones o ejemplos…", "patCount": "{n} patrones", "patCountOne": "1 patrón", "patSlotTag": "HUECO", "patNuanceTag": "MATIZ", "patAllDesc": "Los tres niveles en una lista: filtre por nivel o busque en portugués o en su idioma.", "patEmptySearch": "Ningún patrón coincide. Prueba otra palabra.", "survTitle": "Supervivencia viajera — {surv} frases", "survSub": "Frases {surv} en 29 situaciones de la vida real: aeropuerto, inmigración, hotel, restaurante, taxi, cafetería, compras, hospital, emergencia, transporte, teléfono, banco, turismo, coche, objetos perdidos, piso, vida nocturna, correos, entradas, peluquería, gimnasio, banco y Pix, bus y metro, supermercado, estancia en hotel, mascotas y veterinario, escuela y padres, trámites, salir a comer. Toca 🔊 para escuchar, 🐢 para lento, ⭐ para guardar.", "survAll": "Todas · {n}", "survSaved": "⭐ Guardadas · {n}", "survSearch": "Busca portugués o tu idioma…", "survClear": "Borrar búsqueda", "survCount": "{n} frases", "survCountOne": "1 frase", "survEmptySearch": "Ninguna frase coincide. Prueba otra palabra.", "survEmptySaved": "Aún no hay frases guardadas — toca ⭐ en cualquier frase.", "survEmptyCat": "Aún no hay frases en esta categoría.", "dialTitle": "Brasil (BR) vs Portugal (PT) — {rg} comparaciones", "dialSub": "Portugués brasileño (PT-BR) vs portugués europeo (PT-PT). Mismo significado, diferentes palabras y sonidos.", "dialAll": "Todas · {n}", "dialMeaning": "Qué significa", "dialEmpty": "Aún no hay comparaciones en esta región.", "dialUs": "Portugués brasileño", "textbookTitle": "Libro de texto vs portugués real: tarjetas {tb}", "textbookSub": "Lo que enseña el libro… y lo que dicen de verdad los nativos. Solo frases originales.", "textbookTextbook": "Libro", "textbookReal": "Vida real", "quizTitle": "Quiz de supervivencia · 5 niveles", "quizSub": "Cinco niveles, 8 preguntas cada uno: vocabulario → café y compras → viajes y hotel → Brasil vs Portugal → libro de texto vs real. Comentarios instantáneos y una tarjeta de resultados que se puede compartir.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulario", "quizLv2Name": "Café y compras", "quizLv3Name": "Viaje y hoteles", "quizLv4Name": "Brasil vs Portugal", "quizLv5Name": "Libro vs Real", "quizLv1Desc": "8 preguntas · ¿qué significa esta palabra?", "quizLv2Desc": "8 preguntas · pedir, pagar y comprar", "quizLv3Desc": "8 preguntas · aeropuertos, hoteles y autos por app", "quizLv4Desc": "8 preguntas · ¿qué diría un portugués?", "quizLv5Desc": "8 preguntas · ¿qué diría de verdad un nativo?", "quizStart": "Empezar", "quizBest": "Mejor {s}/{n}", "quizNoBest": "Sin jugar aún", "quizBack": "Volver a niveles", "quizQof": "{i} / {n}", "quizScore": "Puntos {s}", "quizPromptMeaning": "¿Qué significa?", "quizPromptPhrase": "¿Qué frase usas aquí?", "quizPromptWord": "¿Qué palabra significa “{m}”?", "quizPromptRegional": "¿Cómo diría esto alguien de {r}?", "quizPromptTextbook": "¿Qué diría realmente un nativo?", "quizCorrect": "¡Correcto! 🎉", "quizWrong": "Casi — la respuesta correcta está resaltada.", "quizNext": "Siguiente →", "quizSeeResult": "Ver resultado →", "quizResultTitle": "¡Nivel completado!", "quizResultScore": "{s} / {n} correctas", "quizResultPerfect": "¡Perfecto! Hablas como un local.", "quizResultGreat": "Genial, tu portugués está realmente creciendo.", "quizResultGood": "Buen trabajo — repasa las tarjetas SAMPLE e inténtalo otra vez.", "quizResultTry": "Buen comienzo — mira la pestaña y vuelve más fuerte.", "quizShare": "Compartir resultado", "quizShareCopied": "¡Copiado al portapapeles!", "quizPlayAgain": "Jugar otra vez", "quizNextLevel": "Siguiente nivel →", "quizAllLevels": "← Todos los niveles", "quizShareTitle": "MalPop Portuguese — Prueba de supervivencia", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Puntuación perfecta", "quizRankGreat": "Casi perfecto", "quizRankGood": "Listo para viajar", "quizRankLow": "Explorador novato", "proTitle": "MalPop Pro", "proSub": "Desbloquea cada palabra, frase, patrón, tarjeta regional, tarjeta libro-vs-real, set de vibe y frase rizz PRO.", "priceMonthly": "Mensual", "priceMonthlySub": "Cancela cuando quieras", "priceYearly": "Anual", "priceYearlySub": "Prueba de 7 días al lanzar · $4.17/mes", "saveBadge": "AHORRA 40%", "priceLifetime": "Lanzamiento vitalicio", "priceLifetimeSub": "Precio de lanzamiento · para siempre", "perMo": "/mes", "perYr": "/año", "once": "una vez", "proCta": "Pro se abre en el lanzamiento en Google Play", "proFine": "Esta vista web está abierta para navegar. Pro se desbloquea con el pago de Google Play cuando se lance la app.", "proNoteGeneric": "Los elementos PRO se desbloquean con MalPop Pro al lanzar. Todo lo marcado SAMPLE es tuyo para explorar ahora.", "qaUnlock": "Vista QA: desbloquear todo en este dispositivo", "qaLock": "Vista QA: bloquear de nuevo", "proUnlockedToast": "Vista Pro activada — todo lo PRO está desbloqueado.", "proLockedToast": "Vista Pro desactivada — límites SAMPLE restaurados.", "soonToast": "Pro se abre al lanzar — disfruta de los SAMPLE por ahora.", "close": "Cerrar", "footTerms": "Términos: vista educativa. Los elementos SAMPLE están abiertos; los PRO se desbloquean con MalPop Pro. Todas las frases son originales, no copiadas de libros, programas ni editoriales.", "footPrivacy": "Política de privacidad", "footContact": "Contacto", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Portugués v2.0", "ttsUnsupported": "La voz no está disponible en este navegador — lee en voz alta la guía de pronunciación.", "ttsNoVoice": "🔈 Aún no hay voz para este idioma en este dispositivo — se usa la voz predeterminada. Puedes añadir voces en los ajustes del dispositivo.", "loop3": "🔁 3x", "loop3Aria": "Reproducir 3 veces: 1.0x, 0.8x, 1.0x", "loopStopAria": "Detener repetición", "gsearchTitle": "🔍 Buscar todo", "gsearchPh": "Busca portugués o tu idioma…", "gsearchHint": "{n} coincidencias en todas las pestañas", "gsearchEmpty": "Sin coincidencias — prueba otra palabra.", "gsearchStart": "Busca los {all} elementos de todas las pestañas — escribe una palabra en portugués o en tu idioma.", "gsearchGo": "Abrir pestaña", "gsPron": "🔤 Sonidos", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Patrones", "gsSurvival": "🧳 Supervivencia", "gsRegional": "🌍 Brasil vs Portugal", "gsTextbook": "📚 Libro vs Real", "srcPron": "Sonidos", "srcVocab": "Vocab", "srcSurvival": "Supervivencia", "srcPatterns": "Patrones", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Brasil vs Portugal", "srcTextbook": "Libro vs Real", "srcQuiz": "Quiz", "proNoteVocab": "Las palabras PRO ({vocP} de {voc}) se desbloquean con MalPop Pro. {vocS} palabras SAMPLE están abiertas ahora.", "proNoteVibe": "Los sets de vibe PRO ({vbP} de {vb}) se desbloquean con MalPop Pro. {vbS} sets SAMPLE — el primero de cada categoría — están abiertos ahora.", "proNoteRizz": "Las líneas PRO rizz ({rzP} de {rz}) se abren con MalPop Pro. Las líneas {rzS} SAMPLE (2 por grupo) están abiertas ahora mismo.", "proNotePatterns": "Los patrones PRO ({patP} de {pat}) se desbloquean con MalPop Pro. {patS} patrones SAMPLE están abiertos ahora.", "proNoteSurvival": "Las frases PRO ({survP} de {surv}) se desbloquean con MalPop Pro. {survS} frases SAMPLE — 5–6 por categoría — están abiertas ahora.", "proNoteRegional": "Las tarjetas regionales PRO ({rgP} de {rg}) se desbloquean con MalPop Pro. Las tarjetas de MUESTRA {rgS} (6 en cada región) ya están abiertas.", "proNoteTextbook": "Las tarjetas libro-vs-real PRO ({tbP} de {tb}) se desbloquean con MalPop Pro. {tbS} tarjetas SAMPLE están abiertas ahora.", "proF8t": "Vocab · Patrones · Supervivencia · Regional · Libro vs Real — cada tarjeta PRO", "proF8s": "Los elementos SAMPLE están abiertos ahora", "emgTitle": "Números de emergencia — toca para llamar", "emg911": "EE. UU. · Policía · Bomberos · Ambulancia", "emg999": "Reino Unido · Emergencias (Policía · Bomberos · Ambulancia)", "emg112": "Portugal y Europa (112)", "emgNote": "Toca para llamar desde tu teléfono. Si estás en peligro ahora mismo, llama primero al número local de emergencias.", "ewTitle": "Fondo de pantalla de emergencia de viaje 9:16", "ewSub": "Tamaño de pantalla de bloqueo (1080×1920) con los números de emergencia, tus alergias y la dirección del hotel, guardado como PNG.", "ewPeanut": "Sin cacahuetes", "ewPork": "Sin cerdo", "ewShellfish": "Sin mariscos", "ewMild": "Poco picante", "ewVeg": "Vegetariano", "ewPlacePh": "Hotel o dirección (opcional)", "ewGen": "Crear fondo · guardar PNG", "ewPreviewAlt": "Vista previa del fondo de emergencia", "ewSavedToast": "Fondo de emergencia PNG guardado.", "ewDownload": "Guardar PNG", "ewShare": "Compartir", "ewShareTitle": "Compartir fondo de emergencia de viaje", "pronCount": "{n} sonidos", "pronCountOne": "1 sonido", "questAria": "Curso diario de 3 minutos", "questTitle": "🔥 Curso de 3 minutos de hoy", "questProgress": "{n} / 3 hechas", "questListen": "Escuchar 3 veces", "questSave": "Guardar o repasar 1", "questQuiz": "Completar 1 quiz", "questDoneMsg": "🎉 Malpopi: ¡curso de 3 minutos completado! Nos vemos mañana.", "questStreak": "🔥 Racha de {n} días", "questStreakZero": "🔥 Empieza hoy", "questFreezeTitle": "Congelación semanal de racha — se recarga cada lunes y se usa sola si te saltas un día", "questWeekAria": "Calendario de llamas de esta semana", "questDays": "L,M,X,J,V,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Repaso", "questSrsDue": "Repaso de hoy: {n}", "questNoDue": "Sin repasos pendientes", "srsKicker": "🔁 CUADERNO DE REPASO · 1 · 3 · 7 · 14 DÍAS", "srsTitle": "Nos vemos otra vez", "srsSub": "Las tarjetas que falles o guardes vuelven en el día justo: 1, 3, 7 y 14 días después.", "srsEmptyTitle": "Aún no hay nada para repasar", "srsEmptyBody": "Pulsa ＋ Repaso en cualquier tarjeta o falla una pregunta del quiz — aparecerá aquí sola.", "srsDue": "Repaso de hoy: {n}", "srsTotal": "{n} en tu cuaderno", "srsProgress": "{i} / {n}", "srsShow": "Ver significado", "srsGood": "Lo recordé ✓", "srsForgot": "Aún no ✗", "srsNext": "Próximo repaso: en {n} día(s)", "srsWrongNote": "Sin problema — la veremos otra vez mañana.", "srsDoneTitle": "¡Repaso completo!", "srsDoneBody": "{n} tarjetas repasadas hoy.", "srsClose": "Listo", "srsMore": "Repasar más", "srsLimit": "Hoy ya repasaste {n} tarjetas — con Pro es ilimitado.", "srsAdd": "＋ Repaso", "srsAdded": "✓ Repaso", "srsAddAria": "Añadir al cuaderno de repaso", "srsToast": "Añadida al cuaderno de repaso — primer repaso en 1 día.", "srsAlready": "Ya está en tu cuaderno de repaso.", "srsStep": "Etapa {b}/4 · próximo en {d} días", "srsFront": "Recuerda el significado", "proNoteSrs": "Cuaderno de repaso: hasta 10 repasos al día — con Pro son ilimitados.", "proF9t": "Cuaderno de repaso (1 · 3 · 7 · 14 días) — ilimitado", "proF9s": "10 repasos al día de prueba · ilimitado con Pro", "tqLaunch": "🌡️ Quiz de Vibe Lab", "tqKicker": "🌡️ LAB DE TONO · QUIZ DE TEMPERATURA", "tqTitle": "¿A qué temperatura va?", "tqSub": "Lea la situación, elija el portugués correcto; los errores van directamente a su Cuaderno de revisión.", "tqQTemp": "¿Qué temperatura tiene esta frase?", "tqQPick": "Elige la frase portuguesa que encaja con esta temperatura", "tqSituation": "Situación", "tqCorrect": "¡Correcto!", "tqWrong": "Casi — la respuesta correcta está resaltada.", "tqWhy": "👃 Punto de matiz", "tqCompare": "Las 3 temperaturas", "tqSaveSet": "⭐ Guardar este set", "tqSavedSet": "✓ Guardado en Repaso", "tqNext": "Siguiente →", "tqSeeResult": "Ver resultado", "tqDoneTitle": "¡Vibe Lab completo!", "tqDoneScore": "{s} de {n} correctas", "tqDoneBest": "Mejor de hoy: {n} / 5", "tqPractice": "Practicar 5 más (Pro)", "tqClose": "Listo", "tqDaily": "Hoy: {n} / 5 respondidas · Pro ilimitado", "tqLimitTitle": "Has terminado las 5 preguntas de hoy", "tqLimitBody": "Pro desbloquea rondas ilimitadas en las {vb} situaciones.", "tqWrongAdded": "Añadida a tu cuaderno de repaso.", "tqSayIn": "¿Cómo se dice en {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Guardada en tu cuaderno de repaso.", "proNoteToneQuiz": "Tone Lab: 5 preguntas al día — Pro añade práctica ilimitada en los {vb} sets.", "proF10t": "Tone Lab Quiz — práctica ilimitada", "proF10s": "5 preguntas al día · {vb} situaciones · ilimitado con Pro", "micAria": "Buscar con micrófono", "micStopAria": "Detener micrófono", "micHint": "🎙️ Habla al micrófono", "micListening": "Escuchando… habla ahora", "micUnsupported": "Este navegador no admite búsqueda por voz.", "micDenied": "Se denegó el permiso del micrófono.", "micError": "Error de micrófono: inténtalo de nuevo.", "micNoSpeech": "No te escuché — intenta otra vez.", "micResultToast": "Búsqueda por voz: «{q}»", "handsfreeBtn": "🎧 Escucha manos libres", "handsfreeStop": "Detener manos libres", "handsfreeNow": "Reproduciendo · {i}/{n}", "handsfreeNextAria": "Siguiente", "handsfreeCloseAria": "Cerrar reproductor", "handsfreeDone": "¡Fin de la escucha! Buen trabajo.", "handsfreeEmpty": "No hay frases para reproducir en esta lista.", "handsfreeTrialToast": "Terminaste las 3 frases de prueba — con Pro es ilimitado.", "proNoteMic": "🎙️ La búsqueda por voz es exclusiva de MalPop Pro: reconoce lo que dices en 10 idiomas y lo escribe en el buscador.", "proNoteHandsfree": "🎧 La escucha manos libres es ilimitada con Pro — sin Pro se escuchan 3 frases de prueba y se abre el aviso de Pro.", "klookTitle": "🎟️ Boletos de viaje y tours · Klook", "klookSub": "Traslados al aeropuerto, billetes de tren y autobús, entradas para atracciones, excursiones de un día y eSIM: reserve con antelación en Klook.", "klookBtn": "🎟️ Reserva en Klook ↗", "klookNote": "Enlace de afiliado: podemos ganar una pequeña comisión sin coste adicional para ti.", "vocLoading": "Cargando palabras…", "tabBusiness": "💼 Negocios ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Palabras de enlace ({gw})", "bizTitle": "Portugués de negocios — {bz} frases", "bizSub": "Correo, reuniones, agenda, negociación y tratamiento: 5 categorías × 28. 🔊 escuchar, ⭐ guardar, 🔁 repasar.", "bizTipTag": "Cómo usarlo", "proNoteBusiness": "Las frases PRO de negocios ({bzP} de {bz}) se abren con MalPop Pro. Las {bzS} SAMPLE (4 por categoría) ya se ven.", "humTitle": "Humor y doble sentido — {hm}", "humSub": "Lo que se dice y lo que se quiere decir: negativas suaves, subestimación, ironía, bromas, modismos y subtexto, con su clave de lectura.", "humSaid": "Así lo dicen", "humLiteral": "Literal", "humReal": "Lo que de verdad significa", "humNunchi": "Clave para leerlo", "proNoteHumor": "Las entradas PRO ({hmP} de {hm}) se abren con MalPop Pro. Las {hmS} SAMPLE (5 por categoría) ya se ven.", "litTitle": "Literal → natural — {lt} pares", "litSub": "❌ Traducción literal o de libro → ✅ portugués natural, con el motivo en una línea.", "litWrong": "Literal (suena raro)", "litRight": "Portugués natural", "litWhy": "Por qué", "litCount": "{n} pares", "litCountOne": "1 par", "proNoteLiteral": "Los pares PRO ({ltP} de {lt}) se abren con MalPop Pro. Los {ltS} SAMPLE (4 por categoría) ya se ven.", "connTitle": "Palabras de enlace — paquete {gw}", "connSub": "mas · né · tá · tipo · então · valeu · nossa · ônibus ↔ autocarro… {gw} frase pega palabras con un significado de una línea para principiantes y un ejemplo.", "connGuideTitle": "🔗 ¿Qué son las palabras de enlace?", "connGuideBody": "Son las palabras « pegamento » que unen las frases. Aprende solo una y tu habla sonará mucho más natural.", "connEasy": "En simple", "connExample": "Ejemplo", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Las palabras adhesivas PRO ({gwP} de {gw}) se abren con MalPop Pro. Las palabras de MUESTRA {gwS} (3 por categoría) están abiertas ahora mismo.", "gsBusiness": "💼 Negocios", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Portugués natural", "gsConnectors": "🔗 Palabras de enlace", "srcBusiness": "Negocios", "srcHumor": "Humor", "srcLiteral": "Portugués natural", "srcConnectors": "Palabras de enlace", "emg190": "Policía (190)", "emg192": "Ambulancia (192)", "emg193": "Bomberos (193)", "dialBr": "Brasil (PT-BR)", "dialPt": "Portugal (PT-PT)"},
    "th": {"wpText": "pt.malpop.com · v2.0", "langAria": "ภาษาของผู้เรียน", "searchBtn": "ค้นหา", "searchAria": "ค้นหาทุกแท็บ", "streakOne": "🔥 ต่อเนื่อง 1 วัน", "streakMany": "🔥 ต่อเนื่อง {n} วัน", "heroTitle": "พูดภาษาโปรตุเกสแบบบราซิลจริง ๆ<br>ทีละป๊อป", "heroSub": "{pron} เสียง · {voc} คำศัพท์ · {vb} Vibe · {rz} Rizz · {pat} รูปแบบ · {surv} เอาตัวรอด · {rg} บราซิล vs โปรตุเกส · {tb} ตำรา vs ของจริง · {gw} คำเชื่อม", "phonTitle": "ออกเสียงแบบง่าย", "phonSample": "สไตล์ « oh-LAH »", "phonAria": "ออกเสียงแบบง่าย", "tabPron": "🔤 เสียง ({pron})", "tabVocab": "📚 คำศัพท์ ({voc})", "tabVibe": "🌡️ โทน ({vb})", "tabPatterns": "🧩 แพตเทิร์น ({pat})", "tabSurvival": "🧳 เอาตัวรอด ({surv})", "tabRegional": "🇧🇷 บราซิล vs โปรตุเกส ({rg})", "tabTextbook": "📚 ตำรา vs จริง ({tb})", "tabQuiz": "🎮 ควิซ · 5 ระดับ", "tabAria": "โหมด", "pronTitle": "การออกเสียง สระจมูก & nh/lh/rr — {pron} เสียง", "pronSub": "สระจมูก (ã · õ · ão) · สระเปิดและปิด · nh · lh · ç · r/rr · เครื่องหมายเน้นเสียงและสำเนียง · เสียงบราซิลกับโปรตุเกส — ด้วย 1.0x / 0.8x / 🔁 3x TTS", "pronAll": "ทั้งหมด · {n}", "pronIpa": "IPA", "pronSay": "ออกเสียงแบบนี้", "pronTip": "วิธีออกเสียง", "pronEx": "ประโยคตัวอย่าง", "pronPick": "แตะช่องเสียงเพื่อฟัง", "pronFoot": "เคล็ดลับ: ไม่ต้องออกเสียงทุกคำให้สมบูรณ์แบบ — เชื่อมคำเหมือนเจ้าของภาษา แตะช่องใดก็ได้เพื่อฟังที่ 1.0x หรือ 0.8x หรือเล่นซ้ำ 3 รอบ", "pronG": "กลุ่มเสียง", "vocTitle": "คำศัพท์ — {voc} คำสำคัญ", "vocSub": "{voc} คำที่มีความถี่สูงใน 43 หมวดหมู่ แตะ 🔊 เพื่อฟังคำนั้น จากนั้นตัวอย่างที่ 1.0x หรือ 0.8x ⭐ บันทึกไว้ใช้ภายหลัง", "vocSearch": "ค้นหาภาษาโปรตุเกสหรือภาษาของคุณ...", "vocAll": "ทั้งหมด · {n}", "vocSaved": "⭐ บันทึกแล้ว · {n}", "vocCount": "{n} คำ", "vocCountOne": "1 คำ", "vocExLabel": "ตัวอย่าง", "vocEmptySearch": "ไม่พบคำที่ค้นหา ลองคำอื่นดู", "vocEmptySaved": "ยังไม่มีคำที่บันทึก — แตะ ⭐ ที่คำใดก็ได้", "vocEmptyCat": "หมวดนี้ยังไม่มีคำ", "metaHint": "{s} SAMPLE · {p} PRO · แตะ 🔊 เพื่อฟัง", "sample": "SAMPLE", "pro": "PRO", "tipTag": "เคล็ดลับ", "noteTag": "หมายเหตุ", "vibeTag": "โทน", "listen": "ฟัง 1.0x", "slow": "ช้า 0.8x", "survLock": "🔒 ปลดล็อกด้วย MalPop Pro", "survSavedOn": "บันทึกในรายการแล้ว ⭐", "survSavedOff": "ยกเลิกการบันทึก", "survMore": "ดูเพิ่ม · เหลือ {n}", "starAria": "บันทึก", "starAriaOn": "ยกเลิกบันทึก", "catAllDesc": "ทุกหมวดในรายการเดียว — กรองตามสถานการณ์หรือค้นหาภาษาของคุณ", "catSavedDesc": "รายการ ⭐ ของคุณเก็บอยู่ในอุปกรณ์นี้ (localStorage)", "vibeTitle": "Vibe Slider — {vb} ชุดระดับความสุภาพ", "vibeSub": "สถานการณ์เดียวใน 3 ระดับ: สบายๆ → สุภาพ → เป็นทางการ เลื่อนแถบแล้วฟังความต่าง", "vibeSegAria": "ส่วนโทน", "vibeSegSlider": "🌡️ สไลเดอร์ · {vb}", "vibeSegRizz": "💘 ริซ · {rz}", "rizzChip": "💘 ริซ · {rz}", "vibeCount": "{n} สถานการณ์", "vibeCountOne": "1 สถานการณ์", "vibeEmpty": "หมวดนี้ยังไม่มีสถานการณ์", "vibeLvCasual": "Lv 1 · สบายๆ", "vibeLvPolite": "Lv 2 · สุภาพ", "vibeLvFormal": "Lv 3 · เป็นทางการ", "vibeLvCasualSub": "เพื่อน · ผ่อนคลาย", "vibeLvPoliteSub": "สุภาพ · ทั่วไป", "vibeLvFormalSub": "ทางการ · ธุรกิจ", "vibeSliderAria": "ระดับ: สบายๆ สุภาพ หรือเป็นทางการ", "rizzTitle": "💘 คำชม & ประโยคเปิด — {rz} ประโยค", "rizzSub": "คำชมและคำเปิดที่ดีต่อสุขภาพใน 3 ความรู้สึก: น่ารัก · นุ่มนวล · มีระดับ การ์ดแต่ละใบจะบอกคุณว่าควรใช้เมื่อใด", "rizzAll": "ทั้งหมด · {n}", "rizzSaved": "⭐ บันทึกแล้ว · {n}", "rizzCount": "{n} ประโยค", "rizzCountOne": "1 ประโยค", "rizzTip": "ใช้เมื่อไหร่", "rizzEmpty": "โทนนี้ยังไม่มีประโยค", "vibeLabBtn": "🌡️ ควิซ Vibe Lab", "patTitle": "แพตเทิร์นหลัก — {pat} สูตร", "patSub": "เริ่มต้น {patB} · ท่องเที่ยว/ประจำวัน {patT} · สุภาพ/ธุรกิจ {patE} เปลี่ยนช่องว่างแล้วพูดได้เลย — ทุกแพตเทิร์นมีตัวอย่าง 2 ประโยค", "patPillAll": "ทั้งหมด · {n}", "patSearch": "ค้นหาแพตเทิร์นหรือตัวอย่าง…", "patCount": "{n} แพตเทิร์น", "patCountOne": "1 แพตเทิร์น", "patSlotTag": "ช่องว่าง", "patNuanceTag": "ความหมายแฝง", "patAllDesc": "ทั้งสามระดับในรายการเดียว — กรองตามระดับ หรือค้นหาในภาษาโปรตุเกสหรือภาษาของคุณ", "patEmptySearch": "ไม่พบแพตเทิร์นที่ค้นหา ลองคำอื่นดู", "survTitle": "ท่องเที่ยวเอาตัวรอด — {surv} ประโยค", "survSub": "{surv} วลีใน 29 สถานการณ์จริง — สนามบิน ตรวจคนเข้าเมือง โรงแรม ร้านอาหาร แท็กซี่ คาเฟ่ ช้อปปิ้ง โรงพยาบาล เหตุฉุกเฉิน การเดินทาง โทรศัพท์ ธนาคาร เที่ยวชม รถเช่า ของหาย ที่พักระยะยาว ไนต์ไลฟ์ ไปรษณีย์ ตั๋ว ร้านเสริมสวย ยิม ธนาคารและ Pix รถเมลและรถไฟใต้ดิน ซุปเปอร์มาร์เก็ต พักโรงแรม สัตว์เลี้ยงและสัตวแพทย์ โรงเรียนและผู้ปกครอง ราชการและเอกสาร ร้านอาหาร แตะ 🔊 เพื่อฟัง 🐢 เพื่อช้า ⭐ เพื่อบันทึก", "survAll": "ทั้งหมด · {n}", "survSaved": "⭐ บันทึกแล้ว · {n}", "survSearch": "ค้นหาภาษาโปรตุเกสหรือภาษาของคุณ...", "survClear": "ล้างการค้นหา", "survCount": "{n} ประโยค", "survCountOne": "1 ประโยค", "survEmptySearch": "ไม่พบประโยคที่ค้นหา ลองคำอื่นดู", "survEmptySaved": "ยังไม่มีประโยคที่บันทึก — แตะ ⭐ ที่ประโยคใดก็ได้", "survEmptyCat": "หมวดนี้ยังไม่มีประโยค", "dialTitle": "บราซิล (BR) vs โปรตุเกส (PT) — {rg} การเปรียบเทียบ", "dialSub": "ภาษาโปรตุเกสแบบบราซิล (PT-BR) vs ภาษาโปรตุเกสแบบโปรตุเกส (PT-PT) ความหมายเดียวกัน แต่คำและเสียงต่างกัน", "dialAll": "ทั้งหมด · {n}", "dialMeaning": "ความหมาย", "dialEmpty": "ภูมิภาคนี้ยังไม่มีการเปรียบเทียบ", "dialUs": "ภาษาโปรตุเกสบราซิล", "textbookTitle": "หนังสือเรียนเทียบกับภาษาโปรตุเกสแท้ — การ์ด {tb}", "textbookSub": "สิ่งที่ตำราสอน… และสิ่งที่เจ้าของภาษาพูดจริง ทุกประโยคเป็นต้นฉบับ", "textbookTextbook": "ตำรา", "textbookReal": "ชีวิตจริง", "quizTitle": "ควิซเอาตัวรอด 5 ระดับ", "quizSub": "ห้าระดับ แต่ละคำถาม 8 ข้อ: คำศัพท์ → ร้านกาแฟ & ช้อปปิ้ง → การเดินทางและโรงแรม → บราซิล vs โปรตุเกส → หนังสือเรียน vs ของจริง ข้อเสนอแนะทันทีและการ์ดผลลัพธ์ที่แชร์ได้", "quizLvBadge": "LV {n}", "quizLv1Name": "คำศัพท์", "quizLv2Name": "คาเฟ่ & ช้อปปิ้ง", "quizLv3Name": "ท่องเที่ยว & โรงแรม", "quizLv4Name": "บราซิล vs โปรตุเกส", "quizLv5Name": "ตำรา vs จริง", "quizLv1Desc": "8 ข้อ · คำนี้แปลว่าอะไร?", "quizLv2Desc": "8 ข้อ · สั่ง จ่าย ช้อปปิ้ง", "quizLv3Desc": "8 ข้อ · สนามบิน โรงแรม และแอปรถ", "quizLv4Desc": "8 ข้อ · คนโปรตุเกสจะพูดว่าอะไร?", "quizLv5Desc": "8 ข้อ · เจ้าของภาษาพูดจริงว่าอะไร?", "quizStart": "เริ่ม", "quizBest": "ดีที่สุด {s}/{n}", "quizNoBest": "ยังไม่ได้เล่น", "quizBack": "กลับไปหน้าระดับ", "quizQof": "{i} / {n}", "quizScore": "คะแนน {s}", "quizPromptMeaning": "แปลว่าอะไร?", "quizPromptPhrase": "สถานการณ์นี้ใช้ประโยคใด?", "quizPromptWord": "คำใดหมายถึง “{m}”?", "quizPromptRegional": "คน{r}จะพูดประโยคนี้ว่าอะไร?", "quizPromptTextbook": "เจ้าของภาษาจะพูดจริงว่าอะไร?", "quizCorrect": "ถูกต้อง! 🎉", "quizWrong": "เกือบถูก — ไฮไลต์คำตอบที่ถูกแล้ว", "quizNext": "ถัดไป →", "quizSeeResult": "ดูผลลัพธ์ →", "quizResultTitle": "ผ่านระดับแล้ว!", "quizResultScore": "ถูก {s} / {n}", "quizResultPerfect": "สมบูรณ์แบบ! พูดเหมือนคนท้องถิ่น", "quizResultGreat": "เยี่ยมมาก — ภาษาโปรตุเกสของคุณกำลังเติบโตจริงๆ", "quizResultGood": "ทำได้ดี — ทบทวนการ์ด SAMPLE แล้วลองอีกครั้ง", "quizResultTry": "เริ่มต้นได้ดี — ดูแท็บอื่นแล้วกลับมาแข็งแกร่งขึ้น", "quizShare": "แชร์ผลลัพธ์", "quizShareCopied": "คัดลอกแล้ว!", "quizPlayAgain": "เล่นอีกครั้ง", "quizNextLevel": "ระดับถัดไป →", "quizAllLevels": "← ทุกระดับ", "quizShareTitle": "MalPop Portuguese — แบบทดสอบเอาตัวรอด", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "คะแนนเต็ม", "quizRankGreat": "เกือบสมบูรณ์แบบ", "quizRankGood": "พร้อมเที่ยว", "quizRankLow": "นักสำรวจมือใหม่", "proTitle": "MalPop Pro", "proSub": "ปลดล็อกทุกคำ ประโยค แพตเทิร์น การ์ดภูมิภาค การ์ดตำรา-vs-จริง ชุดโทน และประโยคริซแบบ PRO", "priceMonthly": "รายเดือน", "priceMonthlySub": "ยกเลิกได้ทุกเมื่อ", "priceYearly": "รายปี", "priceYearlySub": "ทดลอง 7 วันตอนเปิดตัว · $4.17/เดือน", "saveBadge": "ประหยัด 40%", "priceLifetime": "ตลอดชีพตอนเปิดตัว", "priceLifetimeSub": "ราคาเปิดตัว · เก็บไว้ตลอด", "perMo": "/เดือน", "perYr": "/ปี", "once": "ครั้งเดียว", "proCta": "Pro จะเปิดตอนเปิดตัวบน Google Play", "proFine": "หน้าเว็บตัวอย่างนี้เปิดให้ชม Pro จะปลดล็อกด้วยการชำระเงิน Google Play เมื่อแอปเปิดตัว", "proNoteGeneric": "รายการ PRO จะปลดล็อกด้วย MalPop Pro ตอนเปิดตัว ทุกอย่างที่ติด SAMPLE ดูได้เลยตอนนี้", "qaUnlock": "ดูตัวอย่าง QA: ปลดล็อกทั้งหมดในอุปกรณ์นี้", "qaLock": "ดูตัวอย่าง QA: ล็อกอีกครั้ง", "proUnlockedToast": "เปิดดูตัวอย่าง Pro แล้ว — ทุกอย่าง PRO ปลดล็อก", "proLockedToast": "ปิดดูตัวอย่าง Pro — กลับสู่ขีดจำกัด SAMPLE", "soonToast": "Pro จะเปิดตอนเปิดตัว — สนุกกับรายการ SAMPLE ไปก่อนนะ", "close": "ปิด", "footTerms": "เงื่อนไข: ตัวอย่างเพื่อการศึกษา รายการ SAMPLE เปิดให้ดู; PRO ปลดล็อกด้วย MalPop Pro ทุกประโยคเป็นเนื้อหาต้นฉบับ ไม่คัดลอกจากตำรา รายการ หรือสำนักพิมพ์ใด", "footPrivacy": "นโยบายความเป็นส่วนตัว", "footContact": "ติดต่อ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop โปรตุเกส v2.0", "ttsUnsupported": "เบราว์เซอร์นี้ไม่รองรับเสียง — อ่านคู่มือออกเสียงออกเสียงดูนะ", "ttsNoVoice": "🔈 อุปกรณ์นี้ยังไม่มีเสียงสำหรับภาษานี้ — ใช้เสียงเริ่มต้นแทน เพิ่มเสียงได้ในการตั้งค่าอุปกรณ์", "loop3": "🔁 3 รอบ", "loop3Aria": "เล่น 3 ครั้ง: 1.0x, 0.8x, 1.0x", "loopStopAria": "หยุดเล่นซ้ำ", "gsearchTitle": "🔍 ค้นหาทั้งหมด", "gsearchPh": "ค้นหาภาษาโปรตุเกสหรือภาษาของคุณ...", "gsearchHint": "ตรงกัน {n} รายการในทุกแท็บ", "gsearchEmpty": "ไม่พบรายการ — ลองคำอื่นดู", "gsearchStart": "ค้นหาทั้งหมด {all} รายการในทุกแท็บ — พิมพ์คำในภาษาโปรตุเกสหรือภาษาของคุณ", "gsearchGo": "เปิดแท็บ", "gsPron": "🔤 เสียง", "gsVocab": "📚 คำศัพท์", "gsVibe": "🌡️ โทน", "gsRizz": "💘 ริซ", "gsPatterns": "🧩 แพตเทิร์น", "gsSurvival": "🧳 เอาตัวรอด", "gsRegional": "🌍 บราซิล vs โปรตุเกส", "gsTextbook": "📚 ตำรา vs จริง", "srcPron": "เสียง", "srcVocab": "คำศัพท์", "srcSurvival": "เอาตัวรอด", "srcPatterns": "แพตเทิร์น", "srcVibe": "โทน", "srcRizz": "ริซ", "srcRegional": "บราซิล vs โปรตุเกส", "srcTextbook": "ตำรา vs จริง", "srcQuiz": "ควิซ", "proNoteVocab": "คำ PRO ({vocP} จาก {voc}) ปลดล็อกด้วย MalPop Pro คำ SAMPLE {vocS} คำเปิดดูได้เลย", "proNoteVibe": "ชุดโทน PRO ({vbP} จาก {vb}) ปลดล็อกด้วย MalPop Pro ชุด SAMPLE {vbS} ชุด (ชุดแรกของแต่ละหมวด) เปิดดูได้เลย", "proNoteRizz": "เส้น Rizz PRO ({rzP} จาก {rz}) เปิดด้วย MalPop Pro {rzS} SAMPLE บรรทัด (2 ต่อกลุ่ม) เปิดอยู่ในขณะนี้", "proNotePatterns": "แพตเทิร์น PRO ({patP} จาก {pat}) ปลดล็อกด้วย MalPop Pro แพตเทิร์น SAMPLE {patS} เปิดดูได้เลย", "proNoteSurvival": "ประโยค PRO ({survP} จาก {surv}) ปลดล็อกด้วย MalPop Pro ประโยค SAMPLE {survS} (5–6 ต่อหมวด) เปิดดูได้เลย", "proNoteRegional": "การ์ดระดับภูมิภาค PRO ({rgP} จาก {rg}) ปลดล็อคด้วย MalPop Pro การ์ดตัวอย่าง {rgS} — 6 ใบในทุกภูมิภาค — เปิดให้บริการแล้ว", "proNoteTextbook": "การ์ดตำรา-vs-จริง PRO ({tbP} จาก {tb}) ปลดล็อกด้วย MalPop Pro การ์ด SAMPLE {tbS} เปิดดูได้เลย", "proF8t": "คำศัพท์ · แพตเทิร์น · เอาตัวรอด · ภูมิภาค · ตำรา vs จริง — ทุกการ์ด PRO", "proF8s": "รายการ SAMPLE เปิดดูได้เลย", "emgTitle": "หมายเลขฉุกเฉิน — แตะเพื่อโทร", "emg911": "สหรัฐฯ · ตำรวจ · ดับเพลิง · รถพยาบาล", "emg999": "สหราชอาณาจักร · เหตุฉุกเฉิน (ตำรวจ · ดับเพลิง · รถพยาบาล)", "emg112": "โปรตุเกสและยุโรป (112)", "emgNote": "แตะเพื่อโทรออกจากมือถือทันที หากคุณกำลังตกอยู่ในอันตราย ให้โทรหมายเลขฉุกเฉินในพื้นที่ก่อน", "ewTitle": "วอลเปเปอร์ฉุกเฉินสำหรับท่องเที่ยว 9:16", "ewSub": "ขนาดหน้าจอล็อก (1080×1920) มีหมายเลขฉุกเฉิน ข้อมูลแพ้อาหาร และที่อยู่โรงแรม บันทึกเป็น PNG", "ewPeanut": "ไม่ใส่ถั่วลิสง", "ewPork": "ไม่ใส่หมู", "ewShellfish": "ไม่ใส่อาหารทะเลมีเปลือก", "ewMild": "ไม่เผ็ด", "ewVeg": "มังสวิรัติ", "ewPlacePh": "โรงแรมหรือที่อยู่ (ไม่บังคับ)", "ewGen": "สร้างวอลเปเปอร์ · บันทึก PNG", "ewPreviewAlt": "ตัวอย่างวอลเปเปอร์ฉุกเฉิน", "ewSavedToast": "บันทึก PNG วอลเปเปอร์ฉุกเฉินแล้ว", "ewDownload": "บันทึก PNG", "ewShare": "แชร์", "ewShareTitle": "แชร์วอลเปเปอร์ฉุกเฉินสำหรับท่องเที่ยว", "pronCount": "{n} เสียง", "pronCountOne": "1 เสียง", "questAria": "คอร์สวันละ 3 นาที", "questTitle": "🔥 คอร์ส 3 นาทีวันนี้", "questProgress": "{n} / 3 เสร็จแล้ว", "questListen": "ฟัง 3 ครั้ง", "questSave": "บุ๊กมาร์กหรือทบทวน 1", "questQuiz": "ทำควิซ 1 ชุด", "questDoneMsg": "🎉 มาลป็อปปี้: คอร์ส 3 นาทีของวันนี้เสร็จแล้ว! เจอกันพรุ่งนี้", "questStreak": "🔥 ต่อเนื่อง {n} วัน", "questStreakZero": "🔥 เริ่มวันนี้", "questFreezeTitle": "ตั๋วแช่แข็งสตรีคสัปดาห์ละ 1 ครั้ง — เติมทุกวันจันทร์ และใช้ให้เองเมื่อขาด 1 วัน", "questWeekAria": "ปฏิทินเปลวไฟสัปดาห์นี้", "questDays": "จ,อ,พ,พฤ,ศ,ส,อา", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 ทบทวน", "questSrsDue": "ทบทวนวันนี้: {n}", "questNoDue": "ไม่มีทบทวนวันนี้", "srsKicker": "🔁 สมุดทบทวน · 1 · 3 · 7 · 14 วัน", "srsTitle": "เจอกันอีกครั้ง", "srsSub": "การ์ดที่ตอบผิดหรือบันทึกไว้จะกลับมาอีกครั้งในวันที่ مناسب — 1, 3, 7 และ 14 วันถัดไป", "srsEmptyTitle": "ยังไม่มีอะไรต้องทบทวน", "srsEmptyBody": "กด ＋ ทบทวนบนการ์ดใดก็ได้ หรือตอบควิซผิด — จะเข้ามาที่นี่อัตโนมัติ", "srsDue": "ทบทวนวันนี้: {n}", "srsTotal": "ในสมุดมี {n} ใบ", "srsProgress": "{i} / {n}", "srsShow": "ดูความหมาย", "srsGood": "จำได้ ✓", "srsForgot": "ยังไม่แน่ใจ ✗", "srsNext": "ทบทวนครั้งต่อไป: อีก {n} วัน", "srsWrongNote": "ไม่เป็นไร — พรุ่งนี้เจอกันอีก", "srsDoneTitle": "ทบทวนครบแล้ว!", "srsDoneBody": "วันนี้ทบทวน {n} ใบ", "srsClose": "เสร็จ", "srsMore": "ทบทวนต่อ", "srsLimit": "วันนี้ทบทวนไปแล้ว {n} ใบ — Pro ไม่จำกัด", "srsAdd": "＋ ทบทวน", "srsAdded": "✓ ทบทวน", "srsAddAria": "เพิ่มในสมุดทบทวน", "srsToast": "เพิ่มในสมุดทบทวนแล้ว — ทบทวนครั้งแรกใน 1 วัน", "srsAlready": "การ์ดนี้อยู่ในสมุดทบทวนแล้ว", "srsStep": "ขั้น {b}/4 · ครั้งต่อไปอีก {d} วัน", "srsFront": "นึกถึงความหมาย", "proNoteSrs": "สมุดทบทวน: ทบทวนได้สูงสุด 10 ใบ/วัน — Pro ไม่จำกัด", "proF9t": "สมุดทบทวน (1 · 3 · 7 · 14 วัน) — ไม่จำกัด", "proF9s": "ทบทวนได้ 10 ใบ/วัน · ไม่จำกัดด้วย Pro", "tqLaunch": "🌡️ ควิซ Vibe Lab", "tqKicker": "🌡️ Vibe Lab · ควิซระดับความสุภาพ", "tqTitle": "ประโยคนี้อยู่ระดับไหน?", "tqSub": "อ่านสถานการณ์ เลือกภาษาโปรตุเกสที่เหมาะสม — ผู้พลาดไปที่สมุดบันทึกของคุณโดยตรง", "tqQTemp": "ประโยคนี้เป็นระดับไหน?", "tqQPick": "เลือกประโยคภาษาโปรตุเกสที่เหมาะกับอุณหภูมินี้", "tqSituation": "สถานการณ์", "tqCorrect": "ถูกต้อง!", "tqWrong": "เกือบถูก — ไฮไลต์คำตอบที่ถูกแล้ว", "tqWhy": "👃 จุดน้ำเสียง", "tqCompare": "ทั้ง 3 ระดับ", "tqSaveSet": "⭐ บันทึกชุดนี้", "tqSavedSet": "✓ บันทึกในทบทวนแล้ว", "tqNext": "ถัดไป →", "tqSeeResult": "ดูผลลัพธ์", "tqDoneTitle": "จบVibe Lab!", "tqDoneScore": "ถูก {s} จาก {n}", "tqDoneBest": "ดีที่สุดวันนี้: {n} / 5", "tqPractice": "ฝึกอีก 5 ข้อ (Pro)", "tqClose": "เสร็จ", "tqDaily": "วันนี้: {n} / 5 ข้อ · Pro ไม่จำกัด", "tqLimitTitle": "ทำครบ 5 ข้อของวันนี้แล้ว", "tqLimitBody": "Pro ปลดล็อกการฝึกไม่จำกัดในทั้ง {vb} สถานการณ์", "tqWrongAdded": "เพิ่มในสมุดทบทวนแล้ว", "tqSayIn": "พูดแบบ{level}ยังไง?", "tqProgress": "{i} / {n}", "tqSaveToast": "บันทึกในสมุดทบทวนแล้ว", "proNoteToneQuiz": "Tone Lab: วันละ 5 ข้อ — Pro ฝึกได้ไม่จำกัดในทั้ง {vb} ชุด", "proF10t": "ควิซ Vibe Lab — ไม่จำกัด", "proF10s": "วันละ 5 ข้อ · {vb} สถานการณ์ · ไม่จำกัดด้วย Pro", "micAria": "ค้นหาด้วยไมโครโฟน", "micStopAria": "หยุดไมโครโฟน", "micHint": "🎙️ พูดใส่ไมโครโฟนได้เลย", "micListening": "กำลังฟัง… พูดได้เลย", "micUnsupported": "เบราว์เซอร์นี้ไม่รองรับการค้นหาด้วยเสียง", "micDenied": "สิทธิ์ไมโครโฟนถูกปฏิเสธ", "micError": "ไมโครโฟนขัดข้อง — ลองอีกครั้ง", "micNoSpeech": "ฟังไม่ชัด — พูดใหม่อีกครั้ง", "micResultToast": "ค้นหาด้วยเสียง: “{q}”", "handsfreeBtn": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรี", "handsfreeStop": "หยุดโหมดแฮนด์ฟรี", "handsfreeNow": "กำลังเล่น · {i}/{n}", "handsfreeNextAria": "ประโยคถัดไป", "handsfreeCloseAria": "ปิดเครื่องเล่น", "handsfreeDone": "ฟังต่อเนื่องจบแล้ว! เก่งมาก", "handsfreeEmpty": "ไม่มีประโยคให้ฟังในรายการนี้", "handsfreeTrialToast": "ฟังตัวอย่าง 3 ประโยคครบแล้ว — Pro ฟังได้ไม่จำกัด", "proNoteMic": "🎙️ ค้นหาด้วยเสียงไมโครโฟนเป็นของ MalPop Pro — รองรับการรู้จำเสียง 10 ภาษาและเติมคำลงช่องค้นหาให้ทันที", "proNoteHandsfree": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรีไม่จำกัดใน Pro — รุ่น 일반ฟังตัวอย่าง 3 ประโยคแล้วเปิดแจ้งเตือน Pro", "klookTitle": "🎟️ ตั๋วท่องเที่ยวและทัวร์ · Klook", "klookSub": "บริการรับส่งสนามบิน ตั๋วรถไฟและรถบัส ตั๋วสถานที่ท่องเที่ยว ทัวร์แบบไปเช้าเย็นกลับ และ eSIM — จองล่วงหน้ากับ Klook", "klookBtn": "🎟️ จองผ่าน Klook ↗", "klookNote": "ลิงก์พันธมิตร: เราอาจได้รับค่าคอมมิชชั่นเล็กน้อยโดยคุณไม่ต้องจ่ายเพิ่ม", "vocLoading": "กำลังโหลดคำศัพท์…", "tabBusiness": "💼 ธุรกิจ ({bz})", "tabHumor": "😂 อารมณ์ขัน ({hm})", "tabLiteral": "🔄 แปลตรง→เป็นธรรมชาติ ({lt})", "tabConnectors": "🔗 คำเชื่อม ({gw})", "bizTitle": "ภาษาโปรตุเกสเพื่อธุรกิจ — {bz} ประโยค", "bizSub": "อีเมล การประชุม กำหนดการ การเจรจา คำเรียก: 5 หมวด × 28 🔊 ฟัง ⭐ บันทึก 🔁 ทบทวน", "bizTipTag": "วิธีใช้", "proNoteBusiness": "ประโยค PRO ({bzP} จาก {bz}) ปลดล็อกด้วย MalPop Pro · SAMPLE {bzS} ประโยค (หมวดละ 4) ดูได้เลย", "humTitle": "อารมณ์ขันและความหมายแฝง — {hm}", "humSub": "พูดอย่าง หมายอีกอย่าง: ปฏิเสธนุ่มนวล พูดถ่อมตัว ประชด หยอกล้อ สำนวน และความหมายแฝง พร้อมทิปอ่านใจ", "humSaid": "เขาพูดแบบนี้", "humLiteral": "ความหมายตรงตัว", "humReal": "ความหมายจริง", "humNunchi": "ทิปอ่านใจ", "proNoteHumor": "รายการ PRO ({hmP} จาก {hm}) ปลดล็อกด้วย MalPop Pro · SAMPLE {hmS} รายการ (หมวดละ 5) ดูได้เลย", "litTitle": "แปลตรง→ภาษาโปรตุเกสธรรมชาติ — {lt} คู่", "litSub": "❌ แปลตรงตัว แบบตำรา → ✅ ภาษาโปรตุเกสธรรมชาติที่เจ้าของภาษาพูดจริง พร้อมเหตุผลสั้น ๆ", "litWrong": "แปลตรงตัว (ฟังดูแปลก)", "litRight": "ภาษาโปรตุเกสธรรมชาติ", "litWhy": "เหตุผล", "litCount": "{n} คู่", "litCountOne": "1 คู่", "proNoteLiteral": "คู่ PRO ({ltP} จาก {lt}) ปลดล็อกด้วย MalPop Pro · SAMPLE {ltS} คู่ (หมวดละ 4) ดูได้เลย", "connTitle": "คำเชื่อม — แพ็ก {gw}", "connSub": "mas · né · tá · tipo · então · valeu · nossa · ônibus ↔ autocarro… {gw} ประโยคกาวคำที่มีความหมายบรรทัดเดียวเริ่มต้นและหนึ่งตัวอย่าง", "connGuideTitle": "🔗 คำเชื่อมคืออะไร?", "connGuideBody": "เป็นคำ \"กาว\" ที่เชื่อมประโยคเข้าด้วยกัน เรียนรู้เพียงคำเดียวก็ทำให้พูดเป็นธรรมชาติขึ้นมาก", "connEasy": "ความหมายง่าย ๆ", "connExample": "ตัวอย่าง", "gwCount": "{n} คำ", "gwCountOne": "1 คำ", "proNoteConnectors": "คำกาว PRO ({gwP} จาก {gw}) เปิดด้วย MalPop Pro {gwS} คำตัวอย่าง (3 คำต่อหมวดหมู่) เปิดอยู่ในขณะนี้", "gsBusiness": "💼 ธุรกิจ", "gsHumor": "😂 อารมณ์ขัน", "gsLiteral": "🔄 ภาษาโปรตุเกสธรรมชาติ", "gsConnectors": "🔗 คำเชื่อม", "srcBusiness": "ธุรกิจ", "srcHumor": "อารมณ์ขัน", "srcLiteral": "ภาษาโปรตุเกสธรรมชาติ", "srcConnectors": "คำเชื่อม", "emg190": "ตำรวจ (190)", "emg192": "รถพยาบาล (192)", "emg193": "ดับเพลิง (193)", "dialBr": "บราซิล (PT-BR)", "dialPt": "โปรตุเกส (PT-PT)"},
    "fr": {"wpText": "pt.malpop.com · v2.0", "langAria": "Langue de l'apprenant", "searchBtn": "Rechercher", "searchAria": "Rechercher dans tous les onglets", "streakOne": "🔥 Série de 1 jour", "streakMany": "🔥 Série de {n} jours", "heroTitle": "Parlez un vrai portugais brésilien,<br>une bulle à la fois.", "heroSub": "{pron} sons · {voc} vocabulaire · {vb} ambiance · {rz} rizz · {pat} modèles · {surv} survie · {rg} Brésil vs Portugal · {tb} manuel vs réel · {gw} mots de liaison", "phonTitle": "Phonétique facile", "phonSample": "style « oh-LAH »", "phonAria": "Phonétique facile", "tabPron": "🔤 Sons ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Structures ({pat})", "tabSurvival": "🧳 Survie ({surv})", "tabRegional": "🇧🇷 Brésil vs Portugal ({rg})", "tabTextbook": "📚 Manuel vs Réel ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modes", "pronTitle": "Prononciation, voyelles nasales et nh/lh/rr — sons {pron}", "pronSub": "Voyelles nasales (ã · õ · ão) · voyelles ouvertes et fermées · nh · lh · ç · r/rr · accents et marques d'accent · Sons du Brésil contre le Portugal — avec 1,0x / 0,8x / 🔁 3x TTS.", "pronAll": "Tous · {n}", "pronIpa": "API", "pronSay": "Dis-le ainsi", "pronTip": "Comment faire le son", "pronEx": "Phrases d'exemple", "pronPick": "Touche une tuile de son pour l'entendre.", "pronFoot": "Astuce : n'essaie pas de dire chaque mot parfaitement — lie les mots comme un natif. Touche une tuile pour l'entendre à 1.0x ou 0.8x, ou en boucle 3 fois.", "pronG": "Groupe de sons", "vocTitle": "Vocabulaire - {voc} mots essentiels", "vocSub": "{voc} mots à haute fréquence dans 43 catégories. Appuyez sur 🔊 pour entendre le mot, puis l'exemple à 1,0x ou 0,8x. ⭐ enregistre pour plus tard.", "vocSearch": "Recherchez le portugais ou votre langue…", "vocAll": "Tous · {n}", "vocSaved": "⭐ Enregistrés · {n}", "vocCount": "{n} mots", "vocCountOne": "1 mot", "vocExLabel": "EXEMPLE", "vocEmptySearch": "Aucun mot ne correspond. Essaie un autre mot.", "vocEmptySaved": "Pas encore de mots enregistrés — touche ⭐ sur n'importe quel mot.", "vocEmptyCat": "Pas encore de mots dans cette catégorie.", "metaHint": "{s} SAMPLE · {p} PRO · touche 🔊 pour entendre", "sample": "SAMPLE", "pro": "PRO", "tipTag": "ASTUCE", "noteTag": "NOTE", "vibeTag": "VIBE", "listen": "Écouter 1.0x", "slow": "Lent 0.8x", "survLock": "🔒 Débloque avec MalPop Pro", "survSavedOn": "Enregistré dans ta liste ⭐", "survSavedOff": "Retiré des enregistrés", "survMore": "Voir plus · {n} restants", "starAria": "Enregistrer", "starAriaOn": "Retirer des enregistrés", "catAllDesc": "Toutes les catégories en une liste — filtre par situation ou cherche dans ta langue.", "catSavedDesc": "Tes éléments ⭐ restent sur cet appareil (localStorage).", "vibeTitle": "Vibe Slider — {vb} trios de température", "vibeSub": "Une situation à trois températures : décontracté → poli → formel. Fais glisser le curseur et écoute la différence.", "vibeSegAria": "Section Vibe", "vibeSegSlider": "🌡️ Curseur · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} situations", "vibeCountOne": "1 situation", "vibeEmpty": "Pas encore de situations dans cette catégorie.", "vibeLvCasual": "Nv 1 · Décontracté", "vibeLvPolite": "Nv 2 · Poli", "vibeLvFormal": "Nv 3 · Formel", "vibeLvCasualSub": "amis · détendu", "vibeLvPoliteSub": "poli · quotidien", "vibeLvFormalSub": "formel · affaires", "vibeSliderAria": "Température : décontracté, poli ou formel", "rizzTitle": "💘 Compliments & ouvertures — {rz} phrases", "rizzSub": "Des compliments sains et des ouvertures en 3 ambiances : mignon · doux · chic. Chaque carte vous indique quand l'utiliser.", "rizzAll": "Toutes · {n}", "rizzSaved": "⭐ Enregistrées · {n}", "rizzCount": "{n} phrases", "rizzCountOne": "1 phrase", "rizzTip": "QUAND L'UTILISER", "rizzEmpty": "Pas encore de phrases dans cette vibe.", "vibeLabBtn": "🌡️ Quiz Vibe Lab", "patTitle": "Structures clés — {pat} formules", "patSub": "Débutant {patB} · Voyage/Quotidien {patT} · Poli/Affaires {patE}. Change les cases et parle — chaque structure a deux exemples prêts à l'emploi.", "patPillAll": "Toutes · {n}", "patSearch": "Cherche une structure ou un exemple…", "patCount": "{n} structures", "patCountOne": "1 structure", "patSlotTag": "CASE", "patNuanceTag": "NUANCE", "patAllDesc": "Les trois niveaux dans une seule liste : filtrez par niveau ou effectuez une recherche en portugais ou dans votre langue.", "patEmptySearch": "Aucune structure ne correspond. Essaie un autre mot.", "survTitle": "Survie en voyage — {surv} phrases", "survSub": "{surv} phrases dans 29 situations réelles : aéroport, immigration, hôtel, restaurant, taxi, café, shopping, hôpital, urgence, transport, téléphone, banque, visites, voiture, objets perdus, long séjour, vie nocturne, poste, billets, salon, salle de sport, banque et Pix, bus et métro, supermarché, séjour à l'hôtel, animaux et vétérinaire, école et parents, administration, au restaurant. Appuyez sur 🔊 pour écouter, 🐢 pour ralentir, ⭐ pour enregistrer.", "survAll": "Toutes · {n}", "survSaved": "⭐ Enregistrées · {n}", "survSearch": "Recherchez le portugais ou votre langue…", "survClear": "Effacer la recherche", "survCount": "{n} phrases", "survCountOne": "1 phrase", "survEmptySearch": "Aucune phrase ne correspond. Essaie un autre mot.", "survEmptySaved": "Pas encore de phrases enregistrées — touche ⭐ sur n'importe quelle phrase.", "survEmptyCat": "Pas encore de phrases dans cette catégorie.", "dialTitle": "Brésil (BR) vs Portugal (PT) — {rg} comparaisons", "dialSub": "Portugais brésilien (PT-BR) vs portugais européen (PT-PT). Même sens, mots et sons différents.", "dialAll": "Toutes · {n}", "dialMeaning": "Ce que ça veut dire", "dialEmpty": "Pas encore de comparaisons dans cette région.", "dialUs": "Portugais brésilien", "textbookTitle": "Manuel vs vrai portugais — cartes {tb}", "textbookSub": "Ce que le manuel enseigne… et ce que disent vraiment les natifs. Uniquement des phrases originales.", "textbookTextbook": "Manuel", "textbookReal": "Vie réelle", "quizTitle": "Quiz de survie · 5 niveaux", "quizSub": "Cinq niveaux, 8 questions chacun : vocabulaire → café et shopping → voyage et hôtel → Brésil contre Portugal → manuel contre réel. Commentaires instantanés et carte de résultats partageable.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulaire", "quizLv2Name": "Café et achats", "quizLv3Name": "Voyage et hôtels", "quizLv4Name": "Brésil vs Portugal", "quizLv5Name": "Manuel vs Réel", "quizLv1Desc": "8 questions · que veut dire ce mot ?", "quizLv2Desc": "8 questions · commander, payer, acheter", "quizLv3Desc": "8 questions · aéroports, hôtels et voitures via app", "quizLv4Desc": "8 questions · que dirait un Portugais ?", "quizLv5Desc": "8 questions · que dirait vraiment un natif ?", "quizStart": "Commencer", "quizBest": "Meilleur {s}/{n}", "quizNoBest": "Pas encore joué", "quizBack": "Retour aux niveaux", "quizQof": "{i} / {n}", "quizScore": "Score {s}", "quizPromptMeaning": "Qu'est-ce que ça veut dire ?", "quizPromptPhrase": "Quelle phrase utilises-tu ici ?", "quizPromptWord": "Quel mot veut dire « {m} » ?", "quizPromptRegional": "Comment dirait quelqu'un de {r} ?", "quizPromptTextbook": "Que dirait vraiment un natif ?", "quizCorrect": "Correct ! 🎉", "quizWrong": "Presque — la bonne réponse est surlignée.", "quizNext": "Suivant →", "quizSeeResult": "Voir le résultat →", "quizResultTitle": "Niveau terminé !", "quizResultScore": "{s} / {n} correctes", "quizResultPerfect": "Parfait ! Tu parles comme un local.", "quizResultGreat": "Génial : votre portugais grandit vraiment.", "quizResultGood": "Bien joué — revois les cartes SAMPLE et réessaie.", "quizResultTry": "Bon début — explore l'onglet et reviens plus fort.", "quizShare": "Partager le résultat", "quizShareCopied": "Copié dans le presse-papiers !", "quizPlayAgain": "Rejouer", "quizNextLevel": "Niveau suivant →", "quizAllLevels": "← Tous les niveaux", "quizShareTitle": "MalPop Portuguese — Quiz de survie", "quizShareLine": "{lv} {name} : {s}/{n}", "quizRankPerfect": "Score parfait", "quizRankGreat": "Presque parfait", "quizRankGood": "Prêt pour le voyage", "quizRankLow": "Explorateur débutant", "proTitle": "MalPop Pro", "proSub": "Débloque chaque mot, phrase, structure, carte régionale, carte manuel-vs-réel, set de vibe et phrase rizz PRO.", "priceMonthly": "Mensuel", "priceMonthlySub": "Résiliable à tout moment", "priceYearly": "Annuel", "priceYearlySub": "Essai 7 jours au lancement · 4,17 $/mois", "saveBadge": "ÉCONOMISE 40 %", "priceLifetime": "À vie au lancement", "priceLifetimeSub": "Prix de lancement · pour toujours", "perMo": "/mois", "perYr": "/an", "once": "une fois", "proCta": "Pro s'ouvre au lancement sur Google Play", "proFine": "Cet aperçu web est ouvert à la navigation. Pro se débloque avec le paiement Google Play au lancement de l'app.", "proNoteGeneric": "Les éléments PRO se débloquent avec MalPop Pro au lancement. Tout ce qui est marqué SAMPLE est à explorer dès maintenant.", "qaUnlock": "Aperçu QA : tout débloquer sur cet appareil", "qaLock": "Aperçu QA : verrouiller à nouveau", "proUnlockedToast": "Aperçu Pro activé — tous les éléments PRO sont débloqués.", "proLockedToast": "Aperçu Pro désactivé — limites SAMPLE rétablies.", "soonToast": "Pro s'ouvre au lancement — profite des SAMPLE pour l'instant.", "close": "Fermer", "footTerms": "Conditions : aperçu éducatif. Les éléments SAMPLE sont ouverts ; les PRO se débloquent avec MalPop Pro. Toutes les phrases sont originales, non copiées de manuels, d'émissions ou d'éditeurs.", "footPrivacy": "Politique de confidentialité", "footContact": "Contact", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop portugais v2.0", "ttsUnsupported": "La voix n'est pas disponible sur ce navigateur — lis le guide de prononciation à voix haute.", "ttsNoVoice": "🔈 Aucune voix pour cette langue sur cet appareil pour l'instant — la voix par défaut est utilisée. Tu peux ajouter des voix dans les réglages de l'appareil.", "loop3": "🔁 3x", "loop3Aria": "Lire 3 fois : 1.0x, 0.8x, 1.0x", "loopStopAria": "Arrêter la répétition", "gsearchTitle": "🔍 Chercher partout", "gsearchPh": "Recherchez le portugais ou votre langue…", "gsearchHint": "{n} résultats dans tous les onglets", "gsearchEmpty": "Aucun résultat — essaie un autre mot.", "gsearchStart": "Cherche dans les {all} éléments de tous les onglets — tape un mot en portugais ou dans ta langue.", "gsearchGo": "Ouvrir l'onglet", "gsPron": "🔤 Sons", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Structures", "gsSurvival": "🧳 Survie", "gsRegional": "🌍 Brésil vs Portugal", "gsTextbook": "📚 Manuel vs Réel", "srcPron": "Sons", "srcVocab": "Vocab", "srcSurvival": "Survie", "srcPatterns": "Structures", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Brésil vs Portugal", "srcTextbook": "Manuel vs Réel", "srcQuiz": "Quiz", "proNoteVocab": "Les mots PRO ({vocP} sur {voc}) se débloquent avec MalPop Pro. {vocS} mots SAMPLE sont ouverts maintenant.", "proNoteVibe": "Les sets de vibe PRO ({vbP} sur {vb}) se débloquent avec MalPop Pro. {vbS} sets SAMPLE — le premier de chaque catégorie — sont ouverts maintenant.", "proNoteRizz": "Les lignes PRO rizz ({rzP} de {rz}) s'ouvrent avec MalPop Pro. Les lignes d'échantillons {rzS} (2 par groupe) sont ouvertes en ce moment.", "proNotePatterns": "Les structures PRO ({patP} sur {pat}) se débloquent avec MalPop Pro. {patS} structures SAMPLE sont ouvertes maintenant.", "proNoteSurvival": "Les phrases PRO ({survP} sur {surv}) se débloquent avec MalPop Pro. {survS} phrases SAMPLE — 5–6 par catégorie — sont ouvertes maintenant.", "proNoteRegional": "Les cartes régionales PRO ({rgP} sur {rg}) se débloquent avec MalPop Pro. Les cartes SAMPLE {rgS} – 6 dans chaque région – sont maintenant ouvertes.", "proNoteTextbook": "Les cartes manuel-vs-réel PRO ({tbP} sur {tb}) se débloquent avec MalPop Pro. {tbS} cartes SAMPLE sont ouvertes maintenant.", "proF8t": "Vocab · Structures · Survie · Régions · Manuel vs Réel — chaque carte PRO", "proF8s": "Les éléments SAMPLE sont ouverts maintenant", "emgTitle": "Numéros d'urgence — touchez pour appeler", "emg911": "États-Unis · Police · Pompiers · Ambulance", "emg999": "Royaume-Uni · Urgences (Police · Pompiers · Ambulance)", "emg112": "Portugal et Europe (112)", "emgNote": "Touchez pour appeler depuis votre téléphone. Si vous êtes en danger maintenant, appelez d'abord le numéro d'urgence local.", "ewTitle": "Fond d'écran d'urgence de voyage 9:16", "ewSub": "Format écran de verrouillage (1080×1920) avec les numéros d'urgence, vos allergies et l'adresse de l'hôtel — enregistré en PNG.", "ewPeanut": "Sans arachides", "ewPork": "Sans porc", "ewShellfish": "Sans crustacés", "ewMild": "Peu épicé", "ewVeg": "Végétarien", "ewPlacePh": "Hôtel ou adresse (facultatif)", "ewGen": "Créer le fond · enregistrer PNG", "ewPreviewAlt": "Aperçu du fond d'urgence", "ewSavedToast": "Fond d'urgence PNG enregistré.", "ewDownload": "Enregistrer PNG", "ewShare": "Partager", "ewShareTitle": "Partager le fond d'urgence de voyage", "pronCount": "{n} sons", "pronCountOne": "1 son", "questAria": "Cours quotidien de 3 minutes", "questTitle": "🔥 Cours de 3 minutes du jour", "questProgress": "{n} / 3 terminés", "questListen": "Écouter 3×", "questSave": "Favori ou révision 1", "questQuiz": "Terminer 1 quiz", "questDoneMsg": "🎉 Malpopi : cours de 3 minutes terminé ! À demain.", "questStreak": "🔥 Série de {n} jours", "questStreakZero": "🔥 Commence aujourd'hui", "questFreezeTitle": "Gel hebdomadaire de série — rechargé chaque lundi, utilisé automatiquement si tu manques un jour", "questWeekAria": "Calendrier des flammes de la semaine", "questDays": "L,M,M,J,V,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Révision", "questSrsDue": "Révision du jour : {n}", "questNoDue": "Rien à réviser", "srsKicker": "🔁 CARNET DE RÉVISION · 1 · 3 · 7 · 14 JOURS", "srsTitle": "On se revoit", "srsSub": "Les cartes ratées ou enregistrées reviennent le bon jour — 1, 3, 7 et 14 jours après.", "srsEmptyTitle": "Rien à réviser pour l'instant", "srsEmptyBody": "Appuie sur ＋ Révision sur une carte, ou rate une question de quiz — ça arrive ici tout seul.", "srsDue": "Révision du jour : {n}", "srsTotal": "{n} dans ton carnet", "srsProgress": "{i} / {n}", "srsShow": "Voir le sens", "srsGood": "Je m'en souviens ✓", "srsForgot": "Pas encore ✗", "srsNext": "Prochaine révision : dans {n} jour(s)", "srsWrongNote": "Pas grave — on se revoit demain.", "srsDoneTitle": "Révision terminée !", "srsDoneBody": "{n} cartes révisées aujourd'hui.", "srsClose": "Terminé", "srsMore": "Réviser encore", "srsLimit": "Tu as révisé {n} cartes aujourd'hui — avec Pro, c'est illimité.", "srsAdd": "＋ Révision", "srsAdded": "✓ Révision", "srsAddAria": "Ajouter au carnet de révision", "srsToast": "Ajouté au carnet de révision — première révision dans 1 jour.", "srsAlready": "Cette carte est déjà dans ton carnet de révision.", "srsStep": "Étape {b}/4 · prochaine dans {d} jours", "srsFront": "Rappelle-toi le sens", "proNoteSrs": "Carnet de révision : jusqu'à 10 révisions par jour — illimité avec Pro.", "proF9t": "Carnet de révision (1 · 3 · 7 · 14 jours) — illimité", "proF9s": "10 révisions par jour à essayer · illimité avec Pro", "tqLaunch": "🌡️ Quiz du Vibe Lab", "tqKicker": "🌡️ LABO TON · QUIZ DE TEMPÉRATURE", "tqTitle": "À quelle température ?", "tqSub": "Lisez la situation, choisissez le bon portugais – les échecs vont directement dans votre carnet de révision.", "tqQTemp": "Quelle est la température de cette phrase ?", "tqQPick": "Choisissez la phrase portugaise qui correspond à cette température", "tqSituation": "Situation", "tqCorrect": "Correct !", "tqWrong": "Presque — la bonne réponse est surlignée.", "tqWhy": "👃 Point nuance", "tqCompare": "Les 3 températures", "tqSaveSet": "⭐ Enregistrer ce trio", "tqSavedSet": "✓ Enregistré en révision", "tqNext": "Suivant →", "tqSeeResult": "Voir le résultat", "tqDoneTitle": "Vibe Lab terminé !", "tqDoneScore": "{s} / {n} correctes", "tqDoneBest": "Meilleur du jour : {n} / 5", "tqPractice": "S'entraîner sur 5 de plus (Pro)", "tqClose": "Terminé", "tqDaily": "Aujourd'hui : {n} / 5 répondues · Pro illimité", "tqLimitTitle": "Tu as terminé les 5 questions du jour", "tqLimitBody": "Pro débloque des séries illimitées sur les {vb} situations.", "tqWrongAdded": "Ajouté à ton carnet de révision.", "tqSayIn": "On le dit comment en {level} ?", "tqProgress": "{i} / {n}", "tqSaveToast": "Enregistré dans le carnet de révision.", "proNoteToneQuiz": "Tone Lab : 5 questions par jour — Pro ajoute un entraînement illimité sur les {vb} séries.", "proF10t": "Quiz du Vibe Lab — entraînement illimité", "proF10s": "5 questions par jour · {vb} situations · illimité avec Pro", "micAria": "Rechercher au micro", "micStopAria": "Arrêter le micro", "micHint": "🎙️ Parlez au micro", "micListening": "J'écoute… parlez", "micUnsupported": "Ce navigateur ne prend pas en charge la recherche vocale.", "micDenied": "L'accès au micro a été refusé.", "micError": "Erreur de micro — réessayez.", "micNoSpeech": "Je n'ai rien entendu — réessayez.", "micResultToast": "Recherche vocale : « {q} »", "handsfreeBtn": "🎧 Écoute mains libres", "handsfreeStop": "Arrêter mains libres", "handsfreeNow": "Lecture en cours · {i}/{n}", "handsfreeNextAria": "Suivant", "handsfreeCloseAria": "Fermer le lecteur", "handsfreeDone": "Écoute terminée ! Bravo.", "handsfreeEmpty": "Aucune phrase à écouter dans cette liste.", "handsfreeTrialToast": "Les 3 phrases d'essai sont finies — Pro, c'est illimité.", "proNoteMic": "🎙️ La recherche vocale est réservée à MalPop Pro — la reconnaissance vocale en 10 langues remplit le champ de recherche.", "proNoteHandsfree": "🎧 L'écoute mains libres est illimitée avec Pro — sans Pro, 3 phrases d'essai puis l'annonce Pro s'ouvre.", "klookTitle": "🎟️ Billets de voyage et circuits · Klook", "klookSub": "Transferts aéroport, billets de train et de bus, billets d'attractions, excursions d'une journée et eSIM — réservez à l'avance sur Klook.", "klookBtn": "🎟️ Réservez sur Klook ↗", "klookNote": "Lien d'affiliation : nous pouvons percevoir une petite commission sans surcoût pour vous.", "vocLoading": "Chargement des mots…", "tabBusiness": "💼 Affaires ({bz})", "tabHumor": "😂 Humour ({hm})", "tabLiteral": "🔄 Littéral→Naturel ({lt})", "tabConnectors": "🔗 Mots de liaison ({gw})", "bizTitle": "Portugais des affaires — {bz} phrases", "bizSub": "E-mail, réunions, agenda, négociation et titres : 5 catégories × 28. 🔊 écouter, ⭐ garder, 🔁 réviser.", "bizTipTag": "Mode d'emploi", "proNoteBusiness": "Les phrases PRO ({bzP} sur {bz}) s'ouvrent avec MalPop Pro. Les {bzS} SAMPLE (4 par catégorie) sont visibles.", "humTitle": "Humour et sous-entendus — {hm}", "humSub": "Ce qui est dit et ce qui est voulu : refus doux, litote, ironie, taquineries, idiomes et sous-entendus, avec la clé de lecture.", "humSaid": "Ils disent", "humLiteral": "Sens littéral", "humReal": "Vrai sens", "humNunchi": "Clé de lecture", "proNoteHumor": "Les fiches PRO ({hmP} sur {hm}) s'ouvrent avec MalPop Pro. Les {hmS} SAMPLE (5 par catégorie) sont visibles.", "litTitle": "Littéral → naturel — {lt} paires", "litSub": "❌ Traduction littérale ou de manuel → ✅ portugais naturel, avec la raison en une ligne.", "litWrong": "Littéral (bizarre)", "litRight": "Portugais naturel", "litWhy": "Pourquoi", "litCount": "{n} paires", "litCountOne": "1 paire", "proNoteLiteral": "Les paires PRO ({ltP} sur {lt}) s'ouvrent avec MalPop Pro. Les {ltS} SAMPLE (4 par catégorie) sont visibles.", "connTitle": "Mots de liaison — pack {gw}", "connSub": "mas · né · tá · tipo · então · valeu · nossa · ônibus ↔ autocarro… {gw} phrase colle des mots avec un sens débutant sur une ligne et un exemple.", "connGuideTitle": "🔗 Que sont les mots de liaison ?", "connGuideBody": "Ce sont les mots « colle » qui relient les phrases. Apprenez-en un seul et votre discours sonnera bien plus naturel.", "connEasy": "En clair", "connExample": "Exemple", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Les mots de colle PRO ({gwP} sur {gw}) s'ouvrent avec MalPop Pro. Les exemples de mots {gwS} (3 par catégorie) sont ouverts en ce moment.", "gsBusiness": "💼 Affaires", "gsHumor": "😂 Humour", "gsLiteral": "🔄 Portugais naturel", "gsConnectors": "🔗 Mots de liaison", "srcBusiness": "Affaires", "srcHumor": "Humour", "srcLiteral": "Portugais naturel", "srcConnectors": "Mots de liaison", "emg190": "Police (190)", "emg192": "Ambulance (192)", "emg193": "Pompiers (193)", "dialBr": "Brésil (PT-BR)", "dialPt": "Portugal (PT-PT)"},
    "de": {"wpText": "pt.malpop.com · v2.0", "langAria": "Lernsprache", "searchBtn": "Suchen", "searchAria": "Alle Tabs durchsuchen", "streakOne": "🔥 1 Tag in Folge", "streakMany": "🔥 {n} Tage in Folge", "heroTitle": "Sprich echtes brasilianisches Portugiesisch,<br>Pop für Pop.", "heroSub": "{pron} Laute · {voc} Vokabeln · {vb} Vibe · {rz} Rizz · {pat} Muster · {surv} Survival · {rg} Brasilien vs. Portugal · {tb} Lehrbuch vs. real · {gw} Klebewörter", "phonTitle": "Einfache Lautschrift", "phonSample": "Stil „oh-LAH“", "phonAria": "Einfache Lautschrift", "tabPron": "🔤 Laute ({pron})", "tabVocab": "📚 Vokabeln ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Muster ({pat})", "tabSurvival": "🧳 Überleben ({surv})", "tabRegional": "🇧🇷 Brasilien vs Portugal ({rg})", "tabTextbook": "📚 Lehrbuch vs Realität ({tb})", "tabQuiz": "🎮 Quiz · 5 Stufen", "tabAria": "Modi", "pronTitle": "Aussprache, Nasenvokale und nh/lh/rr – {pron} Laute", "pronSub": "Nasenvokale (ã · õ · ão) · offene und geschlossene Vokale · nh · lh · ç · r/rr · Betonung und Akzentzeichen · Laute Brasilien vs. Portugal – mit 1,0x / 0,8x / 🔁 3x TTS.", "pronAll": "Alle · {n}", "pronIpa": "IPA", "pronSay": "So sprichst du es", "pronTip": "Wie der Laut entsteht", "pronEx": "Beispielsätze", "pronPick": "Tippe auf eine Lautkachel, um sie zu hören.", "pronFoot": "Tipp: Versuche nicht jedes Wort perfekt zu sagen — verbinde die Wörter wie ein Muttersprachler. Tippe eine Kachel an, um sie bei 1.0x oder 0.8x zu hören, oder 3× in Schleife.", "pronG": "Lautgruppe", "vocTitle": "Vokabeln – {voc} wesentliche Wörter", "vocSub": "{voc} hochfrequente Wörter in 43 Kategorien. Tippen Sie auf 🔊, um das Wort zu hören, und dann auf das Beispiel mit 1,0x oder 0,8x. ⭐ speichert für später.", "vocSearch": "Suchen Sie Portugiesisch oder Ihre Sprache…", "vocAll": "Alle · {n}", "vocSaved": "⭐ Gespeichert · {n}", "vocCount": "{n} Wörter", "vocCountOne": "1 Wort", "vocExLabel": "BEISPIEL", "vocEmptySearch": "Keine Wörter gefunden. Versuche ein anderes Wort.", "vocEmptySaved": "Noch keine gespeicherten Wörter — tippe bei einem Wort auf ⭐.", "vocEmptyCat": "Noch keine Wörter in dieser Kategorie.", "metaHint": "{s} SAMPLE · {p} PRO · 🔊 antippen zum Hören", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIPP", "noteTag": "NOTIZ", "vibeTag": "VIBE", "listen": "Hören 1.0x", "slow": "Langsam 0.8x", "survLock": "🔒 Mit MalPop Pro freischalten", "survSavedOn": "In deiner Liste gespeichert ⭐", "survSavedOff": "Aus Gespeichertem entfernt", "survMore": "Mehr zeigen · {n} übrig", "starAria": "Speichern", "starAriaOn": "Aus Gespeichertem entfernen", "catAllDesc": "Alle Kategorien in einer Liste — filtere nach Situation oder suche in deiner Sprache.", "catSavedDesc": "Deine ⭐-Einträge bleiben auf diesem Gerät (localStorage).", "vibeTitle": "Vibe Slider — {vb} Temperatur-Trios", "vibeSub": "Eine Situation in drei Temperaturen: locker → höflich → formell. Ziehe den Regler und höre den Unterschied.", "vibeSegAria": "Vibe-Bereich", "vibeSegSlider": "🌡️ Regler · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} Situationen", "vibeCountOne": "1 Situation", "vibeEmpty": "Noch keine Situationen in dieser Kategorie.", "vibeLvCasual": "Stufe 1 · Locker", "vibeLvPolite": "Stufe 2 · Höflich", "vibeLvFormal": "Stufe 3 · Formell", "vibeLvCasualSub": "Freunde · entspannt", "vibeLvPoliteSub": "höflich · Alltag", "vibeLvFormalSub": "formell · Business", "vibeSliderAria": "Temperatur: locker, höflich oder formell", "rizzTitle": "💘 Komplimente & Opener — {rz} Zeilen", "rizzSub": "Wholesome compliments and openers in 3 vibes: cute · smooth · classy. Auf jeder Karte erfahren Sie, wann Sie sie verwenden müssen.", "rizzAll": "Alle · {n}", "rizzSaved": "⭐ Gespeichert · {n}", "rizzCount": "{n} Zeilen", "rizzCountOne": "1 Zeile", "rizzTip": "WANN NUTZEN", "rizzEmpty": "Noch keine Zeilen in diesem Vibe.", "vibeLabBtn": "🌡️ Vibe-Lab-Quiz", "patTitle": "Kernmuster — {pat} Formeln", "patSub": "Anfänger {patB} · Reise/Alltag {patT} · Höflich/Business {patE}. Wechsle die Lücken und sprich — jedes Muster hat zwei fertige Beispiele.", "patPillAll": "Alle · {n}", "patSearch": "Muster oder Beispiele suchen…", "patCount": "{n} Muster", "patCountOne": "1 Muster", "patSlotTag": "LÜCKE", "patNuanceTag": "NUANCE", "patAllDesc": "Alle drei Niveaus in einer Liste – filtern Sie nach Niveau oder suchen Sie auf Portugiesisch oder Ihrer Sprache.", "patEmptySearch": "Keine Muster gefunden. Versuche ein anderes Wort.", "survTitle": "Reise-Überleben — {surv} Sätze", "survSub": "{surv}-Sätze in 29 realen Situationen – Flughafen, Einwanderung, Hotel, Restaurant, Taxi, Café, Einkaufen, Krankenhaus, Notfall, Transport, Telefon, Bank, Besichtigung, Mietwagen, Fundbüro, Langzeitaufenthalt, Nachtleben, Post, Tickets, Salon, Fitnessstudio, Bank & Pix, Bus & U-Bahn, Supermarkt, Hotelaufenthalt, Haustier & Tierarzt, Schule & Eltern, Behörden, Essen gehen. Tippen Sie zum Anhören auf 🔊, zum Langsamhören auf 🐢 und zum Speichern auf ⭐.", "survAll": "Alle · {n}", "survSaved": "⭐ Gespeichert · {n}", "survSearch": "Suchen Sie Portugiesisch oder Ihre Sprache…", "survClear": "Suche löschen", "survCount": "{n} Sätze", "survCountOne": "1 Satz", "survEmptySearch": "Keine Sätze gefunden. Versuche ein anderes Wort.", "survEmptySaved": "Noch keine gespeicherten Sätze — tippe bei einem Satz auf ⭐.", "survEmptyCat": "Noch keine Sätze in dieser Kategorie.", "dialTitle": "Brasilien (BR) vs. Portugal (PT) – {rg} Vergleiche", "dialSub": "Brasilianisches Portugiesisch (PT-BR) vs. europäisches Portugiesisch (PT-PT). Gleiche Bedeutung, andere Wörter – und Laute.", "dialAll": "Alle · {n}", "dialMeaning": "Was es bedeutet", "dialEmpty": "Noch keine Vergleiche in dieser Region.", "dialUs": "Brasilianisches Portugiesisch", "textbookTitle": "Lehrbuch gegen echtes Portugiesisch – {tb} Karten", "textbookSub": "Was das Lehrbuch lehrt… und was Muttersprachler wirklich sagen. Nur eigene Sätze.", "textbookTextbook": "Lehrbuch", "textbookReal": "Echte Welt", "quizTitle": "Überlebens-Quiz · 5 Stufen", "quizSub": "Fünf Niveaus, jeweils 8 Fragen: Vokabeln → Café & Einkaufen → Reisen & Hotel → Brasilien vs. Portugal → Lehrbuch vs. real. Sofortiges Feedback und eine gemeinsam nutzbare Ergebniskarte.", "quizLvBadge": "STUFE {n}", "quizLv1Name": "Wortschatz", "quizLv2Name": "Café & Einkaufen", "quizLv3Name": "Reise & Hotels", "quizLv4Name": "Brasilien vs. Portugal", "quizLv5Name": "Lehrbuch vs Realität", "quizLv1Desc": "8 Fragen · was bedeutet dieses Wort?", "quizLv2Desc": "8 Fragen · bestellen, zahlen, einkaufen", "quizLv3Desc": "8 Fragen · Flughäfen, Hotels und App-Taxis", "quizLv4Desc": "8 Fragen · Was würde ein Portugiese sagen?", "quizLv5Desc": "8 Fragen · was würde ein Muttersprachler wirklich sagen?", "quizStart": "Start", "quizBest": "Bestes {s}/{n}", "quizNoBest": "Noch nicht gespielt", "quizBack": "Zurück zu den Stufen", "quizQof": "{i} / {n}", "quizScore": "Punkte {s}", "quizPromptMeaning": "Was bedeutet das?", "quizPromptPhrase": "Welchen Satz nutzt du hier?", "quizPromptWord": "Welches Wort bedeutet „{m}“?", "quizPromptRegional": "Wie würde jemand aus {r} das sagen?", "quizPromptTextbook": "Was würde ein Muttersprachler wirklich sagen?", "quizCorrect": "Richtig! 🎉", "quizWrong": "Fast — die richtige Antwort ist markiert.", "quizNext": "Weiter →", "quizSeeResult": "Ergebnis ansehen →", "quizResultTitle": "Stufe geschafft!", "quizResultScore": "{s} / {n} richtig", "quizResultPerfect": "Perfekt! Du sprichst wie ein Einheimischer.", "quizResultGreat": "Großartig – Ihr Portugiesisch wächst wirklich.", "quizResultGood": "Gut gemacht — schau dir die SAMPLE-Karten an und versuche es noch einmal.", "quizResultTry": "Guter Start — schau dich im Tab um und komm stärker zurück.", "quizShare": "Ergebnis teilen", "quizShareCopied": "In die Zwischenablage kopiert!", "quizPlayAgain": "Nochmal spielen", "quizNextLevel": "Nächste Stufe →", "quizAllLevels": "← Alle Stufen", "quizShareTitle": "MalPop Portuguese — Überlebensquiz", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Perfekte Punktzahl", "quizRankGreat": "Fast perfekt", "quizRankGood": "Reisebereit", "quizRankLow": "Neuling-Entdecker", "proTitle": "MalPop Pro", "proSub": "Schalte jedes PRO-Wort, jeden Satz, jedes Muster, jede Regionskarte, Lehrbuch-vs-Realität-Karte, jedes Vibe-Set und jede Rizz-Zeile frei.", "priceMonthly": "Monatlich", "priceMonthlySub": "Jederzeit kündbar", "priceYearly": "Jährlich", "priceYearlySub": "7 Tage Test zum Start · 4,17 $/Monat", "saveBadge": "40 % SPAREN", "priceLifetime": "Start-Lebenslang", "priceLifetimeSub": "Startpreis · für immer behalten", "perMo": "/Monat", "perYr": "/Jahr", "once": "einmalig", "proCta": "Pro öffnet zum Start auf Google Play", "proFine": "Diese Web-Vorschau ist zum Stöbern offen. Pro wird beim App-Start über Google Play bezahlt freigeschaltet.", "proNoteGeneric": "PRO-Elemente werden zum Start mit MalPop Pro freigeschaltet. Alles mit SAMPLE ist jetzt für dich offen.", "qaUnlock": "QA-Vorschau: alles auf diesem Gerät freischalten", "qaLock": "QA-Vorschau: wieder sperren", "proUnlockedToast": "Pro-Vorschau an — alle PRO-Elemente sind frei.", "proLockedToast": "Pro-Vorschau aus — SAMPLE-Grenzen wiederhergestellt.", "soonToast": "Pro öffnet zum Start — genieße bis dahin die SAMPLE-Elemente.", "close": "Schließen", "footTerms": "Bedingungen: Bildungsvorschau. SAMPLE-Elemente sind offen; PRO-Elemente werden mit MalPop Pro freigeschaltet. Alle Sätze sind eigene Inhalte, nicht aus Lehrbüchern, Sendungen oder Verlagen kopiert.", "footPrivacy": "Datenschutzerklärung", "footContact": "Kontakt", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Portugiesisch v2.0", "ttsUnsupported": "Sprachausgabe ist in diesem Browser nicht verfügbar — lies den Aussprache-Guide laut vor.", "ttsNoVoice": "🔈 Auf diesem Gerät gibt es noch keine Stimme für diese Sprache — die Standardstimme wird verwendet. Stimmen kannst du in den Geräteeinstellungen hinzufügen.", "loop3": "🔁 3×", "loop3Aria": "3× abspielen: 1.0x, 0.8x, 1.0x", "loopStopAria": "Wiederholung stoppen", "gsearchTitle": "🔍 Alles durchsuchen", "gsearchPh": "Suchen Sie Portugiesisch oder Ihre Sprache…", "gsearchHint": "{n} Treffer in allen Tabs", "gsearchEmpty": "Keine Treffer — versuche ein anderes Wort.", "gsearchStart": "Durchsuchen Sie alle {all} Elemente auf jeder Registerkarte – geben Sie ein Wort auf Portugiesisch oder Ihrer Sprache ein.", "gsearchGo": "Tab öffnen", "gsPron": "🔤 Laute", "gsVocab": "📚 Vokabeln", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Muster", "gsSurvival": "🧳 Überleben", "gsRegional": "🌍 Brasilien vs. Portugal", "gsTextbook": "📚 Lehrbuch vs Realität", "srcPron": "Laute", "srcVocab": "Vokabeln", "srcSurvival": "Überleben", "srcPatterns": "Muster", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Brasilien vs. Portugal", "srcTextbook": "Lehrbuch vs Realität", "srcQuiz": "Quiz", "proNoteVocab": "PRO-Wörter ({vocP} von {voc}) werden mit MalPop Pro freigeschaltet. {vocS} SAMPLE-Wörter sind jetzt offen.", "proNoteVibe": "PRO-Vibe-Sets ({vbP} von {vb}) werden mit MalPop Pro freigeschaltet. {vbS} SAMPLE-Sets — das erste pro Kategorie — sind jetzt offen.", "proNoteRizz": "PRO-Rizz-Linien ({rzP} von {rz}) werden mit MalPop Pro geöffnet. Die {rzS} SAMPLE-Zeilen (2 pro Gruppe) sind derzeit geöffnet.", "proNotePatterns": "PRO-Muster ({patP} von {pat}) werden mit MalPop Pro freigeschaltet. {patS} SAMPLE-Muster sind jetzt offen.", "proNoteSurvival": "PRO-Sätze ({survP} von {surv}) werden mit MalPop Pro freigeschaltet. {survS} SAMPLE-Sätze — 5–6 pro Kategorie — sind jetzt offen.", "proNoteRegional": "PRO-Regionalkarten ({rgP} von {rg}) werden mit MalPop Pro freigeschaltet. Die {rgS} SAMPLE-Karten – 6 in jeder Region – sind jetzt geöffnet.", "proNoteTextbook": "PRO-Lehrbuch-vs-Realität-Karten ({tbP} von {tb}) werden mit MalPop Pro freigeschaltet. {tbS} SAMPLE-Karten sind jetzt offen.", "proF8t": "Vokabeln · Muster · Überleben · Regionen · Lehrbuch vs Realität — jede PRO-Karte", "proF8s": "SAMPLE-Elemente sind jetzt offen", "emgTitle": "Notrufnummern — tippen zum Anrufen", "emg911": "USA · Polizei · Feuerwehr · Rettungsdienst", "emg999": "UK · Notruf (Polizei · Feuerwehr · Rettungsdienst)", "emg112": "Portugal & Europa (112)", "emgNote": "Tippen zum direkten Anrufen auf dem Handy. Wenn du gerade in Gefahr bist, rufe zuerst die örtliche Notrufnummer an.", "ewTitle": "9:16-Reise-Notfall-Hintergrund", "ewSub": "Sperrbildschirm-Größe (1080×1920) mit Notrufnummern, deinen Allergien und deiner Hoteladresse — als PNG gespeichert.", "ewPeanut": "Keine Erdnüsse", "ewPork": "Kein Schweinefleisch", "ewShellfish": "Keine Krustentiere", "ewMild": "Nicht scharf", "ewVeg": "Vegetarisch", "ewPlacePh": "Hotel oder Adresse (optional)", "ewGen": "Hintergrund erstellen · PNG speichern", "ewPreviewAlt": "Vorschau des Notfall-Hintergrunds", "ewSavedToast": "Notfall-Hintergrund als PNG gespeichert.", "ewDownload": "PNG speichern", "ewShare": "Teilen", "ewShareTitle": "Reise-Notfall-Hintergrund teilen", "pronCount": "{n} Laute", "pronCountOne": "1 Laut", "questAria": "Täglicher 3-Minuten-Kurs", "questTitle": "🔥 Heutiger 3-Minuten-Kurs", "questProgress": "{n} / 3 erledigt", "questListen": "3× hören", "questSave": "Lesezeichen oder Wiederholung 1", "questQuiz": "1 Quiz abschließen", "questDoneMsg": "🎉 Malpopi: Heutiger 3-Minuten-Kurs geschafft! Bis morgen.", "questStreak": "🔥 {n} Tage in Folge", "questStreakZero": "🔥 Heute starten", "questFreezeTitle": "Wöchentlicher Serien-Frost — wird jeden Montag aufgefüllt und greift automatisch, wenn du einen Tag auslässt", "questWeekAria": "Flammenkalender dieser Woche", "questDays": "M,D,M,D,F,S,S", "questToneBtn": "🌡️ Vibe-Labor", "questSrsBtn": "🔁 Wiederholung", "questSrsDue": "Heute zu wiederholen: {n}", "questNoDue": "Nichts zu wiederholen", "srsKicker": "🔁 WIEDERHOLUNGSHEFT · 1 · 3 · 7 · 14 TAGE", "srsTitle": "Wir sehen uns wieder", "srsSub": "Karten, die du verpasst oder speicherst, kommen am richtigen Tag zurück — nach 1, 3, 7 und 14 Tagen.", "srsEmptyTitle": "Noch nichts zu wiederholen", "srsEmptyBody": "Tippe auf ＋ Wiederholung bei einer Karte oder verpasse eine Quizfrage — sie landet automatisch hier.", "srsDue": "Heute zu wiederholen: {n}", "srsTotal": "{n} in deinem Heft", "srsProgress": "{i} / {n}", "srsShow": "Bedeutung zeigen", "srsGood": "Gemerkt ✓", "srsForgot": "Noch nicht ✗", "srsNext": "Nächste Wiederholung: in {n} Tag(en)", "srsWrongNote": "Kein Problem — wir sehen uns morgen wieder.", "srsDoneTitle": "Wiederholung fertig!", "srsDoneBody": "Heute {n} Karten wiederholt.", "srsClose": "Fertig", "srsMore": "Mehr wiederholen", "srsLimit": "Heute hast du {n} Karten wiederholt — mit Pro unbegrenzt.", "srsAdd": "＋ Wiederholung", "srsAdded": "✓ Wiederholung", "srsAddAria": "Zum Wiederholungsheft hinzufügen", "srsToast": "Zum Wiederholungsheft hinzugefügt — erste Wiederholung in 1 Tag.", "srsAlready": "Diese Karte ist schon im Wiederholungsheft.", "srsStep": "Stufe {b}/4 · nächste in {d} Tagen", "srsFront": "Erinnere dich an die Bedeutung", "proNoteSrs": "Wiederholungsheft: bis zu 10 Wiederholungen pro Tag — mit Pro unbegrenzt.", "proF9t": "Wiederholungsheft (1 · 3 · 7 · 14 Tage) — unbegrenzt", "proF9s": "10 Karten-Wiederholungen pro Tag zum Testen · mit Pro unbegrenzt", "tqLaunch": "🌡️ Vibe-Lab-Quiz", "tqKicker": "🌡️ TON-LABOR · TEMPERATUR-QUIZ", "tqTitle": "Welche Temperatur passt?", "tqSub": "Lesen Sie die Situation, wählen Sie das richtige Portugiesisch aus – Fehlschläge landen direkt in Ihrem Bewertungsnotizbuch.", "tqQTemp": "Welche Temperatur hat dieser Satz?", "tqQPick": "Wähle den portugiesischen Satz, der zu dieser Temperatur passt", "tqSituation": "Situation", "tqCorrect": "Richtig!", "tqWrong": "Fast — die richtige Antwort ist markiert.", "tqWhy": "👃 Gefühl-Punkt", "tqCompare": "Alle 3 Temperaturen", "tqSaveSet": "⭐ Dieses Set speichern", "tqSavedSet": "✓ In Wiederholung gespeichert", "tqNext": "Weiter →", "tqSeeResult": "Ergebnis ansehen", "tqDoneTitle": "Vibe-Labor geschafft!", "tqDoneScore": "{s} von {n} richtig", "tqDoneBest": "Bestes heute: {n} / 5", "tqPractice": "5 weitere üben (Pro)", "tqClose": "Fertig", "tqDaily": "Heute: {n} / 5 beantwortet · Pro unbegrenzt", "tqLimitTitle": "Du hast die 5 Fragen von heute geschafft", "tqLimitBody": "Pro öffnet unbegrenzte Runden in allen {vb} Situationen.", "tqWrongAdded": "Zum Wiederholungsheft hinzugefügt.", "tqSayIn": "Wie sagt man das in {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Im Wiederholungsheft gespeichert.", "proNoteToneQuiz": "Tone Lab: 5 Fragen pro Tag — Pro ergänzt unbegrenztes Üben in allen {vb} Sets.", "proF10t": "Vibe-Lab-Quiz — unbegrenzt üben", "proF10s": "5 Fragen pro Tag · {vb} Situationen · mit Pro unbegrenzt", "micAria": "Mit Mikrofon suchen", "micStopAria": "Mikrofon stoppen", "micHint": "🎙️ Sprich ins Mikrofon", "micListening": "Ich höre zu… sprich", "micUnsupported": "Dieser Browser unterstützt keine Sprachsuche.", "micDenied": "Mikrofon-Berechtigung wurde abgelehnt.", "micError": "Mikrofonfehler — versuche es erneut.", "micNoSpeech": "Nichts gehört — versuch es noch einmal.", "micResultToast": "Sprachsuche: „{q}“", "handsfreeBtn": "🎧 Freihändig hören", "handsfreeStop": "Freihändig stoppen", "handsfreeNow": "Läuft gerade · {i}/{n}", "handsfreeNextAria": "Weiter", "handsfreeCloseAria": "Player schließen", "handsfreeDone": "Durchgehört! Gut gemacht.", "handsfreeEmpty": "In dieser Liste gibt es nichts zum Anhören.", "handsfreeTrialToast": "Die 3 Probefragen sind durch — mit Pro unbegrenzt.", "proNoteMic": "🎙️ Die Sprachsuche per Mikrofon gibt es nur mit MalPop Pro – Spracherkennung in 10 Sprachen trägt deine Worte direkt ins Suchfeld ein.", "proNoteHandsfree": "🎧 Freihändiges Dauerhören ist mit Pro unbegrenzt – ohne Pro gibt es 3 Probefragen, danach öffnet sich der Pro-Hinweis.", "klookTitle": "🎟️ Reisetickets und Touren · Klook", "klookSub": "Flughafentransfers, Bahn- und Bustickets, Eintrittskarten für Sehenswürdigkeiten, Tagestouren und eSIM – buchen Sie im Voraus auf Klook.", "klookBtn": "🎟️ Auf Klook buchen ↗", "klookNote": "Affiliate-Link: Wir erhalten ggf. eine kleine Provision – ohne Mehrkosten für dich.", "vocLoading": "Wörter werden geladen…", "tabBusiness": "💼 Business ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Wörtlich→Natürlich ({lt})", "tabConnectors": "🔗 Klebewörter ({gw})", "bizTitle": "Business-Portugiesisch — {bz} Sätze", "bizSub": "E-Mail, Meetings, Termine, Verhandlung, Anrede: 5 Kategorien × 28. 🔊 hören, ⭐ speichern, 🔁 wiederholen.", "bizTipTag": "So geht's", "proNoteBusiness": "PRO-Sätze ({bzP} von {bz}) öffnen mit MalPop Pro. {bzS} SAMPLE (4 je Kategorie) sind sofort sichtbar.", "humTitle": "Humor & Zwischentöne — {hm}", "humSub": "Was gesagt wird und was gemeint ist: sanftes Nein, Untertreibung, Ironie, Neckerei, Idiome und Zwischentöne — mit Lese-Tipp.", "humSaid": "So sagen sie es", "humLiteral": "Wörtlich", "humReal": "Eigentlich gemeint", "humNunchi": "Lese-Tipp", "proNoteHumor": "PRO-Einträge ({hmP} von {hm}) öffnen mit MalPop Pro. {hmS} SAMPLE (5 je Kategorie) sind sofort sichtbar.", "litTitle": "Wörtlich → natürlich — {lt} Paare", "litSub": "❌ Wörtlich, Lehrbuchportugiesisch → ✅ natürliches Portugiesisch, mit Grund in einer Zeile.", "litWrong": "Wörtlich (klingt komisch)", "litRight": "Natürliches Portugiesisch", "litWhy": "Warum", "litCount": "{n} Paare", "litCountOne": "1 Paar", "proNoteLiteral": "PRO-Paare ({ltP} von {lt}) öffnen mit MalPop Pro. {ltS} SAMPLE (4 je Kategorie) sind sofort sichtbar.", "connTitle": "Klebewörter – {gw}-Paket", "connSub": "mas · né · tá · tipo · então · valeu · nossa · ônibus ↔ autocarro… {gw} Satzklebewörter mit einer einzeiligen Anfängerbedeutung und einem Beispiel.", "connGuideTitle": "🔗 Was sind Klebewörter?", "connGuideBody": "Sie sind die „Kleber“-Wörter, die Sätze verbinden. Lernen Sie nur eines und Ihre Sprache klingt viel natürlicher.", "connEasy": "Einfach erklärt", "connExample": "Beispiel", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "PRO-Klebewörter ({gwP} von {gw}) werden mit MalPop Pro geöffnet. Die {gwS} SAMPLE-Wörter (3 pro Kategorie) sind derzeit geöffnet.", "gsBusiness": "💼 Business", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Natürliches Portugiesisch", "gsConnectors": "🔗 Klebewörter", "srcBusiness": "Business", "srcHumor": "Humor", "srcLiteral": "Natürliches Portugiesisch", "srcConnectors": "Klebewörter", "emg190": "Polizei (190)", "emg192": "Krankenwagen (192)", "emg193": "Feuerwehr (193)", "dialBr": "Brasilien (PT-BR)", "dialPt": "Portugal (PT-PT)"},
    "id": {"wpText": "pt.malpop.com · v2.0", "langAria": "Bahasa pelajar", "searchBtn": "Cari", "searchAria": "Cari di semua tab", "streakOne": "🔥 Runtun 1 hari", "streakMany": "🔥 Runtun {n} hari", "heroTitle": "Bicara bahasa Portugis Brasil asli,<br>satu pop demi satu pop.", "heroSub": "{pron} bunyi · {voc} kosakata · {vb} getaran · {rz} rizz · {pat} pola · {surv} bertahan hidup · {rg} Brasil vs Portugal · {tb} buku teks vs nyata · {gw} kata penghubung", "phonTitle": "Fonetik mudah", "phonSample": "gaya « oh-LAH »", "phonAria": "Fonetik mudah", "tabPron": "🔤 Bunyi ({pron})", "tabVocab": "📚 Kosakata ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Pola ({pat})", "tabSurvival": "🧳 Bertahan ({surv})", "tabRegional": "🇧🇷 Brasil vs Portugal ({rg})", "tabTextbook": "📚 Buku vs Nyata ({tb})", "tabQuiz": "🎮 Kuis · 5 LV", "tabAria": "Mode", "pronTitle": "Pengucapan, vokal sengau & nh/lh/rr — bunyi {pron}", "pronSub": "Vokal hidung (ã · õ · ão) · vokal terbuka & tertutup · nh · lh · ç · r/rr · tanda tekanan & aksen · Bunyi Brasil vs Portugal — dengan 1,0x / 0,8x / 🔁 3x TTS.", "pronAll": "Semua · {n}", "pronIpa": "IPA", "pronSay": "Ucapkan begini", "pronTip": "Cara membentuk bunyi", "pronEx": "Kalimat contoh", "pronPick": "Ketuk ubin bunyi untuk mendengar.", "pronFoot": "Tips: jangan coba setiap kata sempurna — sambungkan kata seperti penutur asli. Ketuk ubin mana pun untuk mendengar 1.0x atau 0.8x, atau ulangi 3 kali.", "pronG": "Kelompok bunyi", "vocTitle": "Vocab — {voc} kata-kata penting", "vocSub": "{voc} kata-kata berfrekuensi tinggi dalam 43 kategori. Tap 🔊 untuk mendengarkan kata, lalu contoh pada 1,0x atau 0,8x. ⭐ simpan untuk nanti.", "vocSearch": "Telusuri bahasa Portugis atau bahasa Anda…", "vocAll": "Semua · {n}", "vocSaved": "⭐ Tersimpan · {n}", "vocCount": "{n} kata", "vocCountOne": "1 kata", "vocExLabel": "CONTOH", "vocEmptySearch": "Tidak ada kata yang cocok. Coba kata lain.", "vocEmptySaved": "Belum ada kata tersimpan — ketuk ⭐ pada kata mana pun.", "vocEmptyCat": "Belum ada kata di kategori ini.", "metaHint": "{s} SAMPLE · {p} PRO · ketuk 🔊 untuk mendengar", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIPS", "noteTag": "CATATAN", "vibeTag": "VIBE", "listen": "Dengar 1.0x", "slow": "Lambat 0.8x", "survLock": "🔒 Buka dengan MalPop Pro", "survSavedOn": "Disimpan ke daftarmu ⭐", "survSavedOff": "Dihapus dari simpanan", "survMore": "Lihat lebih · sisa {n}", "starAria": "Simpan", "starAriaOn": "Hapus dari simpanan", "catAllDesc": "Semua kategori dalam satu daftar — saring per situasi atau cari dalam bahasamu.", "catSavedDesc": "Item ⭐ kamu tetap di perangkat ini (localStorage).", "vibeTitle": "Vibe Slider — {vb} trio suhu", "vibeSub": "Satu situasi dalam tiga suhu: santai → sopan → formal. Geser slider dan dengar bedanya.", "vibeSegAria": "Bagian Vibe", "vibeSegSlider": "🌡️ Slider · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} situasi", "vibeCountOne": "1 situasi", "vibeEmpty": "Belum ada situasi di kategori ini.", "vibeLvCasual": "Lv 1 · Santai", "vibeLvPolite": "Lv 2 · Sopan", "vibeLvFormal": "Lv 3 · Formal", "vibeLvCasualSub": "teman · santai", "vibeLvPoliteSub": "sopan · sehari-hari", "vibeLvFormalSub": "formal · bisnis", "vibeSliderAria": "Suhu: santai, sopan, atau formal", "rizzTitle": "💘 Pujian & pembuka — {rz} kalimat", "rizzSub": "Pujian dan pembuka yang sehat dalam 3 suasana: imut · halus · berkelas. Setiap kartu memberi tahu Anda kapan harus menggunakannya.", "rizzAll": "Semua · {n}", "rizzSaved": "⭐ Tersimpan · {n}", "rizzCount": "{n} kalimat", "rizzCountOne": "1 kalimat", "rizzTip": "KAPAN DIPAKAI", "rizzEmpty": "Belum ada kalimat di vibe ini.", "vibeLabBtn": "🌡️ Kuis Vibe Lab", "patTitle": "Pola inti — {pat} formula", "patSub": "Pemula {patB} · Perjalanan/Harian {patT} · Sopan/Bisnis {patE}. Ganti isinya dan bicara — tiap pola punya dua contoh siap pakai.", "patPillAll": "Semua · {n}", "patSearch": "Cari pola atau contoh…", "patCount": "{n} pola", "patCountOne": "1 pola", "patSlotTag": "SLOT", "patNuanceTag": "NUANSA", "patAllDesc": "Ketiga level dalam satu daftar — filter berdasarkan level, atau cari dalam bahasa Portugis atau bahasa Anda.", "patEmptySearch": "Tidak ada pola yang cocok. Coba kata lain.", "survTitle": "Bertahan saat bepergian — {surv} frasa", "survSub": "frasa {surv} dalam 29 situasi kehidupan nyata — bandara, imigrasi, hotel, restoran, taksi, kafe, belanja, rumah sakit, darurat, transportasi, telepon, bank, wisata, sewa mobil, barang hilang, tinggal lama, hiburan malam, kantor pos, tiket, salon, gym, bank dan Pix, bus dan metro, supermarket, menginap di hotel, hewan peliharaan dan dokter hewan, sekolah dan orang tua, pemerintah dan dokumen, makan di luar. Ketuk 🔊 untuk mendengarkan, 🐢 untuk lambat, ⭐ untuk menyimpan.", "survAll": "Semua · {n}", "survSaved": "⭐ Tersimpan · {n}", "survSearch": "Telusuri bahasa Portugis atau bahasa Anda…", "survClear": "Hapus pencarian", "survCount": "{n} frasa", "survCountOne": "1 frasa", "survEmptySearch": "Tidak ada frasa yang cocok. Coba kata lain.", "survEmptySaved": "Belum ada frasa tersimpan — ketuk ⭐ pada frasa mana pun.", "survEmptyCat": "Belum ada frasa di kategori ini.", "dialTitle": "Brasil (BR) vs Portugal (PT) — {rg} perbandingan", "dialSub": "Bahasa Portugis Brasil (PT-BR) vs Portugis Eropa (PT-PT). Arti sama, kata dan bunyi berbeda.", "dialAll": "Semua · {n}", "dialMeaning": "Artinya", "dialEmpty": "Belum ada perbandingan di daerah ini.", "dialUs": "Bahasa Portugis Brasil", "textbookTitle": "Buku Teks vs Bahasa Portugis Asli — kartu {tb}", "textbookSub": "Apa yang diajarkan buku… dan apa yang benar-benar dikatakan penutur asli. Semua kalimat orisinal.", "textbookTextbook": "Buku", "textbookReal": "Nyata", "quizTitle": "Kuis bertahan 5 level", "quizSub": "Lima level, masing-masing 8 pertanyaan: kosakata → kafe & belanja → perjalanan & hotel → Brasil vs Portugal → buku teks vs nyata. Umpan balik instan dan kartu hasil yang dapat dibagikan.", "quizLvBadge": "LV {n}", "quizLv1Name": "Kosakata", "quizLv2Name": "Kafe & Belanja", "quizLv3Name": "Perjalanan & Hotel", "quizLv4Name": "Brasil vs Portugal", "quizLv5Name": "Buku vs Nyata", "quizLv1Desc": "8 soal · apa arti kata ini?", "quizLv2Desc": "8 soal · pesan, bayar, belanja", "quizLv3Desc": "8 pertanyaan · bandara, hotel, dan mobil aplikasi", "quizLv4Desc": "8 pertanyaan · apa yang akan dikatakan orang Portugal?", "quizLv5Desc": "8 soal · apa kata penutur asli sungguhan?", "quizStart": "Mulai", "quizBest": "Terbaik {s}/{n}", "quizNoBest": "Belum dimainkan", "quizBack": "Kembali ke level", "quizQof": "{i} / {n}", "quizScore": "Skor {s}", "quizPromptMeaning": "Apa artinya?", "quizPromptPhrase": "Frasa mana yang kamu pakai di sini?", "quizPromptWord": "Kata mana yang berarti “{m}”?", "quizPromptRegional": "Bagaimana orang {r} mengatakan ini?", "quizPromptTextbook": "Apa yang benar-benar dikatakan penutur asli?", "quizCorrect": "Benar! 🎉", "quizWrong": "Hampir — jawaban benar disorot.", "quizNext": "Berikutnya →", "quizSeeResult": "Lihat hasil →", "quizResultTitle": "Level selesai!", "quizResultScore": "{s} / {n} benar", "quizResultPerfect": "Sempurna! Kamu bicara seperti penduduk lokal.", "quizResultGreat": "Hebat — bahasa Portugis Anda benar-benar berkembang.", "quizResultGood": "Bagus — tinjau kartu SAMPLE lalu coba lagi.", "quizResultTry": "Awal yang bagus — lihat tab dulu lalu kembali lebih kuat.", "quizShare": "Bagikan hasil", "quizShareCopied": "Disalin ke papan klip!", "quizPlayAgain": "Main lagi", "quizNextLevel": "Level berikutnya →", "quizAllLevels": "← Semua level", "quizShareTitle": "MalPop Portuguese — Kuis Bertahan Hidup", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Skor Sempurna", "quizRankGreat": "Hampir Sempurna", "quizRankGood": "Siap Bepergian", "quizRankLow": "Penjelajah Pemula", "proTitle": "MalPop Pro", "proSub": "Buka semua kata, frasa, pola, kartu daerah, kartu buku-vs-nyata, set vibe, dan kalimat rizz PRO.", "priceMonthly": "Bulanan", "priceMonthlySub": "Batal kapan saja", "priceYearly": "Tahunan", "priceYearlySub": "Uji coba 7 hari saat rilis · $4,17/bln", "saveBadge": "HEMAT 40%", "priceLifetime": "Seumur Hidup Rilis", "priceLifetimeSub": "Harga rilis · simpan selamanya", "perMo": "/bln", "perYr": "/thn", "once": "sekali", "proCta": "Pro terbuka saat rilis di Google Play", "proFine": "Pratinjau web ini terbuka untuk dijelajahi. Pro terbuka lewat pembayaran Google Play saat aplikasi rilis.", "proNoteGeneric": "Item PRO terbuka dengan MalPop Pro saat rilis. Semua yang bertanda SAMPLE bisa kamu jelajahi sekarang.", "qaUnlock": "Pratinjau QA: buka semuanya di perangkat ini", "qaLock": "Pratinjau QA: kunci lagi", "proUnlockedToast": "Pratinjau Pro aktif — semua item PRO terbuka.", "proLockedToast": "Pratinjau Pro mati — batas SAMPLE kembali.", "soonToast": "Pro terbuka saat rilis — nikmati item SAMPLE dulu.", "close": "Tutup", "footTerms": "Ketentuan: pratinjau edukasi. Item SAMPLE terbuka; item PRO terbuka dengan MalPop Pro. Semua frasa orisinal, tidak disalin dari buku, acara, atau penerbit mana pun.", "footPrivacy": "Kebijakan Privasi", "footContact": "Kontak", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Portugis v2.0", "ttsUnsupported": "Suara tidak tersedia di browser ini — baca panduan fonetik dengan suara keras.", "ttsNoVoice": "🔈 Perangkat ini belum memiliki suara untuk bahasa ini — memakai suara bawaan. Kamu bisa menambahkan suara di pengaturan perangkat.", "loop3": "🔁 3×", "loop3Aria": "Putar 3 kali: 1.0x, 0.8x, 1.0x", "loopStopAria": "Hentikan ulangan", "gsearchTitle": "🔍 Cari semuanya", "gsearchPh": "Telusuri bahasa Portugis atau bahasa Anda…", "gsearchHint": "{n} cocok di semua tab", "gsearchEmpty": "Tidak ada yang cocok — coba kata lain.", "gsearchStart": "Cari semua {all} item di semua tab — ketik kata dalam bahasa Portugis atau bahasamu.", "gsearchGo": "Buka tab", "gsPron": "🔤 Bunyi", "gsVocab": "📚 Kosakata", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Pola", "gsSurvival": "🧳 Bertahan", "gsRegional": "🌍 Brasil vs Portugal", "gsTextbook": "📚 Buku vs Nyata", "srcPron": "Bunyi", "srcVocab": "Kosakata", "srcSurvival": "Bertahan", "srcPatterns": "Pola", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Brasil vs Portugal", "srcTextbook": "Buku vs Nyata", "srcQuiz": "Kuis", "proNoteVocab": "Kata PRO ({vocP} dari {voc}) terbuka dengan MalPop Pro. {vocS} kata SAMPLE terbuka sekarang.", "proNoteVibe": "Set vibe PRO ({vbP} dari {vb}) terbuka dengan MalPop Pro. {vbS} set SAMPLE — yang pertama di tiap kategori — terbuka sekarang.", "proNoteRizz": "Garis rizz PRO ({rzP} dari {rz}) dibuka dengan MalPop Pro. Jalur SAMPEL {rzS} (2 per grup) sedang dibuka saat ini.", "proNotePatterns": "Pola PRO ({patP} dari {pat}) terbuka dengan MalPop Pro. {patS} pola SAMPLE terbuka sekarang.", "proNoteSurvival": "Frasa PRO ({survP} dari {surv}) terbuka dengan MalPop Pro. {survS} frasa SAMPLE — 5–6 per kategori — terbuka sekarang.", "proNoteRegional": "Kartu regional PRO ({rgP} dari {rg}) dibuka dengan MalPop Pro. Kartu SAMPEL {rgS} — 6 di setiap wilayah — telah dibuka sekarang.", "proNoteTextbook": "Kartu buku-vs-nyata PRO ({tbP} dari {tb}) terbuka dengan MalPop Pro. {tbS} kartu SAMPLE terbuka sekarang.", "proF8t": "Kosakata · Pola · Bertahan · Daerah · Buku vs Nyata — semua kartu PRO", "proF8s": "Item SAMPLE terbuka sekarang", "emgTitle": "Nomor darurat — ketuk untuk menelepon", "emg911": "AS · Polisi · Pemadam Kebakaran · Ambulans", "emg999": "Inggris · Darurat (Polisi · Pemadam Kebakaran · Ambulans)", "emg112": "Portugal & Eropa (112)", "emgNote": "Ketuk untuk langsung menelepon dari ponsel. Jika kamu dalam bahaya saat ini, hubungi nomor darurat setempat lebih dulu.", "ewTitle": "Wallpaper darurat perjalanan 9:16", "ewSub": "Ukuran layar kunci (1080×1920) dengan nomor darurat, alergimu, dan alamat hotel — disimpan sebagai PNG.", "ewPeanut": "Tanpa kacang", "ewPork": "Tanpa babi", "ewShellfish": "Tanpa seafood bercangkang", "ewMild": "Tidak pedas", "ewVeg": "Vegetarian", "ewPlacePh": "Hotel atau alamat (opsional)", "ewGen": "Buat wallpaper · simpan PNG", "ewPreviewAlt": "Pratinjau wallpaper darurat", "ewSavedToast": "Wallpaper darurat PNG disimpan.", "ewDownload": "Simpan PNG", "ewShare": "Bagikan", "ewShareTitle": "Bagikan wallpaper darurat perjalanan", "pronCount": "{n} bunyi", "pronCountOne": "1 bunyi", "questAria": "Kursus Harian 3 Menit", "questTitle": "🔥 Kursus 3 Menit Hari Ini", "questProgress": "{n} / 3 selesai", "questListen": "Dengar 3×", "questSave": "Simpan atau ulas 1", "questQuiz": "Selesaikan 1 kuis", "questDoneMsg": "🎉 Malpopi: kursus 3 menit hari ini selesai! Sampai jumpa besok.", "questStreak": "🔥 Runtun {n} hari", "questStreakZero": "🔥 Mulai hari ini", "questFreezeTitle": "Pembekuan runtun mingguan — diisi ulang tiap Senin, dipakai otomatis kalau kamu absen sehari", "questWeekAria": "Kalender api minggu ini", "questDays": "S,S,R,K,J,S,M", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Ulasan", "questSrsDue": "Ulasan hari ini: {n}", "questNoDue": "Tidak ada ulasan", "srsKicker": "🔁 BUKU ULASAN · 1 · 3 · 7 · 14 HARI", "srsTitle": "Ketemu lagi", "srsSub": "Kartu yang salah atau kamu simpan akan kembali di hari yang tepat — 1, 3, 7, dan 14 hari kemudian.", "srsEmptyTitle": "Belum ada yang perlu diulas", "srsEmptyBody": "Tekan ＋ Ulasan di kartu mana pun, atau salah jawab kuis — otomatis masuk ke sini.", "srsDue": "Ulasan hari ini: {n}", "srsTotal": "{n} di buku ulasanmu", "srsProgress": "{i} / {n}", "srsShow": "Lihat arti", "srsGood": "Ingat ✓", "srsForgot": "Belum ✗", "srsNext": "Ulasan berikutnya: {n} hari lagi", "srsWrongNote": "Tidak apa-apa — kita ketemu lagi besok.", "srsDoneTitle": "Ulasan selesai!", "srsDoneBody": "{n} kartu diulas hari ini.", "srsClose": "Selesai", "srsMore": "Ulas lagi", "srsLimit": "Hari ini kamu sudah mengulas {n} kartu — Pro jadi tanpa batas.", "srsAdd": "＋ Ulasan", "srsAdded": "✓ Ulasan", "srsAddAria": "Tambah ke Buku Ulasan", "srsToast": "Masuk Buku Ulasan — ulasan pertama 1 hari lagi.", "srsAlready": "Sudah ada di Buku Ulasan.", "srsStep": "Tahap {b}/4 · berikutnya {d} hari lagi", "srsFront": "Ingat kembali artinya", "proNoteSrs": "Buku Ulasan: sampai 10 ulasan sehari — Pro tanpa batas.", "proF9t": "Buku Ulasan (1 · 3 · 7 · 14 hari) — tanpa batas", "proF9s": "10 kartu ulasan sehari untuk dicoba · tanpa batas dengan Pro", "tqLaunch": "🌡️ Kuis Vibe Lab", "tqKicker": "🌡️ LAB NADA · KUIS SUHU", "tqTitle": "Suhu yang mana?", "tqSub": "Baca situasinya, pilih bahasa Portugis yang tepat — kesalahan langsung masuk ke Buku Catatan Tinjauan Anda.", "tqQTemp": "Kalimat ini bersuhu apa?", "tqQPick": "Pilih kalimat Portugis yang cocok dengan suhu ini", "tqSituation": "Situasi", "tqCorrect": "Benar!", "tqWrong": "Hampir — jawaban benar disorot.", "tqWhy": "👃 Poin nuansa", "tqCompare": "Ketiga suhu", "tqSaveSet": "⭐ Simpan set ini", "tqSavedSet": "✓ Tersimpan di Ulasan", "tqNext": "Berikutnya →", "tqSeeResult": "Lihat hasil", "tqDoneTitle": "Vibe Lab selesai!", "tqDoneScore": "{s} dari {n} benar", "tqDoneBest": "Terbaik hari ini: {n} / 5", "tqPractice": "Latihan 5 lagi (Pro)", "tqClose": "Selesai", "tqDaily": "Hari ini: {n} / 5 dijawab · Pro tanpa batas", "tqLimitTitle": "Kamu sudah menyelesaikan 5 soal hari ini", "tqLimitBody": "Pro membuka latihan tanpa batas di semua {vb} situasi.", "tqWrongAdded": "Ditambahkan ke Buku Ulasan.", "tqSayIn": "Bagaimana mengatakannya dalam {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Disimpan ke Buku Ulasan.", "proNoteToneQuiz": "Tone Lab: 5 soal sehari — Pro menambah latihan tanpa batas di {vb} set.", "proF10t": "Kuis Vibe Lab — tanpa batas", "proF10s": "5 soal sehari · {vb} situasi · tanpa batas dengan Pro", "micAria": "Cari dengan mikrofon", "micStopAria": "Hentikan mikrofon", "micHint": "🎙️ Bicara ke mikrofon", "micListening": "Mendengarkan… silakan bicara", "micUnsupported": "Browser ini tidak mendukung pencarian suara.", "micDenied": "Izin mikrofon ditolak.", "micError": "Kesalahan mikrofon — coba lagi.", "micNoSpeech": "Tidak terdengar — coba lagi.", "micResultToast": "Pencarian suara: “{q}”", "handsfreeBtn": "🎧 Dengar tanpa tangan", "handsfreeStop": "Hentikan mode bebas tangan", "handsfreeNow": "Sedang diputar · {i}/{n}", "handsfreeNextAria": "Berikutnya", "handsfreeCloseAria": "Tutup pemutar", "handsfreeDone": "Selesai mendengarkan! Hebat.", "handsfreeEmpty": "Tidak ada kalimat untuk diputar di daftar ini.", "handsfreeTrialToast": "3 kalimat percobaan selesai — Pro tanpa batas.", "proNoteMic": "🎙️ Pencarian suara dengan mikrofon khusus MalPop Pro — pengenalan suara 10 bahasa langsung menulis ke kotak pencarian.", "proNoteHandsfree": "🎧 Mendengar tanpa tangan tanpa batas di Pro — versi biasa mendengar 3 kalimat percobaan lalu muncul info Pro.", "klookTitle": "🎟️ Tiket perjalanan & tur · Klook", "klookSub": "Transfer bandara, tiket kereta & bus, tiket atraksi, wisata sehari, dan eSIM — pesan terlebih dahulu di Klook.", "klookBtn": "🎟️ Pesan di Klook ↗", "klookNote": "Tautan afiliasi: kami bisa mendapat komisi kecil tanpa biaya tambahan bagi Anda.", "vocLoading": "Memuat kata…", "tabBusiness": "💼 Bisnis ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Harfiah→Alami ({lt})", "tabConnectors": "🔗 Kata penghubung ({gw})", "bizTitle": "Bahasa Portugis bisnis — {bz} kalimat", "bizSub": "Email, rapat, jadwal, negosiasi, sapaan: 5 kategori × 28. 🔊 dengar, ⭐ simpan, 🔁 ulangi.", "bizTipTag": "Cara pakai", "proNoteBusiness": "Kalimat PRO ({bzP} dari {bz}) terbuka dengan MalPop Pro. {bzS} SAMPLE (4 per kategori) bisa langsung dilihat.", "humTitle": "Humor & makna tersembunyi — {hm}", "humSub": "Kata dan maksudnya bisa berbeda: penolakan halus, meremehkan, ironi, canda, idiom, dan subteks, plus tips membaca situasi.", "humSaid": "Mereka bilang", "humLiteral": "Arti harfiah", "humReal": "Maksud sebenarnya", "humNunchi": "Tips membaca situasi", "proNoteHumor": "Entri PRO ({hmP} dari {hm}) terbuka dengan MalPop Pro. {hmS} SAMPLE (5 per kategori) bisa langsung dilihat.", "litTitle": "Harfiah → alami — {lt} pasang", "litSub": "❌ Terjemahan harfiah, Konglish, gaya buku → ✅ bahasa Inggris alami, plus alasannya.", "litWrong": "Harfiah (terdengar aneh)", "litRight": "Bahasa Inggris alami", "litWhy": "Alasan", "litCount": "{n} pasang", "litCountOne": "1 pasang", "proNoteLiteral": "Pasangan PRO ({ltP} dari {lt}) terbuka dengan MalPop Pro. {ltS} SAMPLE (4 per kategori) bisa langsung dilihat.", "connTitle": "Kata penghubung — paket {gw}", "connSub": "mas · né · tá · tipo · então · valeu · nossa · ônibus ↔ autocarro… {gw} kalimat merekatkan kata-kata dengan makna satu baris untuk pemula dan satu contoh.", "connGuideTitle": "🔗 Apa itu kata penghubung?", "connGuideBody": "Itu kata \"perekat\" yang menyambungkan kalimat. Pelajari satu saja dan ucapan Anda terdengar jauh lebih alami.", "connEasy": "Arti mudah", "connExample": "Contoh", "gwCount": "{n} kata", "gwCountOne": "1 kata", "proNoteConnectors": "Kata lem PRO ({gwP} dari {gw}) dibuka dengan MalPop Pro. {gwS} CONTOH kata (3 per kategori) sedang dibuka saat ini.", "gsBusiness": "💼 Bisnis", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Bahasa Inggris alami", "gsConnectors": "🔗 Kata penghubung", "srcBusiness": "Bisnis", "srcHumor": "Humor", "srcLiteral": "Bahasa Inggris alami", "srcConnectors": "Kata penghubung", "emg190": "Polisi (190)", "emg192": "Ambulans (192)", "emg193": "Pemadam kebakaran (193)", "dialBr": "Brasil (PT-BR)", "dialPt": "Portugal (PT-PT)"},
    "pt": {"wpText": "pt.malpop.com · v2.0", "langAria": "Idioma do aprendiz", "searchBtn": "Buscar", "searchAria": "Buscar em todas as abas", "streakOne": "🔥 Sequência de 1 dia", "streakMany": "🔥 Sequência de {n} dias", "heroTitle": "Fale o verdadeiro português brasileiro,<br>um pop de cada vez.", "heroSub": "{pron} sons · {voc} vocabulário · {vb} vibe · {rz} rizz · {pat} padrões · {surv} sobrevivência · {rg} Brasil vs Portugal · {tb} livro didático vs real · {gw} palavras de ligação", "phonTitle": "Fonética fácil", "phonSample": "estilo « oh-LAH »", "phonAria": "Fonética fácil", "tabPron": "🔤 Sons ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Padrões ({pat})", "tabSurvival": "🧳 Sobrevivência ({surv})", "tabRegional": "🇧🇷 Brasil vs Portugal ({rg})", "tabTextbook": "📚 Livro vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modos", "pronTitle": "Pronúncia, vogais nasais e nh/lh/rr — sons {pron}", "pronSub": "Vogais nasais (ã · õ · ão) · vogais abertas e fechadas · nh · lh · ç · r/rr · acentuação e acentos · Sons Brasil vs Portugal — com 1,0x / 0,8x / 🔁 3x TTS.", "pronAll": "Todos · {n}", "pronIpa": "AFI", "pronSay": "Diga assim", "pronTip": "Como fazer o som", "pronEx": "Frases de exemplo", "pronPick": "Toque num bloco de som para ouvir.", "pronFoot": "Dica: não tente dizer cada palavra perfeita — conecte as palavras como um nativo. Toque em qualquer bloco para ouvir a 1.0x ou 0.8x, ou repita 3 vezes.", "pronG": "Grupo de sons", "vocTitle": "Vocab — {voc} palavras essenciais", "vocSub": "{voc} palavras de alta frequência em 43 categorias. Toque em 🔊 para ouvir a palavra e depois o exemplo em 1,0x ou 0,8x. ⭐ salva para depois.", "vocSearch": "Pesquise português ou seu idioma…", "vocAll": "Todas · {n}", "vocSaved": "⭐ Salvas · {n}", "vocCount": "{n} palavras", "vocCountOne": "1 palavra", "vocExLabel": "EXEMPLO", "vocEmptySearch": "Nenhuma palavra corresponde. Tente outra.", "vocEmptySaved": "Ainda não há palavras salvas — toque ⭐ em qualquer palavra.", "vocEmptyCat": "Ainda não há palavras nesta categoria.", "metaHint": "{s} SAMPLE · {p} PRO · toque 🔊 para ouvir", "sample": "SAMPLE", "pro": "PRO", "tipTag": "DICA", "noteTag": "NOTA", "vibeTag": "VIBE", "listen": "Ouvir 1.0x", "slow": "Lento 0.8x", "survLock": "🔒 Desbloqueie com MalPop Pro", "survSavedOn": "Salvo na sua lista ⭐", "survSavedOff": "Removido dos salvos", "survMore": "Ver mais · {n} restantes", "starAria": "Salvar", "starAriaOn": "Remover dos salvos", "catAllDesc": "Todas as categorias numa lista — filtre por situação ou busque no seu idioma.", "catSavedDesc": "Seus itens ⭐ ficam neste aparelho (localStorage).", "vibeTitle": "Vibe Slider — {vb} trios de temperatura", "vibeSub": "Uma situação em três temperaturas: casual → educado → formal. Arraste o controle e ouça a diferença.", "vibeSegAria": "Seção Vibe", "vibeSegSlider": "🌡️ Controle · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} situações", "vibeCountOne": "1 situação", "vibeEmpty": "Ainda não há situações nesta categoria.", "vibeLvCasual": "Nv 1 · Casual", "vibeLvPolite": "Nv 2 · Educado", "vibeLvFormal": "Nv 3 · Formal", "vibeLvCasualSub": "amigos · relaxado", "vibeLvPoliteSub": "educado · dia a dia", "vibeLvFormalSub": "formal · negócios", "vibeSliderAria": "Temperatura: casual, educado ou formal", "rizzTitle": "💘 Elogios e aberturas — {rz} frases", "rizzSub": "Elogios saudáveis e aberturas em 3 vibrações: fofo · suave · elegante. Cada cartão informa quando usá-lo.", "rizzAll": "Todas · {n}", "rizzSaved": "⭐ Salvas · {n}", "rizzCount": "{n} frases", "rizzCountOne": "1 frase", "rizzTip": "QUANDO USAR", "rizzEmpty": "Ainda não há frases nesta vibe.", "vibeLabBtn": "🌡️ Quiz do Vibe Lab", "patTitle": "Padrões essenciais — {pat} fórmulas", "patSub": "Iniciante {patB} · Viagem/Dia a dia {patT} · Educado/Negócios {patE}. Troque as lacunas e fale — cada padrão tem dois exemplos prontos.", "patPillAll": "Todos · {n}", "patSearch": "Busque padrões ou exemplos…", "patCount": "{n} padrões", "patCountOne": "1 padrão", "patSlotTag": "LACUNA", "patNuanceTag": "NUANCE", "patAllDesc": "Todos os três níveis em uma lista — filtre por nível ou pesquise em português ou no seu idioma.", "patEmptySearch": "Nenhum padrão corresponde. Tente outra palavra.", "survTitle": "Sobrevivência em viagem — {surv} frases", "survSub": "{surv} frases em 29 situações da vida real – aeroporto, imigração, hotel, restaurante, táxi, café, compras, hospital, emergência, transporte, telefone, banco, turismo, carro, achados e perdidos, estadia longa, vida noturna, correios, ingressos, salão, academia, banco e Pix, ônibus e metrô, supermercado, estadia no hotel, pets e veterinário, escola e pais, governo e trâmites, sair para comer. Toque em 🔊 para ouvir, 🐢 para devagar, ⭐ para salvar.", "survAll": "Todas · {n}", "survSaved": "⭐ Salvas · {n}", "survSearch": "Pesquise português ou seu idioma…", "survClear": "Limpar busca", "survCount": "{n} frases", "survCountOne": "1 frase", "survEmptySearch": "Nenhuma frase corresponde. Tente outra palavra.", "survEmptySaved": "Ainda não há frases salvas — toque ⭐ em qualquer frase.", "survEmptyCat": "Ainda não há frases nesta categoria.", "dialTitle": "Brasil (BR) vs Portugal (PT) — {rg} comparações", "dialSub": "Português Brasileiro (PT-BR) vs Português Europeu (PT-PT). Mesmo significado, palavras e sons diferentes.", "dialAll": "Todas · {n}", "dialMeaning": "O que significa", "dialEmpty": "Ainda não há comparações nesta região.", "dialUs": "Português Brasileiro", "textbookTitle": "Livro didático vs português real — {tb} cartões", "textbookSub": "O que o livro ensina… e o que os nativos dizem de verdade. Só frases originais.", "textbookTextbook": "Livro", "textbookReal": "Vida real", "quizTitle": "Quiz de sobrevivência · 5 níveis", "quizSub": "Cinco níveis, 8 questões cada: vocabulário → café e compras → viagens e hotéis → Brasil vs Portugal → livro didático vs real. Feedback instantâneo e um cartão de resultados compartilhável.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulário", "quizLv2Name": "Café e compras", "quizLv3Name": "Viagem e hotéis", "quizLv4Name": "Brasil vs Portugal", "quizLv5Name": "Livro vs Real", "quizLv1Desc": "8 perguntas · o que esta palavra significa?", "quizLv2Desc": "8 perguntas · pedir, pagar e comprar", "quizLv3Desc": "8 perguntas · aeroportos, hotéis e carros por aplicativo", "quizLv4Desc": "8 perguntas · o que diria um português?", "quizLv5Desc": "8 perguntas · o que um nativo diria de verdade?", "quizStart": "Começar", "quizBest": "Melhor {s}/{n}", "quizNoBest": "Ainda não jogou", "quizBack": "Voltar aos níveis", "quizQof": "{i} / {n}", "quizScore": "Pontos {s}", "quizPromptMeaning": "O que significa?", "quizPromptPhrase": "Qual frase você usa aqui?", "quizPromptWord": "Qual palavra significa “{m}”?", "quizPromptRegional": "Como alguém de {r} diria isso?", "quizPromptTextbook": "O que um nativo diria de verdade?", "quizCorrect": "Certo! 🎉", "quizWrong": "Quase — a resposta certa está destacada.", "quizNext": "Próxima →", "quizSeeResult": "Ver resultado →", "quizResultTitle": "Nível concluído!", "quizResultScore": "{s} / {n} certas", "quizResultPerfect": "Perfeito! Você fala como um local.", "quizResultGreat": "Ótimo – seu português está realmente crescendo.", "quizResultGood": "Bom trabalho — revise os cartões SAMPLE e tente de novo.", "quizResultTry": "Bom começo — explore a aba e volte mais forte.", "quizShare": "Compartilhar resultado", "quizShareCopied": "Copiado para a área de transferência!", "quizPlayAgain": "Jogar de novo", "quizNextLevel": "Próximo nível →", "quizAllLevels": "← Todos os níveis", "quizShareTitle": "MalPop Portuguese — Quiz de Sobrevivência", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Pontuação perfeita", "quizRankGreat": "Quase perfeito", "quizRankGood": "Pronto para viajar", "quizRankLow": "Explorador iniciante", "proTitle": "MalPop Pro", "proSub": "Desbloqueie cada palavra, frase, padrão, cartão regional, cartão livro-vs-real, set de vibe e frase rizz PRO.", "priceMonthly": "Mensal", "priceMonthlySub": "Cancele quando quiser", "priceYearly": "Anual", "priceYearlySub": "Teste de 7 dias no lançamento · US$ 4,17/mês", "saveBadge": "ECONOMIZE 40%", "priceLifetime": "Vitalício de lançamento", "priceLifetimeSub": "Preço de lançamento · para sempre", "perMo": "/mês", "perYr": "/ano", "once": "uma vez", "proCta": "A Pro abre no lançamento no Google Play", "proFine": "Esta prévia web está aberta para navegar. A Pro é desbloqueada com o pagamento do Google Play quando o app for lançado.", "proNoteGeneric": "Os itens PRO são desbloqueados com o MalPop Pro no lançamento. Tudo marcado SAMPLE é seu para explorar agora.", "qaUnlock": "Prévia QA: desbloquear tudo neste aparelho", "qaLock": "Prévia QA: bloquear de novo", "proUnlockedToast": "Prévia Pro ligada — todo item PRO está desbloqueado.", "proLockedToast": "Prévia Pro desligada — limites SAMPLE restaurados.", "soonToast": "A Pro abre no lançamento — aproveite os itens SAMPLE por enquanto.", "close": "Fechar", "footTerms": "Termos: prévia educativa. Itens SAMPLE estão abertos; itens PRO são desbloqueados com o MalPop Pro. Todas as frases são conteúdo original, não copiadas de livros, programas ou editoras.", "footPrivacy": "Política de Privacidade", "footContact": "Contato", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Português v2.0", "ttsUnsupported": "A voz não está disponível neste navegador — leia o guia de pronúncia em voz alta.", "ttsNoVoice": "🔈 Ainda não há voz para este idioma neste dispositivo — usando a voz padrão. Você pode adicionar vozes nas configurações do dispositivo.", "loop3": "🔁 3x", "loop3Aria": "Tocar 3 vezes: 1.0x, 0.8x, 1.0x", "loopStopAria": "Parar repetição", "gsearchTitle": "🔍 Buscar tudo", "gsearchPh": "Pesquise português ou seu idioma…", "gsearchHint": "{n} resultados em todas as abas", "gsearchEmpty": "Sem resultados — tente outra palavra.", "gsearchStart": "Busque em todos os {all} itens de todas as abas — digite uma palavra em português ou no seu idioma.", "gsearchGo": "Abrir aba", "gsPron": "🔤 Sons", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Padrões", "gsSurvival": "🧳 Sobrevivência", "gsRegional": "🌍 Brasil vs Portugal", "gsTextbook": "📚 Livro vs Real", "srcPron": "Sons", "srcVocab": "Vocab", "srcSurvival": "Sobrevivência", "srcPatterns": "Padrões", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Brasil vs Portugal", "srcTextbook": "Livro vs Real", "srcQuiz": "Quiz", "proNoteVocab": "As palavras PRO ({vocP} de {voc}) desbloqueiam com o MalPop Pro. {vocS} palavras SAMPLE estão abertas agora.", "proNoteVibe": "Os sets de vibe PRO ({vbP} de {vb}) desbloqueiam com o MalPop Pro. {vbS} sets SAMPLE — o primeiro de cada categoria — estão abertos agora.", "proNoteRizz": "Linhas PRO Rizz ({rzP} de {rz}) abertas com MalPop Pro. As linhas {rzS} SAMPLE (2 por grupo) estão abertas agora.", "proNotePatterns": "Os padrões PRO ({patP} de {pat}) desbloqueiam com o MalPop Pro. {patS} padrões SAMPLE estão abertos agora.", "proNoteSurvival": "As frases PRO ({survP} de {surv}) desbloqueiam com o MalPop Pro. {survS} frases SAMPLE — 5–6 por categoria — estão abertas agora.", "proNoteRegional": "Cartões regionais PRO ({rgP} de {rg}) são desbloqueados com MalPop Pro. Os cartões {rgS} SAMPLE — 6 em cada região — já estão abertos.", "proNoteTextbook": "Os cartões livro-vs-real PRO ({tbP} de {tb}) desbloqueiam com o MalPop Pro. {tbS} cartões SAMPLE estão abertos agora.", "proF8t": "Vocab · Padrões · Sobrevivência · Regiões · Livro vs Real — cada cartão PRO", "proF8s": "Itens SAMPLE estão abertos agora", "emgTitle": "Números de emergência — toque para ligar", "emg911": "EUA · Polícia · Bombeiros · Ambulância", "emg999": "Reino Unido · Emergência (Polícia · Bombeiros · Ambulância)", "emg112": "Portugal e Europa (112)", "emgNote": "Toque para ligar direto do celular. Se você estiver em perigo agora, ligue primeiro para o número de emergência local.", "ewTitle": "Papel de parede de emergência de viagem 9:16", "ewSub": "Tamanho de tela de bloqueio (1080×1920) com os números de emergência, suas alergias e o endereço do hotel — salvo em PNG.", "ewPeanut": "Sem amendoim", "ewPork": "Sem carne de porco", "ewShellfish": "Sem frutos do mar", "ewMild": "Pouco apimentado", "ewVeg": "Vegetariano", "ewPlacePh": "Hotel ou endereço (opcional)", "ewGen": "Criar papel de parede · salvar PNG", "ewPreviewAlt": "Prévia do papel de parede de emergência", "ewSavedToast": "Papel de parede de emergência PNG salvo.", "ewDownload": "Salvar PNG", "ewShare": "Compartilhar", "ewShareTitle": "Compartilhar papel de parede de emergência de viagem", "pronCount": "{n} sons", "pronCountOne": "1 som", "questAria": "Curso diário de 3 minutos", "questTitle": "🔥 Curso de 3 minutos de hoje", "questProgress": "{n} / 3 feitos", "questListen": "Ouvir 3×", "questSave": "Salvar ou revisar 1", "questQuiz": "Completar 1 quiz", "questDoneMsg": "🎉 Malpopi: curso de 3 minutos de hoje concluído! Até amanhã.", "questStreak": "🔥 Sequência de {n} dias", "questStreakZero": "🔥 Comece hoje", "questFreezeTitle": "Congelamento semanal da sequência — recarrega toda segunda-feira e é usado sozinho se você faltar um dia", "questWeekAria": "Calendário de chamas desta semana", "questDays": "S,T,Q,Q,S,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Revisão", "questSrsDue": "Revisão de hoje: {n}", "questNoDue": "Nada para revisar", "srsKicker": "🔁 CADERNO DE REVISÃO · 1 · 3 · 7 · 14 DIAS", "srsTitle": "Vamos nos ver de novo", "srsSub": "Os cards que você errar ou salvar voltam no dia certo — 1, 3, 7 e 14 dias depois.", "srsEmptyTitle": "Nada para revisar ainda", "srsEmptyBody": "Toque em ＋ Revisão em qualquer card ou erre uma questão do quiz — aparece aqui automaticamente.", "srsDue": "Revisão de hoje: {n}", "srsTotal": "{n} no seu caderno", "srsProgress": "{i} / {n}", "srsShow": "Ver significado", "srsGood": "Lembrei ✓", "srsForgot": "Ainda não ✗", "srsNext": "Próxima revisão: em {n} dia(s)", "srsWrongNote": "Sem problema — nos vemos de novo amanhã.", "srsDoneTitle": "Revisão concluída!", "srsDoneBody": "{n} cards revisados hoje.", "srsClose": "Concluir", "srsMore": "Revisar mais", "srsLimit": "Hoje você já revisou {n} cards — com Pro é ilimitado.", "srsAdd": "＋ Revisão", "srsAdded": "✓ Revisão", "srsAddAria": "Adicionar ao caderno de revisão", "srsToast": "Adicionado ao caderno de revisão — primeira revisão em 1 dia.", "srsAlready": "Este card já está no caderno de revisão.", "srsStep": "Etapa {b}/4 · próxima em {d} dias", "srsFront": "Lembre o significado", "proNoteSrs": "Caderno de revisão: até 10 revisões por dia — com Pro é ilimitado.", "proF9t": "Caderno de revisão (1 · 3 · 7 · 14 dias) — ilimitado", "proF9s": "10 revisões por dia para testar · ilimitado com Pro", "tqLaunch": "🌡️ Quiz do Vibe Lab", "tqKicker": "🌡️ LAB DE TOM · QUIZ DE TEMPERATURA", "tqTitle": "Qual é a temperatura?", "tqSub": "Leia a situação, escolha o português certo – os erros vão direto para o seu Caderno de Revisão.", "tqQTemp": "Qual é a temperatura desta frase?", "tqQPick": "Escolha a frase em português que combina com esta temperatura", "tqSituation": "Situação", "tqCorrect": "Certo!", "tqWrong": "Quase — a resposta certa está destacada.", "tqWhy": "👃 Ponto de nuance", "tqCompare": "As 3 temperaturas", "tqSaveSet": "⭐ Salvar este conjunto", "tqSavedSet": "✓ Salvo na Revisão", "tqNext": "Próxima →", "tqSeeResult": "Ver resultado", "tqDoneTitle": "Vibe Lab concluído!", "tqDoneScore": "{s} de {n} certas", "tqDoneBest": "Melhor de hoje: {n} / 5", "tqPractice": "Praticar mais 5 (Pro)", "tqClose": "Concluir", "tqDaily": "Hoje: {n} / 5 respondidas · Pro ilimitado", "tqLimitTitle": "Você terminou as 5 perguntas de hoje", "tqLimitBody": "O Pro libera rodadas ilimitadas nas {vb} situações.", "tqWrongAdded": "Adicionado ao seu caderno de revisão.", "tqSayIn": "Como dizer em {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Salvo no caderno de revisão.", "proNoteToneQuiz": "Tone Lab: 5 perguntas por dia — Pro adiciona prática ilimitada nos {vb} conjuntos.", "proF10t": "Quiz do Vibe Lab — prática ilimitada", "proF10s": "5 perguntas por dia · {vb} situações · ilimitado com Pro", "micAria": "Buscar com microfone", "micStopAria": "Parar microfone", "micHint": "🎙️ Fale no microfone", "micListening": "Ouvindo… fale agora", "micUnsupported": "Este navegador não suporta busca por voz.", "micDenied": "A permissão do microfone foi negada.", "micError": "Erro no microfone — tente de novo.", "micNoSpeech": "Não ouvi direito — tente de novo.", "micResultToast": "Busca por voz: “{q}”", "handsfreeBtn": "🎧 Escuta mãos livres", "handsfreeStop": "Parar mãos livres", "handsfreeNow": "Tocando · {i}/{n}", "handsfreeNextAria": "Próximo", "handsfreeCloseAria": "Fechar player", "handsfreeDone": "Fim da escuta! Muito bem.", "handsfreeEmpty": "Não há frases para ouvir nesta lista.", "handsfreeTrialToast": "As 3 frases de teste acabaram — no Pro é ilimitado.", "proNoteMic": "🎙️ A busca por voz com microfone é exclusiva do MalPop Pro — o reconhecimento em 10 idiomas preenche a busca na hora.", "proNoteHandsfree": "🎧 A escuta mãos livres é ilimitada no Pro — sem Pro, você ouve 3 frases de teste e o aviso do Pro abre.", "klookTitle": "🎟️ Bilhetes de viagem e passeios · Klook", "klookSub": "Traslados de aeroporto, passagens de trem e ônibus, ingressos para atrações, passeios diurnos e eSIM – reserve com antecedência no Klook.", "klookBtn": "🎟️ Reserve no Klook ↗", "klookNote": "Link de afiliado: podemos receber uma pequena comissão sem custo extra para você.", "vocLoading": "Carregando palavras…", "tabBusiness": "💼 Negócios ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Palavras de ligação ({gw})", "bizTitle": "Português de negócios — {bz} frases", "bizSub": "E-mail, reuniões, agenda, negociação e tratamento: 5 categorias × 28. 🔊 ouvir, ⭐ salvar, 🔁 revisar.", "bizTipTag": "Como usar", "proNoteBusiness": "As frases PRO ({bzP} de {bz}) abrem com o MalPop Pro. As {bzS} SAMPLE (4 por categoria) já aparecem.", "humTitle": "Humor e entrelinhas — {hm}", "humSub": "O que se diz e o que se quer dizer: não suave, atenuação, ironia, brincadeira, expressões e entrelinhas, com dica de leitura.", "humSaid": "Eles dizem", "humLiteral": "Sentido literal", "humReal": "Sentido real", "humNunchi": "Dica para entender", "proNoteHumor": "As entradas PRO ({hmP} de {hm}) abrem com o MalPop Pro. As {hmS} SAMPLE (5 por categoria) já aparecem.", "litTitle": "Literal → natural — {lt} pares", "litSub": "❌ Tradução literal, estilo livro → ✅ português natural, com o motivo em uma linha.", "litWrong": "Literal (soa estranho)", "litRight": "Português natural", "litWhy": "Por quê", "litCount": "{n} pares", "litCountOne": "1 par", "proNoteLiteral": "Os pares PRO ({ltP} de {lt}) abrem com o MalPop Pro. Os {ltS} SAMPLE (4 por categoria) já aparecem.", "connTitle": "Palavras de ligação — pacote {gw}", "connSub": "mas · né · tá · tipo · então · valeu · nosso · ônibus ↔ ônibus… {gw} frase cola palavras com significado de uma linha para iniciante e um exemplo.", "connGuideTitle": "🔗 O que são palavras de ligação?", "connGuideBody": "São as palavras « cola » que ligam as frases. Aprenda só uma e a sua fala soa muito mais natural.", "connEasy": "Em palavras simples", "connExample": "Exemplo", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Palavras cola PRO ({gwP} de {gw}) abertas com MalPop Pro. As palavras {gwS} AMOSTRA (3 por categoria) estão abertas agora.", "gsBusiness": "💼 Negócios", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Português natural", "gsConnectors": "🔗 Palavras de ligação", "srcBusiness": "Negócios", "srcHumor": "Humor", "srcLiteral": "Português natural", "srcConnectors": "Palavras de ligação", "emg190": "Polícia (190)", "emg192": "Ambulância (192)", "emg193": "Bombeiros (193)", "dialBr": "Brasil (PT-BR)", "dialPt": "Portugal (PT-PT)"},
  };


  /* ═══════════════ Storage & state ═══════════════ */
  var LS = {
    lang: 'malpop_pt_lang_v1', phon: 'malpop_pt_phon_v1', pro: 'malpop_pt_pro_v1',
    streak: 'malpop_pt_streak_v1', saved: 'malpop_pt_saved_v1', quiz: 'malpop_pt_quiz_v1',
    quest: 'malpop_pt_quest_v2', srs: 'malpop_pt_srs_v1', tq: 'malpop_pt_vibelab_v1',
    vocSaved: 'malpop_pt_vocab_saved_v1', vibeSaved: 'malpop_pt_vibe_saved_v1'
  };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} },
    remove: function (k) { try { window.localStorage.removeItem(k); } catch (e) {} }
  };

  var LANGS = ['en', 'ko', 'ja', 'zh', 'es', 'th', 'fr', 'de', 'id', 'pt'];
  var state = {
    lang: 'en', tab: 'pron', phon: true,
    prFilter: 'all', prSel: 'pr-th-01',
    patLevel: 'all', patQuery: '', patPage: 1,
    survCat: 'all', survQuery: '', survPage: 1,
    vocCat: 'all', vocQuery: '', vocPage: 1, vocSaved: {},
    vibeMode: 'slider', vibeCat: 'all', vibePage: 1, vibeSel: {}, vbSaved: {},
    rizzGroup: 'all', rizzPage: 1,
    dialRegion: 'all', dialOpen: null,
    bzCat: 'all', bzPage: 1, hmCat: 'all', hmPage: 1, ltCat: 'all', ltPage: 1, gwCat: 'all', gwPage: 1,
    saved: {},
    gsQuery: '',
    quiz: { view: 'levels', level: null, qs: [], idx: 0, score: 0, answered: false, chosen: -1 }
  };
  var PAGE = 12;
  var VOC_PAGE = 12;
  var VB_PAGE = 10;
  var RZ_PAGE = 12;
  var PAT_PAGE = 20;
  var BZ_PAGE = 12;
  var HM_PAGE = 12;
  var LT_PAGE = 12;
  var GW_PAGE = 12;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function extend(a, b) { for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) a[k] = b[k]; return a; }

  /* ═══════════════ i18n ═══════════════ */
  function t(key) {
    var d = I18N[state.lang] || I18N.ko;
    var v = d[key] != null ? d[key] : (I18N.ko[key] != null ? I18N.ko[key] : key);
    return fmtCounts(v);
  }
  function fmt(key, vars) {
    var s = t(key);
    for (var k in vars) s = s.split('{' + k + '}').join(String(vars[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ','));
    return s;
  }
  function pickL(obj, base) {
    if (!obj) return '';
    var v = obj[base + '_' + state.lang];
    if (v != null && v !== '') return v;
    v = obj[base + '_ko'];
    return v != null ? v : '';
  }
  function pick(localized) { return localized && localized[state.lang] != null ? localized[state.lang] : (localized ? localized.ko : ''); }
  /* Patterns ext2 (1,000) ship slot/nuance as {en, ko, ja, zh} objects — older packs use plain strings.
     Read through locText() so a card can never print "[object Object]" (falls back to en → ko → first string). */
  function locText(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    if (typeof v !== 'object') return String(v);
    if (v[state.lang] != null && v[state.lang] !== '') return String(v[state.lang]);
    if (v.en != null && v.en !== '') return String(v.en);
    if (v.ko != null && v.ko !== '') return String(v.ko);
    for (var k in v) if (Object.prototype.hasOwnProperty.call(v, k) && v[k] != null && v[k] !== '') return String(v[k]);
    return '';
  }

  /* ═══════════════ Data access ═══════════════ */
  function pronData() { return window.MALPOP_PT_PRON || { groups: [], items: [] }; }
  function pronGroup(id) { var r = null; pronData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }
  function pronById(id) { var r = null; pronData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var survMerged = null;
  function survival() {
    var base = window.MALPOP_PT_SURVIVAL || { categories: [], items: [] };
    var ext = window.MALPOP_PT_SURVIVAL_2;
    var ext2 = window.MALPOP_PT_SURVIVAL_3;
    if ((!ext || !ext.items || !ext.items.length) && (!ext2 || !ext2.items || !ext2.items.length)) return base;
    if (!survMerged) {
      var cats = base.categories.slice();
      var items = base.items.slice();
      if (ext && ext.items && ext.items.length) { cats = cats.concat(ext.categories || []); items = items.concat(ext.items); }
      if (ext2 && ext2.items && ext2.items.length) { cats = cats.concat(ext2.categories || []); items = items.concat(ext2.items); }
      survMerged = { version: 1, packId: 'survival-3485', total: items.length, categories: cats, items: items };
    }
    return survMerged;
  }
  function survCat(id) { var r = null; survival().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }

  var regMerged = null;
  function regionalData() {
    var base = window.MALPOP_PT_REGIONAL || { regions: [], items: [] };
    var ext = window.MALPOP_PT_REGIONAL_2;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!regMerged) regMerged = { version: 1, packId: 'regional-200', total: base.items.length + ext.items.length, regions: base.regions.concat(ext.regions || []), items: base.items.concat(ext.items) };
    return regMerged;
  }
  function regionalRegion(id) { var r = null; regionalData().regions.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function regionLang(id) { return id === 'pt' ? 'pt-PT' : 'pt-BR'; }

  function textbookData() { return window.MALPOP_PT_TEXTBOOK || { items: [] }; }

  function vocabData() { return window.MALPOP_PT_VOCAB || { categories: [], items: [] }; }
  function vocCat(id) { var r = null; vocabData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function vocById(id) { var r = null; vocabData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  /* Vocab lazy chunks — data-vocab.js ships the first 500 words; 6,500 more arrive via data-vocab-2.js … data-vocab-14.js (7,000 words · 43 categories) */
  var VOC_CHUNKS = ['data-vocab-2.js?v=201', 'data-vocab-3.js?v=201', 'data-vocab-4.js?v=201', 'data-vocab-5.js?v=201', 'data-vocab-6.js?v=201', 'data-vocab-7.js?v=201', 'data-vocab-8.js?v=201', 'data-vocab-9.js?v=201', 'data-vocab-10.js?v=201', 'data-vocab-11.js?v=16000', 'data-vocab-12.js?v=16000', 'data-vocab-13.js?v=16000', 'data-vocab-14.js?v=16000'];
  var vocChunkState = 0, vocChunkCbs = [];
  function vocabReady() {
    var V = window.MALPOP_PT_VOCAB;
    if (!V || !V._chunks) return true;
    return !!(V._loaded && V._loadedCount >= V._chunks) && V.items.length >= ((V.counts && V.counts.total) || 0);
  }
  function loadVocabChunks(cb) {
    if (vocabReady()) { if (cb) cb(); return; }
    if (cb) vocChunkCbs.push(cb);
    if (vocChunkState === 1) return;
    vocChunkState = 1;
    var left = VOC_CHUNKS.length;
    function done() {
      if (--left > 0) return;
      vocChunkState = 2;
      gsCache = null; gsFp = '';
      var cbs = vocChunkCbs; vocChunkCbs = [];
      cbs.forEach(function (fn) { try { fn(); } catch (e) {} });
    }
    VOC_CHUNKS.forEach(function (src) {
      var sc = document.createElement('script');
      sc.src = src; sc.async = true; sc.onload = done; sc.onerror = done;
      document.body.appendChild(sc);
    });
  }

  var vibeMerged = null;
  function vibeData() {
    var base = window.MALPOP_PT_VIBE || { categories: [], items: [] };
    var ext = window.MALPOP_PT_VIBE_2;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!vibeMerged) vibeMerged = { version: 1, packId: 'vibe-100', total: base.items.length + ext.items.length, categories: base.categories.concat(ext.categories || []), items: base.items.concat(ext.items) };
    return vibeMerged;
  }
  function vibeCat(id) { var r = null; vibeData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function vbById(id) { var r = null; vibeData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  function rizzData() { return window.MALPOP_PT_RIZZ || { groups: [], items: [] }; }
  function rizzGroup(id) { var r = null; rizzData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }
  function rzById(id) { var r = null; rizzData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var patMerged = null;
  function patternsData() {
    var base = window.MALPOP_PT_PATTERNS || { levels: [], items: [] };
    var ext = window.MALPOP_PT_PATTERNS_EXT;
    var ext2 = window.MALPOP_PT_PATTERNS_EXT2;
    if ((!ext || !ext.items || !ext.items.length) && (!ext2 || !ext2.items || !ext2.items.length)) return base;
    if (!patMerged) {
      var items = base.items.slice();
      if (ext && ext.items && ext.items.length) items = items.concat(ext.items);
      if (ext2 && ext2.items && ext2.items.length) items = items.concat(ext2.items);
      patMerged = { version: 1, packId: 'core-4300', levels: base.levels, counts: base.counts, items: items };
    }
    return patMerged;
  }
  function patLevel(id) { var r = null; patternsData().levels.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function patById(id) { var r = null; patternsData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  /* ═══════════════ v2.0 packs — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal 200 · 🔗 Glue Words 100 (lazy loaded) ═══════════════ */
  function businessData() { return window.MALPOP_PT_BUSINESS || { categories: [], items: [] }; }
  function bizCat(id) { var r = null; businessData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function humorData() { return window.MALPOP_PT_HUMOR || { categories: [], items: [] }; }
  function humCat(id) { var r = null; humorData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function literalData() { return window.MALPOP_PT_LITERAL || { categories: [], items: [] }; }
  function litCat(id) { var r = null; literalData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function connectorsData() { return window.MALPOP_PT_CONNECTORS || { categories: [], items: [] }; }
  function connCat(id) { var r = null; connectorsData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function connEasyText(it) {
    if (!it) return '';
    var v = it['easy_' + state.lang];
    if (v != null && String(v).trim()) return v;
    if (state.lang === 'ko' && it.ko) return it.ko;
    return it.easy || '';
  }

  var LAZY = {
    patx: { src: 'data-patterns-ext.js?v=200', test: function () { return !!(window.MALPOP_PT_PATTERNS_EXT && window.MALPOP_PT_PATTERNS_EXT.items); } },
    con: { src: 'data-connectors-100.js?v=200', test: function () { return !!(window.MALPOP_PT_CONNECTORS && window.MALPOP_PT_CONNECTORS.items); } },
    survx: { src: 'data-survival-2.js?v=16000', test: function () { return !!(window.MALPOP_PT_SURVIVAL_2 && window.MALPOP_PT_SURVIVAL_2.items); } },
    patx2: { src: 'data-patterns-ext2.js?v=16000', test: function () { return !!(window.MALPOP_PT_PATTERNS_EXT2 && window.MALPOP_PT_PATTERNS_EXT2.items); } },
    survx2: { src: 'data-survival-3.js?v=16000', test: function () { return !!(window.MALPOP_PT_SURVIVAL_3 && window.MALPOP_PT_SURVIVAL_3.items); } }
  };
  var lazyState = {}, lazyCbs = {};
  function lazyReady(key) { return !!(LAZY[key] && LAZY[key].test()); }
  function ensureData(key, cb) {
    if (!LAZY[key] || lazyReady(key)) { if (cb) cb(); return; }
    if (cb) { lazyCbs[key] = lazyCbs[key] || []; lazyCbs[key].push(cb); }
    if (lazyState[key] === 1) return;
    lazyState[key] = 1;
    var sc = document.createElement('script');
    sc.src = LAZY[key].src; sc.async = true;
    sc.onload = function () {
      lazyState[key] = 2;
      patMerged = null; vibeMerged = null; regMerged = null; survMerged = null;
      gsCache = null; gsFp = '';
      afterDataLoaded(key);
      var cbs = lazyCbs[key] || []; lazyCbs[key] = [];
      cbs.forEach(function (fn) { try { fn(); } catch (e) {} });
    };
    sc.onerror = function () { lazyState[key] = 0; console.error('MalPop Portuguese: ' + LAZY[key].src + ' failed to load'); };
    document.body.appendChild(sc);
  }
  function afterDataLoaded(key) {
    applyStaticI18n();
    if ((key === 'patx' || key === 'patx2') && state.tab === 'patterns') renderPatterns();
    if ((key === 'survx' || key === 'survx2') && state.tab === 'survival') renderSurv();
    if (key === 'con' && state.tab === 'connectors') renderConnectors();
    if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
    if (hf.active) hfUpdateBar();
  }

  /* Live counts — every number shown in the UI is computed from the data files. */
  function tierCount(list) { var n = 0; list.forEach(function (x) { if (x.tier === 'sample') n++; }); return n; }
  function dataCounts() {
    var pr = pronData().items, sv = survival().items, pt = patternsData().items, rg = regionalData().items, tb = textbookData().items;
    var v = vocabData().items, vb = vibeData().items, rz = rizzData().items;
    var Pm = (window.MALPOP_PT_PATTERNS && window.MALPOP_PT_PATTERNS.counts) || {};
    var lv = { beginner: 0, travel: 0, polite: 0 };
    pt.forEach(function (x) { if (lv[x.level] != null) lv[x.level]++; });
    var pLv = Pm.levels || lv;
    var pat = Pm.total || pt.length;
    var patS = Pm.sample != null ? Pm.sample : tierCount(pt);
    var patP = Pm.pro != null ? Pm.pro : pat - patS;
    var bz = (window.MALPOP_PT_BUSINESS && window.MALPOP_PT_BUSINESS.counts) || { total: 0, sample: 0, pro: 0 };
    var hm = (window.MALPOP_PT_HUMOR && window.MALPOP_PT_HUMOR.counts) || { total: 0, sample: 0, pro: 0 };
    var lt = (window.MALPOP_PT_LITERAL && window.MALPOP_PT_LITERAL.counts) || { total: 0, sample: 0, pro: 0 };
    var gw = (window.MALPOP_PT_CONNECTORS && window.MALPOP_PT_CONNECTORS.counts) || { total: 200, sample: 15, pro: 185 };
    /* Travel Survival ships 1,485 phrases in the base file and +1,000 in data-survival-2.js + +1,000 in data-survival-3.js.
       Show the full 3,485-item counts on first paint, before the lazy packs arrive. */
    var svN = Math.max(sv.length, 3485), svSN = Math.max(tierCount(sv), 156);
    return {
      pron: pr.length,
      pat: pat, patS: patS, patP: patP,
      patB: pLv.beginner || 0, patT: pLv.travel || 0, patE: pLv.polite || 0,
      surv: svN, survS: svSN, survP: svN - svSN,
      rg: rg.length, rgS: tierCount(rg), rgP: rg.length - tierCount(rg),
      tb: tb.length, tbS: tierCount(tb), tbP: tb.length - tierCount(tb),
      voc: (vocabData().counts && vocabData().counts.total) || v.length,
      vocS: (vocabData().counts && vocabData().counts.sample) || tierCount(v),
      vocP: (vocabData().counts && vocabData().counts.pro) || (v.length - tierCount(v)),
      vb: vb.length, vbS: tierCount(vb), vbP: vb.length - tierCount(vb),
      rz: rz.length, rzS: tierCount(rz), rzP: rz.length - tierCount(rz),
      bz: bz.total, bzS: bz.sample, bzP: bz.pro,
      hm: hm.total, hmS: hm.sample, hmP: hm.pro,
      lt: lt.total, ltS: lt.sample, ltP: lt.pro,
      gw: gw.total, gwS: gw.sample, gwP: gw.pro
    };
  }
  function fmtCounts(str) {
    var c = dataCounts();
    return String(str).replace(/\{(pron|patB|patT|patE|patS|patP|pat|survS|survP|surv|rgS|rgP|rg|tbS|tbP|tb|voc|vocS|vocP|vb|vbS|vbP|rz|rzS|rzP|bz|bzS|bzP|hm|hmS|hmP|lt|ltS|ltP|gw|gwS|gwP)\}/g, function (m, k) {
      return c[k] != null ? String(c[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : m;
    });
  }

  /* ═══════════════ TTS (Web Speech API — smart voice ranking: exact locale › quality · safe fallback) ═══════════════ */
  var voiceCache = {};
  var voiceNoticeShown = false;
  var VOICE_FALLBACK = {
    en: ['en-us', 'en-gb', 'en-au', 'en-ca'], ko: ['ko-kr'], ja: ['ja-jp'], zh: ['zh-cn', 'zh-tw', 'zh-hk'],
    es: ['es-es', 'es-mx', 'es-419', 'es-us'], fr: ['fr-fr', 'fr-ca', 'fr-be', 'fr-ch'], de: ['de-de', 'de-at', 'de-ch'],
    it: ['it-it', 'it-ch'], vi: ['vi-vn'], th: ['th-th'], id: ['id-id'], pt: ['pt-br', 'pt-pt']
  };
  var VOICE_BAD = /espeak|compact|novelty|eloquence|albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|hysterical|jester|junior|organ|superstar|trinoids|whisper|zarvox/i;
  function getVoices() {
    try { return window.speechSynthesis.getVoices() || []; } catch (e) { return []; }
  }
  /* 고품질·자연스러운 보이스 가산점 (Natural · Neural · Premium · Enhanced · Wavenet · Siri · Google · Online) · 로봇 보이스는 감점 */
  function voiceQuality(v) {
    var n = String((v && v.name) || '');
    if (VOICE_BAD.test(n)) return -200;
    var q = 0;
    if (/natural/i.test(n)) q += 60;
    if (/neural/i.test(n)) q += 55;
    if (/premium/i.test(n)) q += 50;
    if (/enhanced/i.test(n)) q += 45;
    if (/wavenet/i.test(n)) q += 45;
    if (/siri/i.test(n)) q += 40;
    if (/google/i.test(n)) q += 35;
    if (/online/i.test(n)) q += 25;
    if (v && v.localService === false) q += 10;
    if (v && v.default) q += 5;
    return q;
  }
  /* 점수 = 로케일 일치(요청 로케일 정확 100 > 같은 언어 우선 지역 70-… > 언어만 45 / 다른 지역 35) + 품질 가산점 */
  function pickVoice(vs, lang) {
    if (!vs || !vs.length) return null;
    var want = String(lang || 'pt-BR').toLowerCase().replace(/_/g, '-');
    var base = want.split('-')[0];
    var pref = VOICE_FALLBACK[base] || [want];
    var best = null, bestScore = -1e9;
    for (var i = 0; i < vs.length; i++) {
      var v = vs[i];
      var vl = String((v && v.lang) || '').toLowerCase().replace(/_/g, '-');
      if (!vl || vl.split('-')[0] !== base) continue;
      var s = voiceQuality(v);
      if (vl === want) s += 100;
      else { var fi = pref.indexOf(vl); if (fi >= 0) s += 70 - fi * 3; else if (vl === base) s += 45; else s += 35; }
      if (s > bestScore) { bestScore = s; best = v; }
    }
    return best;
  }
  function voiceFor(lang) {
    if (voiceCache[lang] !== undefined) return voiceCache[lang];
    var v = pickVoice(getVoices(), lang);
    if (v) voiceCache[lang] = v;
    return v;
  }
  /* 요청한 언어 접두사 보이스가 아예 없을 때 — 세션당 1회만 가볍게 안내하고 기본 음성으로 계속 재생 */
  function notifyNoVoice() {
    if (voiceNoticeShown) return;
    voiceNoticeShown = true;
    try { showToast(t('ttsNoVoice')); } catch (e) {}
  }
  function applyVoice(u, lang) {
    var v = voiceFor(lang);
    if (v) { u.voice = v; return v; }
    notifyNoVoice();
    return null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.addEventListener('voiceschanged', function () { voiceCache = {}; }); } catch (e) {}
  }
  /* ═══════════════ 🔊 Native sample MP3 — MP3-first playback + speechSynthesis fallback (v2.7 · 2026-12-30 · 154 + 200 core = 354 clips) ═══════════════
     Core-200 batch (2026-12-30 · Sulafat · 24 kHz mono 48 kbps · −16 LUFS): Survival 29 situations — sv-*-03..06 (11) · svx-*-003..005 (10) · svy-*-001..003 + banco2/transporte2 004 (8) = 100 ·
     Patterns — beginner/travel pt-b/pt-t-05..21 + polite pt-p-05..20 = 50 patterns / 100 examples (36 SAMPLE + 64 PRO). Keys are the exact card text → audio/sample/<id>.mp3.\n     +10,570 PRO clips (2026-12-30/31 · 1호기 500 + 2호기 1,000 + Rizz 70 + 3호기 1,000 + 4호기 1,000 + 5호기 1,000 + 6호기 1,000 + 7호기 1,000 + 8호기 1,000 + 9호기 1,000 + 10호기 1,000 + 11호기 1,000 · pt-BR-FranciscaNeural · edge-tts) live on Backblaze B2 → see B2_AUDIO_MAP below (local audio/sample first → B2 stream → TTS). */
  var SAMPLE_AUDIO_MAP = {
    "ão": "audio/sample/snd-pr-nasal-01.mp3",
    "ã": "audio/sample/snd-pr-nasal-02.mp3",
    "Quero um pão francês, por favor.": "audio/sample/snd-pr-nasal-01-ex.mp3",
    "á": "audio/sample/snd-pr-vowels-01.mp3",
    "â": "audio/sample/snd-pr-vowels-02.mp3",
    "A água está bem gelada.": "audio/sample/snd-pr-vowels-01-ex.mp3",
    "nh": "audio/sample/snd-pr-consonants-01.mp3",
    "lh": "audio/sample/snd-pr-consonants-02.mp3",
    "Bom dia, minha senhora.": "audio/sample/snd-pr-consonants-01-ex.mp3",
    "casa": "audio/sample/snd-pr-stress-01.mp3",
    "falar": "audio/sample/snd-pr-stress-02.mp3",
    "A casa é azul.": "audio/sample/snd-pr-stress-01-ex.mp3",
    "Dois pastéis, por favor.": "audio/sample/snd-pr-speech-01-ex.mp3",
    "Boa noite, até amanhã.": "audio/sample/snd-pr-speech-02-ex.mp3",
    "O Brasil é lindo.": "audio/sample/snd-pr-speech-03-ex.mp3",
    "olá": "audio/sample/voc-greet-01.mp3",
    "Olá, eu sou o Gunwoo, prazer em conhecê-lo.": "audio/sample/voc-greet-01-ex.mp3",
    "que horas são?": "audio/sample/voc-time-01.mp3",
    "Com licença, que horas são?": "audio/sample/voc-time-01-ex.mp3",
    "água": "audio/sample/voc-food-01.mp3",
    "Uma garrafa de água sem gás, por favor.": "audio/sample/voc-food-01-ex.mp3",
    "aeroporto": "audio/sample/voc-travel-01.mp3",
    "O aeroporto fica a trinta minutos.": "audio/sample/voc-travel-01-ex.mp3",
    "trabalho": "audio/sample/voc-work-01.mp3",
    "Amo o meu trabalho.": "audio/sample/voc-work-01-ex.mp3",
    "celular": "audio/sample/voc-tech-01.mp3",
    "Meu celular está sem bateria.": "audio/sample/voc-tech-01-ex.mp3",
    "feliz": "audio/sample/voc-feel-01.mp3",
    "Estou muito feliz com a notícia.": "audio/sample/voc-feel-01-ex.mp3",
    "Minha casa fica na rua de trás.": "audio/sample/voc-home-01-ex.mp3",
    "cabeça": "audio/sample/voc-body-01.mp3",
    "Estou com dor de cabeça.": "audio/sample/voc-body-01-ex.mp3",
    "ser": "audio/sample/voc-verb-01.mp3",
    "Eu sou coreano e estudo português.": "audio/sample/voc-verb-01-ex.mp3",
    "frigideira": "audio/sample/voc-cozinhar-001.mp3",
    "A frigideira está quente para fritar o ovo.": "audio/sample/voc-cozinhar-001-ex.mp3",
    "filhote": "audio/sample/voc-animais-001.mp3",
    "O filhote chorou a noite inteira.": "audio/sample/voc-animais-001-ex.mp3",
    "clima": "audio/sample/voc-clima-001.mp3",
    "O clima de Recife é quente o ano todo.": "audio/sample/voc-clima-001-ex.mp3",
    "volante": "audio/sample/voc-carro-001.mp3",
    "Segure o volante com as duas mãos.": "audio/sample/voc-carro-001-ex.mp3",
    "partitura": "audio/sample/voc-musica-001.mp3",
    "O músico leu a partitura sem erro.": "audio/sample/voc-musica-001-ex.mp3",
    "torcedor": "audio/sample/voc-esporte-001.mp3",
    "O torcedor gritou até o fim do jogo.": "audio/sample/voc-esporte-001-ex.mp3",
    "capim": "audio/sample/voc-jardim-001.mp3",
    "O capim cresceu depois da chuva.": "audio/sample/voc-jardim-001-ex.mp3",
    "astrofísica": "audio/sample/voc-ciencia-001.mp3",
    "Ela estuda astrofísica na faculdade.": "audio/sample/voc-ciencia-001-ex.mp3",
    "maquiagem": "audio/sample/voc-beleza-001.mp3",
    "A maquiagem ficou leve e natural.": "audio/sample/voc-beleza-001-ex.mp3",
    "vestibulando": "audio/sample/voc-escola-001.mp3",
    "O vestibulando estuda até tarde.": "audio/sample/voc-escola-001-ex.mp3",
    "Onde fica o balcão de check-in?": "audio/sample/sv-airport-01.mp3",
    "Tenho um voo para São Paulo às três horas.": "audio/sample/sv-airport-02.mp3",
    "Boa tarde, aqui estão meus documentos.": "audio/sample/sv-immigration-01.mp3",
    "Estou aqui a turismo.": "audio/sample/sv-immigration-02.mp3",
    "Tenho uma reserva em nome de Park.": "audio/sample/sv-hotel-01.mp3",
    "Gostaria de fazer o check-in.": "audio/sample/sv-hotel-02.mp3",
    "Mesa para dois, por favor.": "audio/sample/sv-restaurant-01.mp3",
    "Tem mesa disponível?": "audio/sample/sv-restaurant-02.mp3",
    "Onde fica a estação de metrô?": "audio/sample/sv-transport-01.mp3",
    "Qual é a linha para o centro?": "audio/sample/sv-transport-02.mp3",
    "Um café expresso, por favor.": "audio/sample/sv-cafe-01.mp3",
    "Um café com leite, por favor.": "audio/sample/sv-cafe-02.mp3",
    "Quanto custa isto?": "audio/sample/sv-shopping-01.mp3",
    "Qual é o preço deste?": "audio/sample/sv-shopping-02.mp3",
    "Preciso de um médico.": "audio/sample/sv-hospital-01.mp3",
    "Não estou me sentindo bem.": "audio/sample/sv-hospital-02.mp3",
    "Socorro!": "audio/sample/sv-emergency-01.mp3",
    "Chama a polícia!": "audio/sample/sv-emergency-02.mp3",
    "Um táxi para a estação, por favor.": "audio/sample/sv-taxi-01.mp3",
    "Você pode me levar a este endereço, por favor?": "audio/sample/sv-taxi-02.mp3",
    "Bom dia, gostaria de reservar uma mesa.": "audio/sample/sv-phone-01.mp3",
    "Bom dia, gostaria de reservar um quarto.": "audio/sample/sv-phone-02.mp3",
    "Qual é o horário de funcionamento do banco?": "audio/sample/svx-banco-001.mp3",
    "Onde fica o caixa eletrônico mais próximo?": "audio/sample/svx-banco-002.mp3",
    "Tem um mapa turístico da cidade?": "audio/sample/svx-turismo-001.mp3",
    "Onde fica a central de informações turísticas?": "audio/sample/svx-turismo-002.mp3",
    "Quero alugar um carro.": "audio/sample/svx-carro-001.mp3",
    "Tem carro automático disponível?": "audio/sample/svx-carro-002.mp3",
    "A minha carteira sumiu.": "audio/sample/svx-perdidos-001.mp3",
    "Perdi meu celular.": "audio/sample/svx-perdidos-002.mp3",
    "Quero alugar um apartamento por um mês.": "audio/sample/svx-aluguel-001.mp3",
    "Tem apartamento mobiliado?": "audio/sample/svx-aluguel-002.mp3",
    "Quer sair hoje à noite?": "audio/sample/svx-balada-001.mp3",
    "Vamos tomar uma cerveja?": "audio/sample/svx-balada-002.mp3",
    "Onde fica a agência dos Correios?": "audio/sample/svx-correio-001.mp3",
    "Qual é o horário de funcionamento dos Correios?": "audio/sample/svx-correio-002.mp3",
    "Quero comprar dois ingressos.": "audio/sample/svx-ingressos-001.mp3",
    "Quanto custa o ingresso?": "audio/sample/svx-ingressos-002.mp3",
    "Quero cortar o cabelo.": "audio/sample/svx-salao-001.mp3",
    "Qual é o preço do corte?": "audio/sample/svx-salao-002.mp3",
    "Quero me matricular na academia.": "audio/sample/svx-academia-001.mp3",
    "Quanto custa a mensalidade?": "audio/sample/svx-academia-002.mp3",
    "Eu sou a Ana.": "audio/sample/pt-b-01-ex1.mp3",
    "Eu sou estudante.": "audio/sample/pt-b-01-ex2.mp3",
    "Eu me chamo Gunwoo.": "audio/sample/pt-b-02-ex1.mp3",
    "Eu me chamo Kim, vim da Coreia.": "audio/sample/pt-b-02-ex2.mp3",
    "Este é o meu amigo.": "audio/sample/pt-b-03-ex1.mp3",
    "Este é o meu quarto.": "audio/sample/pt-b-03-ex2.mp3",
    "Aquele é o meu hotel.": "audio/sample/pt-b-04-ex1.mp3",
    "Aquele é o professor.": "audio/sample/pt-b-04-ex2.mp3",
    "O banheiro fica onde?": "audio/sample/pt-t-01-ex1.mp3",
    "A padaria fica onde?": "audio/sample/pt-t-01-ex2.mp3",
    "Tem farmácia perto daqui?": "audio/sample/pt-t-02-ex1.mp3",
    "Tem metrô perto daqui?": "audio/sample/pt-t-02-ex2.mp3",
    "Como eu vou para o centro?": "audio/sample/pt-t-03-ex1.mp3",
    "Como eu vou para o aeroporto?": "audio/sample/pt-t-03-ex2.mp3",
    "Quanto tempo leva para a praia?": "audio/sample/pt-t-04-ex1.mp3",
    "Quanto tempo leva para o hotel?": "audio/sample/pt-t-04-ex2.mp3",
    "Muito prazer em conhecê-lo.": "audio/sample/pt-p-01-ex1.mp3",
    "Muito prazer em trabalhar com você.": "audio/sample/pt-p-01-ex2.mp3",
    "Tenho o prazer de apresentar o nosso diretor.": "audio/sample/pt-p-02-ex1.mp3",
    "Tenho o prazer de anunciar a nova parceria.": "audio/sample/pt-p-02-ex2.mp3",
    "Gostaria de fazer uma pergunta.": "audio/sample/pt-p-03-ex1.mp3",
    "Gostaria de agendar uma reunião.": "audio/sample/pt-p-03-ex2.mp3",
    "Poderia me enviar o relatório?": "audio/sample/pt-p-04-ex1.mp3",
    "Poderia confirmar o horário?": "audio/sample/pt-p-04-ex2.mp3",
    "Oi, sumido! Quanto tempo!": "audio/sample/vb-greeting-01-casual.mp3",
    "Olá! Quanto tempo não te vejo! Como você está?": "audio/sample/vb-greeting-01-polite.mp3",
    "Bom dia! Há quanto tempo não nos encontramos, tudo bem com o senhor?": "audio/sample/vb-greeting-01-formal.mp3",
    "Me vê um cafezinho, por favor.": "audio/sample/vb-cafe-01-casual.mp3",
    "Eu gostaria de um café com leite, por favor.": "audio/sample/vb-cafe-01-polite.mp3",
    "Bom dia. Poderia me trazer um café expresso, por favor?": "audio/sample/vb-cafe-01-formal.mp3",
    "O seu sorriso melhora o meu dia.": "audio/sample/rz-cute-01.mp3",
    "Você é a melhor parte do meu dia.": "audio/sample/rz-cute-02.mp3",
    "Vamos tomar um café qualquer dia desses?": "audio/sample/rz-smooth-01.mp3",
    "Já tem planos para o fim de semana?": "audio/sample/rz-smooth-02.mp3",
    "Foi ótimo conversar com você hoje à noite.": "audio/sample/rz-classy-01.mp3",
    "Você tem um jeito de pensar muito interessante.": "audio/sample/rz-classy-02.mp3",
    "O que é que se passa?": "audio/sample/rg-br-01-us.mp3",
    "O que está acontecendo?": "audio/sample/rg-br-01-other.mp3",
    "Tu vais à festa?": "audio/sample/rg-br-02-us.mp3",
    "Você vai à festa?": "audio/sample/rg-br-02-other.mp3",
    "Onde fica o ponto de ônibus?": "audio/sample/rg-pt-01-us.mp3",
    "Onde fica a paragem do autocarro?": "audio/sample/rg-pt-01-other.mp3",
    "O trem para o Rio sai às nove.": "audio/sample/rg-pt-02-us.mp3",
    "O comboio para o Porto sai às nove.": "audio/sample/rg-pt-02-other.mp3",
    "Olá. Como você está?": "audio/sample/tb-01-textbook.mp3",
    "E aí, tudo bem?": "audio/sample/tb-01-real.mp3",
    "Adeus. Até à próxima.": "audio/sample/tb-02-textbook.mp3",
    "Tchau, fica bem!": "audio/sample/tb-02-real.mp3",
    "mas": "audio/sample/gw-001.mp3",
    "Quero ir, mas está chovendo.": "audio/sample/gw-001-ex.mp3",
    "muito": "audio/sample/gw-021.mp3",
    "Esse bolo é muito bom.": "audio/sample/gw-021-ex.mp3",
    "né": "audio/sample/gw-041.mp3",
    "Você vem, né?": "audio/sample/gw-041-ex.mp3",
    "ônibus ↔ autocarro": "audio/sample/gw-061.mp3",
    "Peguei o ônibus. · Apanhei o autocarro.": "audio/sample/gw-061-ex.mp3",
    "primeiro": "audio/sample/gw-081.mp3",
    "Primeiro, quero agradecer a todos.": "audio/sample/gw-081-ex.mp3",
    "Aqui está o meu passaporte.": "audio/sample/sv-airport-03.mp3",
    "Posso despachar esta mala?": "audio/sample/sv-airport-04.mp3",
    "Quanto custa o excesso de bagagem?": "audio/sample/sv-airport-05.mp3",
    "Posso levar isto como bagagem de mão?": "audio/sample/sv-airport-06.mp3",
    "Estou aqui a negócios.": "audio/sample/sv-immigration-03.mp3",
    "Vou ficar dez dias.": "audio/sample/sv-immigration-04.mp3",
    "Vou ficar em um hotel no centro.": "audio/sample/sv-immigration-05.mp3",
    "Esta é a confirmação da reserva do hotel.": "audio/sample/sv-immigration-06.mp3",
    "O check-in é agora?": "audio/sample/sv-hotel-03.mp3",
    "Qual é o número do meu quarto?": "audio/sample/sv-hotel-04.mp3",
    "O quarto tem wi-fi?": "audio/sample/sv-hotel-05.mp3",
    "Qual é a senha do wi-fi?": "audio/sample/sv-hotel-06.mp3",
    "Pode trazer o cardápio, por favor?": "audio/sample/sv-restaurant-03.mp3",
    "Qual é o prato do dia?": "audio/sample/sv-restaurant-04.mp3",
    "O que você recomenda?": "audio/sample/sv-restaurant-05.mp3",
    "Quero uma feijoada.": "audio/sample/sv-restaurant-06.mp3",
    "Preciso fazer baldeação?": "audio/sample/sv-transport-03.mp3",
    "Onde compro o bilhete?": "audio/sample/sv-transport-04.mp3",
    "Quanto custa a passagem?": "audio/sample/sv-transport-05.mp3",
    "O ônibus passa por aqui?": "audio/sample/sv-transport-06.mp3",
    "Meu café sem açúcar, por favor.": "audio/sample/sv-cafe-03.mp3",
    "Um pão de queijo quentinho.": "audio/sample/sv-cafe-04.mp3",
    "Um pão na chapa, por favor.": "audio/sample/sv-cafe-05.mp3",
    "Quero um açaí com granola.": "audio/sample/sv-cafe-06.mp3",
    "Está muito caro, tem desconto?": "audio/sample/sv-shopping-03.mp3",
    "Pode fazer um desconto?": "audio/sample/sv-shopping-04.mp3",
    "Só estou olhando, obrigado.": "audio/sample/sv-shopping-05.mp3",
    "Posso experimentar?": "audio/sample/sv-shopping-06.mp3",
    "Estou com febre.": "audio/sample/sv-hospital-03.mp3",
    "Estou com dor de cabeça forte.": "audio/sample/sv-hospital-04.mp3",
    "Estou com dor no peito.": "audio/sample/sv-hospital-05.mp3",
    "Estou com dor de barriga.": "audio/sample/sv-hospital-06.mp3",
    "Chama uma ambulância!": "audio/sample/sv-emergency-03.mp3",
    "Chama o bombeiro!": "audio/sample/sv-emergency-04.mp3",
    "O número é 190, da polícia.": "audio/sample/sv-emergency-05.mp3",
    "A ambulância é 192.": "audio/sample/sv-emergency-06.mp3",
    "Quanto custa para o aeroporto?": "audio/sample/sv-taxi-03.mp3",
    "Você pode ligar o taxímetro?": "audio/sample/sv-taxi-04.mp3",
    "Pode ir mais rápido?": "audio/sample/sv-taxi-05.mp3",
    "Pare aqui, por favor.": "audio/sample/sv-taxi-06.mp3",
    "Bom dia, gostaria de falar com uma operadora.": "audio/sample/sv-phone-03.mp3",
    "Bom dia, gostaria de informações.": "audio/sample/sv-phone-04.mp3",
    "Bom dia, gostaria de fazer uma reserva.": "audio/sample/sv-phone-05.mp3",
    "Bom dia, gostaria de pedir um orçamento.": "audio/sample/sv-phone-06.mp3",
    "Preciso sacar dinheiro.": "audio/sample/svx-banco-003.mp3",
    "Meu cartão não está funcionando.": "audio/sample/svx-banco-004.mp3",
    "A máquina engoliu o meu cartão.": "audio/sample/svx-banco-005.mp3",
    "Tem um passeio guiado em inglês?": "audio/sample/svx-turismo-003.mp3",
    "Qual é o horário do museu?": "audio/sample/svx-turismo-004.mp3",
    "Quanto custa a entrada?": "audio/sample/svx-turismo-005.mp3",
    "Qual é o valor da diária?": "audio/sample/svx-carro-003.mp3",
    "Tem seguro incluído?": "audio/sample/svx-carro-004.mp3",
    "Qual é a franquia do seguro?": "audio/sample/svx-carro-005.mp3",
    "Perdi minha mochila.": "audio/sample/svx-perdidos-003.mp3",
    "Fui roubado na rua.": "audio/sample/svx-perdidos-004.mp3",
    "Levaram o meu celular.": "audio/sample/svx-perdidos-005.mp3",
    "Quanto é o aluguel mensal?": "audio/sample/svx-aluguel-003.mp3",
    "Inclui água e luz?": "audio/sample/svx-aluguel-004.mp3",
    "Tem internet incluída?": "audio/sample/svx-aluguel-005.mp3",
    "Conhece um bar bom por aqui?": "audio/sample/svx-balada-003.mp3",
    "O bar fica aberto até que horas?": "audio/sample/svx-balada-004.mp3",
    "Que horas o bar fecha?": "audio/sample/svx-balada-005.mp3",
    "Quero enviar uma carta.": "audio/sample/svx-correio-003.mp3",
    "Quero enviar um pacote.": "audio/sample/svx-correio-004.mp3",
    "Quanto custa enviar para São Paulo?": "audio/sample/svx-correio-005.mp3",
    "Tem meia-entrada?": "audio/sample/svx-ingressos-003.mp3",
    "Tem ingresso para estudante?": "audio/sample/svx-ingressos-004.mp3",
    "Tem ingresso promocional?": "audio/sample/svx-ingressos-005.mp3",
    "Quanto custa o corte masculino?": "audio/sample/svx-salao-003.mp3",
    "Quanto custa o corte feminino?": "audio/sample/svx-salao-004.mp3",
    "Precisa agendar horário?": "audio/sample/svx-salao-005.mp3",
    "Tem plano mensal?": "audio/sample/svx-academia-003.mp3",
    "Tem plano anual?": "audio/sample/svx-academia-004.mp3",
    "Tem taxa de matrícula?": "audio/sample/svx-academia-005.mp3",
    "Onde fica o caixa para pagamento de boleto?": "audio/sample/svy-banco2-001.mp3",
    "Quero cancelar uma transferência feita por engano.": "audio/sample/svy-banco2-002.mp3",
    "O aplicativo do banco não abre no meu celular.": "audio/sample/svy-banco2-003.mp3",
    "Como faço portabilidade de salário?": "audio/sample/svy-banco2-004.mp3",
    "Qual ônibus leva ao centro?": "audio/sample/svy-transporte2-001.mp3",
    "Quanto custa a passagem de ônibus?": "audio/sample/svy-transporte2-002.mp3",
    "Onde posso comprar o cartão de transporte?": "audio/sample/svy-transporte2-003.mp3",
    "Posso recarregar o cartão aqui?": "audio/sample/svy-transporte2-004.mp3",
    "Onde fica a seção de produtos orgânicos?": "audio/sample/svy-mercado-001.mp3",
    "Tem fruta da estação?": "audio/sample/svy-mercado-002.mp3",
    "Quanto está o quilo da banana?": "audio/sample/svy-mercado-003.mp3",
    "Preciso falar com a gerência.": "audio/sample/svy-hotel2-001.mp3",
    "O elevador do meu apartamento parou.": "audio/sample/svy-hotel2-002.mp3",
    "Minha chave do cartão não funciona.": "audio/sample/svy-hotel2-003.mp3",
    "Preciso marcar uma consulta no veterinário.": "audio/sample/svy-pet-001.mp3",
    "Meu cachorro está com diarreia.": "audio/sample/svy-pet-002.mp3",
    "Meu gato não está comendo.": "audio/sample/svy-pet-003.mp3",
    "Quero matricular meu filho na escola.": "audio/sample/svy-escola-001.mp3",
    "Quando começa a matrícula?": "audio/sample/svy-escola-002.mp3",
    "Quais documentos a escola pede?": "audio/sample/svy-escola-003.mp3",
    "Quero pagar o IPTU com desconto.": "audio/sample/svy-admin-001.mp3",
    "Perdi o carnê do IPTU.": "audio/sample/svy-admin-002.mp3",
    "Como consulto o IPTU pela internet?": "audio/sample/svy-admin-003.mp3",
    "Onde fica a mesa do buffet?": "audio/sample/svy-restaurante2-001.mp3",
    "Posso repetir o prato?": "audio/sample/svy-restaurante2-002.mp3",
    "Quanto custa o quilo?": "audio/sample/svy-restaurante2-003.mp3",
    "Isto é um presente para você.": "audio/sample/pt-b-05-ex1.mp3",
    "Isto é o meu bilhete.": "audio/sample/pt-b-05-ex2.mp3",
    "Vire à direita no semáforo.": "audio/sample/pt-t-05-ex1.mp3",
    "Vire à direita na praça.": "audio/sample/pt-t-05-ex2.mp3",
    "Você poderia repetir, por favor?": "audio/sample/pt-p-05-ex1.mp3",
    "Você poderia aguardar um momento, por favor?": "audio/sample/pt-p-05-ex2.mp3",
    "Eu tenho dois ingressos.": "audio/sample/pt-b-06-ex1.mp3",
    "Eu tenho uma pergunta.": "audio/sample/pt-b-06-ex2.mp3",
    "Vire à esquerda depois do banco.": "audio/sample/pt-t-06-ex1.mp3",
    "Vire à esquerda depois da igreja.": "audio/sample/pt-t-06-ex2.mp3",
    "Seria possível mudar a data?": "audio/sample/pt-p-06-ex1.mp3",
    "Seria possível enviar por email?": "audio/sample/pt-p-06-ex2.mp3",
    "Eu não tenho troco.": "audio/sample/pt-b-07-ex1.mp3",
    "Eu não tenho tempo.": "audio/sample/pt-b-07-ex2.mp3",
    "Siga reto até o fim da rua.": "audio/sample/pt-t-07-ex1.mp3",
    "Siga reto até a esquina.": "audio/sample/pt-t-07-ex2.mp3",
    "Vocês teriam um horário mais cedo?": "audio/sample/pt-p-07-ex1.mp3",
    "Vocês teriam esse produto em estoque?": "audio/sample/pt-p-07-ex2.mp3",
    "Tem wi-fi aqui?": "audio/sample/pt-b-08-ex1.mp3",
    "Tem água aqui?": "audio/sample/pt-b-08-ex2.mp3",
    "Fica ao lado do mercado.": "audio/sample/pt-t-08-ex1.mp3",
    "Fica ao lado da estação.": "audio/sample/pt-t-08-ex2.mp3",
    "Eu queria confirmar a minha reserva.": "audio/sample/pt-p-08-ex1.mp3",
    "Eu queria confirmar o endereço.": "audio/sample/pt-p-08-ex2.mp3",
    "Não tem ninguém em casa.": "audio/sample/pt-b-09-ex1.mp3",
    "Não tem quarto vago.": "audio/sample/pt-b-09-ex2.mp3",
    "Fica do outro lado da rua.": "audio/sample/pt-t-09-ex1.mp3",
    "Fica do outro lado da praça.": "audio/sample/pt-t-09-ex2.mp3",
    "Eu queria cancelar a minha reserva.": "audio/sample/pt-p-09-ex1.mp3",
    "Eu queria cancelar o pedido.": "audio/sample/pt-p-09-ex2.mp3",
    "Eu gosto de manga.": "audio/sample/pt-b-10-ex1.mp3",
    "Eu gosto de caminhar de manhã.": "audio/sample/pt-b-10-ex2.mp3",
    "Este é o ônibus para o centro?": "audio/sample/pt-t-10-ex1.mp3",
    "Este é o ônibus para o aeroporto?": "audio/sample/pt-t-10-ex2.mp3",
    "Eu queria mudar o horário da consulta.": "audio/sample/pt-p-10-ex1.mp3",
    "Eu queria mudar o endereço de entrega.": "audio/sample/pt-p-10-ex2.mp3",
    "Eu não gosto de comida apimentada.": "audio/sample/pt-b-11-ex1.mp3",
    "Eu não gosto de chuva.": "audio/sample/pt-b-11-ex2.mp3",
    "Vou descer na próxima parada.": "audio/sample/pt-t-11-ex1.mp3",
    "Vou descer no shopping.": "audio/sample/pt-t-11-ex2.mp3",
    "Peço desculpas pelo atraso.": "audio/sample/pt-p-11-ex1.mp3",
    "Peço desculpas pela confusão.": "audio/sample/pt-p-11-ex2.mp3",
    "Eu quero um café.": "audio/sample/pt-b-12-ex1.mp3",
    "Eu quero aprender português.": "audio/sample/pt-b-12-ex2.mp3",
    "Pode me avisar quando chegarmos?": "audio/sample/pt-t-12-ex1.mp3",
    "Pode me avisar quando for a minha parada?": "audio/sample/pt-t-12-ex2.mp3",
    "Desculpe o incômodo, preciso de uma informação.": "audio/sample/pt-p-12-ex1.mp3",
    "Desculpe o incômodo, é sobre a sua reserva.": "audio/sample/pt-p-12-ex2.mp3",
    "Eu preciso de um mapa.": "audio/sample/pt-b-13-ex1.mp3",
    "Eu preciso de ajuda.": "audio/sample/pt-b-13-ex2.mp3",
    "Quanto custa até o centro?": "audio/sample/pt-t-13-ex1.mp3",
    "Quanto custa até a praia?": "audio/sample/pt-t-13-ex2.mp3",
    "Obrigado pela paciência.": "audio/sample/pt-p-13-ex1.mp3",
    "Obrigada pela atenção.": "audio/sample/pt-p-13-ex2.mp3",
    "Eu posso entrar?": "audio/sample/pt-b-14-ex1.mp3",
    "Eu posso ver o cardápio?": "audio/sample/pt-b-14-ex2.mp3",
    "Pode me levar para este endereço?": "audio/sample/pt-t-14-ex1.mp3",
    "Pode me levar para o hotel?": "audio/sample/pt-t-14-ex2.mp3",
    "Agradeço a sua compreensão.": "audio/sample/pt-p-14-ex1.mp3",
    "Agradeço a colaboração de todos.": "audio/sample/pt-p-14-ex2.mp3",
    "Você pode falar mais devagar?": "audio/sample/pt-b-15-ex1.mp3",
    "Você pode me ajudar?": "audio/sample/pt-b-15-ex2.mp3",
    "Pode parar aqui?": "audio/sample/pt-t-15-ex1.mp3",
    "Pode parar ali na esquina?": "audio/sample/pt-t-15-ex2.mp3",
    "Fico muito grato pela ajuda.": "audio/sample/pt-p-15-ex1.mp3",
    "Fico muito grato pela oportunidade.": "audio/sample/pt-p-15-ex2.mp3",
    "Eu preciso ir ao banheiro.": "audio/sample/pt-b-16-ex1.mp3",
    "Eu preciso dormir cedo.": "audio/sample/pt-b-16-ex2.mp3",
    "Eu tenho uma reserva para hoje.": "audio/sample/pt-t-16-ex1.mp3",
    "Eu tenho uma reserva em nome de Park.": "audio/sample/pt-t-16-ex2.mp3",
    "Eu concordo com a sua proposta.": "audio/sample/pt-p-16-ex1.mp3",
    "Eu concordo com o senhor.": "audio/sample/pt-p-16-ex2.mp3",
    "Eu estou almoçando.": "audio/sample/pt-b-17-ex1.mp3",
    "Eu estou esperando você.": "audio/sample/pt-b-17-ex2.mp3",
    "Queria fazer o check-in, por favor.": "audio/sample/pt-t-17-ex1.mp3",
    "Queria fazer o check-in mais cedo.": "audio/sample/pt-t-17-ex2.mp3",
    "Eu não concordo com esse prazo.": "audio/sample/pt-p-17-ex1.mp3",
    "Eu não concordo com esse valor.": "audio/sample/pt-p-17-ex2.mp3",
    "Eu já comi.": "audio/sample/pt-b-18-ex1.mp3",
    "Eu já reservei o hotel.": "audio/sample/pt-b-18-ex2.mp3",
    "O quarto tem ar-condicionado?": "audio/sample/pt-t-18-ex1.mp3",
    "O quarto tem vista para o mar?": "audio/sample/pt-t-18-ex2.mp3",
    "Eu acredito que a proposta é boa.": "audio/sample/pt-p-18-ex1.mp3",
    "Eu acredito que precisamos de mais tempo.": "audio/sample/pt-p-18-ex2.mp3",
    "Eu vou chegar às sete.": "audio/sample/pt-b-19-ex1.mp3",
    "Eu vou ligar depois.": "audio/sample/pt-b-19-ex2.mp3",
    "Você pode trazer uma toalha?": "audio/sample/pt-t-19-ex1.mp3",
    "Você pode trazer o café da manhã?": "audio/sample/pt-t-19-ex2.mp3",
    "Na minha opinião, devemos aceitar.": "audio/sample/pt-p-19-ex1.mp3",
    "Na minha opinião, o preço está justo.": "audio/sample/pt-p-19-ex2.mp3",
    "Eu costumo acordar às seis.": "audio/sample/pt-b-20-ex1.mp3",
    "Eu costumo tomar café aqui.": "audio/sample/pt-b-20-ex2.mp3",
    "A chave não está funcionando.": "audio/sample/pt-t-20-ex1.mp3",
    "A tomada não está funcionando.": "audio/sample/pt-t-20-ex2.mp3",
    "Deixe-me explicar melhor.": "audio/sample/pt-p-20-ex1.mp3",
    "Deixe-me verificar essa informação.": "audio/sample/pt-p-20-ex2.mp3",
    "Eu não bebo álcool.": "audio/sample/pt-b-21-ex1.mp3",
    "Eu não fumo.": "audio/sample/pt-b-21-ex2.mp3",
    "Tem cobertor no quarto?": "audio/sample/pt-t-21-ex1.mp3",
    "Tem wi-fi no quarto?": "audio/sample/pt-t-21-ex2.mp3"
  };
  var sampleAudio = { el: null, token: 0, playing: null, last: null };
  /* ═══════════════ ☁️ Backblaze B2 PRO MP3 index (portuguese/audio/b2/<id>.mp3 · 10,570 clips · 2026-12-30/31 · pt-BR-FranciscaNeural · edge-tts)
     1호기 500: Survival 250 (PRO front: base pack sv-airport-07 … sv-hotel-47, 9 situations)
       + Patterns 250 (125 PRO patterns: beginner pt-b-22…65 · travel pt-t-22…74 · polite pt-p-21…61 · 2 examples each).
     2호기 1,000: Survival 500 (next PRO in list order: sv-hotel-48 … sv-restaurant-148, 9 situations)
       + Patterns 500 (250 PRO patterns: beginner pt-b-66…150 · travel pt-t-75…157 · polite pt-p-62…144).
     3호기 1,000: Survival 500 (next PRO in list order: sv-restaurant-149 … sv-transport-96, 7 situations)
       + Patterns 500 (250 PRO patterns: beginner pt-b-151…234 · travel pt-t-158…240 · polite pt-p-145…229).
     4호기 1,000: Survival 500 (next PRO in list order: sv-transport-97 … svx-perdidos-066, 6 situations)
       + Patterns 500 (250 PRO patterns: beginner pt-b-235…319 · travel pt-t-241…323 · polite pt-p-230…313).
     5호기 1,000: Survival 500 (next PRO in list order: svx-perdidos-067 … svx-salao-093, 6 situations)
       + Patterns 500 (250 PRO patterns: beginner pt-b-320…403 · travel pt-t-324…408 · polite pt-p-314…396).
     6호기 1,000: Survival 500 (next PRO in list order: svx-salao-094 … svy-hotel2-113, 6 situations)
       + Patterns 500 (250 PRO patterns: beginner pt-b-404…489 · travel pt-t-409…499 · polite pt-p-397…479).
     7호기 1,000: Survival 500 (next PRO in list order: svy-hotel2-114 … svy-restaurante2-101, 5 situations)
       + Patterns 500 (250 PRO patterns: beginner pt-b-490…576 · travel pt-t-500…583 · polite pt-p-480…562).
     8호기 1,000: Survival 62 (last PRO in list order: svy-restaurante2-102 … svy-restaurante2-163 · Survival PRO 100% complete)
       + Patterns 938 (469 PRO patterns: beginner pt-b-577…742 · travel pt-t-584…748 · polite pt-p-563…722).
     9호기 1,000: Patterns only (500 PRO patterns · Survival PRO 100% already complete in 8호기 · 41 patterns skipped: existing text)
       beginner pt-b-743…909 · travel pt-t-749…956 · polite pt-p-723…889 · 2 examples each.
     10호기 1,000: Patterns only (500 PRO patterns · Survival PRO 100% already complete in 8호기 · 15 patterns skipped: existing text)
       beginner pt-b-910…1077 · travel pt-t-957…1137 · polite pt-p-890…1055 · 2 examples each.
     11호기 1,000: Patterns only (500 PRO patterns · Survival PRO 100% already complete in 8호기 · 18 patterns skipped: 14 existing text + 4 same-text example pairs · travel pool exhausted)
       beginner pt-b-1078…1266 · travel pt-t-1139…1282 · polite pt-p-1056…1239 · 2 examples each.
     Streamed from the public Backblaze B2 bucket `malpop-audio`:
     https://f004.backblazeb2.com/file/malpop-audio/portuguese/audio/b2/<id>.mp3 (CORS + Range enabled · audio/mpeg).
     Playback order: repo-local audio/sample/*.mp3 (SAMPLE_AUDIO_MAP · 354 clips) FIRST → B2 stream (this map · 10,570 clips) → smart pt-BR TTS.
     Mirror of audio/b2_map.json (10,570 keys). ═══════════════
     +70 Rizz extension clips (2026-12-30 · rz-cute-11 … rz-couple-25 · same site voice · edge-tts · B2 malpop-audio/<prefix>audio/b2/). ═══════════════ */
  var B2_AUDIO_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/portuguese/';
  var B2_AUDIO_DIR = 'audio/b2/';
  var B2_AUDIO_MAP = {
    "Qual é o portão de embarque?": "sv-airport-07",
    "O voo está atrasado?": "sv-airport-08",
    "A que horas começa o embarque?": "sv-airport-09",
    "Onde fica o raio-X?": "sv-airport-10",
    "Preciso tirar o laptop da mochila?": "sv-airport-11",
    "Onde posso pegar um carrinho de bagagem?": "sv-airport-12",
    "Onde fica o banheiro?": "sv-airport-13",
    "Onde fica a esteira de bagagem?": "sv-airport-14",
    "A minha mala não chegou.": "sv-airport-15",
    "Minha mala está danificada.": "sv-airport-16",
    "Onde fica o balcão de informações?": "sv-airport-17",
    "Tem wi-fi no aeroporto?": "sv-airport-18",
    "Onde posso trocar dinheiro?": "sv-airport-19",
    "Onde fica a parada de táxi?": "sv-airport-20",
    "Tem ônibus para o centro?": "sv-airport-21",
    "Quanto tempo leva até o centro?": "sv-airport-22",
    "O voo foi cancelado, o que eu faço?": "sv-airport-23",
    "Podem me remarcar para o próximo voo?": "sv-airport-24",
    "Onde retiro a minha bagagem extraviada?": "sv-airport-25",
    "Preciso de comprovante do extravio.": "sv-airport-26",
    "Onde fica a área de embarque internacional?": "sv-airport-27",
    "Faz favor, pode me mostrar no mapa?": "sv-airport-28",
    "Onde fica o estacionamento do aeroporto?": "sv-airport-29",
    "Estou perdido, pode me ajudar?": "sv-airport-30",
    "Estou visitando um amigo.": "sv-immigration-07",
    "Não tenho nada a declarar.": "sv-immigration-08",
    "Tenho isto para declarar.": "sv-immigration-09",
    "É para uso pessoal.": "sv-immigration-10",
    "Onde retiro minha bagagem?": "sv-immigration-11",
    "Preciso de visto para entrar?": "sv-immigration-12",
    "Quanto tempo posso ficar no país?": "sv-immigration-13",
    "Qual é o endereço onde vou ficar?": "sv-immigration-14",
    "Não falo português muito bem.": "sv-immigration-15",
    "Esta é a minha passagem de volta.": "sv-immigration-17",
    "Estou viajando com a minha família.": "sv-immigration-18",
    "Meu voo faz conexão em Lisboa.": "sv-immigration-19",
    "Preciso declarar remédios?": "sv-immigration-20",
    "Onde fica o guichê da imigração?": "sv-immigration-21",
    "Com licença, esta fila é para estrangeiros?": "sv-immigration-22",
    "Perdi o formulário de entrada.": "sv-immigration-23",
    "Obrigado pela ajuda, tenha um bom dia.": "sv-immigration-24",
    "Aqui está a minha declaração de bagagem.": "sv-immigration-25",
    "A que horas é o café da manhã?": "sv-hotel-07",
    "Onde fica o elevador?": "sv-hotel-08",
    "Pode guardar a minha bagagem?": "sv-hotel-09",
    "Quero trocar de quarto.": "sv-hotel-10",
    "O ar-condicionado não está funcionando.": "sv-hotel-11",
    "Não tem água quente no chuveiro.": "sv-hotel-12",
    "A toalha está suja.": "sv-hotel-13",
    "Pode trazer mais uma toalha, por favor?": "sv-hotel-14",
    "Tem barulho no quarto, não consigo dormir.": "sv-hotel-15",
    "Qual é o horário do check-out?": "sv-hotel-16",
    "Posso fazer o check-out mais tarde?": "sv-hotel-17",
    "Pode chamar um táxi para mim?": "sv-hotel-18",
    "Quanto custa a diária?": "sv-hotel-19",
    "A conta está errada.": "sv-hotel-20",
    "Posso pagar com cartão?": "sv-hotel-21",
    "Preciso de uma nota fiscal.": "sv-hotel-22",
    "O quarto é para duas pessoas.": "sv-hotel-23",
    "Tem quarto com cama de casal?": "sv-hotel-24",
    "Quero pedir o serviço de quarto.": "sv-hotel-25",
    "O hotel tem piscina?": "sv-hotel-26",
    "Deixei minha mala no guarda-volumes.": "sv-hotel-28",
    "Qual é a senha da porta?": "sv-hotel-29",
    "Obrigado, o quarto está ótimo.": "sv-hotel-30",
    "Uma porção de pão de queijo, por favor.": "sv-restaurant-07",
    "Quero o churrasco bem passado.": "sv-restaurant-08",
    "Pode ser ao ponto, por favor?": "sv-restaurant-09",
    "Sem cebola, por favor.": "sv-restaurant-10",
    "Não como carne, sou vegetariano.": "sv-restaurant-11",
    "Tem opção sem glúten?": "sv-restaurant-12",
    "Sou alérgico a amendoim.": "sv-restaurant-13",
    "Esse prato tem pimenta?": "sv-restaurant-14",
    "Quero uma salada sem molho.": "sv-restaurant-15",
    "Uma água sem gás, por favor.": "sv-restaurant-16",
    "Mais uma cerveja, por favor.": "sv-restaurant-17",
    "O prato está frio.": "sv-restaurant-18",
    "Está muito gostoso, obrigado.": "sv-restaurant-19",
    "Pode aquecer isso?": "sv-restaurant-20",
    "Quero a conta, por favor.": "sv-restaurant-21",
    "Podemos pagar separado?": "sv-restaurant-22",
    "Aceita cartão?": "sv-restaurant-23",
    "O troco está certo?": "sv-restaurant-24",
    "Tem sobremesa?": "sv-restaurant-25",
    "Um café e uma conta, por favor.": "sv-restaurant-26",
    "Pode embalar para viagem?": "sv-restaurant-27",
    "Reservei uma mesa às oito.": "sv-restaurant-28",
    "Tem banheiro aqui?": "sv-restaurant-29",
    "Foi uma ótima refeição, parabéns.": "sv-restaurant-30",
    "Qual ônibus vai para a praia?": "sv-transport-07",
    "Onde posso pegar um táxi?": "sv-transport-10",
    "Quanto custa até o aeroporto?": "sv-transport-11",
    "Pode ligar o taxímetro?": "sv-transport-12",
    "Quero chamar um carro por aplicativo.": "sv-transport-13",
    "O motorista está chegando em cinco minutos.": "sv-transport-14",
    "Pode me deixar neste endereço?": "sv-transport-15",
    "Aqui está o endereço no mapa.": "sv-transport-16",
    "Pode me deixar na porta do hotel?": "sv-transport-17",
    "O trânsito está muito devagar hoje.": "sv-transport-18",
    "Quanto tempo demora até o centro?": "sv-transport-19",
    "Pode abrir o porta-malas, por favor?": "sv-transport-20",
    "Pode cobrar no cartão?": "sv-transport-21",
    "Preciso de recibo.": "sv-transport-22",
    "Pode ir mais rápido, por favor?": "sv-transport-23",
    "Pode parar aqui, por favor?": "sv-transport-24",
    "Obrigado pela corrida.": "sv-transport-25",
    "Um suco de laranja natural.": "sv-cafe-07",
    "Uma tapioca de queijo, por favor.": "sv-cafe-08",
    "O que vem no café da manhã?": "sv-cafe-09",
    "Um pastel de carne, por favor.": "sv-cafe-10",
    "Uma coxinha e um refrigerante.": "sv-cafe-11",
    "Um brigadeiro de sobremesa.": "sv-cafe-12",
    "Pode esquentar o leite?": "sv-cafe-13",
    "Um chá de camomila, por favor.": "sv-cafe-14",
    "Um capuccino bem quente.": "sv-cafe-15",
    "Qual é a senha do wi-fi daqui?": "sv-cafe-16",
    "Pode tirar o gelo?": "sv-cafe-17",
    "Um gelo a mais, por favor.": "sv-cafe-18",
    "Tem leite de aveia?": "sv-cafe-19",
    "Para viagem, por favor.": "sv-cafe-20",
    "Vou comer aqui mesmo.": "sv-cafe-21",
    "Quanto custa o café da manhã?": "sv-cafe-22",
    "Tem promoção de hoje?": "sv-cafe-23",
    "Está uma delícia, obrigado.": "sv-cafe-24",
    "Pode fechar a conta, por favor?": "sv-cafe-25",
    "Os provadores ficam onde?": "sv-shopping-07",
    "Tem um tamanho maior?": "sv-shopping-08",
    "Tem em outra cor?": "sv-shopping-09",
    "Quero levar este.": "sv-shopping-10",
    "Aceita cartão de crédito?": "sv-shopping-11",
    "Aceita Pix?": "sv-shopping-12",
    "Pode parcelar em três vezes?": "sv-shopping-13",
    "Preciso da nota fiscal.": "sv-shopping-14",
    "Pode me dar uma sacola?": "sv-shopping-15",
    "Onde fica a seção de presentes?": "sv-shopping-16",
    "Tem garantia?": "sv-shopping-17",
    "Pode trocar se não servir?": "sv-shopping-18",
    "Onde é o caixa?": "sv-shopping-19",
    "Tem fila?": "sv-shopping-20",
    "Está em falta?": "sv-shopping-21",
    "Vai chegar mais?": "sv-shopping-22",
    "Quanto é o frete?": "sv-shopping-23",
    "Pode entregar no meu hotel?": "sv-shopping-24",
    "O que está em promoção?": "sv-shopping-25",
    "Tem tamanho infantil?": "sv-shopping-26",
    "Posso pagar em dinheiro?": "sv-shopping-27",
    "O troco está faltando.": "sv-shopping-28",
    "Quero fazer uma devolução.": "sv-shopping-29",
    "Obrigado, foi ótimo atendimento.": "sv-shopping-30",
    "Estou com falta de ar.": "sv-hospital-07",
    "Vomitei duas vezes.": "sv-hospital-08",
    "Tenho diarreia desde ontem.": "sv-hospital-09",
    "Sou alérgico a penicilina.": "sv-hospital-10",
    "Tomar este remédio é seguro?": "sv-hospital-11",
    "Tenho pressão alta.": "sv-hospital-12",
    "Sou diabético.": "sv-hospital-13",
    "Estou grávida.": "sv-hospital-14",
    "Você fala inglês?": "sv-hospital-15",
    "Onde fica a farmácia mais próxima?": "sv-hospital-16",
    "Isto precisa de receita?": "sv-hospital-17",
    "Quanto custa a consulta?": "sv-hospital-18",
    "Aceita meu seguro viagem?": "sv-hospital-19",
    "Preciso de um atestado médico.": "sv-hospital-20",
    "Quanto tempo tenho que esperar?": "sv-hospital-21",
    "É grave?": "sv-hospital-22",
    "Pode chamar uma ambulância?": "sv-hospital-23",
    "Onde posso fazer exame de sangue?": "sv-hospital-24",
    "Obrigado, doutor.": "sv-hospital-25",
    "Os bombeiros são 193.": "sv-emergency-07",
    "Fui roubado.": "sv-emergency-08",
    "Perdi meu passaporte.": "sv-emergency-09",
    "Perdi minha carteira.": "sv-emergency-10",
    "Meu celular foi roubado.": "sv-emergency-11",
    "Preciso de um tradutor.": "sv-emergency-12",
    "Onde fica a delegacia?": "sv-emergency-13",
    "Onde fica o consulado?": "sv-emergency-14",
    "Estou perdido e não sei onde estou.": "sv-emergency-15",
    "Tem alguém que fala inglês?": "sv-emergency-16",
    "Sou estrangeiro, estou de passagem.": "sv-emergency-17",
    "Isto é uma emergência!": "sv-emergency-18",
    "Pode chamar um médico urgente?": "sv-emergency-19",
    "Obrigado pela ajuda.": "sv-emergency-20",
    "Tenho um voo para Rio de Janeiro às dez.": "sv-airport-31",
    "Aqui está meu passaporte e passagem.": "sv-airport-32",
    "Eu gostaria de um assento na janela.": "sv-airport-33",
    "Eu gostaria de um assento no corredor.": "sv-airport-34",
    "Quantas malas posso levar a bordo?": "sv-airport-35",
    "Tenho que despachar duas malas.": "sv-airport-36",
    "Essa mala é grande demais?": "sv-airport-37",
    "Só tenho uma mala de mão.": "sv-airport-38",
    "Onde está a verificação de segurança?": "sv-airport-39",
    "Tenho que tirar os sapatos?": "sv-airport-40",
    "Tenho um computador na minha mochila.": "sv-airport-41",
    "Onde fica o portão de embarque?": "sv-airport-42",
    "O portão mudou?": "sv-airport-43",
    "O embarque está atrasado?": "sv-airport-44",
    "O voo está dentro do horário?": "sv-airport-45",
    "O voo foi cancelado?": "sv-airport-46",
    "Perdi meu cartão de embarque.": "sv-airport-47",
    "Onde fica a retirada de bagagem?": "sv-airport-48",
    "Minha bagagem não chegou.": "sv-airport-49",
    "Onde posso relatar a perda?": "sv-airport-50",
    "Há voo para São Paulo hoje?": "sv-airport-51",
    "Gostaria de alterar meu voo.": "sv-airport-52",
    "Onde fica o banheiro, por favor?": "sv-airport-53",
    "Onde fica o ponto de ônibus para o centro?": "sv-airport-54",
    "Quanto custa o trem para a cidade?": "sv-airport-55",
    "Existe wi-fi no aeroporto?": "sv-airport-56",
    "Onde fica a sala de espera?": "sv-airport-57",
    "Bom dia, aqui está meu passaporte.": "sv-immigration-26",
    "Estou aqui pelo turismo.": "sv-immigration-27",
    "Estou aqui para trabalhar.": "sv-immigration-28",
    "Vou ficar uma semana.": "sv-immigration-29",
    "Alojamento em hotel no centro.": "sv-immigration-30",
    "Aqui está a reserva do hotel.": "sv-immigration-31",
    "O voo de volta é dia 10 de janeiro.": "sv-immigration-32",
    "Tenho alguns medicamentos para uso pessoal.": "sv-immigration-33",
    "É a minha primeira visita ao Brasil.": "sv-immigration-34",
    "Estou de férias com minha família.": "sv-immigration-35",
    "Eu viajo sozinho.": "sv-immigration-36",
    "O motivo da viagem é uma conferência.": "sv-immigration-37",
    "Eu tenho um visto de estudante.": "sv-immigration-38",
    "Onde posso recolher a minha bagagem?": "sv-immigration-39",
    "Tenho que passar por outra verificação?": "sv-immigration-40",
    "Estou aqui como turista, há duas semanas.": "sv-immigration-41",
    "O endereço é na via Rio de Janeiro, número dez.": "sv-immigration-42",
    "Meu companheiro de viagem está comigo.": "sv-immigration-43",
    "Eu não falo português, você fala inglês?": "sv-immigration-44",
    "Posso entrar em contato com a embaixada?": "sv-immigration-45",
    "Aqui está o número do meu passaporte.": "sv-immigration-46",
    "Nós somos casados.": "sv-immigration-47",
    "Eu tenho uma autorização de residência.": "sv-immigration-48",
    "Posso preencher o formulário em inglês?": "sv-immigration-49",
    "Tenho uma reserva com o nome Park.": "sv-hotel-31",
    "Eu gostaria de fazer o check-in, por favor.": "sv-hotel-32",
    "Quando é hora de checkout?": "sv-hotel-33",
    "O pequeno-almoço incluído?": "sv-hotel-34",
    "Meu quarto fica no terceiro andar?": "sv-hotel-35",
    "Poderia me dar a chave do quarto?": "sv-hotel-36",
    "O ar condicionado não funciona.": "sv-hotel-37",
    "Não há água quente no quarto.": "sv-hotel-38",
    "O wifi não conecta.": "sv-hotel-39",
    "O banheiro está sujo.": "sv-hotel-40",
    "Posso ter outro quarto?": "sv-hotel-41",
    "Poderia me dar algumas toalhas extras?": "sv-hotel-42",
    "Vou sair cedo amanhã, posso deixar minha bagagem?": "sv-hotel-43",
    "Você pode me chamar de táxi?": "sv-hotel-44",
    "O elevador não funciona.": "sv-hotel-45",
    "Queria um quarto duplo.": "sv-hotel-46",
    "A sala é muito barulhenta.": "sv-hotel-47",
    "O que você come?": "pt-b-22-ex1",
    "O que você bebe?": "pt-b-22-ex2",
    "A que horas abre o restaurante?": "pt-t-22-ex1",
    "A que horas fecha a loja?": "pt-t-22-ex2",
    "Permita-me apresentar o meu colega.": "pt-p-21-ex1",
    "Permita-me esclarecer um ponto.": "pt-p-21-ex2",
    "Onde você mora?": "pt-b-23-ex1",
    "Onde você está agora?": "pt-b-23-ex2",
    "Eu gostaria de trocar de quarto.": "pt-t-24-ex1",
    "Eu gostaria de fazer uma reclamação.": "pt-t-24-ex2",
    "Vou verificar o pedido e retorno.": "pt-p-22-ex1",
    "Vou verificar a agenda e retorno.": "pt-p-22-ex2",
    "Quem é ele?": "pt-b-24-ex1",
    "Quem é o gerente?": "pt-b-24-ex2",
    "Vocês têm leite de aveia?": "pt-t-25-ex1",
    "Vocês têm opção vegetariana?": "pt-t-25-ex2",
    "Entro em contato assim que tiver uma resposta.": "pt-p-23-ex1",
    "Entro em contato quando chegar ao escritório.": "pt-p-23-ex2",
    "O que é isto?": "pt-b-26-ex1",
    "O que é feijoada?": "pt-b-26-ex2",
    "Eu queria pedir uma feijoada.": "pt-t-26-ex1",
    "Eu queria pedir uma sobremesa.": "pt-t-26-ex2",
    "Estou à disposição para ajudar.": "pt-p-24-ex1",
    "Estou à disposição para esclarecer dúvidas.": "pt-p-24-ex2",
    "Qual é o seu nome?": "pt-b-27-ex1",
    "Qual é o preço?": "pt-b-27-ex2",
    "Para mim, uma água sem gás.": "pt-t-27-ex1",
    "Para mim, o prato do dia.": "pt-t-27-ex2",
    "Fico no aguardo da sua resposta.": "pt-p-25-ex1",
    "Fico no aguardo do seu contato.": "pt-p-25-ex2",
    "Como se diz « water » em português?": "pt-b-28-ex1",
    "Como se diz isso em português?": "pt-b-28-ex2",
    "Está quente demais.": "pt-t-31-ex1",
    "Está salgado demais.": "pt-t-31-ex2",
    "Atenciosamente, Gunwoo Park.": "pt-p-26-ex1",
    "Atenciosamente, equipe de vendas.": "pt-p-26-ex2",
    "Como se escreve « obrigado »?": "pt-b-29-ex1",
    "Como se escreve o seu nome?": "pt-b-29-ex2",
    "A conta, por favor, pode trazer?": "pt-t-33-ex1",
    "A conta já está pronta?": "pt-t-33-ex2",
    "Até breve, obrigado pela mensagem.": "pt-p-27-ex1",
    "Até breve, nos falamos em breve.": "pt-p-27-ex2",
    "Eu falo um pouco de português.": "pt-b-30-ex1",
    "Eu falo coreano e inglês.": "pt-b-30-ex2",
    "Podemos pagar separados?": "pt-t-34-ex1",
    "Podemos pagar juntos?": "pt-t-34-ex2",
    "Segue o relatório em anexo.": "pt-p-28-ex1",
    "Segue a nota fiscal em anexo.": "pt-p-28-ex2",
    "Eu não falo espanhol.": "pt-b-31-ex1",
    "Eu não falo português muito bem.": "pt-b-31-ex2",
    "Vocês aceitam Pix?": "pt-t-35-ex1",
    "Vocês aceitam dinheiro?": "pt-t-35-ex2",
    "Conforme combinado, envio o arquivo.": "pt-p-29-ex1",
    "Conforme o contrato, o prazo é de dez dias.": "pt-p-29-ex2",
    "Eu estou aprendendo português.": "pt-b-33-ex1",
    "Eu estou aprendendo a cozinhar.": "pt-b-33-ex2",
    "Eu queria uma mesa para duas pessoas.": "pt-t-37-ex1",
    "Eu queria uma mesa para quatro pessoas.": "pt-t-37-ex2",
    "Em relação ao pedido, está tudo certo.": "pt-p-30-ex1",
    "Em relação à reunião, confirmo a minha presença.": "pt-p-30-ex2",
    "Eu não sei onde fica.": "pt-b-34-ex1",
    "Eu não sei o que pedir.": "pt-b-34-ex2",
    "Tem mesa perto da janela?": "pt-t-38-ex1",
    "Tem mesa lá fora?": "pt-t-38-ex2",
    "Gostaria de solicitar uma cotação.": "pt-p-31-ex1",
    "Gostaria de solicitar um orçamento.": "pt-p-31-ex2",
    "Você sabe onde fica o metrô?": "pt-b-35-ex1",
    "Você sabe o horário do ônibus?": "pt-b-35-ex2",
    "O que você recomenda de sobremesa?": "pt-t-39-ex1",
    "O que você recomenda para beber?": "pt-t-39-ex2",
    "Solicito a confirmação, por gentileza.": "pt-p-32-ex1",
    "Solicito o envio da fatura, por gentileza.": "pt-p-32-ex2",
    "Eu acho que vai chover.": "pt-b-36-ex1",
    "Eu acho que é longe.": "pt-b-36-ex2",
    "Quanto custa tudo no total?": "pt-t-40-ex1",
    "Quanto custa a sacola no total?": "pt-t-40-ex2",
    "Por gentileza, confirme o horário.": "pt-p-33-ex1",
    "Por gentileza, envie a proposta.": "pt-p-33-ex2",
    "Eu quero ir também.": "pt-b-37-ex1",
    "Eu quero ver também.": "pt-b-37-ex2",
    "Posso experimentar esta camisa?": "pt-t-43-ex1",
    "Posso experimentar este tênis?": "pt-t-43-ex2",
    "Qual seria o prazo para a entrega?": "pt-p-34-ex1",
    "Qual seria o prazo para a resposta?": "pt-p-34-ex2",
    "Eu também gosto de praia.": "pt-b-38-ex1",
    "Eu também quero um café.": "pt-b-38-ex2",
    "Onde fica o provador, por favor?": "pt-t-44-ex1",
    "Onde fica o provador de roupas?": "pt-t-44-ex2",
    "Você pode confirmar a reserva?": "pt-p-35-ex1",
    "Você pode confirmar o pagamento?": "pt-p-35-ex2",
    "Você vai ou fica?": "pt-b-39-ex1",
    "Você quer chá ou café?": "pt-b-39-ex2",
    "Este modelo está em promoção?": "pt-t-45-ex1",
    "Essas frutas estão em promoção?": "pt-t-45-ex2",
    "Vou agendar uma reunião.": "pt-p-36-ex1",
    "Vou agendar uma consulta.": "pt-p-36-ex2",
    "Quer água?": "pt-b-40-ex1",
    "Quer ir junto?": "pt-b-40-ex2",
    "Eu levo este.": "pt-t-46-ex1",
    "Eu levo dois.": "pt-t-46-ex2",
    "Podemos remarcar a reunião?": "pt-p-37-ex1",
    "Podemos remarcar a entrega?": "pt-p-37-ex2",
    "Pode repetir?": "pt-b-41-ex1",
    "Pode falar mais alto?": "pt-b-41-ex2",
    "Pode entregar no hotel?": "pt-t-47-ex1",
    "Pode entregar amanhã?": "pt-t-47-ex2",
    "Desculpe, mas não vou poder comparecer.": "pt-p-38-ex1",
    "Desculpe, mas não vou poder aceitar.": "pt-p-38-ex2",
    "Tem café?": "pt-b-42-ex1",
    "Tem banheiro?": "pt-b-42-ex2",
    "Eu preciso de um remédio para dormir.": "pt-t-48-ex1",
    "Eu preciso de um mapa para andar.": "pt-t-48-ex2",
    "Infelizmente, o horário já está ocupado.": "pt-p-39-ex1",
    "Infelizmente, o produto está em falta.": "pt-p-39-ex2",
    "Eu preciso de mais água.": "pt-b-43-ex1",
    "Eu preciso de mais tempo.": "pt-b-43-ex2",
    "Onde posso comprar ingressos?": "pt-t-49-ex1",
    "Onde posso tomar café?": "pt-t-49-ex2",
    "Tudo bem se eu chegar um pouco tarde?": "pt-p-40-ex1",
    "Tudo bem se eu mandar por email?": "pt-p-40-ex2",
    "Eu queria um café.": "pt-b-44-ex1",
    "Eu queria visitar o Rio.": "pt-b-44-ex2",
    "Você vende cartão de transporte?": "pt-t-50-ex1",
    "Você vende chip de celular?": "pt-t-50-ex2",
    "Tem algum problema se eu pagar amanhã?": "pt-p-41-ex1",
    "Tem algum problema se eu trocar o horário?": "pt-p-41-ex2",
    "Dá para trocar?": "pt-b-45-ex1",
    "Dá para pagar com cartão?": "pt-b-45-ex2",
    "Tem um modelo mais barato?": "pt-t-51-ex1",
    "Tem alguma opção mais barata?": "pt-t-51-ex2",
    "Pode ser às dez horas?": "pt-p-42-ex1",
    "Pode ser amanhã de manhã?": "pt-p-42-ex2",
    "Eu vou viajar com a minha família.": "pt-b-46-ex1",
    "Eu vou almoçar com um amigo.": "pt-b-46-ex2",
    "Eu quero fazer uma devolução deste produto.": "pt-t-53-ex1",
    "Eu quero fazer uma devolução e receber o dinheiro.": "pt-t-53-ex2",
    "Que tal sexta-feira à tarde?": "pt-p-43-ex1",
    "Que tal nos encontrarmos às nove?": "pt-p-43-ex2",
    "Eu gosto de ler muito.": "pt-b-47-ex1",
    "Eu gosto de cozinhar muito.": "pt-b-47-ex2",
    "Preciso de uma nota fiscal, por favor.": "pt-t-54-ex1",
    "Preciso de uma nota fiscal para o hotel.": "pt-t-54-ex2",
    "Vamos combinar o horário por mensagem.": "pt-p-44-ex1",
    "Vamos combinar os detalhes amanhã.": "pt-p-44-ex2",
    "Este café é forte.": "pt-b-48-ex1",
    "Este bolo é doce.": "pt-b-48-ex2",
    "Estou com febre alta.": "pt-t-55-ex1",
    "Estou com tosse e dor de garganta.": "pt-t-55-ex2",
    "Combinado, fico no aguardo.": "pt-p-45-ex1",
    "Combinado, até amanhã.": "pt-p-45-ex2",
    "Esta praia é linda.": "pt-b-49-ex1",
    "Esta cidade é grande.": "pt-b-49-ex2",
    "Aqui dói muito.": "pt-t-57-ex1",
    "Aqui dói quando ando.": "pt-t-57-ex2",
    "Fica combinado então, às oito no restaurante.": "pt-p-46-ex1",
    "Fica combinado então, envio amanhã.": "pt-p-46-ex2",
    "Isso é muito bom.": "pt-b-50-ex1",
    "Isso é verdade.": "pt-b-50-ex2",
    "Tenho alergia a penicilina.": "pt-t-58-ex1",
    "Tenho alergia a poeira.": "pt-t-58-ex2",
    "Vou te mandar a proposta ainda hoje.": "pt-p-47-ex1",
    "Vou te mandar o link da reunião.": "pt-p-47-ex2",
    "Muito bonito!": "pt-b-51-ex1",
    "Muito gostoso!": "pt-b-51-ex2",
    "Eu tomo este remédio todo dia.": "pt-t-59-ex1",
    "Eu tomo remédio para pressão.": "pt-t-59-ex2",
    "Recebi o seu email e já estou analisando.": "pt-p-48-ex1",
    "Recebi a proposta e já estou analisando.": "pt-p-48-ex2",
    "Que lugar bonito!": "pt-b-52-ex1",
    "Que dia difícil!": "pt-b-52-ex2",
    "Preciso de um médico que fale inglês.": "pt-t-60-ex1",
    "Preciso de um médico que fale coreano.": "pt-t-60-ex2",
    "Obrigado pelo retorno rápido.": "pt-p-49-ex1",
    "Obrigada pelo retorno, vou verificar.": "pt-p-49-ex2",
    "Eu estou com fome.": "pt-b-53-ex1",
    "Eu estou com sono.": "pt-b-53-ex2",
    "Quanto tempo tenho que esperar pela consulta?": "pt-t-61-ex1",
    "Quanto tempo tenho que esperar pelo resultado?": "pt-t-61-ex2",
    "Desculpe pelo atraso na resposta, estava em viagem.": "pt-p-50-ex1",
    "Desculpe pelo atraso na resposta, já estou resolvendo.": "pt-p-50-ex2",
    "Eu estou cansado.": "pt-b-54-ex1",
    "Eu estou feliz hoje.": "pt-b-54-ex2",
    "Doutor, isto é urgente?": "pt-t-62-ex1",
    "A cirurgia é urgente?": "pt-t-62-ex2",
    "Para o senhor, temos uma condição especial.": "pt-p-51-ex1",
    "Para a senhora, reservo o melhor horário.": "pt-p-51-ex2",
    "Eu estou em casa.": "pt-b-55-ex1",
    "Eu estou no hotel.": "pt-b-55-ex2",
    "Chame um médico, por favor!": "pt-t-63-ex1",
    "Chame a polícia, por favor!": "pt-t-63-ex2",
    "O senhor prefere de manhã ou de tarde?": "pt-p-52-ex1",
    "O senhor prefere pagar no cartão ou em dinheiro?": "pt-p-52-ex2",
    "Aqui fica o banheiro.": "pt-b-56-ex1",
    "Aqui fica a minha casa.": "pt-b-56-ex2",
    "Fui roubado na praia.": "pt-t-64-ex1",
    "Fui assaltado no ônibus.": "pt-t-64-ex2",
    "Certo, vou providenciar agora.": "pt-p-53-ex1",
    "Certo, fico à disposição.": "pt-p-53-ex2",
    "Ali está o seu amigo.": "pt-b-57-ex1",
    "Ali está o ponto de ônibus.": "pt-b-57-ex2",
    "Onde fica a delegacia mais próxima?": "pt-t-66-ex1",
    "Onde fica o hospital mais próximo?": "pt-t-66-ex2",
    "Perfeito, então está resolvido.": "pt-p-54-ex1",
    "Perfeito, obrigado pela confirmação.": "pt-p-54-ex2",
    "O hotel fica perto da praia.": "pt-b-58-ex1",
    "Tem um mercado perto daqui.": "pt-b-58-ex2",
    "Preciso fazer um boletim de ocorrência.": "pt-t-67-ex1",
    "Preciso de uma cópia do boletim de ocorrência.": "pt-t-67-ex2",
    "Só um momento, vou verificar no sistema.": "pt-p-55-ex1",
    "Só um momento, vou chamar o responsável.": "pt-p-55-ex2",
    "O aeroporto é longe do centro.": "pt-b-59-ex1",
    "A praia é longe daqui?": "pt-b-59-ex2",
    "Vocês podem me ajudar, por favor?": "pt-t-68-ex1",
    "Vocês podem me ajudar a achar o hotel?": "pt-t-68-ex2",
    "Deixa eu confirmar o horário da entrega.": "pt-p-56-ex1",
    "Deixa eu confirmar o nome do hóspede.": "pt-p-56-ex2",
    "O hotel é em frente à praça.": "pt-b-60-ex1",
    "A loja fica em frente ao banco.": "pt-b-60-ex2",
    "Estou perdido no centro.": "pt-t-69-ex1",
    "Estou perdido e sem internet.": "pt-t-69-ex2",
    "Eu sou responsável por este projeto.": "pt-p-57-ex1",
    "Eu sou responsável pelo atendimento.": "pt-p-57-ex2",
    "Depois de almoçar, eu volto ao trabalho.": "pt-b-61-ex1",
    "Depois de jantar, eu descanso.": "pt-b-61-ex2",
    "Eu não sei onde estou, pode me ajudar?": "pt-t-70-ex1",
    "Eu não sei onde fica este endereço.": "pt-t-70-ex2",
    "Vou transferir a sua ligação para o departamento financeiro.": "pt-p-58-ex1",
    "Vou transferir você para o meu colega.": "pt-p-58-ex2",
    "Antes de sair, eu fecho a janela.": "pt-b-62-ex1",
    "Antes de dormir, eu leio um pouco.": "pt-b-62-ex2",
    "Que número é este? Preciso falar com o hotel.": "pt-t-71-ex1",
    "Que número é este, por favor?": "pt-t-71-ex2",
    "O responsável entrará em contato em breve.": "pt-p-59-ex1",
    "O responsável confirmará a data em breve.": "pt-p-59-ex2",
    "Eu vou ao mercado depois do trabalho.": "pt-b-63-ex1",
    "Eu vou viajar depois do Natal.": "pt-b-63-ex2",
    "Eu queria falar com a gerência.": "pt-t-72-ex1",
    "Eu queria falar com o sr. Silva.": "pt-t-72-ex2",
    "Você já recebeu o email com a proposta?": "pt-p-60-ex1",
    "Você já recebeu o pagamento?": "pt-p-60-ex2",
    "Quando estou cansado, eu durmo cedo.": "pt-b-64-ex1",
    "Quando chove, eu fico em casa.": "pt-b-64-ex2",
    "Pode repetir o endereço mais devagar?": "pt-t-73-ex1",
    "Pode repetir o número do quarto?": "pt-t-73-ex2",
    "Quando você pode confirmar?": "pt-p-61-ex1",
    "Quando você começa no novo cargo?": "pt-p-61-ex2",
    "Se eu tiver tempo, eu vou à praia.": "pt-b-65-ex1",
    "Se você quiser, eu chamo um táxi.": "pt-b-65-ex2",
    "Eu chego em dez minutos.": "pt-t-74-ex1",
    "Eu chego em uma hora.": "pt-t-74-ex2",
    "Gostaria de reservar um quarto para duas noites.": "sv-hotel-48",
    "Quanto custa o quarto por noite?": "sv-hotel-49",
    "Há estacionamento no hotel?": "sv-hotel-50",
    "Posso pagar com cartão de crédito?": "sv-hotel-51",
    "Poderia me dar a fatura?": "sv-hotel-52",
    "Esqueci algo no quarto.": "sv-hotel-53",
    "Você tem um adaptador de energia?": "sv-hotel-54",
    "Onde posso deixar minha bagagem após o check-out?": "sv-hotel-55",
    "Gostaria de fazer check-out.": "sv-hotel-56",
    "Fiquei trancado fora do quarto.": "sv-hotel-57",
    "Eu gostaria de um quarto mais silencioso.": "sv-hotel-58",
    "Você tem uma mesa para dois?": "sv-restaurant-31",
    "Gostaria de reservar uma mesa para hoje à noite.": "sv-restaurant-32",
    "O cardápio, por favor.": "sv-restaurant-33",
    "Eu pego o macarrão carbonara.": "sv-restaurant-34",
    "Eu sou vegetariano.": "sv-restaurant-35",
    "Eu sou alérgico ao marisco.": "sv-restaurant-36",
    "Eu sou alérgica a amendoim.": "sv-restaurant-37",
    "Tem glúten neste prato?": "sv-restaurant-38",
    "Este prato é picante?": "sv-restaurant-39",
    "Poderia me dar um pouco de água pura?": "sv-restaurant-40",
    "Uma garrafa de água com gás, por favor.": "sv-restaurant-41",
    "Eu gostaria de uma taça de vinho tinto.": "sv-restaurant-42",
    "Posso comer um pouco de pão?": "sv-restaurant-43",
    "A comida é deliciosa!": "sv-restaurant-44",
    "Esta massa é muito salgada.": "sv-restaurant-45",
    "Pode trazer a conta?": "sv-restaurant-46",
    "Podemos pagar separadamente?": "sv-restaurant-47",
    "Você aceita cartões de crédito?": "sv-restaurant-48",
    "Existe uma taxa de cobertura?": "sv-restaurant-49",
    "Gostaria de um café depois da refeição.": "sv-restaurant-50",
    "Você tem pratos sem carne?": "sv-restaurant-51",
    "A carne está bem cozida?": "sv-restaurant-52",
    "Posso comer sobremesa?": "sv-restaurant-53",
    "Você pode me trazer outro guardanapo?": "sv-restaurant-54",
    "Onde fica o banheiro do restaurante?": "sv-restaurant-55",
    "Gostaria de pedir take away.": "sv-restaurant-56",
    "O serviço está incluído?": "sv-restaurant-57",
    "Obrigado, estava tudo delicioso.": "sv-restaurant-58",
    "Pare na próxima esquina.": "sv-taxi-07",
    "Eu vou descer aqui.": "sv-taxi-08",
    "Quanto tempo leva para chegar?": "sv-taxi-09",
    "Há muito trânsito?": "sv-taxi-10",
    "Você vai me levar ao porto?": "sv-taxi-11",
    "Já chegamos?": "sv-taxi-12",
    "Quanto devo a ela?": "sv-taxi-13",
    "Desculpe, não tenho nenhum troco.": "sv-taxi-14",
    "Você pode pagar com cartão?": "sv-taxi-15",
    "Eu preciso de um recibo.": "sv-taxi-16",
    "Você pode esperar por mim um minuto?": "sv-taxi-17",
    "Ele está livre?": "sv-taxi-18",
    "Eu tenho uma mala, você pode abrir o porta-malas?": "sv-taxi-19",
    "Você pode ir mais devagar, por favor?": "sv-taxi-20",
    "Qual é a rota mais rápida?": "sv-taxi-21",
    "Isso vai me levar ao centro da cidade?": "sv-taxi-22",
    "Você pode parar aqui no semáforo?": "sv-taxi-23",
    "Onde fica a praça de táxis?": "sv-taxi-24",
    "Você pode me chamar um táxi para as sete?": "sv-taxi-25",
    "Um café, por favor.": "sv-cafe-26",
    "Um cappuccino e um croissant, por favor.": "sv-cafe-27",
    "Eu gostaria de um café com leite.": "sv-cafe-28",
    "Um bom café, por favor.": "sv-cafe-29",
    "Um café descafeinado, por favor.": "sv-cafe-30",
    "Eu gostaria de um chá quente de limão.": "sv-cafe-31",
    "Você tem leite de soja?": "sv-cafe-32",
    "Um copo de água, por favor.": "sv-cafe-33",
    "Quanto custa o capuccino?": "sv-cafe-34",
    "Você aceita cartões?": "sv-cafe-35",
    "Vou levá-lo para viagem.": "sv-cafe-36",
    "Vou buscar aqui no balcão.": "sv-cafe-37",
    "Tem Wi-Fi aqui?": "sv-cafe-38",
    "Um croissant de creme, por favor.": "sv-cafe-39",
    "Você tem algo sem glúten?": "sv-cafe-40",
    "Eu gostaria de um chocolate quente.": "sv-cafe-41",
    "Um suco de laranja, por favor.": "sv-cafe-42",
    "Você pode me trazer uma colher de chá?": "sv-cafe-43",
    "Outro café, por favor.": "sv-cafe-44",
    "Onde posso sentar?": "sv-cafe-45",
    "Esta mesa está ocupada?": "sv-cafe-46",
    "Posso pegar um guardanapo?": "sv-cafe-47",
    "Você tem granita?": "sv-cafe-48",
    "A conta, por favor.": "sv-cafe-49",
    "Quanto custa isso?": "sv-shopping-31",
    "Posso tentar?": "sv-shopping-32",
    "Você tem um tamanho maior?": "sv-shopping-33",
    "Você tem um tamanho menor?": "sv-shopping-34",
    "Posso experimentar esses sapatos?": "sv-shopping-35",
    "Que número é esse?": "sv-shopping-36",
    "Você tem isso em outra cor?": "sv-shopping-37",
    "Você aceita dinheiro?": "sv-shopping-38",
    "Você pode me dar o recibo?": "sv-shopping-39",
    "É muito caro.": "sv-shopping-40",
    "Você pode me dar um desconto?": "sv-shopping-41",
    "Onde fica a caixa registradora?": "sv-shopping-42",
    "Onde ficam os camarins?": "sv-shopping-43",
    "Você tem alguma coisa à venda?": "sv-shopping-44",
    "Eu gostaria de uma bolsa.": "sv-shopping-45",
    "Posso obter um reembolso?": "sv-shopping-46",
    "Posso mudar isso?": "sv-shopping-47",
    "Isto está quebrado.": "sv-shopping-48",
    "Você tem pilhas?": "sv-shopping-49",
    "Eu estava procurando um presente.": "sv-shopping-50",
    "Posso ter outro tamanho?": "sv-shopping-51",
    "Isso é couro verdadeiro?": "sv-shopping-52",
    "Você tem tamanho 42?": "sv-shopping-53",
    "Posso parcelar?": "sv-shopping-54",
    "Onde é o supermercado mais próximo?": "sv-shopping-55",
    "Você tem pão fresco?": "sv-shopping-56",
    "Quanto isso pesa?": "sv-shopping-57",
    "Eu gostaria de meio quilo de presunto.": "sv-shopping-58",
    "Posso receber troco em moedas?": "sv-shopping-59",
    "Eu não me sinto bem.": "sv-hospital-26",
    "Estou com náuseas.": "sv-hospital-28",
    "Sofro de diarreia.": "sv-hospital-29",
    "Tenho dificuldade para respirar.": "sv-hospital-30",
    "Dói aqui.": "sv-hospital-31",
    "Tenho diabetes.": "sv-hospital-32",
    "Eu tomo esses remédios.": "sv-hospital-33",
    "Eu preciso de um médico.": "sv-hospital-34",
    "Eu gostaria de ver um médico, por favor.": "sv-hospital-35",
    "Tem alguma farmácia perto daqui?": "sv-hospital-36",
    "Preciso de uma ambulância.": "sv-hospital-37",
    "Cortei meu dedo.": "sv-hospital-38",
    "Eu machuquei meu tornozelo.": "sv-hospital-39",
    "Estou com tosse há três dias.": "sv-hospital-40",
    "Eu tive insolação.": "sv-hospital-41",
    "Eu preciso de uma receita.": "sv-hospital-42",
    "Este medicamento é sem receita?": "sv-hospital-43",
    "Quantas vezes por dia eu tomo?": "sv-hospital-44",
    "Tenho sangue tipo A positivo.": "sv-hospital-45",
    "Ajuda!": "sv-emergency-21",
    "Chame uma ambulância!": "sv-emergency-22",
    "Chame a polícia!": "sv-emergency-23",
    "Chame os bombeiros!": "sv-emergency-24",
    "Há um incêndio!": "sv-emergency-25",
    "Tiraram a minha carteira.": "sv-emergency-26",
    "Eles roubaram meu telefone.": "sv-emergency-27",
    "Perdi o meu passaporte.": "sv-emergency-28",
    "Eu não falo português.": "sv-emergency-30",
    "Há um ladrão!": "sv-emergency-31",
    "Fui atacado.": "sv-emergency-32",
    "Perdi a minha carteira.": "sv-emergency-33",
    "Minha bolsa está faltando.": "sv-emergency-34",
    "Houve um acidente.": "sv-emergency-35",
    "Alguém se sente mal.": "sv-emergency-36",
    "Olinda posso ligar para a embaixada?": "sv-emergency-38",
    "Eu preciso de um advogado.": "sv-emergency-39",
    "Onde está um portão?": "sv-airport-58",
    "Onde fica o portão 2?": "sv-airport-59",
    "Onde fica o portão 3?": "sv-airport-60",
    "Onde fica o portão 4?": "sv-airport-61",
    "Onde fica o portão 5?": "sv-airport-62",
    "Onde fica o portão 6?": "sv-airport-63",
    "Onde fica o portão 7?": "sv-airport-64",
    "Onde fica o portão 8?": "sv-airport-65",
    "Onde fica o portão 9?": "sv-airport-66",
    "Onde fica o portão 10?": "sv-airport-67",
    "Onde fica o portão 11?": "sv-airport-68",
    "Onde fica o portão 12?": "sv-airport-69",
    "Onde fica o portão 13?": "sv-airport-70",
    "Onde fica o portão 14?": "sv-airport-71",
    "Onde fica o portão 15?": "sv-airport-72",
    "Onde fica o portão 16?": "sv-airport-73",
    "Onde fica o portão 17?": "sv-airport-74",
    "Onde fica o portão 18?": "sv-airport-75",
    "Onde fica o portão 19?": "sv-airport-76",
    "Onde fica o portão 20?": "sv-airport-77",
    "O voo para Rio de Janeiro está atrasado?": "sv-airport-78",
    "O voo para São Paulo está atrasado?": "sv-airport-79",
    "O voo para Salvador está atrasado?": "sv-airport-80",
    "O voo para Belo Horizonte está atrasado?": "sv-airport-81",
    "O voo para Recife está atrasado?": "sv-airport-82",
    "O voo para Curitiba está atrasado?": "sv-airport-83",
    "O voo para Fortaleza está atrasado?": "sv-airport-84",
    "O voo para Porto Alegre está atrasado?": "sv-airport-85",
    "O voo para Belém está atrasado?": "sv-airport-86",
    "O voo para Manaus está atrasado?": "sv-airport-87",
    "O voo para Brasília está atrasado?": "sv-airport-88",
    "O voo para Goiânia está atrasado?": "sv-airport-89",
    "O voo para Natal está atrasado?": "sv-airport-90",
    "O voo para Maceió está atrasado?": "sv-airport-91",
    "O voo para Vitória está atrasado?": "sv-airport-92",
    "O voo para Campo Grande está atrasado?": "sv-airport-93",
    "O voo para João Pessoa está atrasado?": "sv-airport-94",
    "O voo para Teresina está atrasado?": "sv-airport-95",
    "O voo para Cuiabá está atrasado?": "sv-airport-96",
    "O voo para São Luís está atrasado?": "sv-airport-97",
    "O voo para Aracaju está atrasado?": "sv-airport-98",
    "O voo para Campinas está atrasado?": "sv-airport-99",
    "O voo para Santos está atrasado?": "sv-airport-100",
    "O voo para Olinda está atrasado?": "sv-airport-101",
    "O voo para Paraty está atrasado?": "sv-airport-102",
    "O voo para Búzios está atrasado?": "sv-airport-103",
    "O voo para Gramado está atrasado?": "sv-airport-104",
    "O voo para Fernando de Noronha está atrasado?": "sv-airport-105",
    "O voo para Ouro Preto está atrasado?": "sv-airport-106",
    "O voo para Assis está atrasado?": "sv-airport-107",
    "A que horas você embarca para Rio de Janeiro?": "sv-airport-108",
    "A que horas você embarca para São Paulo?": "sv-airport-109",
    "A que horas você embarca para Salvador?": "sv-airport-110",
    "A que horas você embarca para Belo Horizonte?": "sv-airport-111",
    "A que horas você embarca para Recife?": "sv-airport-112",
    "A que horas você embarca para Curitiba?": "sv-airport-113",
    "A que horas você embarca para Fortaleza?": "sv-airport-114",
    "A que horas você embarca para Porto Alegre?": "sv-airport-115",
    "A que horas você embarca para Belém?": "sv-airport-116",
    "A que horas você embarca para Manaus?": "sv-airport-117",
    "A que horas você embarca para Brasília?": "sv-airport-118",
    "A que horas você embarca para Goiânia?": "sv-airport-119",
    "A que horas você embarca para Natal?": "sv-airport-120",
    "A que horas você embarca para Maceió?": "sv-airport-121",
    "A que horas você embarca para Vitória?": "sv-airport-122",
    "A que horas você embarca para Campo Grande?": "sv-airport-123",
    "A que horas você embarca para João Pessoa?": "sv-airport-124",
    "A que horas você embarca para Teresina?": "sv-airport-125",
    "A que horas você embarca para Cuiabá?": "sv-airport-126",
    "A que horas você embarca para São Luís?": "sv-airport-127",
    "A que horas você embarca para Aracaju?": "sv-airport-128",
    "A que horas você embarca para Campinas?": "sv-airport-129",
    "A que horas você embarca para Santos?": "sv-airport-130",
    "A que horas você embarca para Olinda?": "sv-airport-131",
    "A que horas você embarca para Paraty?": "sv-airport-132",
    "A que horas você embarca para Búzios?": "sv-airport-133",
    "A que horas você embarca para Gramado?": "sv-airport-134",
    "A que horas você embarca para Fernando de Noronha?": "sv-airport-135",
    "A que horas você embarca para Ouro Preto?": "sv-airport-136",
    "A que horas você embarca para Assis?": "sv-airport-137",
    "Onde está a alfândega?": "sv-airport-138",
    "Onde fica o portão?": "sv-airport-139",
    "Onde fica o estacionamento?": "sv-airport-140",
    "Onde fica o depósito de bagagem?": "sv-airport-142",
    "Onde fica o escritório de achados e perdidos?": "sv-airport-143",
    "Estou aqui para estudar.": "sv-immigration-50",
    "Estou aqui para uma conferência.": "sv-immigration-51",
    "Estou aqui para uma feira.": "sv-immigration-52",
    "Estou aqui para um curso de idiomas.": "sv-immigration-53",
    "Estou aqui para visitar um amigo.": "sv-immigration-54",
    "Estou aqui para uma entrevista de emprego.": "sv-immigration-55",
    "Estou aqui de férias.": "sv-immigration-56",
    "Estou aqui em uma missão.": "sv-immigration-57",
    "Estou aqui para uma exposição.": "sv-immigration-58",
    "Estou aqui para um concerto.": "sv-immigration-59",
    "Estou aqui para um estágio.": "sv-immigration-60",
    "Estou aqui para um projeto europeu.": "sv-immigration-61",
    "Vou ficar três dias no Brasil.": "sv-immigration-62",
    "Fico no Brasil por quatro dias.": "sv-immigration-63",
    "Fico no Brasil por cinco dias.": "sv-immigration-64",
    "Vou ficar no Brasil por uma semana.": "sv-immigration-65",
    "Fico no Brasil por dez dias.": "sv-immigration-66",
    "Vou ficar no Brasil por duas semanas.": "sv-immigration-67",
    "Vou ficar no Brasil por um mês.": "sv-immigration-68",
    "Vou ficar no Brasil por dois meses.": "sv-immigration-69",
    "Fico no Brasil por três meses.": "sv-immigration-70",
    "Fico no Brasil por seis meses.": "sv-immigration-71",
    "Eu fico no Brasil por um ano.": "sv-immigration-72",
    "Vou ficar no Brasil por alguns dias.": "sv-immigration-73",
    "Vou ficar no Brasil por algumas semanas.": "sv-immigration-74",
    "Vou passar o fim de semana no Brasil.": "sv-immigration-75",
    "Vou ficar no Brasil por uma noite.": "sv-immigration-76",
    "Alojamento em hotel.": "sv-immigration-77",
    "Alojamento em albergue.": "sv-immigration-78",
    "Alojamento em regime de alojamento e pequeno-almoço.": "sv-immigration-79",
    "Alojamento em apartamento.": "sv-immigration-80",
    "Vou ficar com um amigo.": "sv-immigration-81",
    "Hospedagem com parentes.": "sv-immigration-82",
    "Hospedagem em pousada.": "sv-immigration-83",
    "Alojamento numa quinta.": "sv-immigration-84",
    "Alojamento em parque de campismo.": "sv-immigration-85",
    "Alojamento em residência.": "sv-immigration-86",
    "Estou com meu passaporte pronto.": "sv-immigration-87",
    "Eu tenho um novo passaporte.": "sv-immigration-88",
    "Tenho um passaporte renovado.": "sv-immigration-89",
    "Tenho um passaporte vencido.": "sv-immigration-90",
    "Tenho meu passaporte na outra mala.": "sv-immigration-91",
    "Tenho meu passaporte na bagagem de mão.": "sv-immigration-92",
    "Tenho meu passaporte aqui.": "sv-immigration-93",
    "Estou com meu passaporte em ordem.": "sv-immigration-94",
    "Eu tenho um passaporte válido.": "sv-immigration-95",
    "Tenho passaporte com visto.": "sv-immigration-96",
    "O motivo da viagem é o turismo.": "sv-immigration-97",
    "O motivo da viagem é trabalho.": "sv-immigration-98",
    "O motivo da viagem é estudo.": "sv-immigration-99",
    "O motivo da viagem é a família.": "sv-immigration-100",
    "O motivo da viagem é a saúde.": "sv-immigration-101",
    "O motivo da viagem é um evento cultural.": "sv-immigration-102",
    "O motivo da viagem é uma troca.": "sv-immigration-103",
    "O motivo da viagem é uma oportunidade de trabalho.": "sv-immigration-104",
    "O motivo da viagem é uma consulta médica.": "sv-immigration-105",
    "O motivo da viagem é um casamento.": "sv-immigration-106",
    "Este é o meu passaporte.": "sv-immigration-107",
    "Esta é minha passagem de volta.": "sv-immigration-108",
    "Este é o meu voucher de hotel.": "sv-immigration-109",
    "Esta é a minha autorização de residência.": "sv-immigration-110",
    "Este é o meu documento de viagem.": "sv-immigration-111",
    "Este é o meu formulário preenchido.": "sv-immigration-112",
    "Este é o meu visto.": "sv-immigration-113",
    "Este é meu endereço no Brasil.": "sv-immigration-114",
    "Esse é o meu telefone.": "sv-immigration-115",
    "Este é o meu formulário de inscrição.": "sv-immigration-116",
    "Onde está localizado o controle de passaportes?": "sv-immigration-117",
    "Onde está localizada a retirada de bagagem?": "sv-immigration-118",
    "Onde está localizada a saída?": "sv-immigration-119",
    "Onde está localizada a estância aduaneira?": "sv-immigration-120",
    "Onde está localizado o transporte para o centro?": "sv-immigration-121",
    "Onde fica o metrô?": "sv-immigration-122",
    "Onde está localizado o escritório de informações?": "sv-immigration-123",
    "Estou indo para Rio de Janeiro.": "sv-immigration-124",
    "Estou indo para São Paulo.": "sv-immigration-125",
    "Estou indo para Salvador.": "sv-immigration-126",
    "Estou indo para Belo Horizonte.": "sv-immigration-127",
    "Estou indo para Recife.": "sv-immigration-128",
    "Estou indo para Curitiba.": "sv-immigration-129",
    "Estou indo para Fortaleza.": "sv-immigration-130",
    "Eu gostaria de um quarto individual, por favor.": "sv-hotel-59",
    "Eu gostaria de um quarto duplo, por favor.": "sv-hotel-60",
    "Eu gostaria de uma suíte, por favor.": "sv-hotel-61",
    "Eu gostaria de tomar café da manhã, por favor.": "sv-hotel-62",
    "Eu gostaria de verificar, por favor.": "sv-hotel-63",
    "Eu gostaria de recepção, por favor.": "sv-hotel-64",
    "Eu gostaria da chave, por favor.": "sv-hotel-65",
    "Eu gostaria de um quarto silencioso, por favor.": "sv-hotel-66",
    "Eu gostaria de um quarto com varanda, por favor.": "sv-hotel-67",
    "Eu gostaria de um quarto com vista, por favor.": "sv-hotel-68",
    "Eu gostaria da piscina, por favor.": "sv-hotel-69",
    "Eu gostaria da academia, por favor.": "sv-hotel-70",
    "Eu gostaria de estacionar, por favor.": "sv-hotel-71",
    "Eu gostaria de ar condicionado, por favor.": "sv-hotel-72",
    "Eu gostaria de wi-fi, por favor.": "sv-hotel-73",
    "Eu gostaria de serviço de quarto, por favor.": "sv-hotel-74",
    "Eu gostaria do elevador, por favor.": "sv-hotel-75",
    "Eu gostaria da roupa lavada, por favor.": "sv-hotel-76",
    "Eu gostaria de uma cama extra, por favor.": "sv-hotel-77",
    "Eu gostaria de um cobertor extra, por favor.": "sv-hotel-78",
    "Eu gostaria de uma toalha limpa, por favor.": "sv-hotel-79",
    "Eu gostaria do cofre, por favor.": "sv-hotel-80",
    "Eu gostaria do frigobar, por favor.": "sv-hotel-81",
    "Eu gostaria de um banho, por favor.": "sv-hotel-82",
    "Eu gostaria de um banheiro privativo, por favor.": "sv-hotel-83",
    "Eu gostaria de aquecimento, por favor.": "sv-hotel-84",
    "Eu gostaria do terraço, por favor.": "sv-hotel-85",
    "Eu gostaria da academia grátis, por favor.": "sv-hotel-86",
    "Você tem um quarto individual disponível?": "sv-hotel-87",
    "Você tem um quarto duplo grátis?": "sv-hotel-88",
    "Você tem um quarto duplo extra?": "sv-hotel-89",
    "Você tem uma suíte grátis?": "sv-hotel-90",
    "Você tem um quarto triplo disponível?": "sv-hotel-91",
    "Você tem um quarto familiar disponível?": "sv-hotel-92",
    "Você tem um quarto para deficientes disponível?": "sv-hotel-93",
    "Você tem um quarto econômico gratuito?": "sv-hotel-94",
    "O café da manhã está incluído no preço?": "sv-hotel-95",
    "O wi-fi está incluído no preço?": "sv-hotel-96",
    "O estacionamento está incluído no preço?": "sv-hotel-97",
    "O ar condicionado está incluído no preço?": "sv-hotel-98",
    "O serviço de quarto está incluído no preço?": "sv-hotel-99",
    "O acesso à piscina está incluído no preço?": "sv-hotel-100",
    "A taxa turística está incluída no preço?": "sv-hotel-101",
    "A limpeza do quarto está incluída no preço?": "sv-hotel-102",
    "A troca de toalhas está incluída no preço?": "sv-hotel-103",
    "A utilização do ginásio está incluída no preço?": "sv-hotel-104",
    "O frigobar está incluído no preço?": "sv-hotel-105",
    "O cofre está incluído no preço?": "sv-hotel-106",
    "A roupa está incluída no preço?": "sv-hotel-107",
    "O transfer do aeroporto está incluído no preço?": "sv-hotel-108",
    "O jantar está incluído no preço?": "sv-hotel-109",
    "A que horas é o check-in?": "sv-hotel-110",
    "A que horas é o jantar?": "sv-hotel-111",
    "A que horas é a limpeza do quarto?": "sv-hotel-112",
    "A que horas a piscina fecha?": "sv-hotel-113",
    "A que horas abre a academia?": "sv-hotel-114",
    "A que horas é o serviço de quarto?": "sv-hotel-115",
    "A que horas é a lavanderia?": "sv-hotel-116",
    "A que horas é o checkout?": "sv-hotel-117",
    "Que horas é o bar?": "sv-hotel-118",
    "A que horas é a recepção?": "sv-hotel-119",
    "Poderia me trazer uma toalha limpa?": "sv-hotel-120",
    "Poderia me dar um cobertor extra?": "sv-hotel-121",
    "Posso ter um travesseiro extra?": "sv-hotel-122",
    "Posso ter uma cama extra?": "sv-hotel-123",
    "Poderia ter um adaptador?": "sv-hotel-124",
    "Poderia me dar a escova de dente?": "sv-hotel-125",
    "Poderia me dar um pouco de sabonete?": "sv-hotel-126",
    "Poderia me dar papel higiênico?": "sv-hotel-127",
    "Poderia me dar outro travesseiro?": "sv-hotel-128",
    "Posso tomar chá no quarto?": "sv-hotel-129",
    "Posso pegar uma garrafa de água?": "sv-hotel-130",
    "Posso ter um ferro?": "sv-hotel-131",
    "Meu quarto fica no primeiro andar.": "sv-hotel-132",
    "Meu quarto fica no segundo andar.": "sv-hotel-133",
    "Meu quarto fica no terceiro andar.": "sv-hotel-134",
    "Meu quarto fica no quarto andar.": "sv-hotel-135",
    "Meu quarto fica no quinto andar.": "sv-hotel-136",
    "Meu quarto fica no sexto andar.": "sv-hotel-137",
    "Meu quarto fica no térreo.": "sv-hotel-138",
    "Tenho uma reserva em nome de Rossi.": "sv-hotel-139",
    "Tenho uma reserva com o nome Bianchi.": "sv-hotel-140",
    "Tenho uma reserva em nome da Ferrari.": "sv-hotel-141",
    "Tenho uma reserva com o nome Russo.": "sv-hotel-142",
    "Tenho uma reserva com o nome Esposito.": "sv-hotel-143",
    "Tenho uma reserva com o nome Kim.": "sv-hotel-144",
    "Tenho uma reserva em nome de Lee.": "sv-hotel-145",
    "Tenho uma reserva com o nome Wang.": "sv-hotel-146",
    "Tenho uma reserva em nome de Smith.": "sv-hotel-147",
    "Tenho uma reserva em nome de Müller.": "sv-hotel-148",
    "Tenho uma reserva em nome de Martin.": "sv-hotel-149",
    "Tenho uma reserva em nome Silva.": "sv-hotel-150",
    "Tenho uma reserva com o nome Tanaka.": "sv-hotel-151",
    "Gostaria de deixar meu passaporte no cofre.": "sv-hotel-152",
    "Gostaria de deixar as joias no cofre.": "sv-hotel-153",
    "Gostaria de deixar minha carteira no cofre.": "sv-hotel-154",
    "Gostaria de deixar o dinheiro no cofre.": "sv-hotel-155",
    "Queria uma mesa para duas pessoas.": "sv-restaurant-59",
    "Eu gostaria de uma mesa para quatro.": "sv-restaurant-60",
    "Eu gostaria do cardápio.": "sv-restaurant-61",
    "Gostaria do cardápio do dia.": "sv-restaurant-62",
    "Eu gostaria de um petisco.": "sv-restaurant-63",
    "Eu gostaria do primeiro.": "sv-restaurant-64",
    "Eu gostaria do segundo.": "sv-restaurant-65",
    "Eu gostaria do acompanhamento.": "sv-restaurant-66",
    "Eu gostaria de sobremesa.": "sv-restaurant-67",
    "Eu gostaria da conta.": "sv-restaurant-68",
    "Eu gostaria de uma garrafa de água.": "sv-restaurant-69",
    "Eu gostaria do vinho da casa.": "sv-restaurant-70",
    "Eu gostaria de um chope.": "sv-restaurant-71",
    "Eu gostaria de um café.": "sv-restaurant-72",
    "Eu gostaria de um amargo.": "sv-restaurant-73",
    "Gostaria de uma mesa externa.": "sv-restaurant-74",
    "Eu gostaria de uma mesa perto da janela.": "sv-restaurant-75",
    "Eu gostaria do prato do dia.": "sv-restaurant-76",
    "Eu gostaria de uma porção grande.": "sv-restaurant-77",
    "Eu gostaria de um prato sem glúten.": "sv-restaurant-78",
    "Eu gostaria de um prato vegetariano.": "sv-restaurant-79",
    "Eu gostaria de uma pizza margherita.": "sv-restaurant-80",
    "Eu gostaria da massa do dia.": "sv-restaurant-81",
    "Eu gostaria de uma salada mista.": "sv-restaurant-82",
    "Eu gostaria de pão.": "sv-restaurant-83",
    "Eu gostaria de azeite.": "sv-restaurant-84",
    "Eu gostaria de parmesão.": "sv-restaurant-85",
    "Eu gostaria de pimenta.": "sv-restaurant-86",
    "Eu gostaria de sal.": "sv-restaurant-87",
    "Eu gostaria de um jarro de água.": "sv-restaurant-88",
    "Posso ter uma mesa para dois?": "sv-restaurant-89",
    "Posso ter uma mesa para quatro?": "sv-restaurant-90",
    "Poderia me dar o cardápio?": "sv-restaurant-91",
    "Poderia me dar o menu do dia?": "sv-restaurant-92",
    "Posso ter uma entrada?": "sv-restaurant-93",
    "Posso ficar com o primeiro?": "sv-restaurant-94",
    "Eu poderia ficar com o segundo?": "sv-restaurant-95",
    "Poderia me dar o acompanhamento?": "sv-restaurant-96",
    "Poderia me dar o vinho da casa?": "sv-restaurant-97",
    "Posso tomar um chope?": "sv-restaurant-98",
    "Posso tomar um café?": "sv-restaurant-99",
    "Posso tomar um amargo?": "sv-restaurant-100",
    "Posso ter uma mesa ao ar livre?": "sv-restaurant-101",
    "Posso ter uma mesa perto da janela?": "sv-restaurant-102",
    "Posso ficar com o prato do dia?": "sv-restaurant-103",
    "Posso comer uma porção grande?": "sv-restaurant-104",
    "Posso comer um prato sem glúten?": "sv-restaurant-105",
    "Posso comer um prato vegetariano?": "sv-restaurant-106",
    "Poderia me dar uma pizza margherita?": "sv-restaurant-107",
    "Posso comer a massa do dia?": "sv-restaurant-108",
    "Posso comer uma salada mista?": "sv-restaurant-109",
    "Posso comer pão?": "sv-restaurant-110",
    "Posso ter azeite?": "sv-restaurant-111",
    "Posso comer parmesão?": "sv-restaurant-112",
    "Poderia me dar pimenta?": "sv-restaurant-113",
    "Poderia me dar um pouco de sal?": "sv-restaurant-114",
    "Poderia me dar um jarro de água?": "sv-restaurant-115",
    "Você tem uma mesa livre?": "sv-restaurant-116",
    "Você tem pratos sem glúten?": "sv-restaurant-117",
    "Você tem pratos vegetarianos?": "sv-restaurant-118",
    "Você tem um menu em inglês?": "sv-restaurant-119",
    "Você tem um menu infantil?": "sv-restaurant-120",
    "Você tem cadeirinha infantil?": "sv-restaurant-121",
    "Você tem pão?": "sv-restaurant-122",
    "Você tem água natural?": "sv-restaurant-123",
    "Você tem cerveja na torneira?": "sv-restaurant-124",
    "Você tem uma mesa ao ar livre?": "sv-restaurant-125",
    "O que há no prato do dia?": "sv-restaurant-126",
    "O que há no menu do dia?": "sv-restaurant-127",
    "O que há no primeiro?": "sv-restaurant-128",
    "O que há no segundo?": "sv-restaurant-129",
    "O que há no starter?": "sv-restaurant-130",
    "O que há na especialidade da casa?": "sv-restaurant-131",
    "O que há na sopa?": "sv-restaurant-132",
    "O que há na salada?": "sv-restaurant-133",
    "O que há na pizza?": "sv-restaurant-134",
    "O que há na sobremesa?": "sv-restaurant-135",
    "Uma jarra de água, por favor.": "sv-restaurant-136",
    "Mais um pouco de pão, por favor.": "sv-restaurant-137",
    "Sobremesa, por favor.": "sv-restaurant-138",
    "A carta de vinhos, por favor.": "sv-restaurant-139",
    "Um guardanapo, por favor.": "sv-restaurant-140",
    "Um pouco de óleo, por favor.": "sv-restaurant-141",
    "Um pouco de parmesão, por favor.": "sv-restaurant-142",
    "Um garfo limpo, por favor.": "sv-restaurant-143",
    "Mais um prato, por favor.": "sv-restaurant-144",
    "Sal, por favor.": "sv-restaurant-145",
    "Este prato contém carne?": "sv-restaurant-146",
    "Este prato contém peixe?": "sv-restaurant-147",
    "Este prato contém ovos?": "sv-restaurant-148",
    "Eu cozinho muito bem.": "pt-b-66-ex1",
    "Eu nado muito bem.": "pt-b-66-ex2",
    "Tem ônibus daqui para o centro?": "pt-t-75-ex1",
    "Tem ônibus do aeroporto para o hotel?": "pt-t-75-ex2",
    "Até quando pode guardar a minha bagagem?": "pt-p-62-ex1",
    "Até quando pode esperar a resposta?": "pt-p-62-ex2",
    "Eu leio pouco.": "pt-b-67-ex1",
    "Eu falo pouco.": "pt-b-67-ex2",
    "O metrô para o centro é a linha azul.": "pt-t-76-ex1",
    "O metrô para a praia é a linha verde.": "pt-t-76-ex2",
    "Estou analisando a sua proposta.": "pt-p-63-ex1",
    "Estou preparando a sua fatura.": "pt-p-63-ex2",
    "Eu não entendi nada.": "pt-b-68-ex1",
    "Eu não vi nada.": "pt-b-68-ex2",
    "Preciso comprar água antes de sair.": "pt-t-77-ex1",
    "Preciso trocar dinheiro antes de viajar.": "pt-t-77-ex2",
    "Vai ficar em cem reais.": "pt-p-64-ex1",
    "Vai ficar em cinquenta reais por pessoa.": "pt-p-64-ex2",
    "Ninguém está em casa.": "pt-b-69-ex1",
    "Ninguém sabe.": "pt-b-69-ex2",
    "Achei o museu no mapa.": "pt-t-78-ex1",
    "Achei a praia no mapa.": "pt-t-78-ex2",
    "O pagamento pode ser no cartão.": "pt-p-65-ex1",
    "O pagamento pode ser por Pix.": "pt-p-65-ex2",
    "Tudo está fechado hoje.": "pt-b-70-ex1",
    "Tudo está ótimo.": "pt-b-70-ex2",
    "Vou visitar o museu de manhã.": "pt-t-79-ex1",
    "Vou ao mercado de manhã.": "pt-t-79-ex2",
    "O prazo é de cinco dias úteis.": "pt-p-66-ex1",
    "O prazo é de trinta minutos.": "pt-p-66-ex2",
    "Todos gostam deste prato.": "pt-b-71-ex1",
    "Todos estão na festa.": "pt-b-71-ex2",
    "Depois eu volto para o hotel.": "pt-t-80-ex1",
    "Depois eu compro as lembranças.": "pt-t-80-ex2",
    "Isso está perfeito.": "pt-p-67-ex1",
    "Isso está correto.": "pt-p-67-ex2",
    "Eu estudo todos os dias.": "pt-b-72-ex1",
    "Eu caminho todos os dias.": "pt-b-72-ex2",
    "Só um minuto, por favor, já vou.": "pt-t-81-ex1",
    "Só um minuto, estou pagando.": "pt-t-81-ex2",
    "Vou anotar isso e confirmo depois.": "pt-p-68-ex1",
    "Vou anotar isso na agenda.": "pt-p-68-ex2",
    "Às vezes, eu almoço fora.": "pt-b-73-ex1",
    "Às vezes, eu vou de metrô.": "pt-b-73-ex2",
    "O senhor pode me ajudar?": "pt-t-82-ex1",
    "A senhora pode me ajudar?": "pt-t-82-ex2",
    "Com a sua permissão, vou anotar os dados.": "pt-p-69-ex1",
    "Com a sua permissão, vou tirar uma foto.": "pt-p-69-ex2",
    "Eu nunca fui ao Brasil.": "pt-b-74-ex1",
    "Eu nunca comi feijoada.": "pt-b-74-ex2",
    "Você pode repetir mais devagar?": "pt-t-83-ex1",
    "Você pode repetir a última parte?": "pt-t-83-ex2",
    "Se precisar de ajuda, estou por aqui.": "pt-p-70-ex1",
    "Se precisar de mais informações, me avise.": "pt-p-70-ex2",
    "Eu sempre tomo café de manhã.": "pt-b-75-ex1",
    "Eu sempre chego cedo.": "pt-b-75-ex2",
    "Como se chama isto em português?": "pt-t-84-ex1",
    "Como se chama esta fruta em português?": "pt-t-84-ex2",
    "Qualquer dúvida, fique à vontade para perguntar.": "pt-p-71-ex1",
    "Qualquer dúvida, estou à disposição.": "pt-p-71-ex2",
    "Quantos irmãos você tem?": "pt-b-76-ex1",
    "Quantos dias você vai ficar?": "pt-b-76-ex2",
    "Qual é a diferença entre estas duas?": "pt-t-85-ex1",
    "Qual é a diferença entre os tamanhos?": "pt-t-85-ex2",
    "Vou passar a sua mensagem para o gerente.": "pt-p-72-ex1",
    "Vou passar o seu pedido para a cozinha.": "pt-p-72-ex2",
    "Qual você prefere, chá ou café?": "pt-b-77-ex1",
    "Qual você prefere, praia ou montanha?": "pt-b-77-ex2",
    "Pode tirar uma foto nossa?": "pt-t-86-ex1",
    "Pode tirar uma foto minha?": "pt-t-86-ex2",
    "Bom trabalho hoje, obrigado!": "pt-p-73-ex1",
    "Bom trabalho na apresentação!": "pt-p-73-ex2",
    "Eu prefiro suco.": "pt-b-78-ex1",
    "Eu prefiro ir de metrô.": "pt-b-78-ex2",
    "Onde tem um banheiro para usar?": "pt-t-87-ex1",
    "Onde tem wi-fi para conectar?": "pt-t-87-ex2",
    "Tenha um bom dia, até logo.": "pt-p-74-ex1",
    "Tenha um bom fim de semana.": "pt-p-74-ex2",
    "Eu gosto mais de café.": "pt-b-79-ex1",
    "Eu gosto mais de praia.": "pt-b-79-ex2",
    "Tem quarto para três pessoas?": "pt-t-88-ex1",
    "Tem ingresso para hoje?": "pt-t-88-ex2",
    "Foi um prazer conversar com você.": "pt-p-75-ex1",
    "Foi um prazer conhecê-lo.": "pt-p-75-ex2",
    "O metrô é mais rápido que o ônibus.": "pt-b-80-ex1",
    "Esta loja é mais barata que aquela.": "pt-b-80-ex2",
    "Está incluído o café da manhã?": "pt-t-89-ex1",
    "Está incluído o estacionamento?": "pt-t-89-ex2",
    "Me avise quando chegar.": "pt-p-76-ex1",
    "Me avise se precisar de algo.": "pt-p-76-ex2",
    "O mais importante é a saúde.": "pt-b-81-ex1",
    "O mais gostoso é o pão de queijo.": "pt-b-81-ex2",
    "Eu queria caminhar em vez de pegar o táxi.": "pt-t-90-ex1",
    "Eu queria descansar em vez de sair.": "pt-t-90-ex2",
    "Pode me mandar a proposta por email?": "pt-p-77-ex1",
    "Pode me mandar o endereço por email?": "pt-p-77-ex2",
    "É mais fácil de carro.": "pt-b-82-ex1",
    "É mais fácil perguntar.": "pt-b-82-ex2",
    "Está longe o suficiente para pegar um táxi?": "pt-t-91-ex1",
    "Está perto o suficiente para ir a pé?": "pt-t-91-ex2",
    "Qual é o seu email?": "pt-p-78-ex1",
    "Qual é o seu WhatsApp?": "pt-p-78-ex2",
    "Eu ando de metrô.": "pt-b-83-ex1",
    "Eu ando de bicicleta.": "pt-b-83-ex2",
    "Eu prefiro pagar agora.": "pt-t-92-ex1",
    "Eu prefiro sair agora.": "pt-t-92-ex2",
    "Aqui está o meu cartão de visitas.": "pt-p-79-ex1",
    "Aqui está o meu número de telefone.": "pt-p-79-ex2",
    "Eu vou a pé, é perto.": "pt-b-84-ex1",
    "Você vai a pé ou de ônibus?": "pt-b-84-ex2",
    "Tem tapioca no cardápio?": "pt-t-93-ex1",
    "Tem opção sem glúten no cardápio?": "pt-t-93-ex2",
    "Eu vou ligar quando chegar ao hotel.": "pt-p-80-ex1",
    "Eu vou ligar para confirmar amanhã.": "pt-p-80-ex2",
    "Faz calor hoje.": "pt-b-85-ex1",
    "Faz muito frio hoje.": "pt-b-85-ex2",
    "Vou querer uma coxinha.": "pt-t-94-ex1",
    "Vou querer mais uma cerveja.": "pt-t-94-ex2",
    "Pode agendar a reunião para quinta?": "pt-p-81-ex1",
    "Pode agendar a entrega para amanhã?": "pt-p-81-ex2",
    "Está chovendo agora.": "pt-b-86-ex1",
    "Está muito quente.": "pt-b-86-ex2",
    "Pode colocar o pão na sacola?": "pt-t-95-ex1",
    "Pode colocar tudo na sacola?": "pt-t-95-ex2",
    "Tem como entregar mais cedo?": "pt-p-82-ex1",
    "Tem como atender mais cedo?": "pt-p-82-ex2",
    "Eu quero tomar banho primeiro.": "pt-b-87-ex1",
    "Eu quero descansar primeiro.": "pt-b-87-ex2",
    "Quanto é no cartão?": "pt-t-96-ex1",
    "Quanto é em dinheiro?": "pt-t-96-ex2",
    "Eu já enviei o comprovante.": "pt-p-83-ex1",
    "Eu já enviei o formulário.": "pt-p-83-ex2",
    "Deixa eu ver.": "pt-b-88-ex1",
    "Deixa eu pagar.": "pt-b-88-ex2",
    "Onde eu pago a conta?": "pt-t-97-ex1",
    "Onde eu pago o estacionamento?": "pt-t-97-ex2",
    "Ainda não recebi a confirmação.": "pt-p-84-ex1",
    "Ainda não recebi o reembolso.": "pt-p-84-ex2",
    "Eu ligo para o hotel.": "pt-b-89-ex1",
    "Eu ligo para a minha mãe.": "pt-b-89-ex2",
    "Eu gostei muito da praia.": "pt-t-98-ex1",
    "Eu gostei muito da comida.": "pt-t-98-ex2",
    "Pode verificar o meu pedido para mim?": "pt-p-85-ex1",
    "Pode verificar o pagamento para mim?": "pt-p-85-ex2",
    "Você tem carregador?": "pt-b-90-ex1",
    "Você tem caneta?": "pt-b-90-ex2",
    "Vou voltar ao Brasil no próximo ano.": "pt-t-99-ex1",
    "Vou voltar ao Rio no próximo ano.": "pt-t-99-ex2",
    "Quem é o responsável pela reserva?": "pt-p-86-ex1",
    "Quem é o responsável pelo setor?": "pt-p-86-ex2",
    "Eu preciso comprar água.": "pt-b-91-ex1",
    "Eu preciso comprar lembranças.": "pt-b-91-ex2",
    "Quanto fica o ingresso para duas pessoas?": "pt-t-100-ex1",
    "Quanto fica o quarto para três noites?": "pt-t-100-ex2",
    "Vou te passar os detalhes agora.": "pt-p-87-ex1",
    "Vou te passar os detalhes por mensagem.": "pt-p-87-ex2",
    "Eu quero trocar de quarto.": "pt-b-92-ex1",
    "Eu quero trocar este produto.": "pt-b-92-ex2",
    "Com licença, onde fica o banheiro?": "pt-t-101-ex1",
    "Ouça, com licença, onde fica o banheiro?": "pt-t-101-ex2",
    "Pode assinar aqui, por favor?": "pt-p-88-ex1",
    "Pode assinar o contrato aqui, por favor?": "pt-p-88-ex2",
    "Como chego ao centro?": "pt-b-94-ex1",
    "Como chego à praia?": "pt-b-94-ex2",
    "Com licença, onde fica a estação?": "pt-t-102-ex1",
    "Ouça, com licença, onde fica a estação?": "pt-t-102-ex2",
    "Preciso da resposta até amanhã.": "pt-p-89-ex1",
    "Preciso do pagamento até sexta.": "pt-p-89-ex2",
    "É longe daqui?": "pt-b-95-ex1",
    "É perto daqui?": "pt-b-95-ex2",
    "Com licença, onde fica o museu?": "pt-t-103-ex1",
    "Ouça, com licença, onde fica o museu?": "pt-t-103-ex2",
    "Está tudo certo para amanhã?": "pt-p-90-ex1",
    "Está tudo pronto?": "pt-p-90-ex2",
    "Pode me dizer onde fica o hotel?": "pt-b-96-ex1",
    "Pode me dizer a hora?": "pt-b-96-ex2",
    "Com licença, onde fica a farmácia?": "pt-t-104-ex1",
    "Ouça, com licença, onde fica a farmácia?": "pt-t-104-ex2",
    "Sem problemas, eu reenvio.": "pt-p-91-ex1",
    "Sem problemas, posso esperar.": "pt-p-91-ex2",
    "Eu quero pagar em dinheiro.": "pt-b-97-ex1",
    "Eu quero pagar no cartão.": "pt-b-97-ex2",
    "Com licença, onde fica o supermercado?": "pt-t-105-ex1",
    "Ouça, com licença, onde fica o supermercado?": "pt-t-105-ex2",
    "Estou de acordo com os termos.": "pt-p-92-ex1",
    "Estou de acordo com a proposta.": "pt-p-92-ex2",
    "Eu não quero ir agora.": "pt-b-98-ex1",
    "Eu não quero comer doce.": "pt-b-98-ex2",
    "Com licença, onde fica o banco?": "pt-t-106-ex1",
    "Ouça, com licença, onde fica o banco?": "pt-t-106-ex2",
    "Podemos conversar amanhã?": "pt-p-93-ex1",
    "Podemos resolver isso amanhã?": "pt-p-93-ex2",
    "Eu vou pagar mais tarde.": "pt-b-99-ex1",
    "Eu vou ligar mais tarde.": "pt-b-99-ex2",
    "Com licença, onde fica o correio?": "pt-t-107-ex1",
    "Ouça, com licença, onde fica o correio?": "pt-t-107-ex2",
    "Vou resolver o mais rápido possível.": "pt-p-94-ex1",
    "Vou enviar o mais rápido possível.": "pt-p-94-ex2",
    "Obrigado por vir.": "pt-b-100-ex1",
    "Obrigada pela dica.": "pt-b-100-ex2",
    "Com licença, onde fica o bar?": "pt-t-108-ex1",
    "Ouça, com licença, onde fica o bar?": "pt-t-108-ex2",
    "Por favor, responda quando puder.": "pt-p-95-ex1",
    "Por favor, confirme quando puder.": "pt-p-95-ex2",
    "Estou cansado.": "pt-b-101-ex1",
    "Hoje estou cansado.": "pt-b-101-ex2",
    "Com licença, onde fica o restaurante?": "pt-t-109-ex1",
    "Ouça, com licença, onde fica o restaurante?": "pt-t-109-ex2",
    "Desculpe, você pode falar mais alto? A linha está ruim.": "pt-p-96-ex1",
    "Desculpe, você pode falar mais devagar?": "pt-p-96-ex2",
    "Estou feliz.": "pt-b-102-ex1",
    "Hoje estou feliz.": "pt-b-102-ex2",
    "Com licença, onde fica o hotel?": "pt-t-110-ex1",
    "Ouça, com licença, onde fica o hotel?": "pt-t-110-ex2",
    "Vou desligar agora, obrigado pela ligação.": "pt-p-97-ex1",
    "Vou desligar a ligação e retorno já.": "pt-p-97-ex2",
    "Estou pronto.": "pt-b-103-ex1",
    "Hoje estou pronto.": "pt-b-103-ex2",
    "Com licença, onde fica o ponto de ônibus?": "pt-t-111-ex1",
    "Ouça, com licença, onde fica o ponto de ônibus?": "pt-t-111-ex2",
    "Foi tudo ótimo, obrigado.": "pt-p-98-ex1",
    "Foi tudo muito rápido, parabéns.": "pt-p-98-ex2",
    "Estou contente.": "pt-b-104-ex1",
    "Hoje estou contente.": "pt-b-104-ex2",
    "Com licença, onde fica o estacionamento?": "pt-t-112-ex1",
    "Ouça, com licença, onde fica o estacionamento?": "pt-t-112-ex2",
    "Agradecemos a preferência.": "pt-p-99-ex1",
    "Agradecemos o seu pedido.": "pt-p-99-ex2",
    "Estou ocupado.": "pt-b-105-ex1",
    "Hoje estou ocupado.": "pt-b-105-ex2",
    "Com licença, onde fica a praça?": "pt-t-113-ex1",
    "Ouça, com licença, onde fica a praça?": "pt-t-113-ex2",
    "Conte comigo para o que precisar.": "pt-p-100-ex1",
    "Conte comigo nessa parceria.": "pt-p-100-ex2",
    "Estou grátis.": "pt-b-106-ex1",
    "Hoje estou grátis.": "pt-b-106-ex2",
    "Com licença, onde fica a catedral?": "pt-t-114-ex1",
    "Ouça, com licença, onde fica a catedral?": "pt-t-114-ex2",
    "Estou escrevendo para confirmar o compromisso.": "pt-p-101-ex1",
    "Prezado cliente, estou escrevendo para confirmar o compromisso.": "pt-p-101-ex2",
    "Estou simpático.": "pt-b-107-ex1",
    "Hoje estou simpático.": "pt-b-107-ex2",
    "Com licença, onde fica o mercado?": "pt-t-115-ex1",
    "Ouça, com licença, onde fica o mercado?": "pt-t-115-ex2",
    "Estou escrevendo para pedir um orçamento.": "pt-p-102-ex1",
    "Prezado cliente, estou escrevendo para pedir um orçamento.": "pt-p-102-ex2",
    "Estou gentil.": "pt-b-108-ex1",
    "Hoje estou gentil.": "pt-b-108-ex2",
    "Com licença, onde fica a praia?": "pt-t-116-ex1",
    "Ouça, com licença, onde fica a praia?": "pt-t-116-ex2",
    "Estou escrevendo para organizar uma reunião.": "pt-p-103-ex1",
    "Prezado cliente, estou escrevendo para organizar uma reunião.": "pt-p-103-ex2",
    "Estou ótimo.": "pt-b-109-ex1",
    "Hoje estou ótimo.": "pt-b-109-ex2",
    "Com licença, onde fica o centro comercial?": "pt-t-117-ex1",
    "Ouça, com licença, onde fica o centro comercial?": "pt-t-117-ex2",
    "Estou escrevendo para agradecer pela disponibilidade.": "pt-p-104-ex1",
    "Prezado cliente, estou escrevendo para agradecer pela disponibilidade.": "pt-p-104-ex2",
    "Estou gostoso.": "pt-b-110-ex1",
    "Hoje estou gostoso.": "pt-b-110-ex2",
    "Com licença, onde fica o hospital?": "pt-t-118-ex1",
    "Ouça, com licença, onde fica o hospital?": "pt-t-118-ex2",
    "Estou escrevendo para enviar a fatura.": "pt-p-105-ex1",
    "Prezado cliente, estou escrevendo para enviar a fatura.": "pt-p-105-ex2",
    "Estou grande.": "pt-b-111-ex1",
    "Hoje estou grande.": "pt-b-111-ex2",
    "Com licença, onde fica a biblioteca?": "pt-t-119-ex1",
    "Ouça, com licença, onde fica a biblioteca?": "pt-t-119-ex2",
    "Estou escrevendo para verificar preços.": "pt-p-106-ex1",
    "Prezado cliente, estou escrevendo para verificar preços.": "pt-p-106-ex2",
    "Estou pequeno.": "pt-b-112-ex1",
    "Hoje estou pequeno.": "pt-b-112-ex2",
    "Com licença, onde fica o cinema?": "pt-t-120-ex1",
    "Ouça, com licença, onde fica o cinema?": "pt-t-120-ex2",
    "Estou escrevendo para reservar uma mesa.": "pt-p-107-ex1",
    "Prezado cliente, estou escrevendo para reservar uma mesa.": "pt-p-107-ex2",
    "Estou novo.": "pt-b-113-ex1",
    "Hoje estou novo.": "pt-b-113-ex2",
    "Com licença, onde fica o teatro?": "pt-t-121-ex1",
    "Ouça, com licença, onde fica o teatro?": "pt-t-121-ex2",
    "Estou escrevendo para modificar sua reserva.": "pt-p-108-ex1",
    "Prezado cliente, estou escrevendo para modificar sua reserva.": "pt-p-108-ex2",
    "Estou velho.": "pt-b-114-ex1",
    "Hoje estou velho.": "pt-b-114-ex2",
    "Com licença, onde fica a estação de trem?": "pt-t-122-ex1",
    "Ouça, com licença, onde fica a estação de trem?": "pt-t-122-ex2",
    "Estou escrevendo para solicitar um reembolso.": "pt-p-109-ex1",
    "Prezado cliente, estou escrevendo para solicitar um reembolso.": "pt-p-109-ex2",
    "Estou lindo.": "pt-b-115-ex1",
    "Hoje estou lindo.": "pt-b-115-ex2",
    "Com licença, onde fica o aeroporto?": "pt-t-123-ex1",
    "Ouça, com licença, onde fica o aeroporto?": "pt-t-123-ex2",
    "Estou escrevendo para enviar uma proposta.": "pt-p-110-ex1",
    "Prezado cliente, estou escrevendo para enviar uma proposta.": "pt-p-110-ex2",
    "Estou querido.": "pt-b-116-ex1",
    "Hoje estou querido.": "pt-b-116-ex2",
    "Com licença, onde fica a igreja?": "pt-t-124-ex1",
    "Ouça, com licença, onde fica a igreja?": "pt-t-124-ex2",
    "Estou escrevendo para discutir o contrato.": "pt-p-111-ex1",
    "Prezado cliente, estou escrevendo para discutir o contrato.": "pt-p-111-ex2",
    "Estou fácil.": "pt-b-117-ex1",
    "Hoje estou fácil.": "pt-b-117-ex2",
    "Com licença, onde fica o parque?": "pt-t-125-ex1",
    "Ouça, com licença, onde fica o parque?": "pt-t-125-ex2",
    "Estou escrevendo para confirmar entrega.": "pt-p-112-ex1",
    "Prezado cliente, estou escrevendo para confirmar entrega.": "pt-p-112-ex2",
    "Estou difícil.": "pt-b-118-ex1",
    "Hoje estou difícil.": "pt-b-118-ex2",
    "Com licença, onde fica a ponte?": "pt-t-126-ex1",
    "Ouça, com licença, onde fica a ponte?": "pt-t-126-ex2",
    "Estou escrevendo para cancelar o pedido.": "pt-p-113-ex1",
    "Prezado cliente, estou escrevendo para cancelar o pedido.": "pt-p-113-ex2",
    "Estou importante.": "pt-b-119-ex1",
    "Hoje estou importante.": "pt-b-119-ex2",
    "Com licença, onde fica o porto?": "pt-t-127-ex1",
    "Ouça, com licença, onde fica o porto?": "pt-t-127-ex2",
    "Estou escrevendo para mudar o prazo.": "pt-p-114-ex1",
    "Prezado cliente, estou escrevendo para mudar o prazo.": "pt-p-114-ex2",
    "Estou possível.": "pt-b-120-ex1",
    "Hoje estou possível.": "pt-b-120-ex2",
    "Com licença, onde fica a padaria?": "pt-t-128-ex1",
    "Ouça, com licença, onde fica a padaria?": "pt-t-128-ex2",
    "Estou escrevendo para anexar os documentos.": "pt-p-115-ex1",
    "Prezado cliente, estou escrevendo para anexar os documentos.": "pt-p-115-ex2",
    "Estou seguro.": "pt-b-121-ex1",
    "Hoje estou seguro.": "pt-b-121-ex2",
    "Com licença, onde fica a sorveteria?": "pt-t-129-ex1",
    "Ouça, com licença, onde fica a sorveteria?": "pt-t-129-ex2",
    "Estou escrevendo para marcar uma reunião.": "pt-p-116-ex1",
    "Prezado cliente, estou escrevendo para marcar uma reunião.": "pt-p-116-ex2",
    "Estou lento.": "pt-b-122-ex1",
    "Hoje estou lento.": "pt-b-122-ex2",
    "Com licença, onde fica a banca de jornal?": "pt-t-130-ex1",
    "Ouça, com licença, onde fica a banca de jornal?": "pt-t-130-ex2",
    "Estou escrevendo para organizar a viagem.": "pt-p-117-ex1",
    "Prezado cliente, estou escrevendo para organizar a viagem.": "pt-p-117-ex2",
    "Estou rápido.": "pt-b-123-ex1",
    "Hoje estou rápido.": "pt-b-123-ex2",
    "Com licença, tem o banheiro aqui perto?": "pt-t-131-ex1",
    "Ouça, com licença, tem o banheiro aqui perto?": "pt-t-131-ex2",
    "Estou escrevendo para verificar disponibilidade.": "pt-p-118-ex1",
    "Prezado cliente, estou escrevendo para verificar disponibilidade.": "pt-p-118-ex2",
    "Estou forte.": "pt-b-124-ex1",
    "Hoje estou forte.": "pt-b-124-ex2",
    "Com licença, tem a estação aqui perto?": "pt-t-132-ex1",
    "Ouça, com licença, tem a estação aqui perto?": "pt-t-132-ex2",
    "Estou escrevendo para obter um reembolso.": "pt-p-119-ex1",
    "Prezado cliente, estou escrevendo para obter um reembolso.": "pt-p-119-ex2",
    "Estou fraco.": "pt-b-125-ex1",
    "Hoje estou fraco.": "pt-b-125-ex2",
    "Com licença, tem o museu aqui perto?": "pt-t-133-ex1",
    "Ouça, com licença, tem o museu aqui perto?": "pt-t-133-ex2",
    "Estou escrevendo para ter um orçamento.": "pt-p-120-ex1",
    "Prezado cliente, estou escrevendo para ter um orçamento.": "pt-p-120-ex2",
    "Estou limpo.": "pt-b-126-ex1",
    "Hoje estou limpo.": "pt-b-126-ex2",
    "Com licença, tem a farmácia aqui perto?": "pt-t-134-ex1",
    "Ouça, com licença, tem a farmácia aqui perto?": "pt-t-134-ex2",
    "Estou escrevendo para esclarecer um pedido.": "pt-p-121-ex1",
    "Prezado cliente, estou escrevendo para esclarecer um pedido.": "pt-p-121-ex2",
    "Estou sujo.": "pt-b-127-ex1",
    "Hoje estou sujo.": "pt-b-127-ex2",
    "Com licença, tem o supermercado aqui perto?": "pt-t-135-ex1",
    "Ouça, com licença, tem o supermercado aqui perto?": "pt-t-135-ex2",
    "Estou escrevendo para confirmar o pedido.": "pt-p-122-ex1",
    "Prezado cliente, estou escrevendo para confirmar o pedido.": "pt-p-122-ex2",
    "Estou quente.": "pt-b-128-ex1",
    "Hoje estou quente.": "pt-b-128-ex2",
    "Com licença, tem o banco aqui perto?": "pt-t-136-ex1",
    "Ouça, com licença, tem o banco aqui perto?": "pt-t-136-ex2",
    "Estou escrevendo para verificar o status do pedido.": "pt-p-123-ex1",
    "Prezado cliente, estou escrevendo para verificar o status do pedido.": "pt-p-123-ex2",
    "Estou frio.": "pt-b-129-ex1",
    "Hoje estou frio.": "pt-b-129-ex2",
    "Com licença, tem o correio aqui perto?": "pt-t-137-ex1",
    "Ouça, com licença, tem o correio aqui perto?": "pt-t-137-ex2",
    "Estou escrevendo para deixar uma mensagem.": "pt-p-124-ex1",
    "Prezado cliente, estou escrevendo para deixar uma mensagem.": "pt-p-124-ex2",
    "Estou calmo.": "pt-b-130-ex1",
    "Hoje estou calmo.": "pt-b-130-ex2",
    "Com licença, tem o bar aqui perto?": "pt-t-138-ex1",
    "Ouça, com licença, tem o bar aqui perto?": "pt-t-138-ex2",
    "Estou escrevendo para agendar uma entrevista.": "pt-p-125-ex1",
    "Prezado cliente, estou escrevendo para agendar uma entrevista.": "pt-p-125-ex2",
    "Eu não estou cansado.": "pt-b-131-ex1",
    "Hoje eu não estou cansado.": "pt-b-131-ex2",
    "Com licença, tem o restaurante aqui perto?": "pt-t-139-ex1",
    "Ouça, com licença, tem o restaurante aqui perto?": "pt-t-139-ex2",
    "Estou escrevendo para mudar a data.": "pt-p-126-ex1",
    "Prezado cliente, estou escrevendo para mudar a data.": "pt-p-126-ex2",
    "Eu não estou feliz.": "pt-b-132-ex1",
    "Hoje eu não estou feliz.": "pt-b-132-ex2",
    "Com licença, tem o hotel aqui perto?": "pt-t-140-ex1",
    "Ouça, com licença, tem o hotel aqui perto?": "pt-t-140-ex2",
    "Estou escrevendo para iniciar uma colaboração.": "pt-p-127-ex1",
    "Prezado cliente, estou escrevendo para iniciar uma colaboração.": "pt-p-127-ex2",
    "Eu não estou pronto.": "pt-b-133-ex1",
    "Hoje eu não estou pronto.": "pt-b-133-ex2",
    "Com licença, tem o ponto de ônibus aqui perto?": "pt-t-141-ex1",
    "Ouça, com licença, tem o ponto de ônibus aqui perto?": "pt-t-141-ex2",
    "Estou escrevendo para marcar uma consulta.": "pt-p-128-ex1",
    "Prezado cliente, estou escrevendo para marcar uma consulta.": "pt-p-128-ex2",
    "Eu não estou contente.": "pt-b-134-ex1",
    "Hoje eu não estou contente.": "pt-b-134-ex2",
    "Com licença, tem o estacionamento aqui perto?": "pt-t-142-ex1",
    "Ouça, com licença, tem o estacionamento aqui perto?": "pt-t-142-ex2",
    "Estou escrevendo para pagar o sinal.": "pt-p-129-ex1",
    "Prezado cliente, estou escrevendo para pagar o sinal.": "pt-p-129-ex2",
    "Eu não estou ocupado.": "pt-b-135-ex1",
    "Hoje eu não estou ocupado.": "pt-b-135-ex2",
    "Com licença, tem a praça aqui perto?": "pt-t-143-ex1",
    "Ouça, com licença, tem a praça aqui perto?": "pt-t-143-ex2",
    "Estou escrevendo para receber uma cotação.": "pt-p-130-ex1",
    "Prezado cliente, estou escrevendo para receber uma cotação.": "pt-p-130-ex2",
    "Eu não estou grátis.": "pt-b-136-ex1",
    "Hoje eu não estou grátis.": "pt-b-136-ex2",
    "Com licença, tem a catedral aqui perto?": "pt-t-144-ex1",
    "Ouça, com licença, tem a catedral aqui perto?": "pt-t-144-ex2",
    "Vou ligar para você para confirmar o compromisso.": "pt-p-131-ex1",
    "Bom dia, vou ligar para você para confirmar o compromisso.": "pt-p-131-ex2",
    "Eu não estou simpático.": "pt-b-137-ex1",
    "Hoje eu não estou simpático.": "pt-b-137-ex2",
    "Com licença, tem o mercado aqui perto?": "pt-t-145-ex1",
    "Ouça, com licença, tem o mercado aqui perto?": "pt-t-145-ex2",
    "Vou ligar para você para pedir um orçamento.": "pt-p-132-ex1",
    "Bom dia, vou ligar para você para pedir um orçamento.": "pt-p-132-ex2",
    "Eu não estou gentil.": "pt-b-138-ex1",
    "Hoje eu não estou gentil.": "pt-b-138-ex2",
    "Com licença, tem a praia aqui perto?": "pt-t-146-ex1",
    "Ouça, com licença, tem a praia aqui perto?": "pt-t-146-ex2",
    "Vou ligar para você para organizar uma reunião.": "pt-p-133-ex1",
    "Bom dia, vou ligar para você para organizar uma reunião.": "pt-p-133-ex2",
    "Eu não estou ótimo.": "pt-b-139-ex1",
    "Hoje eu não estou ótimo.": "pt-b-139-ex2",
    "Com licença, tem o centro comercial aqui perto?": "pt-t-147-ex1",
    "Ouça, com licença, tem o centro comercial aqui perto?": "pt-t-147-ex2",
    "Vou ligar para você para agradecer pela disponibilidade.": "pt-p-134-ex1",
    "Bom dia, vou ligar para você para agradecer pela disponibilidade.": "pt-p-134-ex2",
    "Eu não estou gostoso.": "pt-b-140-ex1",
    "Hoje eu não estou gostoso.": "pt-b-140-ex2",
    "Com licença, tem o hospital aqui perto?": "pt-t-148-ex1",
    "Ouça, com licença, tem o hospital aqui perto?": "pt-t-148-ex2",
    "Vou ligar para você para enviar a fatura.": "pt-p-135-ex1",
    "Bom dia, vou ligar para você para enviar a fatura.": "pt-p-135-ex2",
    "Eu não estou grande.": "pt-b-141-ex1",
    "Hoje eu não estou grande.": "pt-b-141-ex2",
    "Com licença, tem a biblioteca aqui perto?": "pt-t-149-ex1",
    "Ouça, com licença, tem a biblioteca aqui perto?": "pt-t-149-ex2",
    "Vou ligar para você para verificar preços.": "pt-p-136-ex1",
    "Bom dia, vou ligar para você para verificar preços.": "pt-p-136-ex2",
    "Eu não estou pequeno.": "pt-b-142-ex1",
    "Hoje eu não estou pequeno.": "pt-b-142-ex2",
    "Com licença, tem o cinema aqui perto?": "pt-t-150-ex1",
    "Ouça, com licença, tem o cinema aqui perto?": "pt-t-150-ex2",
    "Vou ligar para você para reservar uma mesa.": "pt-p-137-ex1",
    "Bom dia, vou ligar para você para reservar uma mesa.": "pt-p-137-ex2",
    "Eu não estou novo.": "pt-b-143-ex1",
    "Hoje eu não estou novo.": "pt-b-143-ex2",
    "Com licença, tem o teatro aqui perto?": "pt-t-151-ex1",
    "Ouça, com licença, tem o teatro aqui perto?": "pt-t-151-ex2",
    "Vou ligar para você para modificar sua reserva.": "pt-p-138-ex1",
    "Bom dia, vou ligar para você para modificar sua reserva.": "pt-p-138-ex2",
    "Eu não estou velho.": "pt-b-144-ex1",
    "Hoje eu não estou velho.": "pt-b-144-ex2",
    "Com licença, tem a estação de trem aqui perto?": "pt-t-152-ex1",
    "Ouça, com licença, tem a estação de trem aqui perto?": "pt-t-152-ex2",
    "Vou ligar para você para solicitar um reembolso.": "pt-p-139-ex1",
    "Bom dia, vou ligar para você para solicitar um reembolso.": "pt-p-139-ex2",
    "Eu não estou lindo.": "pt-b-145-ex1",
    "Hoje eu não estou lindo.": "pt-b-145-ex2",
    "Com licença, tem o aeroporto aqui perto?": "pt-t-153-ex1",
    "Ouça, com licença, tem o aeroporto aqui perto?": "pt-t-153-ex2",
    "Vou ligar para você para enviar uma proposta.": "pt-p-140-ex1",
    "Bom dia, vou ligar para você para enviar uma proposta.": "pt-p-140-ex2",
    "Eu não estou querido.": "pt-b-146-ex1",
    "Hoje eu não estou querido.": "pt-b-146-ex2",
    "Com licença, tem a igreja aqui perto?": "pt-t-154-ex1",
    "Ouça, com licença, tem a igreja aqui perto?": "pt-t-154-ex2",
    "Vou ligar para você para discutir o contrato.": "pt-p-141-ex1",
    "Bom dia, vou ligar para você para discutir o contrato.": "pt-p-141-ex2",
    "Eu não estou fácil.": "pt-b-147-ex1",
    "Hoje eu não estou fácil.": "pt-b-147-ex2",
    "Com licença, tem o parque aqui perto?": "pt-t-155-ex1",
    "Ouça, com licença, tem o parque aqui perto?": "pt-t-155-ex2",
    "Vou ligar para você para confirmar entrega.": "pt-p-142-ex1",
    "Bom dia, vou ligar para você para confirmar entrega.": "pt-p-142-ex2",
    "Eu não estou difícil.": "pt-b-148-ex1",
    "Hoje eu não estou difícil.": "pt-b-148-ex2",
    "Com licença, tem a ponte aqui perto?": "pt-t-156-ex1",
    "Ouça, com licença, tem a ponte aqui perto?": "pt-t-156-ex2",
    "Vou ligar para você para cancelar o pedido.": "pt-p-143-ex1",
    "Bom dia, vou ligar para você para cancelar o pedido.": "pt-p-143-ex2",
    "Eu não estou importante.": "pt-b-149-ex1",
    "Hoje eu não estou importante.": "pt-b-149-ex2",
    "Com licença, tem o porto aqui perto?": "pt-t-157-ex1",
    "Ouça, com licença, tem o porto aqui perto?": "pt-t-157-ex2",
    "Vou ligar para você para mudar o prazo.": "pt-p-144-ex1",
    "Bom dia, vou ligar para você para mudar o prazo.": "pt-p-144-ex2",
    "Eu não estou possível.": "pt-b-150-ex1",
    "Hoje eu não estou possível.": "pt-b-150-ex2",
    "Você é meu lugar favorito.": "rz-cute-11",
    "Você me faz querer sorrir.": "rz-cute-12",
    "Você tem um sorriso que enche a sala.": "rz-cute-13",
    "Você é minha notificação favorita.": "rz-cute-14",
    "Com você o tempo voa.": "rz-cute-15",
    "Gosto de como você diz meu nome.": "rz-cute-16",
    "Você é tão doce quanto mel.": "rz-cute-17",
    "Seus olhos estão cheios de luz.": "rz-cute-18",
    "Você me faz sentir em casa.": "rz-cute-19",
    "Você é a canção do meu coração.": "rz-cute-20",
    "Eu amo como seus olhos brilham.": "rz-cute-21",
    "Com você todo dia é uma surpresa.": "rz-cute-22",
    "Você é meu pedaço do paraíso.": "rz-cute-23",
    "Você me faz rir mesmo quando estou triste.": "rz-cute-24",
    "Você quer ir tomar um sorvete juntos?": "rz-smooth-11",
    "Você conhece um lugar legal para um aperitivo?": "rz-smooth-12",
    "Posso te levar para casa?": "rz-smooth-13",
    "Você quer dar um passeio comigo?": "rz-smooth-14",
    "Vejo você para um café amanhã de manhã?": "rz-smooth-15",
    "Gostaria de ver uma exposição comigo?": "rz-smooth-16",
    "Você tem planos para esta noite?": "rz-smooth-17",
    "Posso roubar um minuto de você?": "rz-smooth-18",
    "Você está livre no sábado?": "rz-smooth-19",
    "Você quer dançar?": "rz-smooth-20",
    "Posso pegar outra bebida para você?": "rz-smooth-21",
    "Que tal um passeio ao pôr do sol?": "rz-smooth-22",
    "Você gostaria de vir jantar comigo?": "rz-smooth-23",
    "Vamos tomar um aperitivo depois do trabalho?": "rz-smooth-24",
    "É um prazer poder conversar com ela.": "rz-classy-11",
    "Sua elegância é verdadeiramente notável.": "rz-classy-12",
    "Admiro sua maneira de pensar.": "rz-classy-13",
    "Suas palavras são sempre medidas.": "rz-classy-14",
    "Ele tem uma postura verdadeiramente distinta.": "rz-classy-15",
    "É uma honra conhecê-lo.": "rz-classy-16",
    "Sua sensibilidade a diferencia.": "rz-classy-17",
    "Eu ficaria honrado em vê-lo novamente.": "rz-classy-18",
    "Sua gentileza é muito apreciada.": "rz-classy-19",
    "É um verdadeiro prazer ouvi-la.": "rz-classy-20",
    "Sua cultura é admirável.": "rz-classy-21",
    "Ela brilha com inteligência e estilo.": "rz-classy-22",
    "Será um prazer compartilhar um café.": "rz-classy-23",
    "Sua companhia é sempre agradável.": "rz-classy-24",
    "Eu nunca tinha me sentido assim antes.": "rz-crush-11",
    "Gostaria de te conhecer melhor.": "rz-crush-12",
    "Você é uma linda surpresa.": "rz-crush-13",
    "Cada vez que vejo você, fico vermelho.": "rz-crush-14",
    "Você é a batida extra do meu dia.": "rz-crush-15",
    "Quero ouvir de você todos os dias.": "rz-crush-16",
    "Você tem algo que me encanta.": "rz-crush-17",
    "Com você me sinto leve.": "rz-crush-18",
    "Você é minha doce distração.": "rz-crush-19",
    "Gosto de tudo em você, até dos silêncios.": "rz-crush-20",
    "Ontem à noite pensei em você e sorri sozinho.": "rz-crush-21",
    "Você está em minha mente desde esta manhã.": "rz-crush-22",
    "Você me faz esquecer as palavras.": "rz-crush-23",
    "Mal posso esperar para ver você novamente.": "rz-crush-24",
    "Fique mais um pouco, por favor.": "rz-couple-11",
    "Boa noite, bons sonhos.": "rz-couple-12",
    "Bom dia, meu amor.": "rz-couple-13",
    "Te mando um beijo.": "rz-couple-14",
    "Já sinto sua falta.": "rz-couple-15",
    "Como você está, querido?": "rz-couple-16",
    "Você comeu bem hoje?": "rz-couple-17",
    "Esta noite é por minha conta.": "rz-couple-19",
    "Você quer compartilhar a sobremesa?": "rz-couple-20",
    "Você quer fazer uma viagem juntos?": "rz-couple-21",
    "Vamos à praia neste fim de semana?": "rz-couple-22",
    "Você se lembra daquela noite?": "rz-couple-23",
    "Você é minha rotina favorita.": "rz-couple-24",
    "Eu escolho você todos os dias.": "rz-couple-25",
    "Este prato contém leite?": "sv-restaurant-149",
    "Este prato contém glúten?": "sv-restaurant-150",
    "Este prato contém nozes?": "sv-restaurant-151",
    "Este prato contém carne de porco?": "sv-restaurant-152",
    "Este prato contém queijo?": "sv-restaurant-153",
    "Este prato contém soja?": "sv-restaurant-154",
    "Este prato contém aipo?": "sv-restaurant-155",
    "Este prato contém marisco?": "sv-restaurant-156",
    "Este prato contém mostarda?": "sv-restaurant-157",
    "Somos 1.": "sv-restaurant-158",
    "Leve-me para o banheiro, por favor.": "sv-taxi-26",
    "Leve-me para a estação, por favor.": "sv-taxi-27",
    "Leve-me para o museu, por favor.": "sv-taxi-28",
    "Leve-me para a farmácia, por favor.": "sv-taxi-29",
    "Leve-me para o supermercado, por favor.": "sv-taxi-30",
    "Leve-me para o banco, por favor.": "sv-taxi-31",
    "Leve-me para o correio, por favor.": "sv-taxi-32",
    "Leve-me para o bar, por favor.": "sv-taxi-33",
    "Leve-me para o restaurante, por favor.": "sv-taxi-34",
    "Leve-me para o hotel, por favor.": "sv-taxi-35",
    "Leve-me ao ponto de ônibus, por favor.": "sv-taxi-36",
    "Leve-me para o estacionamento, por favor.": "sv-taxi-37",
    "Leve-me para a praça, por favor.": "sv-taxi-38",
    "Leve-me para a catedral, por favor.": "sv-taxi-39",
    "Leve-me para o mercado, por favor.": "sv-taxi-40",
    "Leve-me para a praia, por favor.": "sv-taxi-41",
    "Leve-me para ao shopping, por favor.": "sv-taxi-42",
    "Leve-me ao hospital, por favor.": "sv-taxi-43",
    "Leve-me para a biblioteca, por favor.": "sv-taxi-44",
    "Leve-me para o cinema, por favor.": "sv-taxi-45",
    "Leve-me para o teatro, por favor.": "sv-taxi-46",
    "Leve-me até à estação de trem, por favor.": "sv-taxi-47",
    "Leve-me até o aeroporto, por favor.": "sv-taxi-48",
    "Leve-me para a igreja, por favor.": "sv-taxi-49",
    "Leve-me para o parque, por favor.": "sv-taxi-50",
    "Leve-me para a ponte, por favor.": "sv-taxi-51",
    "Leve-me para o porto, por favor.": "sv-taxi-52",
    "Leve-me para a padaria, por favor.": "sv-taxi-53",
    "Leve-me para a sorveteria, por favor.": "sv-taxi-54",
    "Leve-me para a banca de jornal, por favor.": "sv-taxi-55",
    "Quanto custa ir ao centro?": "sv-taxi-56",
    "Quanto custa ir até a estação?": "sv-taxi-57",
    "Quanto custa para ir ao aeroporto?": "sv-taxi-58",
    "Quanto custa ir ao porto?": "sv-taxi-59",
    "Quanto custa ir para um hotel?": "sv-taxi-60",
    "Quanto custa ir ao hospital?": "sv-taxi-61",
    "Quanto custa ir à praia?": "sv-taxi-62",
    "Quanto custa ir ao mercado?": "sv-taxi-63",
    "Quanto custa ir ao museu?": "sv-taxi-64",
    "Quanto custa ir à praça?": "sv-taxi-65",
    "Quanto custa ir à estação central?": "sv-taxi-66",
    "Quanto custa ir ao hotel?": "sv-taxi-67",
    "Quanto tempo leva para chegar ao centro?": "sv-taxi-68",
    "Quanto tempo leva até a estação?": "sv-taxi-69",
    "Quanto tempo leva para chegar ao aeroporto?": "sv-taxi-70",
    "Quanto tempo leva para o porto?": "sv-taxi-71",
    "Quanto tempo leva para chegar ao hotel?": "sv-taxi-72",
    "Quanto tempo leva para chegar ao hospital?": "sv-taxi-73",
    "Quanto tempo leva para chegar ao mercado?": "sv-taxi-75",
    "Quanto tempo leva o museu?": "sv-taxi-76",
    "Quanto tempo leva para chegar à praça?": "sv-taxi-77",
    "Você pode esperar por mim um momento?": "sv-taxi-78",
    "Você pode esperar cinco minutos por mim?": "sv-taxi-79",
    "Você pode esperar dez minutos por mim?": "sv-taxi-80",
    "Você pode esperar por mim aqui?": "sv-taxi-81",
    "Você pode me esperar na parada?": "sv-taxi-82",
    "Você pode me esperar na entrada?": "sv-taxi-83",
    "Você pode me esperar no semáforo?": "sv-taxi-84",
    "Você pode esperar ao meu lado?": "sv-taxi-85",
    "Você pode me esperar na praça?": "sv-taxi-86",
    "Você pode me esperar no bar?": "sv-taxi-87",
    "Eu gostaria de ir ao centro.": "sv-taxi-88",
    "Eu gostaria de ir para a estação.": "sv-taxi-89",
    "Eu gostaria de ir para o aeroporto.": "sv-taxi-90",
    "Eu gostaria de ir ao porto.": "sv-taxi-91",
    "Eu gostaria de ir para o hotel.": "sv-taxi-92",
    "Eu gostaria de ir para o hospital.": "sv-taxi-93",
    "Eu gostaria de ir à praia.": "sv-taxi-94",
    "Eu gostaria de ir ao mercado.": "sv-taxi-95",
    "Eu gostaria de ir ao museu.": "sv-taxi-96",
    "Eu gostaria de ir para a estação central.": "sv-taxi-97",
    "Somos dois.": "sv-taxi-98",
    "Somos três.": "sv-taxi-99",
    "Somos 4.": "sv-taxi-100",
    "Eu gostaria de um café, por favor.": "sv-cafe-50",
    "Eu gostaria de um capuccino, por favor.": "sv-cafe-51",
    "Gostaria de um pouco de chá, por favor.": "sv-cafe-52",
    "Eu gostaria de um chocolate quente, por favor.": "sv-cafe-53",
    "Eu gostaria de um pequeno café, por favor.": "sv-cafe-55",
    "Eu gostaria de um café correto, por favor.": "sv-cafe-56",
    "Eu gostaria de um pouco de suco de laranja, por favor.": "sv-cafe-57",
    "Eu gostaria de um croissant vazio, por favor.": "sv-cafe-58",
    "Eu gostaria de um croissant de creme, por favor.": "sv-cafe-59",
    "Eu gostaria de um sanduíche, por favor.": "sv-cafe-60",
    "Eu gostaria de um croissant, por favor.": "sv-cafe-61",
    "Quero um cappuccino, obrigado.": "sv-cafe-62",
    "Vou tomar um café, obrigado.": "sv-cafe-63",
    "Quero um cappuccino e um croissant, obrigado.": "sv-cafe-64",
    "Quero um chá de limão, obrigado.": "sv-cafe-65",
    "Vou tomar um copo de água, obrigado.": "sv-cafe-66",
    "Quero um suco de fruta, obrigado.": "sv-cafe-67",
    "Quero um sorvete, obrigado.": "sv-cafe-68",
    "Quero uma pizza, obrigado.": "sv-cafe-69",
    "Quero uma fatia de bolo, obrigado.": "sv-cafe-70",
    "Quero um sanduíche, obrigado.": "sv-cafe-71",
    "Você tem leite sem lactose?": "sv-cafe-72",
    "Você descafeinou?": "sv-cafe-73",
    "Você tem chá verde?": "sv-cafe-74",
    "Você tem biscoitos sem glúten?": "sv-cafe-75",
    "Você tem um brioche vegano?": "sv-cafe-76",
    "Você tem sobremesa?": "sv-cafe-77",
    "Você tem um café de cevada?": "sv-cafe-78",
    "Você tem um croissant?": "sv-cafe-79",
    "Você tem suco?": "sv-cafe-80",
    "A que horas você fecha amanhã?": "sv-cafe-81",
    "A que horas você fecha depois de amanhã?": "sv-cafe-82",
    "A que horas você fecha hoje?": "sv-cafe-83",
    "A que horas você fecha esta noite?": "sv-cafe-84",
    "A que horas você fecha na segunda-feira?": "sv-cafe-85",
    "A que horas você fecha na terça-feira?": "sv-cafe-86",
    "A que horas você fecha na quarta-feira?": "sv-cafe-87",
    "A que horas você fecha na quinta-feira?": "sv-cafe-88",
    "A que horas você fecha na sexta-feira?": "sv-cafe-89",
    "A que horas você fecha no sábado?": "sv-cafe-90",
    "A que horas você fecha no domingo?": "sv-cafe-91",
    "Posso tomar um copo de água?": "sv-cafe-92",
    "Posso tomar uma colher de chá?": "sv-cafe-93",
    "Posso tomar um pouco de leite?": "sv-cafe-94",
    "Posso comer açúcar?": "sv-cafe-95",
    "Posso pegar um prato?": "sv-cafe-96",
    "Posso pegar um saquinho de chá?": "sv-cafe-97",
    "Posso pegar um pouco de gelo?": "sv-cafe-98",
    "Posso comer canela?": "sv-cafe-99",
    "Posso ter uma tampa?": "sv-cafe-100",
    "É doce?": "sv-cafe-101",
    "É amargo?": "sv-cafe-102",
    "Está muito quente?": "sv-cafe-103",
    "Está frio?": "sv-cafe-104",
    "É descafeinado?": "sv-cafe-105",
    "É sem açúcar?": "sv-cafe-106",
    "É caseiro?": "sv-cafe-107",
    "Ele é vegetariano?": "sv-cafe-108",
    "É sem glúten?": "sv-cafe-109",
    "Está fresco?": "sv-cafe-110",
    "Você pode me trazer um café, por favor?": "sv-cafe-111",
    "Você pode me trazer um cappuccino, por favor?": "sv-cafe-112",
    "Você pode me trazer a conta, por favor?": "sv-cafe-113",
    "Você pode me trazer um segundo café, por favor?": "sv-cafe-114",
    "Você pode me trazer um pouco de água, por favor?": "sv-cafe-115",
    "Você pode me trazer a sobremesa, por favor?": "sv-cafe-116",
    "Você pode me trazer um guardanapo, por favor?": "sv-cafe-117",
    "Você poderia me trazer uma colher de chá, por favor?": "sv-cafe-118",
    "Você pode me trazer um pouco de açúcar, por favor?": "sv-cafe-119",
    "Você pode me trazer o jornal, por favor?": "sv-cafe-120",
    "Eu gostaria de pagar em dinheiro.": "sv-cafe-121",
    "Gostaria de pagar com cartão.": "sv-cafe-122",
    "Gostaria de pagar com cartão de débito.": "sv-cafe-123",
    "Gostaria de pagar separadamente.": "sv-cafe-124",
    "Gostaria de pagar junto.": "sv-cafe-125",
    "Gostaria de pagar no caixa.": "sv-cafe-126",
    "Eu gostaria de pagar na mesa.": "sv-cafe-127",
    "Eu gostaria de pagar por telefone.": "sv-cafe-128",
    "Posso sentar aqui?": "sv-cafe-129",
    "Posso sentar aí?": "sv-cafe-130",
    "Posso sentar no balcão?": "sv-cafe-131",
    "Posso sentar à mesa?": "sv-cafe-132",
    "Posso me sentar lá fora?": "sv-cafe-133",
    "Quanto custa o pão?": "sv-shopping-60",
    "Quanto custa a massa?": "sv-shopping-61",
    "Quanto custa o leite?": "sv-shopping-62",
    "Quanto custa o vinho?": "sv-shopping-63",
    "Quanto custa a carne?": "sv-shopping-64",
    "Quanto custa o peixe?": "sv-shopping-65",
    "Quanto custa a fruta?": "sv-shopping-66",
    "Quanto custam os vegetais?": "sv-shopping-67",
    "Quanto custa o queijo?": "sv-shopping-68",
    "Quanto custa o presunto?": "sv-shopping-69",
    "Quanto custam os ovos?": "sv-shopping-70",
    "Quanto custa o açúcar?": "sv-shopping-71",
    "Quanto custa o café?": "sv-shopping-72",
    "Quanto custa o sal?": "sv-shopping-73",
    "Quanto custa o petróleo?": "sv-shopping-74",
    "Quanto custa a água?": "sv-shopping-75",
    "Quanto custa a cerveja?": "sv-shopping-76",
    "Quanto custa o pão integral?": "sv-shopping-77",
    "Quanto custam os tomates?": "sv-shopping-78",
    "Quanto custam as maçãs?": "sv-shopping-79",
    "Quanto custam as bananas?": "sv-shopping-80",
    "Quanto custam as batatas?": "sv-shopping-81",
    "Quanto custa a mussarela?": "sv-shopping-82",
    "Quanto custa o arroz?": "sv-shopping-83",
    "Quanto custam os biscoitos?": "sv-shopping-84",
    "Quanto custa o sorvete?": "sv-shopping-85",
    "Quanto custa o suco?": "sv-shopping-86",
    "Quanto custa a farinha?": "sv-shopping-87",
    "Quanto custa o atum?": "sv-shopping-88",
    "Quanto custa a geléia?": "sv-shopping-89",
    "Você tem macarrão?": "sv-shopping-90",
    "Você tem leite?": "sv-shopping-91",
    "Você tem vinho?": "sv-shopping-92",
    "Você tem carne?": "sv-shopping-93",
    "Você tem peixe?": "sv-shopping-94",
    "Você tem fruta?": "sv-shopping-95",
    "Você tem vegetais?": "sv-shopping-96",
    "Você tem queijo?": "sv-shopping-97",
    "Você tem presunto?": "sv-shopping-98",
    "Você tem ovos?": "sv-shopping-99",
    "Você tem açúcar?": "sv-shopping-100",
    "Você tem café?": "sv-shopping-101",
    "Você tem sal?": "sv-shopping-102",
    "Você tem óleo?": "sv-shopping-103",
    "Você tem água?": "sv-shopping-104",
    "Você tem cerveja?": "sv-shopping-105",
    "Você tem pão integral?": "sv-shopping-106",
    "Você tem tomates?": "sv-shopping-107",
    "Você tem maçãs?": "sv-shopping-108",
    "Você tem bananas?": "sv-shopping-109",
    "Você tem batatas?": "sv-shopping-110",
    "Você tem mussarela?": "sv-shopping-111",
    "Você tem arroz?": "sv-shopping-112",
    "Você tem biscoitos?": "sv-shopping-113",
    "Você tem sorvete?": "sv-shopping-114",
    "Você tem farinha?": "sv-shopping-115",
    "Você tem atum?": "sv-shopping-116",
    "Você tem geléia?": "sv-shopping-117",
    "Eu gostaria de macarrão.": "sv-shopping-118",
    "Eu gostaria de leite.": "sv-shopping-119",
    "Eu gostaria de vinho.": "sv-shopping-120",
    "Eu gostaria de carne.": "sv-shopping-121",
    "Eu gostaria de peixe.": "sv-shopping-122",
    "Eu gostaria de frutas.": "sv-shopping-123",
    "Eu gostaria de vegetais.": "sv-shopping-124",
    "Eu gostaria de queijo.": "sv-shopping-125",
    "Eu gostaria de presunto.": "sv-shopping-126",
    "Eu gostaria de ovos.": "sv-shopping-127",
    "Eu gostaria de açúcar.": "sv-shopping-128",
    "Eu gostaria de café.": "sv-shopping-129",
    "Eu gostaria de óleo.": "sv-shopping-130",
    "Eu gostaria de água.": "sv-shopping-131",
    "Eu gostaria de cerveja.": "sv-shopping-132",
    "Eu gostaria de pão integral.": "sv-shopping-133",
    "Eu gostaria de tomates.": "sv-shopping-134",
    "Eu gostaria de maçãs.": "sv-shopping-135",
    "Eu gostaria de bananas.": "sv-shopping-136",
    "Eu gostaria de batatas.": "sv-shopping-137",
    "Eu gostaria de mussarela.": "sv-shopping-138",
    "Eu gostaria de arroz.": "sv-shopping-139",
    "Eu gostaria de biscoitos.": "sv-shopping-140",
    "Eu gostaria de sorvete.": "sv-shopping-141",
    "Eu gostaria de suco.": "sv-shopping-142",
    "Eu gostaria de farinha.": "sv-shopping-143",
    "Eu gostaria de atum.": "sv-shopping-144",
    "Eu gostaria de geléia.": "sv-shopping-145",
    "Estou procurando uma camisa.": "sv-shopping-146",
    "Estou procurando uma camiseta.": "sv-shopping-147",
    "Estou à procura de um suéter.": "sv-shopping-148",
    "Estou procurando uma jaqueta.": "sv-shopping-149",
    "Estou a procura de um casaco.": "sv-shopping-150",
    "Estou procurando um vestido.": "sv-shopping-151",
    "Estou procurando uma saia.": "sv-shopping-152",
    "Estou procurando um par de calças.": "sv-shopping-153",
    "Estou procurando um par de sapatos.": "sv-shopping-154",
    "Estou procurando um par de botas.": "sv-shopping-155",
    "Estou procurando uma gravata.": "sv-shopping-156",
    "Estou procurando um lenço.": "sv-shopping-157",
    "Estou com dor de garganta.": "sv-hospital-46",
    "Estou com dor nas costas.": "sv-hospital-47",
    "Estou com tosse.": "sv-hospital-48",
    "Eu tenho uma alergia.": "sv-hospital-49",
    "Estou com muita dor.": "sv-hospital-50",
    "Estou resfriado.": "sv-hospital-51",
    "Sofro de gripe.": "sv-hospital-52",
    "Estou vomitando.": "sv-hospital-53",
    "Estou tonto.": "sv-hospital-54",
    "Tenho uma coceira.": "sv-hospital-55",
    "Minha cabeça dói.": "sv-hospital-56",
    "Minha garganta dói.": "sv-hospital-57",
    "Meu estômago dói.": "sv-hospital-58",
    "Minhas costas doem.": "sv-hospital-59",
    "Meu braço dói.": "sv-hospital-60",
    "Minha perna dói.": "sv-hospital-61",
    "Meu pé dói.": "sv-hospital-62",
    "Minha mão dói.": "sv-hospital-63",
    "Meu dente dói.": "sv-hospital-64",
    "Meu ouvido dói.": "sv-hospital-65",
    "Meu nariz dói.": "sv-hospital-66",
    "Meu olho dói.": "sv-hospital-67",
    "Meu peito dói.": "sv-hospital-68",
    "Meu joelho dói.": "sv-hospital-69",
    "Meu ombro dói.": "sv-hospital-70",
    "Meu pescoço dói.": "sv-hospital-71",
    "Minha pele dói.": "sv-hospital-72",
    "Meu lado dói.": "sv-hospital-73",
    "Meu pulso dói.": "sv-hospital-74",
    "Estou com uma dor na cabeça.": "sv-hospital-75",
    "Estou com uma dor na garganta.": "sv-hospital-76",
    "Estou com dores no estômago.": "sv-hospital-77",
    "Estou com dores no peito.": "sv-hospital-78",
    "Estou com dores no braço.": "sv-hospital-79",
    "Estou com dor na perna.": "sv-hospital-80",
    "Estou com dor no pé.": "sv-hospital-81",
    "Estou com dor na mão.": "sv-hospital-82",
    "Estou com dor de dente.": "sv-hospital-83",
    "Estou com dor no joelho.": "sv-hospital-84",
    "Estou com dor no ombro.": "sv-hospital-85",
    "Eu sou alérgico à penicilina.": "sv-hospital-86",
    "Sou alérgico a aspirina.": "sv-hospital-87",
    "Sou alérgico ao glúten.": "sv-hospital-88",
    "Sou alérgico a leite.": "sv-hospital-89",
    "Sou alérgico a ovos.": "sv-hospital-90",
    "Sou alérgico a nozes.": "sv-hospital-91",
    "Sou alérgico a soja.": "sv-hospital-92",
    "Sou alérgico a peixe.": "sv-hospital-93",
    "Sou alérgico a lactose.": "sv-hospital-94",
    "Sou alérgico ao pólen.": "sv-hospital-95",
    "Sou alérgico a ácaros.": "sv-hospital-96",
    "Eu preciso de uma enfermeira.": "sv-hospital-97",
    "Preciso de uma farmácia.": "sv-hospital-98",
    "Preciso de um intérprete.": "sv-hospital-99",
    "Eu preciso de um remédio.": "sv-hospital-100",
    "Eu preciso de um analgésico.": "sv-hospital-101",
    "Eu preciso de uma visita.": "sv-hospital-102",
    "Eu preciso de uma cama.": "sv-hospital-103",
    "Eu tenho que tomar um remédio.": "sv-hospital-104",
    "Tenho que tomar um antibiótico.": "sv-hospital-105",
    "Tenho que tomar um analgésico.": "sv-hospital-106",
    "Preciso pegar um pouco de xarope.": "sv-hospital-107",
    "Tenho que tomar alguns comprimidos.": "sv-hospital-108",
    "Preciso de uma pomada.": "sv-hospital-109",
    "Tenho que tomar um colírio.": "sv-hospital-110",
    "Tenho que tomar algumas gotas.": "sv-hospital-111",
    "Tenho que tomar uma vitamina.": "sv-hospital-112",
    "Tenho que tomar uma injeção.": "sv-hospital-113",
    "Onde posso comprar remédios?": "sv-hospital-114",
    "Onde posso comprar um analgésico?": "sv-hospital-115",
    "Onde posso comprar xarope?": "sv-hospital-116",
    "Onde posso comprar pomada?": "sv-hospital-117",
    "Onde posso comprar comprimidos?": "sv-hospital-118",
    "Onde posso comprar um termômetro?": "sv-hospital-119",
    "Onde posso comprar um curativo?": "sv-hospital-120",
    "Onde posso comprar um patch?": "sv-hospital-121",
    "Onde posso comprar desinfetante?": "sv-hospital-122",
    "Onde posso comprar um creme?": "sv-hospital-123",
    "Eu sou diabético.": "sv-hospital-124",
    "Estou sendo tratado pelo meu coração.": "sv-hospital-125",
    "Sou alérgico.": "sv-hospital-126",
    "Eu sou vegano.": "sv-hospital-127",
    "Eu sou celíaco.": "sv-hospital-128",
    "Eu sou intolerante à lactose.": "sv-hospital-129",
    "Sou hipertenso.": "sv-hospital-130",
    "Eu sou asma.": "sv-hospital-131",
    "Há quanto tempo você sente essa dor? Estou com isso há dois dias.": "sv-hospital-132",
    "Há quanto tempo você sente essa dor? Estou com isso há três dias.": "sv-hospital-133",
    "Há quanto tempo você sente essa dor? Estou com isso há uma semana.": "sv-hospital-134",
    "Ligue para o pronto-socorro!": "sv-emergency-40",
    "Por favor, chame um médico!": "sv-emergency-41",
    "Ligue para o serviço médico de emergência!": "sv-emergency-42",
    "Ligue para 190!": "sv-emergency-43",
    "Eu preciso de ajuda!": "sv-emergency-44",
    "Eu preciso de um médico!": "sv-emergency-45",
    "Preciso de uma ambulância!": "sv-emergency-46",
    "Preciso de um intérprete!": "sv-emergency-47",
    "Preciso de um advogado!": "sv-emergency-48",
    "Eu preciso da polícia!": "sv-emergency-49",
    "Eu preciso de um carro!": "sv-emergency-50",
    "Tiraram a minha carteira!": "sv-emergency-51",
    "Eles roubaram minha bolsa!": "sv-emergency-52",
    "Eles roubaram meu telefone!": "sv-emergency-53",
    "Eles roubaram meu passaporte!": "sv-emergency-54",
    "Eles roubaram minha mala!": "sv-emergency-55",
    "Eles roubaram meus documentos!": "sv-emergency-56",
    "Eles roubaram minha bicicleta!": "sv-emergency-57",
    "Eles roubaram meu carro!": "sv-emergency-58",
    "Eles roubaram meu computador!": "sv-emergency-59",
    "Eles roubaram meu dinheiro!": "sv-emergency-60",
    "Eles roubaram meu cartão de crédito!": "sv-emergency-61",
    "Eles roubaram minha mochila!": "sv-emergency-62",
    "Perdi o meu passaporte!": "sv-emergency-63",
    "Perdi a minha carteira!": "sv-emergency-64",
    "Perdi meu telefone!": "sv-emergency-65",
    "Perdi minha bolsa!": "sv-emergency-66",
    "Perdi a chave do meu quarto!": "sv-emergency-67",
    "Perdi meus documentos!": "sv-emergency-68",
    "Perdi a minha passagem!": "sv-emergency-69",
    "Perdi meu cartão de crédito!": "sv-emergency-70",
    "Perdi os meus óculos!": "sv-emergency-71",
    "Perdi meu guarda-chuva!": "sv-emergency-72",
    "Ajuda! Fogo!": "sv-emergency-73",
    "Ajuda! para o ladrão!": "sv-emergency-74",
    "Ajuda! Eu me sinto mal!": "sv-emergency-75",
    "Ajuda! há um acidente!": "sv-emergency-76",
    "Ajuda! uma pessoa está ferida!": "sv-emergency-77",
    "Ajuda! Eu não consigo respirar!": "sv-emergency-78",
    "Ajuda! Coração!": "sv-emergency-79",
    "Ajuda! temer!": "sv-emergency-80",
    "Onde fica o pronto-socorro?": "sv-emergency-81",
    "Onde está a polícia?": "sv-emergency-82",
    "Onde fica a farmácia de plantão?": "sv-emergency-83",
    "Onde fica a embaixada?": "sv-emergency-84",
    "Onde está um médico?": "sv-emergency-85",
    "Preciso de um intérprete de português.": "sv-emergency-86",
    "Preciso de um intérprete de inglês.": "sv-emergency-87",
    "Preciso de um intérprete de francês.": "sv-emergency-88",
    "Preciso de um intérprete de espanhol.": "sv-emergency-89",
    "Preciso de um intérprete de alemão.": "sv-emergency-90",
    "Preciso de um intérprete coreano.": "sv-emergency-91",
    "Preciso de um intérprete de japonês.": "sv-emergency-92",
    "Preciso de um intérprete chinês.": "sv-emergency-93",
    "Preciso de um intérprete de árabe.": "sv-emergency-94",
    "Preciso de um intérprete de russo.": "sv-emergency-95",
    "Meu nome é Parque.": "sv-emergency-96",
    "Meu nome é Kim.": "sv-emergency-97",
    "Meu nome é Lee.": "sv-emergency-98",
    "Meu nome é Wang.": "sv-emergency-99",
    "Meu nome é Smith.": "sv-emergency-100",
    "Meu nome é Rossi.": "sv-emergency-101",
    "Meu nome é Bianchi.": "sv-emergency-102",
    "Meu nome é Muller.": "sv-emergency-103",
    "Meu nome é Martinho.": "sv-emergency-104",
    "Meu nome é Silva.": "sv-emergency-105",
    "Sou turista.": "sv-emergency-106",
    "Estou viajando sozinho.": "sv-emergency-107",
    "Estou viajando com minha família.": "sv-emergency-108",
    "Eu sou um cidadão estrangeiro.": "sv-emergency-109",
    "Estou perdido.": "sv-emergency-110",
    "Estou preso no hotel.": "sv-emergency-111",
    "Estou a pé.": "sv-emergency-112",
    "Estou sem documentos.": "sv-emergency-113",
    "Perdi contato com minha esposa.": "sv-emergency-114",
    "Onde está o ônibus?": "sv-transport-26",
    "Onde está o trem?": "sv-transport-27",
    "Onde fica o bonde?": "sv-transport-28",
    "Onde está o táxi?": "sv-transport-29",
    "Onde está o avião?": "sv-transport-30",
    "Onde está o navio?": "sv-transport-31",
    "Onde fica a balsa?": "sv-transport-32",
    "Onde está a bicicleta?": "sv-transport-33",
    "Onde está a scooter?": "sv-transport-34",
    "Onde está o carro?": "sv-transport-35",
    "Onde está o voo?": "sv-transport-36",
    "Onde está a passagem de trem?": "sv-transport-37",
    "Onde fica a pista?": "sv-transport-38",
    "Onde fica a parada?": "sv-transport-39",
    "Onde fica o trem regional?": "sv-transport-40",
    "Onde fica o balsa?": "sv-transport-41",
    "Onde fica o posto de gasolina?": "sv-transport-42",
    "Onde fica a rodovia?": "sv-transport-43",
    "Onde está o pedágio?": "sv-transport-44",
    "Onde está a carta de condução?": "sv-transport-45",
    "Onde está o cartão de embarque?": "sv-transport-46",
    "Onde está a bagagem?": "sv-transport-47",
    "Onde é o lugar?": "sv-transport-48",
    "Onde está o atraso?": "sv-transport-49",
    "Onde está a coincidência?": "sv-transport-50",
    "Quanto custa o ônibus?": "sv-transport-51",
    "Quanto custa o trem?": "sv-transport-52",
    "Quanto custa o metrô?": "sv-transport-53",
    "Quanto custa o bonde?": "sv-transport-54",
    "Quanto custa o táxi?": "sv-transport-55",
    "Quanto custa o avião?": "sv-transport-56",
    "Quanto custa o navio?": "sv-transport-57",
    "Quanto custa a balsa?": "sv-transport-58",
    "Quanto custa a bicicleta?": "sv-transport-59",
    "Quanto custa a scooter?": "sv-transport-60",
    "Quanto custa o carro?": "sv-transport-61",
    "Quanto custa o voo?": "sv-transport-62",
    "Quanto custa a passagem de trem?": "sv-transport-63",
    "Quanto custa a pista?": "sv-transport-64",
    "Quanto custa a parada?": "sv-transport-65",
    "Quanto custa o correio?": "sv-transport-66",
    "Quanto custa o trem regional?": "sv-transport-67",
    "Quanto custa o balsa?": "sv-transport-68",
    "Quanto custa o posto de gasolina?": "sv-transport-69",
    "Quanto custa o estacionamento?": "sv-transport-70",
    "Quanto custa a rodovia?": "sv-transport-71",
    "Quanto é o pedágio?": "sv-transport-72",
    "Quanto custa a licença?": "sv-transport-73",
    "Quanto custa o cartão de embarque?": "sv-transport-74",
    "Quanto custa a bagagem?": "sv-transport-75",
    "Quanto custa o local?": "sv-transport-76",
    "Quanto custa o atraso?": "sv-transport-77",
    "Quanto custa a conexão?": "sv-transport-78",
    "A que horas o ônibus sai?": "sv-transport-79",
    "A que horas o trem sai?": "sv-transport-80",
    "A que horas sai o metrô?": "sv-transport-81",
    "A que horas sai o bonde?": "sv-transport-82",
    "A que horas sai o táxi?": "sv-transport-83",
    "A que horas sai o avião?": "sv-transport-84",
    "A que horas sai o navio?": "sv-transport-85",
    "A que horas sai a balsa?": "sv-transport-86",
    "A que horas sai a bicicleta?": "sv-transport-87",
    "A que horas sai a scooter?": "sv-transport-88",
    "A que horas o carro sai?": "sv-transport-89",
    "A que horas o voo sai?": "sv-transport-90",
    "A que horas sai o bilhete de trem?": "sv-transport-91",
    "A que horas sai a plataforma?": "sv-transport-92",
    "A que horas sai a parada?": "sv-transport-93",
    "A que horas sai o trem regional?": "sv-transport-94",
    "A que horas sai o balsa?": "sv-transport-95",
    "A que horas sai o trem para Rio de Janeiro?": "sv-transport-96",
    "Eu não estou seguro.": "pt-b-151-ex1",
    "Hoje eu não estou seguro.": "pt-b-151-ex2",
    "Com licença, tem a padaria aqui perto?": "pt-t-158-ex1",
    "Ouça, com licença, tem a padaria aqui perto?": "pt-t-158-ex2",
    "Vou ligar para você para anexar os documentos.": "pt-p-145-ex1",
    "Bom dia, vou ligar para você para anexar os documentos.": "pt-p-145-ex2",
    "Eu não estou lento.": "pt-b-152-ex1",
    "Hoje eu não estou lento.": "pt-b-152-ex2",
    "Com licença, tem a sorveteria aqui perto?": "pt-t-159-ex1",
    "Ouça, com licença, tem a sorveteria aqui perto?": "pt-t-159-ex2",
    "Vou ligar para você para marcar uma reunião.": "pt-p-146-ex1",
    "Bom dia, vou ligar para você para marcar uma reunião.": "pt-p-146-ex2",
    "Eu não estou rápido.": "pt-b-153-ex1",
    "Hoje eu não estou rápido.": "pt-b-153-ex2",
    "Com licença, tem a banca de jornal aqui perto?": "pt-t-160-ex1",
    "Ouça, com licença, tem a banca de jornal aqui perto?": "pt-t-160-ex2",
    "Vou ligar para você para organizar a viagem.": "pt-p-147-ex1",
    "Bom dia, vou ligar para você para organizar a viagem.": "pt-p-147-ex2",
    "Eu não estou forte.": "pt-b-154-ex1",
    "Hoje eu não estou forte.": "pt-b-154-ex2",
    "Você pode me dizer onde fica o banheiro?": "pt-t-161-ex1",
    "Ouça, você pode me dizer onde fica o banheiro?": "pt-t-161-ex2",
    "Vou ligar para você para verificar disponibilidade.": "pt-p-148-ex1",
    "Bom dia, vou ligar para você para verificar disponibilidade.": "pt-p-148-ex2",
    "Eu não estou fraco.": "pt-b-155-ex1",
    "Hoje eu não estou fraco.": "pt-b-155-ex2",
    "Você pode me dizer onde fica a estação?": "pt-t-162-ex1",
    "Ouça, você pode me dizer onde fica a estação?": "pt-t-162-ex2",
    "Vou ligar para você para obter um reembolso.": "pt-p-149-ex1",
    "Bom dia, vou ligar para você para obter um reembolso.": "pt-p-149-ex2",
    "Eu não estou limpo.": "pt-b-156-ex1",
    "Hoje eu não estou limpo.": "pt-b-156-ex2",
    "Você pode me dizer onde fica o museu?": "pt-t-163-ex1",
    "Ouça, você pode me dizer onde fica o museu?": "pt-t-163-ex2",
    "Vou ligar para você para ter um orçamento.": "pt-p-150-ex1",
    "Bom dia, vou ligar para você para ter um orçamento.": "pt-p-150-ex2",
    "Eu não estou sujo.": "pt-b-157-ex1",
    "Hoje eu não estou sujo.": "pt-b-157-ex2",
    "Você pode me dizer onde fica a farmácia?": "pt-t-164-ex1",
    "Ouça, você pode me dizer onde fica a farmácia?": "pt-t-164-ex2",
    "Vou ligar para você para esclarecer um pedido.": "pt-p-151-ex1",
    "Bom dia, vou ligar para você para esclarecer um pedido.": "pt-p-151-ex2",
    "Eu não estou quente.": "pt-b-158-ex1",
    "Hoje eu não estou quente.": "pt-b-158-ex2",
    "Você pode me dizer onde fica o supermercado?": "pt-t-165-ex1",
    "Ouça, você pode me dizer onde fica o supermercado?": "pt-t-165-ex2",
    "Vou ligar para você para confirmar o pedido.": "pt-p-152-ex1",
    "Bom dia, vou ligar para você para confirmar o pedido.": "pt-p-152-ex2",
    "Eu não estou frio.": "pt-b-159-ex1",
    "Hoje eu não estou frio.": "pt-b-159-ex2",
    "Você pode me dizer onde fica o banco?": "pt-t-166-ex1",
    "Ouça, você pode me dizer onde fica o banco?": "pt-t-166-ex2",
    "Vou ligar para você para verificar o status do pedido.": "pt-p-153-ex1",
    "Bom dia, vou ligar para você para verificar o status do pedido.": "pt-p-153-ex2",
    "Eu não estou calmo.": "pt-b-160-ex1",
    "Hoje eu não estou calmo.": "pt-b-160-ex2",
    "Você pode me dizer onde fica o correio?": "pt-t-167-ex1",
    "Ouça, você pode me dizer onde fica o correio?": "pt-t-167-ex2",
    "Vou ligar para você para deixar uma mensagem.": "pt-p-154-ex1",
    "Bom dia, vou ligar para você para deixar uma mensagem.": "pt-p-154-ex2",
    "Você está cansado?": "pt-b-161-ex1",
    "Hoje você está cansado?": "pt-b-161-ex2",
    "Você pode me dizer onde fica o bar?": "pt-t-168-ex1",
    "Ouça, você pode me dizer onde fica o bar?": "pt-t-168-ex2",
    "Vou ligar para você para agendar uma entrevista.": "pt-p-155-ex1",
    "Bom dia, vou ligar para você para agendar uma entrevista.": "pt-p-155-ex2",
    "Você está feliz?": "pt-b-162-ex1",
    "Hoje você está feliz?": "pt-b-162-ex2",
    "Você pode me dizer onde fica o restaurante?": "pt-t-169-ex1",
    "Ouça, você pode me dizer onde fica o restaurante?": "pt-t-169-ex2",
    "Vou ligar para você para mudar a data.": "pt-p-156-ex1",
    "Bom dia, vou ligar para você para mudar a data.": "pt-p-156-ex2",
    "Você está pronto?": "pt-b-163-ex1",
    "Hoje você está pronto?": "pt-b-163-ex2",
    "Você pode me dizer onde fica o hotel?": "pt-t-170-ex1",
    "Ouça, você pode me dizer onde fica o hotel?": "pt-t-170-ex2",
    "Vou ligar para você para iniciar uma colaboração.": "pt-p-157-ex1",
    "Bom dia, vou ligar para você para iniciar uma colaboração.": "pt-p-157-ex2",
    "Você está contente?": "pt-b-164-ex1",
    "Hoje você está contente?": "pt-b-164-ex2",
    "Você pode me dizer onde fica o ponto de ônibus?": "pt-t-171-ex1",
    "Ouça, você pode me dizer onde fica o ponto de ônibus?": "pt-t-171-ex2",
    "Vou ligar para você para marcar uma consulta.": "pt-p-158-ex1",
    "Bom dia, vou ligar para você para marcar uma consulta.": "pt-p-158-ex2",
    "Você está ocupado?": "pt-b-165-ex1",
    "Hoje você está ocupado?": "pt-b-165-ex2",
    "Você pode me dizer onde fica o estacionamento?": "pt-t-172-ex1",
    "Ouça, você pode me dizer onde fica o estacionamento?": "pt-t-172-ex2",
    "Vou ligar para você para pagar o sinal.": "pt-p-159-ex1",
    "Bom dia, vou ligar para você para pagar o sinal.": "pt-p-159-ex2",
    "Você está grátis?": "pt-b-166-ex1",
    "Hoje você está grátis?": "pt-b-166-ex2",
    "Você pode me dizer onde fica a praça?": "pt-t-173-ex1",
    "Ouça, você pode me dizer onde fica a praça?": "pt-t-173-ex2",
    "Vou ligar para você para receber uma cotação.": "pt-p-160-ex1",
    "Bom dia, vou ligar para você para receber uma cotação.": "pt-p-160-ex2",
    "Você está simpático?": "pt-b-167-ex1",
    "Hoje você está simpático?": "pt-b-167-ex2",
    "Você pode me dizer onde fica a catedral?": "pt-t-174-ex1",
    "Ouça, você pode me dizer onde fica a catedral?": "pt-t-174-ex2",
    "Gostaria de confirmar o compromisso.": "pt-p-161-ex1",
    "Bom dia, gostaria de confirmar o compromisso.": "pt-p-161-ex2",
    "Você está gentil?": "pt-b-168-ex1",
    "Hoje você está gentil?": "pt-b-168-ex2",
    "Você pode me dizer onde fica o mercado?": "pt-t-175-ex1",
    "Ouça, você pode me dizer onde fica o mercado?": "pt-t-175-ex2",
    "Gostaria de organizar uma reunião.": "pt-p-163-ex1",
    "Bom dia, gostaria de organizar uma reunião.": "pt-p-163-ex2",
    "Você está ótimo?": "pt-b-169-ex1",
    "Hoje você está ótimo?": "pt-b-169-ex2",
    "Você pode me dizer onde fica a praia?": "pt-t-176-ex1",
    "Ouça, você pode me dizer onde fica a praia?": "pt-t-176-ex2",
    "Gostaria de agradecer pela disponibilidade.": "pt-p-164-ex1",
    "Bom dia, gostaria de agradecer pela disponibilidade.": "pt-p-164-ex2",
    "Você está gostoso?": "pt-b-170-ex1",
    "Hoje você está gostoso?": "pt-b-170-ex2",
    "Você pode me dizer onde fica o centro comercial?": "pt-t-177-ex1",
    "Ouça, você pode me dizer onde fica o centro comercial?": "pt-t-177-ex2",
    "Gostaria de enviar a fatura.": "pt-p-165-ex1",
    "Bom dia, gostaria de enviar a fatura.": "pt-p-165-ex2",
    "Você está grande?": "pt-b-171-ex1",
    "Hoje você está grande?": "pt-b-171-ex2",
    "Você pode me dizer onde fica o hospital?": "pt-t-178-ex1",
    "Ouça, você pode me dizer onde fica o hospital?": "pt-t-178-ex2",
    "Gostaria de verificar preços.": "pt-p-166-ex1",
    "Bom dia, gostaria de verificar preços.": "pt-p-166-ex2",
    "Você está pequeno?": "pt-b-172-ex1",
    "Hoje você está pequeno?": "pt-b-172-ex2",
    "Você pode me dizer onde fica a biblioteca?": "pt-t-179-ex1",
    "Ouça, você pode me dizer onde fica a biblioteca?": "pt-t-179-ex2",
    "Gostaria de modificar sua reserva.": "pt-p-168-ex1",
    "Bom dia, gostaria de modificar sua reserva.": "pt-p-168-ex2",
    "Você está novo?": "pt-b-173-ex1",
    "Hoje você está novo?": "pt-b-173-ex2",
    "Você pode me dizer onde fica o cinema?": "pt-t-180-ex1",
    "Ouça, você pode me dizer onde fica o cinema?": "pt-t-180-ex2",
    "Gostaria de solicitar um reembolso.": "pt-p-169-ex1",
    "Bom dia, gostaria de solicitar um reembolso.": "pt-p-169-ex2",
    "Você está velho?": "pt-b-174-ex1",
    "Hoje você está velho?": "pt-b-174-ex2",
    "Você pode me dizer onde fica o teatro?": "pt-t-181-ex1",
    "Ouça, você pode me dizer onde fica o teatro?": "pt-t-181-ex2",
    "Gostaria de enviar uma proposta.": "pt-p-170-ex1",
    "Bom dia, gostaria de enviar uma proposta.": "pt-p-170-ex2",
    "Você está lindo?": "pt-b-175-ex1",
    "Hoje você está lindo?": "pt-b-175-ex2",
    "Você pode me dizer onde fica a estação de trem?": "pt-t-182-ex1",
    "Ouça, você pode me dizer onde fica a estação de trem?": "pt-t-182-ex2",
    "Gostaria de discutir o contrato.": "pt-p-171-ex1",
    "Bom dia, gostaria de discutir o contrato.": "pt-p-171-ex2",
    "Você está querido?": "pt-b-176-ex1",
    "Hoje você está querido?": "pt-b-176-ex2",
    "Você pode me dizer onde fica o aeroporto?": "pt-t-183-ex1",
    "Ouça, você pode me dizer onde fica o aeroporto?": "pt-t-183-ex2",
    "Gostaria de confirmar entrega.": "pt-p-172-ex1",
    "Bom dia, gostaria de confirmar entrega.": "pt-p-172-ex2",
    "Você está fácil?": "pt-b-177-ex1",
    "Hoje você está fácil?": "pt-b-177-ex2",
    "Você pode me dizer onde fica a igreja?": "pt-t-184-ex1",
    "Ouça, você pode me dizer onde fica a igreja?": "pt-t-184-ex2",
    "Gostaria de cancelar o pedido.": "pt-p-173-ex1",
    "Bom dia, gostaria de cancelar o pedido.": "pt-p-173-ex2",
    "Você está difícil?": "pt-b-178-ex1",
    "Hoje você está difícil?": "pt-b-178-ex2",
    "Você pode me dizer onde fica o parque?": "pt-t-185-ex1",
    "Ouça, você pode me dizer onde fica o parque?": "pt-t-185-ex2",
    "Gostaria de mudar o prazo.": "pt-p-174-ex1",
    "Bom dia, gostaria de mudar o prazo.": "pt-p-174-ex2",
    "Você está importante?": "pt-b-179-ex1",
    "Hoje você está importante?": "pt-b-179-ex2",
    "Você pode me dizer onde fica a ponte?": "pt-t-186-ex1",
    "Ouça, você pode me dizer onde fica a ponte?": "pt-t-186-ex2",
    "Gostaria de anexar os documentos.": "pt-p-175-ex1",
    "Bom dia, gostaria de anexar os documentos.": "pt-p-175-ex2",
    "Você está possível?": "pt-b-180-ex1",
    "Hoje você está possível?": "pt-b-180-ex2",
    "Você pode me dizer onde fica o porto?": "pt-t-187-ex1",
    "Ouça, você pode me dizer onde fica o porto?": "pt-t-187-ex2",
    "Gostaria de marcar uma reunião.": "pt-p-176-ex1",
    "Bom dia, gostaria de marcar uma reunião.": "pt-p-176-ex2",
    "Você está seguro?": "pt-b-181-ex1",
    "Hoje você está seguro?": "pt-b-181-ex2",
    "Você pode me dizer onde fica a padaria?": "pt-t-188-ex1",
    "Ouça, você pode me dizer onde fica a padaria?": "pt-t-188-ex2",
    "Gostaria de organizar a viagem.": "pt-p-177-ex1",
    "Bom dia, gostaria de organizar a viagem.": "pt-p-177-ex2",
    "Você está lento?": "pt-b-182-ex1",
    "Hoje você está lento?": "pt-b-182-ex2",
    "Você pode me dizer onde fica a sorveteria?": "pt-t-189-ex1",
    "Ouça, você pode me dizer onde fica a sorveteria?": "pt-t-189-ex2",
    "Gostaria de verificar disponibilidade.": "pt-p-178-ex1",
    "Bom dia, gostaria de verificar disponibilidade.": "pt-p-178-ex2",
    "Você está rápido?": "pt-b-183-ex1",
    "Hoje você está rápido?": "pt-b-183-ex2",
    "Você pode me dizer onde fica a banca de jornal?": "pt-t-190-ex1",
    "Ouça, você pode me dizer onde fica a banca de jornal?": "pt-t-190-ex2",
    "Gostaria de obter um reembolso.": "pt-p-179-ex1",
    "Bom dia, gostaria de obter um reembolso.": "pt-p-179-ex2",
    "Você está forte?": "pt-b-184-ex1",
    "Hoje você está forte?": "pt-b-184-ex2",
    "A que horas abre o banheiro?": "pt-t-191-ex1",
    "Desculpe, a que horas abre o banheiro?": "pt-t-191-ex2",
    "Gostaria de ter um orçamento.": "pt-p-180-ex1",
    "Bom dia, gostaria de ter um orçamento.": "pt-p-180-ex2",
    "Você está fraco?": "pt-b-185-ex1",
    "Hoje você está fraco?": "pt-b-185-ex2",
    "A que horas abre a estação?": "pt-t-192-ex1",
    "Desculpe, a que horas abre a estação?": "pt-t-192-ex2",
    "Gostaria de esclarecer um pedido.": "pt-p-181-ex1",
    "Bom dia, gostaria de esclarecer um pedido.": "pt-p-181-ex2",
    "Você está limpo?": "pt-b-186-ex1",
    "Hoje você está limpo?": "pt-b-186-ex2",
    "A que horas abre o museu?": "pt-t-193-ex1",
    "Desculpe, a que horas abre o museu?": "pt-t-193-ex2",
    "Gostaria de confirmar o pedido.": "pt-p-182-ex1",
    "Bom dia, gostaria de confirmar o pedido.": "pt-p-182-ex2",
    "Você está sujo?": "pt-b-187-ex1",
    "Hoje você está sujo?": "pt-b-187-ex2",
    "A que horas abre a farmácia?": "pt-t-194-ex1",
    "Desculpe, a que horas abre a farmácia?": "pt-t-194-ex2",
    "Gostaria de verificar o status do pedido.": "pt-p-183-ex1",
    "Bom dia, gostaria de verificar o status do pedido.": "pt-p-183-ex2",
    "Você está quente?": "pt-b-188-ex1",
    "Hoje você está quente?": "pt-b-188-ex2",
    "A que horas abre o supermercado?": "pt-t-195-ex1",
    "Desculpe, a que horas abre o supermercado?": "pt-t-195-ex2",
    "Gostaria de deixar uma mensagem.": "pt-p-184-ex1",
    "Bom dia, gostaria de deixar uma mensagem.": "pt-p-184-ex2",
    "Você está frio?": "pt-b-189-ex1",
    "Hoje você está frio?": "pt-b-189-ex2",
    "A que horas abre o banco?": "pt-t-196-ex1",
    "Desculpe, a que horas abre o banco?": "pt-t-196-ex2",
    "Gostaria de agendar uma entrevista.": "pt-p-185-ex1",
    "Bom dia, gostaria de agendar uma entrevista.": "pt-p-185-ex2",
    "Você está calmo?": "pt-b-190-ex1",
    "Hoje você está calmo?": "pt-b-190-ex2",
    "A que horas abre o correio?": "pt-t-197-ex1",
    "Desculpe, a que horas abre o correio?": "pt-t-197-ex2",
    "Gostaria de mudar a data.": "pt-p-186-ex1",
    "Bom dia, gostaria de mudar a data.": "pt-p-186-ex2",
    "Você está muito cansado.": "pt-b-191-ex1",
    "Hoje você está muito cansado.": "pt-b-191-ex2",
    "A que horas abre o bar?": "pt-t-198-ex1",
    "Desculpe, a que horas abre o bar?": "pt-t-198-ex2",
    "Gostaria de iniciar uma colaboração.": "pt-p-187-ex1",
    "Bom dia, gostaria de iniciar uma colaboração.": "pt-p-187-ex2",
    "Você está muito feliz.": "pt-b-192-ex1",
    "Hoje você está muito feliz.": "pt-b-192-ex2",
    "Amanhã a que horas abre o restaurante?": "pt-t-199-ex1",
    "Desculpe, a que horas abre o restaurante?": "pt-t-199-ex2",
    "Gostaria de marcar uma consulta.": "pt-p-188-ex1",
    "Bom dia, gostaria de marcar uma consulta.": "pt-p-188-ex2",
    "Você está muito pronto.": "pt-b-193-ex1",
    "Hoje você está muito pronto.": "pt-b-193-ex2",
    "A que horas abre o hotel?": "pt-t-200-ex1",
    "Desculpe, a que horas abre o hotel?": "pt-t-200-ex2",
    "Gostaria de pagar o sinal.": "pt-p-189-ex1",
    "Bom dia, gostaria de pagar o sinal.": "pt-p-189-ex2",
    "Você está muito contente.": "pt-b-194-ex1",
    "Hoje você está muito contente.": "pt-b-194-ex2",
    "A que horas abre o ponto de ônibus?": "pt-t-201-ex1",
    "Desculpe, a que horas abre o ponto de ônibus?": "pt-t-201-ex2",
    "Gostaria de receber uma cotação.": "pt-p-190-ex1",
    "Bom dia, gostaria de receber uma cotação.": "pt-p-190-ex2",
    "Você está muito ocupado.": "pt-b-195-ex1",
    "Hoje você está muito ocupado.": "pt-b-195-ex2",
    "A que horas abre o estacionamento?": "pt-t-202-ex1",
    "Desculpe, a que horas abre o estacionamento?": "pt-t-202-ex2",
    "Preciso confirmar o compromisso.": "pt-p-191-ex1",
    "Bom dia, preciso confirmar o compromisso.": "pt-p-191-ex2",
    "Você está muito grátis.": "pt-b-196-ex1",
    "Hoje você está muito grátis.": "pt-b-196-ex2",
    "A que horas abre a praça?": "pt-t-203-ex1",
    "Desculpe, a que horas abre a praça?": "pt-t-203-ex2",
    "Preciso pedir um orçamento.": "pt-p-192-ex1",
    "Bom dia, preciso pedir um orçamento.": "pt-p-192-ex2",
    "Você está muito simpático.": "pt-b-197-ex1",
    "Hoje você está muito simpático.": "pt-b-197-ex2",
    "A que horas abre a catedral?": "pt-t-204-ex1",
    "Desculpe, a que horas abre a catedral?": "pt-t-204-ex2",
    "Preciso organizar uma reunião.": "pt-p-193-ex1",
    "Bom dia, preciso organizar uma reunião.": "pt-p-193-ex2",
    "Você está muito gentil.": "pt-b-198-ex1",
    "Hoje você está muito gentil.": "pt-b-198-ex2",
    "A que horas abre o mercado?": "pt-t-205-ex1",
    "Desculpe, a que horas abre o mercado?": "pt-t-205-ex2",
    "Preciso agradecer pela disponibilidade.": "pt-p-194-ex1",
    "Bom dia, preciso agradecer pela disponibilidade.": "pt-p-194-ex2",
    "Você está muito ótimo.": "pt-b-199-ex1",
    "Hoje você está muito ótimo.": "pt-b-199-ex2",
    "A que horas abre a praia?": "pt-t-206-ex1",
    "Desculpe, a que horas abre a praia?": "pt-t-206-ex2",
    "Preciso enviar a fatura.": "pt-p-195-ex1",
    "Bom dia, preciso enviar a fatura.": "pt-p-195-ex2",
    "Você está muito gostoso.": "pt-b-200-ex1",
    "Hoje você está muito gostoso.": "pt-b-200-ex2",
    "A que horas abre o centro comercial?": "pt-t-207-ex1",
    "Desculpe, a que horas abre o centro comercial?": "pt-t-207-ex2",
    "Preciso verificar preços.": "pt-p-196-ex1",
    "Bom dia, preciso verificar preços.": "pt-p-196-ex2",
    "Você está muito grande.": "pt-b-201-ex1",
    "Hoje você está muito grande.": "pt-b-201-ex2",
    "A que horas abre o hospital?": "pt-t-208-ex1",
    "Desculpe, a que horas abre o hospital?": "pt-t-208-ex2",
    "Preciso reservar uma mesa.": "pt-p-197-ex1",
    "Bom dia, preciso reservar uma mesa.": "pt-p-197-ex2",
    "Você está muito pequeno.": "pt-b-202-ex1",
    "Hoje você está muito pequeno.": "pt-b-202-ex2",
    "A que horas abre a biblioteca?": "pt-t-209-ex1",
    "Desculpe, a que horas abre a biblioteca?": "pt-t-209-ex2",
    "Preciso modificar sua reserva.": "pt-p-198-ex1",
    "Bom dia, preciso modificar sua reserva.": "pt-p-198-ex2",
    "Você está muito novo.": "pt-b-203-ex1",
    "Hoje você está muito novo.": "pt-b-203-ex2",
    "A que horas abre o cinema?": "pt-t-210-ex1",
    "Desculpe, a que horas abre o cinema?": "pt-t-210-ex2",
    "Preciso solicitar um reembolso.": "pt-p-199-ex1",
    "Bom dia, preciso solicitar um reembolso.": "pt-p-199-ex2",
    "Você está muito velho.": "pt-b-204-ex1",
    "Hoje você está muito velho.": "pt-b-204-ex2",
    "A que horas abre o teatro?": "pt-t-211-ex1",
    "Desculpe, a que horas abre o teatro?": "pt-t-211-ex2",
    "Preciso enviar uma proposta.": "pt-p-200-ex1",
    "Bom dia, preciso enviar uma proposta.": "pt-p-200-ex2",
    "Você está muito lindo.": "pt-b-205-ex1",
    "Hoje você está muito lindo.": "pt-b-205-ex2",
    "A que horas abre a estação de trem?": "pt-t-212-ex1",
    "Desculpe, a que horas abre a estação de trem?": "pt-t-212-ex2",
    "Preciso discutir o contrato.": "pt-p-201-ex1",
    "Bom dia, preciso discutir o contrato.": "pt-p-201-ex2",
    "Você está muito querido.": "pt-b-206-ex1",
    "Hoje você está muito querido.": "pt-b-206-ex2",
    "A que horas abre o aeroporto?": "pt-t-213-ex1",
    "Desculpe, a que horas abre o aeroporto?": "pt-t-213-ex2",
    "Preciso confirmar entrega.": "pt-p-202-ex1",
    "Bom dia, preciso confirmar entrega.": "pt-p-202-ex2",
    "Você está muito fácil.": "pt-b-207-ex1",
    "Hoje você está muito fácil.": "pt-b-207-ex2",
    "A que horas abre a igreja?": "pt-t-214-ex1",
    "Desculpe, a que horas abre a igreja?": "pt-t-214-ex2",
    "Preciso cancelar o pedido.": "pt-p-203-ex1",
    "Bom dia, preciso cancelar o pedido.": "pt-p-203-ex2",
    "Você está muito difícil.": "pt-b-208-ex1",
    "Hoje você está muito difícil.": "pt-b-208-ex2",
    "A que horas abre o parque?": "pt-t-215-ex1",
    "Desculpe, a que horas abre o parque?": "pt-t-215-ex2",
    "Preciso mudar o prazo.": "pt-p-204-ex1",
    "Bom dia, preciso mudar o prazo.": "pt-p-204-ex2",
    "Você está muito importante.": "pt-b-209-ex1",
    "Hoje você está muito importante.": "pt-b-209-ex2",
    "A que horas abre a ponte?": "pt-t-216-ex1",
    "Desculpe, a que horas abre a ponte?": "pt-t-216-ex2",
    "Preciso anexar os documentos.": "pt-p-205-ex1",
    "Bom dia, preciso anexar os documentos.": "pt-p-205-ex2",
    "Você está muito possível.": "pt-b-210-ex1",
    "Hoje você está muito possível.": "pt-b-210-ex2",
    "A que horas abre o porto?": "pt-t-217-ex1",
    "Desculpe, a que horas abre o porto?": "pt-t-217-ex2",
    "Preciso marcar uma reunião.": "pt-p-206-ex1",
    "Bom dia, preciso marcar uma reunião.": "pt-p-206-ex2",
    "Você está muito seguro.": "pt-b-211-ex1",
    "Hoje você está muito seguro.": "pt-b-211-ex2",
    "A que horas abre a padaria?": "pt-t-218-ex1",
    "Desculpe, a que horas abre a padaria?": "pt-t-218-ex2",
    "Preciso organizar a viagem.": "pt-p-207-ex1",
    "Bom dia, preciso organizar a viagem.": "pt-p-207-ex2",
    "Você está muito lento.": "pt-b-212-ex1",
    "Hoje você está muito lento.": "pt-b-212-ex2",
    "A que horas abre a sorveteria?": "pt-t-219-ex1",
    "Desculpe, a que horas abre a sorveteria?": "pt-t-219-ex2",
    "Preciso verificar disponibilidade.": "pt-p-208-ex1",
    "Bom dia, preciso verificar disponibilidade.": "pt-p-208-ex2",
    "Você está muito rápido.": "pt-b-213-ex1",
    "Hoje você está muito rápido.": "pt-b-213-ex2",
    "A que horas abre a banca de jornal?": "pt-t-220-ex1",
    "Desculpe, a que horas abre a banca de jornal?": "pt-t-220-ex2",
    "Preciso obter um reembolso.": "pt-p-209-ex1",
    "Bom dia, preciso obter um reembolso.": "pt-p-209-ex2",
    "Você está muito forte.": "pt-b-214-ex1",
    "Hoje você está muito forte.": "pt-b-214-ex2",
    "A que horas o banheiro fecha?": "pt-t-221-ex1",
    "Desculpe, a que horas o banheiro fecha?": "pt-t-221-ex2",
    "Preciso ter um orçamento.": "pt-p-210-ex1",
    "Bom dia, preciso ter um orçamento.": "pt-p-210-ex2",
    "Você está muito fraco.": "pt-b-215-ex1",
    "Hoje você está muito fraco.": "pt-b-215-ex2",
    "A que horas a estação fecha?": "pt-t-222-ex1",
    "Desculpe, a que horas a estação fecha?": "pt-t-222-ex2",
    "Preciso esclarecer um pedido.": "pt-p-211-ex1",
    "Bom dia, preciso esclarecer um pedido.": "pt-p-211-ex2",
    "Você está muito limpo.": "pt-b-216-ex1",
    "Hoje você está muito limpo.": "pt-b-216-ex2",
    "A que horas o museu fecha?": "pt-t-223-ex1",
    "Desculpe, a que horas o museu fecha?": "pt-t-223-ex2",
    "Preciso confirmar o pedido.": "pt-p-212-ex1",
    "Bom dia, preciso confirmar o pedido.": "pt-p-212-ex2",
    "Você está muito sujo.": "pt-b-217-ex1",
    "Hoje você está muito sujo.": "pt-b-217-ex2",
    "A que horas a farmácia fecha?": "pt-t-224-ex1",
    "Desculpe, a que horas a farmácia fecha?": "pt-t-224-ex2",
    "Preciso verificar o status do pedido.": "pt-p-213-ex1",
    "Bom dia, preciso verificar o status do pedido.": "pt-p-213-ex2",
    "Você está muito quente.": "pt-b-218-ex1",
    "Hoje você está muito quente.": "pt-b-218-ex2",
    "A que horas o supermercado fecha?": "pt-t-225-ex1",
    "Desculpe, a que horas o supermercado fecha?": "pt-t-225-ex2",
    "Preciso deixar uma mensagem.": "pt-p-214-ex1",
    "Bom dia, preciso deixar uma mensagem.": "pt-p-214-ex2",
    "Você está muito frio.": "pt-b-219-ex1",
    "Hoje você está muito frio.": "pt-b-219-ex2",
    "A que horas o banco fecha?": "pt-t-226-ex1",
    "Desculpe, a que horas o banco fecha?": "pt-t-226-ex2",
    "Preciso agendar uma entrevista.": "pt-p-215-ex1",
    "Bom dia, preciso agendar uma entrevista.": "pt-p-215-ex2",
    "Você está muito calmo.": "pt-b-220-ex1",
    "Hoje você está muito calmo.": "pt-b-220-ex2",
    "A que horas o correio fecha?": "pt-t-227-ex1",
    "Desculpe, a que horas o correio fecha?": "pt-t-227-ex2",
    "Preciso mudar a data.": "pt-p-216-ex1",
    "Bom dia, preciso mudar a data.": "pt-p-216-ex2",
    "Eu quero comer.": "pt-b-221-ex1",
    "Hoje eu quero comer.": "pt-b-221-ex2",
    "A que horas o bar fecha?": "pt-t-228-ex1",
    "Desculpe, a que horas o bar fecha?": "pt-t-228-ex2",
    "Preciso iniciar uma colaboração.": "pt-p-217-ex1",
    "Bom dia, preciso iniciar uma colaboração.": "pt-p-217-ex2",
    "Eu quero dormir.": "pt-b-222-ex1",
    "Hoje eu quero dormir.": "pt-b-222-ex2",
    "A que horas o restaurante fecha?": "pt-t-229-ex1",
    "Desculpe, a que horas o restaurante fecha?": "pt-t-229-ex2",
    "Preciso marcar uma consulta.": "pt-p-218-ex1",
    "Bom dia, preciso marcar uma consulta.": "pt-p-218-ex2",
    "Eu quero trabalhar.": "pt-b-223-ex1",
    "Hoje eu quero trabalhar.": "pt-b-223-ex2",
    "A que horas o hotel fecha?": "pt-t-230-ex1",
    "Desculpe, a que horas o hotel fecha?": "pt-t-230-ex2",
    "Preciso pagar o sinal.": "pt-p-219-ex1",
    "Bom dia, preciso pagar o sinal.": "pt-p-219-ex2",
    "Eu quero estudar.": "pt-b-224-ex1",
    "Hoje eu quero estudar.": "pt-b-224-ex2",
    "A que horas o ponto de ônibus fecha?": "pt-t-231-ex1",
    "Desculpe, a que horas o ponto de ônibus fecha?": "pt-t-231-ex2",
    "Preciso receber uma cotação.": "pt-p-220-ex1",
    "Bom dia, preciso receber uma cotação.": "pt-p-220-ex2",
    "Eu quero sair.": "pt-b-225-ex1",
    "Hoje eu quero sair.": "pt-b-225-ex2",
    "A que horas o estacionamento fecha?": "pt-t-232-ex1",
    "Desculpe, a que horas o estacionamento fecha?": "pt-t-232-ex2",
    "Seria possível confirmar o compromisso?": "pt-p-221-ex1",
    "Bom dia, seria possível confirmar o compromisso?": "pt-p-221-ex2",
    "Eu quero vir.": "pt-b-226-ex1",
    "Hoje eu quero vir.": "pt-b-226-ex2",
    "A que horas a praça fecha?": "pt-t-233-ex1",
    "Desculpe, a que horas a praça fecha?": "pt-t-233-ex2",
    "Seria possível pedir um orçamento?": "pt-p-222-ex1",
    "Bom dia, seria possível pedir um orçamento?": "pt-p-222-ex2",
    "Eu quero ir.": "pt-b-227-ex1",
    "Hoje eu quero ir.": "pt-b-227-ex2",
    "A que horas a catedral fecha?": "pt-t-234-ex1",
    "Desculpe, a que horas a catedral fecha?": "pt-t-234-ex2",
    "Seria possível organizar uma reunião?": "pt-p-223-ex1",
    "Bom dia, seria possível organizar uma reunião?": "pt-p-223-ex2",
    "Eu quero partir.": "pt-b-228-ex1",
    "Hoje eu quero partir.": "pt-b-228-ex2",
    "A que horas o mercado fecha?": "pt-t-235-ex1",
    "Desculpe, a que horas o mercado fecha?": "pt-t-235-ex2",
    "Seria possível agradecer pela disponibilidade?": "pt-p-224-ex1",
    "Bom dia, seria possível agradecer pela disponibilidade?": "pt-p-224-ex2",
    "Eu quero chegar.": "pt-b-229-ex1",
    "Hoje eu quero chegar.": "pt-b-229-ex2",
    "A que horas a praia fecha?": "pt-t-236-ex1",
    "Desculpe, a que horas a praia fecha?": "pt-t-236-ex2",
    "Seria possível enviar a fatura?": "pt-p-225-ex1",
    "Bom dia, seria possível enviar a fatura?": "pt-p-225-ex2",
    "Eu quero comprar.": "pt-b-230-ex1",
    "Hoje eu quero comprar.": "pt-b-230-ex2",
    "A que horas o centro comercial fecha?": "pt-t-237-ex1",
    "Desculpe, a que horas o centro comercial fecha?": "pt-t-237-ex2",
    "Seria possível verificar preços?": "pt-p-226-ex1",
    "Bom dia, seria possível verificar preços?": "pt-p-226-ex2",
    "Eu quero pagar.": "pt-b-231-ex1",
    "Hoje eu quero pagar.": "pt-b-231-ex2",
    "A que horas o hospital fecha?": "pt-t-238-ex1",
    "Desculpe, a que horas o hospital fecha?": "pt-t-238-ex2",
    "Seria possível reservar uma mesa?": "pt-p-227-ex1",
    "Bom dia, seria possível reservar uma mesa?": "pt-p-227-ex2",
    "Eu quero falar.": "pt-b-232-ex1",
    "Hoje eu quero falar.": "pt-b-232-ex2",
    "A que horas a biblioteca fecha?": "pt-t-239-ex1",
    "Desculpe, a que horas a biblioteca fecha?": "pt-t-239-ex2",
    "Seria possível modificar sua reserva?": "pt-p-228-ex1",
    "Bom dia, seria possível modificar sua reserva?": "pt-p-228-ex2",
    "Eu quero escrever.": "pt-b-233-ex1",
    "Hoje eu quero escrever.": "pt-b-233-ex2",
    "A que horas o cinema fecha?": "pt-t-240-ex1",
    "Desculpe, a que horas o cinema fecha?": "pt-t-240-ex2",
    "Seria possível solicitar um reembolso?": "pt-p-229-ex1",
    "Bom dia, seria possível solicitar um reembolso?": "pt-p-229-ex2",
    "Eu quero ler.": "pt-b-234-ex1",
    "Hoje eu quero ler.": "pt-b-234-ex2",
    "A que horas sai o trem para São Paulo?": "sv-transport-97",
    "A que horas sai o trem para Belo Horizonte?": "sv-transport-98",
    "A que horas sai o ônibus para o centro?": "sv-transport-99",
    "A que horas sai o transfer para o aeroporto?": "sv-transport-100",
    "A que horas sai a balsa para Gramado?": "sv-transport-101",
    "A que horas sai o ônibus para Goiânia?": "sv-transport-102",
    "A que horas sai o último trem?": "sv-transport-103",
    "A que horas sai o primeiro trem?": "sv-transport-104",
    "A que horas sai o trem noturno?": "sv-transport-105",
    "A que horas chega o ônibus?": "sv-transport-106",
    "A que horas chega o trem?": "sv-transport-107",
    "A que horas chega o metrô?": "sv-transport-108",
    "A que horas chega o bonde?": "sv-transport-109",
    "A que horas chega o táxi?": "sv-transport-110",
    "A que horas o avião chega?": "sv-transport-111",
    "A que horas chega o navio?": "sv-transport-112",
    "A que horas chega a balsa?": "sv-transport-113",
    "A que horas chega a bicicleta?": "sv-transport-114",
    "A que horas chega a scooter?": "sv-transport-115",
    "A que horas chega o carro?": "sv-transport-116",
    "A que horas o voo chega?": "sv-transport-117",
    "A que horas chega a passagem de trem?": "sv-transport-118",
    "A que horas chega a plataforma?": "sv-transport-119",
    "A que horas chega a parada?": "sv-transport-120",
    "A que horas chega o trem regional?": "sv-transport-121",
    "A que horas chega o balsa?": "sv-transport-122",
    "A que horas chega o trem de Rio de Janeiro?": "sv-transport-123",
    "A que horas chega o trem de São Paulo?": "sv-transport-124",
    "A que horas chega o voo de Paris?": "sv-transport-125",
    "A que horas chega o ônibus do centro?": "sv-transport-126",
    "A que horas chega o transfer do aeroporto?": "sv-transport-127",
    "Eu gostaria de uma passagem para Rio de Janeiro.": "sv-transport-128",
    "Eu gostaria de uma passagem para São Paulo.": "sv-transport-129",
    "Eu gostaria de uma passagem para Salvador.": "sv-transport-130",
    "Eu gostaria de uma passagem para Belo Horizonte.": "sv-transport-131",
    "Eu gostaria de uma passagem para Recife.": "sv-transport-132",
    "Eu gostaria de uma passagem para Curitiba.": "sv-transport-133",
    "Bom dia, gostaria de cancelar uma reserva.": "sv-phone-09",
    "Bom dia, gostaria de alterar uma reserva.": "sv-phone-10",
    "Meu nome é Marco Rossi.": "sv-phone-11",
    "Meu nome é Giulia Bianchi.": "sv-phone-12",
    "Meu nome é Lucas Ferrari.": "sv-phone-13",
    "Eu sou Anna Russo.": "sv-phone-14",
    "Eu sou Kim Min-su.": "sv-phone-15",
    "Eu sou Wang Lei.": "sv-phone-16",
    "Eu sou Tanaka Yuki.": "sv-phone-17",
    "Eu sou Smith John.": "sv-phone-18",
    "Meu nome é Müller Hans.": "sv-phone-19",
    "Eu sou Silva João.": "sv-phone-20",
    "Posso falar com o gerente?": "sv-phone-21",
    "Posso falar com a secretária?": "sv-phone-22",
    "Posso falar com a administração?": "sv-phone-23",
    "Posso falar com o Dr. Bianchi?": "sv-phone-24",
    "Posso falar com a Sra. Ferrari?": "sv-phone-25",
    "Posso falar com o diretor?": "sv-phone-26",
    "Posso falar com o atendimento ao cliente?": "sv-phone-27",
    "Posso falar com o escritório de reservas?": "sv-phone-28",
    "Posso falar com o departamento de vendas?": "sv-phone-29",
    "Posso falar com a recepção?": "sv-phone-30",
    "Queria reservar uma mesa para duas pessoas.": "sv-phone-31",
    "Gostaria de reservar uma mesa para quatro pessoas.": "sv-phone-32",
    "Gostaria de reservar um quarto duplo.": "sv-phone-33",
    "Gostaria de reservar um quarto individual.": "sv-phone-34",
    "Gostaria de marcar uma visita.": "sv-phone-36",
    "Eu gostaria de reservar um táxi.": "sv-phone-37",
    "Gostaria de reservar um guia turístico.": "sv-phone-38",
    "Gostaria de reservar uma excursão.": "sv-phone-39",
    "Gostaria de marcar uma aula.": "sv-phone-40",
    "Para amanhã à noite, por favor.": "sv-phone-41",
    "Por esta noite, por favor.": "sv-phone-42",
    "Para segunda-feira, por favor.": "sv-phone-43",
    "Para sexta-feira às oito, por favor.": "sv-phone-44",
    "Para sábado ao meio-dia, por favor.": "sv-phone-45",
    "Para domingo, por favor.": "sv-phone-46",
    "Às nove horas, por favor.": "sv-phone-47",
    "Para duas pessoas, por favor.": "sv-phone-48",
    "Para quatro pessoas, por favor.": "sv-phone-49",
    "Por uma noite, por favor.": "sv-phone-50",
    "Por duas noites, por favor.": "sv-phone-51",
    "Por três dias, por favor.": "sv-phone-52",
    "Em nome de Rossi.": "sv-phone-53",
    "Em nome de Bianchi.": "sv-phone-54",
    "Em nome da Ferrari.": "sv-phone-55",
    "Em nome de Russo.": "sv-phone-56",
    "Em nome do Parque.": "sv-phone-57",
    "Em nome de Kim.": "sv-phone-58",
    "Em nome de Lee.": "sv-phone-59",
    "Em nome de Wang.": "sv-phone-60",
    "Em nome de Smith.": "sv-phone-61",
    "Em nome de Muller.": "sv-phone-62",
    "Em nome de Martinho.": "sv-phone-63",
    "Em nome de Silva.": "sv-phone-64",
    "Meu número é 333 1234567.": "sv-phone-65",
    "Meu número é 347 7654321.": "sv-phone-66",
    "Meu número é 340 1112233.": "sv-phone-67",
    "Meu número é 320 4455667.": "sv-phone-68",
    "Meu número é 338 9988776.": "sv-phone-69",
    "Meu número é 349 5566778.": "sv-phone-70",
    "Meu número é 328 3344556.": "sv-phone-71",
    "Meu número é 392 2233445.": "sv-phone-72",
    "Meu número é 338 6677889.": "sv-phone-73",
    "Meu número é 340 0099887.": "sv-phone-74",
    "Você pode me ligar mais tarde?": "sv-phone-75",
    "Você pode me ligar de volta hoje à noite?": "sv-phone-76",
    "Você pode me ligar de volta amanhã?": "sv-phone-77",
    "Você pode me ligar de volta amanhã de manhã?": "sv-phone-78",
    "Você pode me ligar amanhã à tarde?": "sv-phone-79",
    "Você pode me ligar de volta em uma hora?": "sv-phone-80",
    "Você pode me ligar de volta depois das cinco?": "sv-phone-81",
    "Você pode me ligar de volta no número fixo?": "sv-phone-82",
    "Você pode me ligar de volta no meu celular?": "sv-phone-83",
    "Vou deixar uma mensagem para o diretor.": "sv-phone-84",
    "Deixo uma mensagem para a Sra. Bianchi.": "sv-phone-85",
    "Deixo uma mensagem para o gerente.": "sv-phone-86",
    "Deixo uma mensagem para o Dr. Rossi.": "sv-phone-87",
    "Vou deixar uma mensagem para o escritório.": "sv-phone-88",
    "Vou deixar uma mensagem para a recepção.": "sv-phone-89",
    "Deixo uma mensagem para meu colega.": "sv-phone-90",
    "Deixo uma mensagem para atendimento ao cliente.": "sv-phone-91",
    "Gostaria de cancelar minha reserva.": "sv-phone-92",
    "Eu gostaria de mudar a data.": "sv-phone-93",
    "Gostaria de remarcar a consulta.": "sv-phone-94",
    "Gostaria de confirmar a reserva.": "sv-phone-95",
    "Eu gostaria de mudar o horário.": "sv-phone-96",
    "Gostaria de ter informações.": "sv-phone-98",
    "Gostaria de receber confirmação.": "sv-phone-99",
    "Eu gostaria de ser chamado de volta.": "sv-phone-100",
    "Gostaria de falar com uma operadora.": "sv-phone-101",
    "A que horas abre?": "sv-phone-102",
    "A que horas fecha?": "sv-phone-103",
    "A que horas ele atende?": "sv-phone-104",
    "A que horas alguém está aí?": "sv-phone-105",
    "A que horas você pode reservar?": "sv-phone-106",
    "A que horas começa o serviço?": "sv-phone-107",
    "A que horas é o turno?": "sv-phone-108",
    "Desculpe, não consigo ouvir você bem.": "sv-phone-109",
    "Desculpe, a linha está barulhenta.": "sv-phone-110",
    "Desculpe, liguei para o número errado.": "sv-phone-111",
    "Desculpe, você poderia repetir isso.": "sv-phone-112",
    "Com licença, você poderia falar mais devagar.": "sv-phone-113",
    "Desculpe, é muito barulhento.": "sv-phone-114",
    "Te ligo de volta às sete.": "sv-phone-115",
    "Te ligo de volta às oito.": "sv-phone-116",
    "Te ligo de volta às nove.": "sv-phone-117",
    "Te ligo de volta às dez.": "sv-phone-118",
    "Te ligo de volta às onze.": "sv-phone-119",
    "Te ligo de volta ao meio-dia.": "sv-phone-120",
    "Te ligo de volta às treze.": "sv-phone-121",
    "Te ligo de volta às 14h.": "sv-phone-122",
    "Te ligo de volta às três.": "sv-phone-123",
    "Te ligo de volta às 16h.": "sv-phone-124",
    "Te ligo de volta às 17h.": "sv-phone-125",
    "Te ligo de volta às seis horas.": "sv-phone-126",
    "Te ligo de volta às dezenove.": "sv-phone-127",
    "Te ligo de volta às 22h.": "sv-phone-128",
    "Qual é o limite diário de saque?": "svx-banco-006",
    "Vou trocar reais por dólares.": "svx-banco-007",
    "Qual é a cotação do dólar hoje?": "svx-banco-008",
    "Quero trocar dinheiro em espécie.": "svx-banco-009",
    "Tem uma casa de câmbio por aqui?": "svx-banco-010",
    "Há alguma taxa de câmbio?": "svx-banco-011",
    "Preciso de uma nota de cinquenta.": "svx-banco-012",
    "Pode me dar notas menores?": "svx-banco-013",
    "Aceita cartão de débito?": "svx-banco-014",
    "Quero fazer um depósito.": "svx-banco-015",
    "Quero fazer um saque.": "svx-banco-016",
    "Quero transferir um valor.": "svx-banco-017",
    "Qual é o código do banco?": "svx-banco-018",
    "Preciso do número da agência.": "svx-banco-019",
    "Onde fica a agência mais próxima?": "svx-banco-020",
    "Quero abrir uma conta poupança.": "svx-banco-021",
    "Quais documentos preciso para abrir uma conta?": "svx-banco-022",
    "Meu saldo está incorreto.": "svx-banco-023",
    "O pagamento não caiu na minha conta.": "svx-banco-024",
    "Preciso de um comprovante de transferência.": "svx-banco-025",
    "A transferência ainda está pendente?": "svx-banco-026",
    "Quanto tempo leva um TED?": "svx-banco-027",
    "O Pix está fora do ar?": "svx-banco-028",
    "Qual é a minha chave Pix?": "svx-banco-029",
    "Quero cadastrar uma chave Pix.": "svx-banco-030",
    "Você aceita Pix?": "svx-banco-031",
    "Meu Pix foi recusado.": "svx-banco-032",
    "Preciso pagar um boleto.": "svx-banco-033",
    "O boleto venceu, e agora?": "svx-banco-034",
    "Posso pagar o boleto no caixa?": "svx-banco-035",
    "Quero emitir um segundo boleto.": "svx-banco-036",
    "Qual é o código de barras do boleto?": "svx-banco-037",
    "Preciso da carta de quitação.": "svx-banco-038",
    "Onde fica o gerente?": "svx-banco-039",
    "Quero falar com o gerente da conta.": "svx-banco-040",
    "Meu cartão foi clonado.": "svx-banco-041",
    "Quero bloquear meu cartão.": "svx-banco-042",
    "Preciso pedir uma segunda via do cartão.": "svx-banco-043",
    "Qual é o prazo para chegar o cartão novo?": "svx-banco-044",
    "O aplicativo do banco caiu.": "svx-banco-045",
    "Esqueci a senha do cartão.": "svx-banco-046",
    "Preciso redefinir a minha senha.": "svx-banco-047",
    "A senha não está sendo aceita.": "svx-banco-048",
    "Qual é a taxa de manutenção da conta?": "svx-banco-049",
    "A conta tem tarifa de saque?": "svx-banco-050",
    "Quero encerrar a conta.": "svx-banco-051",
    "Tem um correspondente bancário aqui?": "svx-banco-052",
    "O caixa eletrônico está sem dinheiro.": "svx-banco-053",
    "O caixa eletrônico só aceita notas de vinte.": "svx-banco-054",
    "A máquina pediu o cartão de novo.": "svx-banco-055",
    "Preciso mostrar meu passaporte?": "svx-banco-056",
    "Aceitam documentos em inglês?": "svx-banco-057",
    "A cada quanto tempo o câmbio é atualizado?": "svx-banco-058",
    "O câmbio turista tem taxa maior?": "svx-banco-059",
    "Quero ver a tabela de cotações.": "svx-banco-060",
    "O euro está em alta hoje?": "svx-banco-061",
    "Quero trocar euros, não dólares.": "svx-banco-062",
    "Esqueci minha carteira no balcão.": "svx-banco-063",
    "O caixa está fechado?": "svx-banco-064",
    "Voltarei amanhã pela manhã.": "svx-banco-065",
    "Posso pagar uma conta de luz aqui?": "svx-banco-066",
    "Quero consultar o meu extrato.": "svx-banco-067",
    "O extrato mostra uma cobrança estranha.": "svx-banco-068",
    "Como contesto uma cobrança?": "svx-banco-069",
    "Quero solicitar o estorno.": "svx-banco-070",
    "A compra foi negada por falta de saldo?": "svx-banco-071",
    "O cartão foi bloqueado por segurança.": "svx-banco-072",
    "Recebi um SMS de transação que não fiz.": "svx-banco-073",
    "Preciso do meu comprovante de renda?": "svx-banco-074",
    "Vim atualizar meus dados cadastrais.": "svx-banco-075",
    "Mudou meu endereço.": "svx-banco-076",
    "Meu telefone mudou.": "svx-banco-077",
    "Quero cadastrar meu celular no banco.": "svx-banco-078",
    "A conta está no nome da minha esposa.": "svx-banco-079",
    "Preciso de uma procuração?": "svx-banco-080",
    "Quero um extrato impresso.": "svx-banco-081",
    "Quantas folhas o extrato tem?": "svx-banco-082",
    "A agência fecha para o almoço?": "svx-banco-083",
    "Qual é o banco que fica dentro do mercado?": "svx-banco-084",
    "A cotação mudou de manhã para a tarde.": "svx-banco-085",
    "Pode anotar o valor na nota?": "svx-banco-086",
    "A comissão já está incluída?": "svx-banco-087",
    "O saque internacional tem taxa extra?": "svx-banco-088",
    "Quero sacar mil reais.": "svx-banco-089",
    "Qual caixa tem menor fila?": "svx-banco-090",
    "Preciso tirar senha para o caixa?": "svx-banco-091",
    "A senha chama por número.": "svx-banco-092",
    "Quero fazer um pagamento à vista.": "svx-banco-093",
    "O cheque é aceito?": "svx-banco-094",
    "Preciso compensar o cheque.": "svx-banco-095",
    "Qual é o prazo de compensação?": "svx-banco-096",
    "Meu cartão virou e não passou.": "svx-banco-097",
    "Pode tentar de novo, por favor?": "svx-banco-098",
    "A transação apareceu duas vezes.": "svx-banco-099",
    "Obrigado, o atendimento foi ótimo.": "svx-banco-100",
    "Tem meia-entrada para estudantes?": "svx-turismo-006",
    "Posso tirar fotos aqui dentro?": "svx-turismo-007",
    "Precisa usar flash?": "svx-turismo-008",
    "Onde fica a bilheteria?": "svx-turismo-009",
    "Tem entrada sem fila?": "svx-turismo-010",
    "Quanto tempo dura a visita?": "svx-turismo-011",
    "Qual é o último horário para entrar?": "svx-turismo-012",
    "O museu abre no domingo?": "svx-turismo-013",
    "Tem audioguia em português?": "svx-turismo-014",
    "Posso visitar com mochila?": "svx-turismo-015",
    "Tem guarda-volumes aqui?": "svx-turismo-016",
    "Onde fica a saída?": "svx-turismo-017",
    "Tem banheiro dentro do museu?": "svx-turismo-018",
    "Qual é a melhor vista da cidade?": "svx-turismo-019",
    "Onde fica o mirante?": "svx-turismo-020",
    "Dá para subir a pé até o mirante?": "svx-turismo-021",
    "Tem elevador para o mirante?": "svx-turismo-022",
    "Quanto custa o ingresso do mirante?": "svx-turismo-023",
    "O passeio sai mesmo com chuva?": "svx-turismo-024",
    "Onde é o ponto de encontro do tour?": "svx-turismo-025",
    "O guia fala espanhol?": "svx-turismo-026",
    "A excursão inclui o almoço?": "svx-turismo-027",
    "Tem transporte para o ponto de partida?": "svx-turismo-028",
    "A empresa busca no hotel?": "svx-turismo-029",
    "Quanto tempo vamos ficar em cada parada?": "svx-turismo-030",
    "Posso descer aqui e voltar depois?": "svx-turismo-031",
    "O ônibus passa de novo à tarde?": "svx-turismo-032",
    "Tem banheiro no ônibus?": "svx-turismo-033",
    "Tem ar-condicionado no ônibus?": "svx-turismo-034",
    "Tem degrau para subir no ônibus?": "svx-turismo-035",
    "O barco tem colete salva-vidas?": "svx-turismo-036",
    "O passeio de barco é seguro para crianças?": "svx-turismo-037",
    "Quanto tempo dura o passeio de barco?": "svx-turismo-038",
    "Tem alguém que fala inglês no barco?": "svx-turismo-039",
    "Onde posso comprar o ticket do barco?": "svx-turismo-040",
    "Tem desconto para idosos?": "svx-turismo-041",
    "Há desconto infantil?": "svx-turismo-042",
    "Você tem mapa da trilha?": "svx-turismo-043",
    "A trilha é difícil?": "svx-turismo-044",
    "Precisa de guia para fazer a trilha?": "svx-turismo-045",
    "Que horas é o pôr do sol no mirante?": "svx-turismo-046",
    "Onde fica o letreiro da cidade?": "svx-turismo-047",
    "Tem alguém para tirar foto nossa?": "svx-turismo-048",
    "Pode tirar uma foto nossa, por favor?": "svx-turismo-049",
    "Tem loja de lembranças aqui?": "svx-turismo-050",
    "Quero comprar um cartão-postal.": "svx-turismo-051",
    "Quero comprar ímã de geladeira.": "svx-turismo-052",
    "Tem camiseta da cidade?": "svx-turismo-053",
    "Quanto custa essa lembrança?": "svx-turismo-054",
    "Aceita cartão nesta loja?": "svx-turismo-055",
    "Tem outro tamanho de camiseta?": "svx-turismo-056",
    "Onde fica a praça principal?": "svx-turismo-057",
    "Qual é o nome dessa praça?": "svx-turismo-058",
    "Que horas a fonte liga?": "svx-turismo-059",
    "Tem apresentação folclórica hoje?": "svx-turismo-060",
    "Tem show gratuito à noite?": "svx-turismo-061",
    "Onde fica o teatro municipal?": "svx-turismo-062",
    "Tem visita guiada ao teatro?": "svx-turismo-063",
    "Onde é a parada do ônibus turístico?": "svx-turismo-064",
    "Quanto custa o ônibus turístico?": "svx-turismo-065",
    "O ônibus turístico passa de quanto em quanto tempo?": "svx-turismo-066",
    "Esse ônibus vai até a praia?": "svx-turismo-067",
    "Onde posso alugar uma bicicleta?": "svx-turismo-068",
    "Tem ciclovia até o parque?": "svx-turismo-069",
    "Quanto custa alugar a bicicleta por uma hora?": "svx-turismo-070",
    "Onde fica o centro histórico?": "svx-turismo-071",
    "Tem um guia local disponível?": "svx-turismo-072",
    "O tour passa pelo mercado?": "svx-turismo-073",
    "O tour para para almoçar?": "svx-turismo-074",
    "Quero um tour privado.": "svx-turismo-075",
    "Quanto custa um guia particular por dia?": "svx-turismo-076",
    "Tem tour em grupo pequeno?": "svx-turismo-077",
    "Qual é o tamanho máximo do grupo?": "svx-turismo-078",
    "Tem seguro no passeio?": "svx-turismo-079",
    "Preciso levar documento no passeio?": "svx-turismo-080",
    "O que preciso levar para a trilha?": "svx-turismo-081",
    "É preciso levar água?": "svx-turismo-082",
    "Tem loja perto da trilha?": "svx-turismo-083",
    "É seguro andar por aqui à noite?": "svx-turismo-084",
    "Tem policiamento turístico na praia?": "svx-turismo-085",
    "Onde fica o posto de informações na praia?": "svx-turismo-086",
    "Aparece um mapa no seu celular?": "svx-turismo-087",
    "Tem wi-fi gratuito no centro?": "svx-turismo-088",
    "Como chego ao mirante de metrô?": "svx-turismo-089",
    "Qual é o melhor horário para visitar?": "svx-turismo-090",
    "Vale mais a pena de manhã ou à tarde?": "svx-turismo-091",
    "Tem muita fila agora?": "svx-turismo-092",
    "Tem entrada combinada para dois museus?": "svx-turismo-093",
    "Esse ticket vale para o dia todo?": "svx-turismo-094",
    "Tem estacionamento perto?": "svx-turismo-095",
    "Tem bicicletário no parque?": "svx-turismo-096",
    "Qual é o tempo de espera agora?": "svx-turismo-097",
    "Obrigado pela dica, foi ótimo.": "svx-turismo-098",
    "A visita foi maravilhosa.": "svx-turismo-099",
    "Tem algum evento especial hoje?": "svx-turismo-100",
    "Preciso deixar um caução?": "svx-carro-006",
    "Aceita cartão de crédito para o caução?": "svx-carro-007",
    "Posso devolver o carro em outra cidade?": "svx-carro-008",
    "Tem taxa por devolver em outro lugar?": "svx-carro-009",
    "Qual é a quilometragem limite?": "svx-carro-010",
    "A quilometragem é livre?": "svx-carro-011",
    "O tanque está cheio?": "svx-carro-012",
    "Como funciona a devolução do combustível?": "svx-carro-013",
    "Tenho que devolver com o tanque cheio?": "svx-carro-014",
    "O carro tem ar-condicionado?": "svx-carro-015",
    "Tem espaço para cinco pessoas?": "svx-carro-016",
    "O porta-malas é grande?": "svx-carro-017",
    "Tem cadeirinha para criança?": "svx-carro-018",
    "Preciso de cadeirinha de bebê.": "svx-carro-019",
    "Tem suporte para celular?": "svx-carro-020",
    "O seguro cobre vidros?": "svx-carro-021",
    "O que fazer em caso de acidente?": "svx-carro-022",
    "O carro quebrou na estrada.": "svx-carro-023",
    "Pode mandar um guincho?": "svx-carro-024",
    "O guincho demora quanto tempo?": "svx-carro-025",
    "O pneu furou.": "svx-carro-026",
    "Onde fica o estepe?": "svx-carro-027",
    "A bateria descarregou.": "svx-carro-028",
    "Pode me ajudar a ligar o carro?": "svx-carro-029",
    "O carro está fazendo um barulho estranho.": "svx-carro-030",
    "A luz de injeção acendeu no painel.": "svx-carro-031",
    "Adicionou água no radiador?": "svx-carro-032",
    "O motor superaqueceu.": "svx-carro-033",
    "O carro não dá partida.": "svx-carro-034",
    "A chave não está virando.": "svx-carro-035",
    "O alarme não para de tocar.": "svx-carro-036",
    "Onde fica a locadora mais próxima?": "svx-carro-037",
    "Posso trocar de carro?": "svx-carro-038",
    "Este carro é pequeno demais.": "svx-carro-039",
    "Quero fazer um upgrade para um SUV.": "svx-carro-040",
    "Quanto custa o upgrade?": "svx-carro-041",
    "Tem carro com câmbio manual?": "svx-carro-042",
    "Nunca dirigi automático.": "svx-carro-043",
    "Como funciona o freio de mão eletrônico?": "svx-carro-044",
    "Onde fica o botão do pisca?": "svx-carro-045",
    "Como liga o farol?": "svx-carro-046",
    "Como abre o porta-malas?": "svx-carro-047",
    "Como ajusto o retrovisor?": "svx-carro-048",
    "O banco não desliza.": "svx-carro-049",
    "Como funciona o ar-condicionado deste modelo?": "svx-carro-050",
    "Onde fica o tanque de combustível?": "svx-carro-051",
    "O carro usa gasolina ou etanol?": "svx-carro-052",
    "Pode abastecer com etanol?": "svx-carro-053",
    "Enche o tanque, por favor.": "svx-carro-054",
    "Quero abastecer com gasolina aditivada.": "svx-carro-055",
    "O frentista lava o para-brisa?": "svx-carro-056",
    "Pode conferir a pressão dos pneus?": "svx-carro-057",
    "Onde calibro o pneu?": "svx-carro-058",
    "Onde fica o posto mais próximo?": "svx-carro-059",
    "O posto tem banheiro?": "svx-carro-060",
    "A estrada está interditada?": "svx-carro-061",
    "Tem pedágio no caminho?": "svx-carro-062",
    "O pedágio aceita cartão?": "svx-carro-063",
    "Quanto custa o pedágio até a praia?": "svx-carro-064",
    "Tem blitz na estrada?": "svx-carro-065",
    "Qual é o limite de velocidade aqui?": "svx-carro-066",
    "Pode estacionar aqui?": "svx-carro-067",
    "Tem parquímetro nesta rua?": "svx-carro-068",
    "O estacionamento aceita cartão?": "svx-carro-069",
    "Quanto custa estacionar por uma hora?": "svx-carro-070",
    "O estacionamento fecha à noite?": "svx-carro-071",
    "Tem vaga para carro grande?": "svx-carro-072",
    "Posso pagar a multa no banco?": "svx-carro-073",
    "Onde fica o Detran?": "svx-carro-074",
    "Perdi meus documentos do carro.": "svx-carro-075",
    "O policial pediu meus documentos.": "svx-carro-076",
    "A carteira de motorista internacional vale aqui?": "svx-carro-077",
    "Meu carro está no nome do meu amigo.": "svx-carro-078",
    "Preciso de autorização para dirigir o carro dele?": "svx-carro-079",
    "O carro foi rebocado.": "svx-carro-080",
    "Onde posso retirar o carro rebocado?": "svx-carro-081",
    "Quanto custa tirar o carro do pátio?": "svx-carro-082",
    "Pode me indicar uma oficina?": "svx-carro-083",
    "A oficina fala inglês?": "svx-carro-084",
    "Quanto custa o reparo?": "svx-carro-085",
    "Pode fazer um orçamento?": "svx-carro-086",
    "O reparo fica pronto hoje?": "svx-carro-087",
    "Preciso de carro reserva.": "svx-carro-088",
    "A locadora cobre o conserto?": "svx-carro-089",
    "Tirei fotos do carro na retirada.": "svx-carro-090",
    "Tem arranhão novo na porta.": "svx-carro-091",
    "Quero registrar o estado do carro.": "svx-carro-092",
    "Pode anotar os danos na ficha?": "svx-carro-093",
    "O carro está com cheiro de fumaça.": "svx-carro-094",
    "Tem cinto para todos os passageiros?": "svx-carro-095",
    "As luzes de freio funcionam?": "svx-carro-096",
    "A gasolina está acabando.": "svx-carro-097",
    "Onde fica a próxima saída da rodovia?": "svx-carro-098",
    "Obrigado, a devolução foi tranquila.": "svx-carro-099",
    "Posso ter o recibo da locação?": "svx-carro-100",
    "Preciso registrar um boletim de ocorrência.": "svx-perdidos-006",
    "Tem uma delegacia de turistas aqui?": "svx-perdidos-008",
    "Quero fazer um B.O. de perda.": "svx-perdidos-009",
    "Quero fazer um B.O. de roubo.": "svx-perdidos-010",
    "Preciso de uma cópia do boletim.": "svx-perdidos-011",
    "O boletim serve para o seguro?": "svx-perdidos-012",
    "Quanto tempo demora o registro?": "svx-perdidos-013",
    "Preciso de intérprete?": "svx-perdidos-014",
    "Falo só um pouco de português.": "svx-perdidos-015",
    "Meu passaporte foi roubado.": "svx-perdidos-016",
    "O meu passaporte sumiu.": "svx-perdidos-017",
    "Preciso de um comprovante para o consulado.": "svx-perdidos-018",
    "Onde fica o consulado do meu país?": "svx-perdidos-019",
    "Meu visto estava na mochila.": "svx-perdidos-020",
    "Sumiu o meu cartão de crédito.": "svx-perdidos-021",
    "Quero cancelar o cartão perdido.": "svx-perdidos-022",
    "O celular estava no meu bolso.": "svx-perdidos-023",
    "Lembro do rosto do rapaz.": "svx-perdidos-024",
    "Ele estava de camiseta preta.": "svx-perdidos-025",
    "O roubo foi perto do mercado.": "svx-perdidos-026",
    "Tinha câmeras no local?": "svx-perdidos-027",
    "Posso ver as câmeras?": "svx-perdidos-028",
    "Ocorreu ontem à noite.": "svx-perdidos-029",
    "Ocorreu por volta das três horas.": "svx-perdidos-030",
    "Estava escuro, não vi bem.": "svx-perdidos-031",
    "Consegui guardar o número do aparelho.": "svx-perdidos-032",
    "O número do IMEI está na caixa.": "svx-perdidos-033",
    "Quero rastrear meu celular.": "svx-perdidos-034",
    "O celular está desligado agora.": "svx-perdidos-035",
    "Já bloquei a linha.": "svx-perdidos-036",
    "Preciso da segunda via do chip.": "svx-perdidos-037",
    "A operadora pediu o boletim.": "svx-perdidos-038",
    "Achei uma carteira na rua.": "svx-perdidos-039",
    "Entreguei um documento achado.": "svx-perdidos-040",
    "Alguém entregou meu documento?": "svx-perdidos-041",
    "Achei uma mala no aeroporto.": "svx-perdidos-042",
    "Perdi a mala no ônibus.": "svx-perdidos-043",
    "Deixei o guarda-chuva no táxi.": "svx-perdidos-044",
    "Deixei minha bolsa no restaurante.": "svx-perdidos-045",
    "Alguém achou uma bolsa aqui?": "svx-perdidos-046",
    "Tem achados e perdidos no shopping?": "svx-perdidos-047",
    "O balcão de achados e perdidos funciona hoje?": "svx-perdidos-048",
    "Descreva a bolsa: é marrom de couro.": "svx-perdidos-049",
    "A bolsa tinha um notebook dentro.": "svx-perdidos-050",
    "Tinha documentos e dinheiro.": "svx-perdidos-051",
    "O dinheiro não importa, quero os documentos.": "svx-perdidos-052",
    "Posso deixar meu contato?": "svx-perdidos-053",
    "Meu telefone é este aqui.": "svx-perdidos-054",
    "Pode me ligar se achar?": "svx-perdidos-055",
    "Deixei meu e-mail na ficha.": "svx-perdidos-056",
    "Vou passar amanhã para perguntar.": "svx-perdidos-057",
    "Tem outra câmera na entrada?": "svx-perdidos-058",
    "O guarda viu alguém correndo?": "svx-perdidos-059",
    "Vi o homem sair correndo.": "svx-perdidos-060",
    "Ele levou a bicicleta.": "svx-perdidos-061",
    "Minha bicicleta foi furtada.": "svx-perdidos-062",
    "A bicicleta estava presa no poste.": "svx-perdidos-063",
    "A corrente era de aço.": "svx-perdidos-064",
    "O furto foi na garagem do prédio.": "svx-perdidos-065",
    "O carro foi arrombado.": "svx-perdidos-066",
    "Eu quero ouvir.": "pt-b-235-ex1",
    "Hoje eu quero ouvir.": "pt-b-235-ex2",
    "A que horas o teatro fecha?": "pt-t-241-ex1",
    "Desculpe, a que horas o teatro fecha?": "pt-t-241-ex2",
    "Seria possível enviar uma proposta?": "pt-p-230-ex1",
    "Bom dia, seria possível enviar uma proposta?": "pt-p-230-ex2",
    "Eu quero olhar.": "pt-b-236-ex1",
    "Hoje eu quero olhar.": "pt-b-236-ex2",
    "A que horas a estação de trem fecha?": "pt-t-242-ex1",
    "Desculpe, a que horas a estação de trem fecha?": "pt-t-242-ex2",
    "Seria possível discutir o contrato?": "pt-p-231-ex1",
    "Bom dia, seria possível discutir o contrato?": "pt-p-231-ex2",
    "Eu quero ajudar.": "pt-b-237-ex1",
    "Hoje eu quero ajudar.": "pt-b-237-ex2",
    "A que horas o aeroporto fecha?": "pt-t-243-ex1",
    "Desculpe, a que horas o aeroporto fecha?": "pt-t-243-ex2",
    "Seria possível confirmar entrega?": "pt-p-232-ex1",
    "Bom dia, seria possível confirmar entrega?": "pt-p-232-ex2",
    "Eu quero esperar.": "pt-b-238-ex1",
    "Hoje eu quero esperar.": "pt-b-238-ex2",
    "A que horas a igreja fecha?": "pt-t-244-ex1",
    "Desculpe, a que horas a igreja fecha?": "pt-t-244-ex2",
    "Seria possível cancelar o pedido?": "pt-p-233-ex1",
    "Bom dia, seria possível cancelar o pedido?": "pt-p-233-ex2",
    "Eu quero ligar.": "pt-b-239-ex1",
    "Hoje eu quero ligar.": "pt-b-239-ex2",
    "A que horas o parque fecha?": "pt-t-245-ex1",
    "Desculpe, a que horas o parque fecha?": "pt-t-245-ex2",
    "Seria possível mudar o prazo?": "pt-p-234-ex1",
    "Bom dia, seria possível mudar o prazo?": "pt-p-234-ex2",
    "Eu quero pegar.": "pt-b-240-ex1",
    "Hoje eu quero pegar.": "pt-b-240-ex2",
    "A que horas a ponte fecha?": "pt-t-246-ex1",
    "Desculpe, a que horas a ponte fecha?": "pt-t-246-ex2",
    "Seria possível anexar os documentos?": "pt-p-235-ex1",
    "Bom dia, seria possível anexar os documentos?": "pt-p-235-ex2",
    "Eu quero entender.": "pt-b-241-ex1",
    "Hoje eu quero entender.": "pt-b-241-ex2",
    "A que horas o porto fecha?": "pt-t-247-ex1",
    "Desculpe, a que horas o porto fecha?": "pt-t-247-ex2",
    "Seria possível marcar uma reunião?": "pt-p-236-ex1",
    "Bom dia, seria possível marcar uma reunião?": "pt-p-236-ex2",
    "Eu quero saber.": "pt-b-242-ex1",
    "Hoje eu quero saber.": "pt-b-242-ex2",
    "A que horas a padaria fecha?": "pt-t-248-ex1",
    "Desculpe, a que horas a padaria fecha?": "pt-t-248-ex2",
    "Seria possível organizar a viagem?": "pt-p-237-ex1",
    "Bom dia, seria possível organizar a viagem?": "pt-p-237-ex2",
    "Eu quero ver.": "pt-b-243-ex1",
    "Hoje eu quero ver.": "pt-b-243-ex2",
    "A que horas a sorveteria fecha?": "pt-t-249-ex1",
    "Desculpe, a que horas a sorveteria fecha?": "pt-t-249-ex2",
    "Seria possível verificar disponibilidade?": "pt-p-238-ex1",
    "Bom dia, seria possível verificar disponibilidade?": "pt-p-238-ex2",
    "Eu quero sentir.": "pt-b-244-ex1",
    "Hoje eu quero sentir.": "pt-b-244-ex2",
    "A que horas a banca de jornal fecha?": "pt-t-250-ex1",
    "Desculpe, a que horas a banca de jornal fecha?": "pt-t-250-ex2",
    "Seria possível obter um reembolso?": "pt-p-239-ex1",
    "Bom dia, seria possível obter um reembolso?": "pt-p-239-ex2",
    "Eu quero abrir.": "pt-b-245-ex1",
    "Hoje eu quero abrir.": "pt-b-245-ex2",
    "o banheiro está aberto hoje?": "pt-t-251-ex1",
    "Desculpe, o banheiro está aberto hoje?": "pt-t-251-ex2",
    "Seria possível ter um orçamento?": "pt-p-240-ex1",
    "Bom dia, seria possível ter um orçamento?": "pt-p-240-ex2",
    "Eu quero fechar.": "pt-b-246-ex1",
    "Hoje eu quero fechar.": "pt-b-246-ex2",
    "a estação está aberto hoje?": "pt-t-252-ex1",
    "Desculpe, a estação está aberto hoje?": "pt-t-252-ex2",
    "Seria possível esclarecer um pedido?": "pt-p-241-ex1",
    "Bom dia, seria possível esclarecer um pedido?": "pt-p-241-ex2",
    "Eu quero começar.": "pt-b-247-ex1",
    "Hoje eu quero começar.": "pt-b-247-ex2",
    "o museu está aberto hoje?": "pt-t-253-ex1",
    "Desculpe, o museu está aberto hoje?": "pt-t-253-ex2",
    "Seria possível confirmar o pedido?": "pt-p-242-ex1",
    "Bom dia, seria possível confirmar o pedido?": "pt-p-242-ex2",
    "Eu quero terminar.": "pt-b-248-ex1",
    "Hoje eu quero terminar.": "pt-b-248-ex2",
    "a farmácia está aberto hoje?": "pt-t-254-ex1",
    "Desculpe, a farmácia está aberto hoje?": "pt-t-254-ex2",
    "Seria possível verificar o status do pedido?": "pt-p-243-ex1",
    "Bom dia, seria possível verificar o status do pedido?": "pt-p-243-ex2",
    "Eu quero escolher.": "pt-b-249-ex1",
    "Hoje eu quero escolher.": "pt-b-249-ex2",
    "o supermercado está aberto hoje?": "pt-t-255-ex1",
    "Desculpe, o supermercado está aberto hoje?": "pt-t-255-ex2",
    "Seria possível deixar uma mensagem?": "pt-p-244-ex1",
    "Bom dia, seria possível deixar uma mensagem?": "pt-p-244-ex2",
    "Eu quero tentar.": "pt-b-250-ex1",
    "Hoje eu quero tentar.": "pt-b-250-ex2",
    "o banco está aberto hoje?": "pt-t-256-ex1",
    "Desculpe, o banco está aberto hoje?": "pt-t-256-ex2",
    "Seria possível agendar uma entrevista?": "pt-p-245-ex1",
    "Bom dia, seria possível agendar uma entrevista?": "pt-p-245-ex2",
    "Eu não quero comer.": "pt-b-251-ex1",
    "Hoje eu não quero comer.": "pt-b-251-ex2",
    "o correio está aberto hoje?": "pt-t-257-ex1",
    "Desculpe, o correio está aberto hoje?": "pt-t-257-ex2",
    "Amanhã seria possível mudar a data?": "pt-p-246-ex1",
    "Bom dia, seria possível mudar a data?": "pt-p-246-ex2",
    "Eu não quero dormir.": "pt-b-252-ex1",
    "Hoje eu não quero dormir.": "pt-b-252-ex2",
    "o bar está aberto hoje?": "pt-t-258-ex1",
    "Desculpe, o bar está aberto hoje?": "pt-t-258-ex2",
    "Seria possível iniciar uma colaboração?": "pt-p-247-ex1",
    "Bom dia, seria possível iniciar uma colaboração?": "pt-p-247-ex2",
    "Eu não quero trabalhar.": "pt-b-253-ex1",
    "Hoje eu não quero trabalhar.": "pt-b-253-ex2",
    "o restaurante está aberto hoje?": "pt-t-259-ex1",
    "Desculpe, o restaurante está aberto hoje?": "pt-t-259-ex2",
    "Seria possível marcar uma consulta?": "pt-p-248-ex1",
    "Bom dia, seria possível marcar uma consulta?": "pt-p-248-ex2",
    "Eu não quero estudar.": "pt-b-254-ex1",
    "Hoje eu não quero estudar.": "pt-b-254-ex2",
    "o hotel está aberto hoje?": "pt-t-260-ex1",
    "Desculpe, o hotel está aberto hoje?": "pt-t-260-ex2",
    "Seria possível pagar o sinal?": "pt-p-249-ex1",
    "Bom dia, seria possível pagar o sinal?": "pt-p-249-ex2",
    "Eu não quero sair.": "pt-b-255-ex1",
    "Hoje eu não quero sair.": "pt-b-255-ex2",
    "o ponto de ônibus está aberto hoje?": "pt-t-261-ex1",
    "Desculpe, o ponto de ônibus está aberto hoje?": "pt-t-261-ex2",
    "Seria possível receber uma cotação?": "pt-p-250-ex1",
    "Bom dia, seria possível receber uma cotação?": "pt-p-250-ex2",
    "Eu não quero vir.": "pt-b-256-ex1",
    "Hoje eu não quero vir.": "pt-b-256-ex2",
    "o estacionamento está aberto hoje?": "pt-t-262-ex1",
    "Desculpe, o estacionamento está aberto hoje?": "pt-t-262-ex2",
    "Podemos confirmar o compromisso?": "pt-p-251-ex1",
    "Bom dia, podemos confirmar o compromisso?": "pt-p-251-ex2",
    "Eu não quero ir.": "pt-b-257-ex1",
    "Hoje eu não quero ir.": "pt-b-257-ex2",
    "a praça está aberto hoje?": "pt-t-263-ex1",
    "Desculpe, a praça está aberto hoje?": "pt-t-263-ex2",
    "Podemos pedir um orçamento?": "pt-p-252-ex1",
    "Bom dia, podemos pedir um orçamento?": "pt-p-252-ex2",
    "Eu não quero partir.": "pt-b-258-ex1",
    "Hoje eu não quero partir.": "pt-b-258-ex2",
    "a catedral está aberto hoje?": "pt-t-264-ex1",
    "Desculpe, a catedral está aberto hoje?": "pt-t-264-ex2",
    "Podemos organizar uma reunião?": "pt-p-253-ex1",
    "Bom dia, podemos organizar uma reunião?": "pt-p-253-ex2",
    "Eu não quero chegar.": "pt-b-259-ex1",
    "Hoje eu não quero chegar.": "pt-b-259-ex2",
    "o mercado está aberto hoje?": "pt-t-265-ex1",
    "Desculpe, o mercado está aberto hoje?": "pt-t-265-ex2",
    "Podemos agradecer pela disponibilidade?": "pt-p-254-ex1",
    "Bom dia, podemos agradecer pela disponibilidade?": "pt-p-254-ex2",
    "Eu não quero comprar.": "pt-b-260-ex1",
    "Hoje eu não quero comprar.": "pt-b-260-ex2",
    "a praia está aberto hoje?": "pt-t-266-ex1",
    "Desculpe, a praia está aberto hoje?": "pt-t-266-ex2",
    "Podemos enviar a fatura?": "pt-p-255-ex1",
    "Bom dia, podemos enviar a fatura?": "pt-p-255-ex2",
    "Eu não quero pagar.": "pt-b-261-ex1",
    "Hoje eu não quero pagar.": "pt-b-261-ex2",
    "o centro comercial está aberto hoje?": "pt-t-267-ex1",
    "Desculpe, o centro comercial está aberto hoje?": "pt-t-267-ex2",
    "Podemos verificar preços?": "pt-p-256-ex1",
    "Bom dia, podemos verificar preços?": "pt-p-256-ex2",
    "Eu não quero falar.": "pt-b-262-ex1",
    "Hoje eu não quero falar.": "pt-b-262-ex2",
    "o hospital está aberto hoje?": "pt-t-268-ex1",
    "Desculpe, o hospital está aberto hoje?": "pt-t-268-ex2",
    "Podemos reservar uma mesa?": "pt-p-257-ex1",
    "Bom dia, podemos reservar uma mesa?": "pt-p-257-ex2",
    "Eu não quero escrever.": "pt-b-263-ex1",
    "Hoje eu não quero escrever.": "pt-b-263-ex2",
    "a biblioteca está aberto hoje?": "pt-t-269-ex1",
    "Desculpe, a biblioteca está aberto hoje?": "pt-t-269-ex2",
    "Podemos modificar sua reserva?": "pt-p-258-ex1",
    "Bom dia, podemos modificar sua reserva?": "pt-p-258-ex2",
    "Eu não quero ler.": "pt-b-264-ex1",
    "Hoje eu não quero ler.": "pt-b-264-ex2",
    "o cinema está aberto hoje?": "pt-t-270-ex1",
    "Desculpe, o cinema está aberto hoje?": "pt-t-270-ex2",
    "Podemos solicitar um reembolso?": "pt-p-259-ex1",
    "Bom dia, podemos solicitar um reembolso?": "pt-p-259-ex2",
    "Eu não quero ouvir.": "pt-b-265-ex1",
    "Hoje eu não quero ouvir.": "pt-b-265-ex2",
    "o teatro está aberto hoje?": "pt-t-271-ex1",
    "Desculpe, o teatro está aberto hoje?": "pt-t-271-ex2",
    "Podemos enviar uma proposta?": "pt-p-260-ex1",
    "Bom dia, podemos enviar uma proposta?": "pt-p-260-ex2",
    "Eu não quero olhar.": "pt-b-266-ex1",
    "Hoje eu não quero olhar.": "pt-b-266-ex2",
    "a estação de trem está aberto hoje?": "pt-t-272-ex1",
    "Desculpe, a estação de trem está aberto hoje?": "pt-t-272-ex2",
    "Podemos discutir o contrato?": "pt-p-261-ex1",
    "Bom dia, podemos discutir o contrato?": "pt-p-261-ex2",
    "Eu não quero ajudar.": "pt-b-267-ex1",
    "Hoje eu não quero ajudar.": "pt-b-267-ex2",
    "o aeroporto está aberto hoje?": "pt-t-273-ex1",
    "Desculpe, o aeroporto está aberto hoje?": "pt-t-273-ex2",
    "Podemos confirmar entrega?": "pt-p-262-ex1",
    "Bom dia, podemos confirmar entrega?": "pt-p-262-ex2",
    "Eu não quero esperar.": "pt-b-268-ex1",
    "Hoje eu não quero esperar.": "pt-b-268-ex2",
    "a igreja está aberto hoje?": "pt-t-274-ex1",
    "Desculpe, a igreja está aberto hoje?": "pt-t-274-ex2",
    "Podemos cancelar o pedido?": "pt-p-263-ex1",
    "Bom dia, podemos cancelar o pedido?": "pt-p-263-ex2",
    "Eu não quero ligar.": "pt-b-269-ex1",
    "Hoje eu não quero ligar.": "pt-b-269-ex2",
    "o parque está aberto hoje?": "pt-t-275-ex1",
    "Desculpe, o parque está aberto hoje?": "pt-t-275-ex2",
    "Podemos mudar o prazo?": "pt-p-264-ex1",
    "Bom dia, podemos mudar o prazo?": "pt-p-264-ex2",
    "Eu não quero pegar.": "pt-b-270-ex1",
    "Hoje eu não quero pegar.": "pt-b-270-ex2",
    "a ponte está aberto hoje?": "pt-t-276-ex1",
    "Desculpe, a ponte está aberto hoje?": "pt-t-276-ex2",
    "Podemos anexar os documentos?": "pt-p-265-ex1",
    "Bom dia, podemos anexar os documentos?": "pt-p-265-ex2",
    "Eu não quero entender.": "pt-b-271-ex1",
    "Hoje eu não quero entender.": "pt-b-271-ex2",
    "o porto está aberto hoje?": "pt-t-277-ex1",
    "Desculpe, o porto está aberto hoje?": "pt-t-277-ex2",
    "Podemos marcar uma reunião?": "pt-p-266-ex1",
    "Bom dia, podemos marcar uma reunião?": "pt-p-266-ex2",
    "Eu não quero saber.": "pt-b-272-ex1",
    "Hoje eu não quero saber.": "pt-b-272-ex2",
    "a padaria está aberto hoje?": "pt-t-278-ex1",
    "Desculpe, a padaria está aberto hoje?": "pt-t-278-ex2",
    "Podemos organizar a viagem?": "pt-p-267-ex1",
    "Bom dia, podemos organizar a viagem?": "pt-p-267-ex2",
    "Eu não quero ver.": "pt-b-273-ex1",
    "Hoje eu não quero ver.": "pt-b-273-ex2",
    "a sorveteria está aberto hoje?": "pt-t-279-ex1",
    "Desculpe, a sorveteria está aberto hoje?": "pt-t-279-ex2",
    "Podemos verificar disponibilidade?": "pt-p-268-ex1",
    "Bom dia, podemos verificar disponibilidade?": "pt-p-268-ex2",
    "Eu não quero sentir.": "pt-b-274-ex1",
    "Hoje eu não quero sentir.": "pt-b-274-ex2",
    "a banca de jornal está aberto hoje?": "pt-t-280-ex1",
    "Desculpe, a banca de jornal está aberto hoje?": "pt-t-280-ex2",
    "Podemos obter um reembolso?": "pt-p-269-ex1",
    "Bom dia, podemos obter um reembolso?": "pt-p-269-ex2",
    "Eu não quero abrir.": "pt-b-275-ex1",
    "Hoje eu não quero abrir.": "pt-b-275-ex2",
    "A que distância fica o banheiro?": "pt-t-281-ex1",
    "Desculpe, a que distância fica o banheiro?": "pt-t-281-ex2",
    "Podemos ter um orçamento?": "pt-p-270-ex1",
    "Bom dia, podemos ter um orçamento?": "pt-p-270-ex2",
    "Eu não quero fechar.": "pt-b-276-ex1",
    "Hoje eu não quero fechar.": "pt-b-276-ex2",
    "A que distância fica a estação?": "pt-t-282-ex1",
    "Desculpe, a que distância fica a estação?": "pt-t-282-ex2",
    "Podemos esclarecer um pedido?": "pt-p-271-ex1",
    "Bom dia, podemos esclarecer um pedido?": "pt-p-271-ex2",
    "Eu não quero começar.": "pt-b-277-ex1",
    "Hoje eu não quero começar.": "pt-b-277-ex2",
    "A que distância fica o museu?": "pt-t-283-ex1",
    "Desculpe, a que distância fica o museu?": "pt-t-283-ex2",
    "Podemos confirmar o pedido?": "pt-p-272-ex1",
    "Bom dia, podemos confirmar o pedido?": "pt-p-272-ex2",
    "Eu não quero terminar.": "pt-b-278-ex1",
    "Hoje eu não quero terminar.": "pt-b-278-ex2",
    "A que distância fica a farmácia?": "pt-t-284-ex1",
    "Desculpe, a que distância fica a farmácia?": "pt-t-284-ex2",
    "Podemos verificar o status do pedido?": "pt-p-273-ex1",
    "Bom dia, podemos verificar o status do pedido?": "pt-p-273-ex2",
    "Eu não quero escolher.": "pt-b-279-ex1",
    "Hoje eu não quero escolher.": "pt-b-279-ex2",
    "A que distância fica o supermercado?": "pt-t-285-ex1",
    "Desculpe, a que distância fica o supermercado?": "pt-t-285-ex2",
    "Podemos deixar uma mensagem?": "pt-p-274-ex1",
    "Bom dia, podemos deixar uma mensagem?": "pt-p-274-ex2",
    "Eu não quero tentar.": "pt-b-280-ex1",
    "Hoje eu não quero tentar.": "pt-b-280-ex2",
    "A que distância fica o banco?": "pt-t-286-ex1",
    "Desculpe, a que distância fica o banco?": "pt-t-286-ex2",
    "Podemos agendar uma entrevista?": "pt-p-275-ex1",
    "Bom dia, podemos agendar uma entrevista?": "pt-p-275-ex2",
    "Posso comer?": "pt-b-281-ex1",
    "Agora posso comer?": "pt-b-281-ex2",
    "A que distância fica o correio?": "pt-t-287-ex1",
    "Desculpe, a que distância fica o correio?": "pt-t-287-ex2",
    "Podemos mudar a data?": "pt-p-276-ex1",
    "Bom dia, podemos mudar a data?": "pt-p-276-ex2",
    "Posso dormir?": "pt-b-282-ex1",
    "Agora posso dormir?": "pt-b-282-ex2",
    "A que distância fica o bar?": "pt-t-288-ex1",
    "Desculpe, a que distância fica o bar?": "pt-t-288-ex2",
    "Podemos iniciar uma colaboração?": "pt-p-277-ex1",
    "Bom dia, podemos iniciar uma colaboração?": "pt-p-277-ex2",
    "Posso trabalhar?": "pt-b-283-ex1",
    "Agora posso trabalhar?": "pt-b-283-ex2",
    "A que distância fica o restaurante?": "pt-t-289-ex1",
    "Desculpe, a que distância fica o restaurante?": "pt-t-289-ex2",
    "Podemos marcar uma consulta?": "pt-p-278-ex1",
    "Bom dia, podemos marcar uma consulta?": "pt-p-278-ex2",
    "Posso estudar?": "pt-b-284-ex1",
    "Agora posso estudar?": "pt-b-284-ex2",
    "A que distância fica o hotel?": "pt-t-290-ex1",
    "Desculpe, a que distância fica o hotel?": "pt-t-290-ex2",
    "Podemos pagar o sinal?": "pt-p-279-ex1",
    "Bom dia, podemos pagar o sinal?": "pt-p-279-ex2",
    "Posso sair?": "pt-b-285-ex1",
    "Agora posso sair?": "pt-b-285-ex2",
    "A que distância fica o ponto de ônibus?": "pt-t-291-ex1",
    "Desculpe, a que distância fica o ponto de ônibus?": "pt-t-291-ex2",
    "Podemos receber uma cotação?": "pt-p-280-ex1",
    "Bom dia, podemos receber uma cotação?": "pt-p-280-ex2",
    "Posso vir?": "pt-b-286-ex1",
    "Agora posso vir?": "pt-b-286-ex2",
    "A que distância fica o estacionamento?": "pt-t-292-ex1",
    "Desculpe, a que distância fica o estacionamento?": "pt-t-292-ex2",
    "Eu gostaria de confirmar o compromisso.": "pt-p-281-ex1",
    "Com prazer, eu gostaria de confirmar o compromisso.": "pt-p-281-ex2",
    "Posso ir?": "pt-b-287-ex1",
    "Agora posso ir?": "pt-b-287-ex2",
    "A que distância fica a praça?": "pt-t-293-ex1",
    "Desculpe, a que distância fica a praça?": "pt-t-293-ex2",
    "Eu gostaria de pedir um orçamento.": "pt-p-282-ex1",
    "Com prazer, eu gostaria de pedir um orçamento.": "pt-p-282-ex2",
    "Posso partir?": "pt-b-288-ex1",
    "Agora posso partir?": "pt-b-288-ex2",
    "A que distância fica a catedral?": "pt-t-294-ex1",
    "Desculpe, a que distância fica a catedral?": "pt-t-294-ex2",
    "Eu gostaria de organizar uma reunião.": "pt-p-283-ex1",
    "Com prazer, eu gostaria de organizar uma reunião.": "pt-p-283-ex2",
    "Posso chegar?": "pt-b-289-ex1",
    "Agora posso chegar?": "pt-b-289-ex2",
    "A que distância fica o mercado?": "pt-t-295-ex1",
    "Desculpe, a que distância fica o mercado?": "pt-t-295-ex2",
    "Eu gostaria de agradecer pela disponibilidade.": "pt-p-284-ex1",
    "Com prazer, eu gostaria de agradecer pela disponibilidade.": "pt-p-284-ex2",
    "Posso comprar?": "pt-b-290-ex1",
    "Agora posso comprar?": "pt-b-290-ex2",
    "A que distância fica a praia?": "pt-t-296-ex1",
    "Desculpe, a que distância fica a praia?": "pt-t-296-ex2",
    "Eu gostaria de enviar a fatura.": "pt-p-285-ex1",
    "Com prazer, eu gostaria de enviar a fatura.": "pt-p-285-ex2",
    "Posso pagar?": "pt-b-291-ex1",
    "Agora posso pagar?": "pt-b-291-ex2",
    "A que distância fica o centro comercial?": "pt-t-297-ex1",
    "Desculpe, a que distância fica o centro comercial?": "pt-t-297-ex2",
    "Eu gostaria de verificar preços.": "pt-p-286-ex1",
    "Com prazer, eu gostaria de verificar preços.": "pt-p-286-ex2",
    "Posso falar?": "pt-b-292-ex1",
    "Agora posso falar?": "pt-b-292-ex2",
    "A que distância fica o hospital?": "pt-t-298-ex1",
    "Desculpe, a que distância fica o hospital?": "pt-t-298-ex2",
    "Eu gostaria de reservar uma mesa.": "pt-p-287-ex1",
    "Com prazer, eu gostaria de reservar uma mesa.": "pt-p-287-ex2",
    "Posso escrever?": "pt-b-293-ex1",
    "Agora posso escrever?": "pt-b-293-ex2",
    "A que distância fica a biblioteca?": "pt-t-299-ex1",
    "Desculpe, a que distância fica a biblioteca?": "pt-t-299-ex2",
    "Eu gostaria de modificar sua reserva.": "pt-p-288-ex1",
    "Com prazer, eu gostaria de modificar sua reserva.": "pt-p-288-ex2",
    "Posso ler?": "pt-b-294-ex1",
    "Agora posso ler?": "pt-b-294-ex2",
    "A que distância fica o cinema?": "pt-t-300-ex1",
    "Desculpe, a que distância fica o cinema?": "pt-t-300-ex2",
    "Eu gostaria de solicitar um reembolso.": "pt-p-289-ex1",
    "Com prazer, eu gostaria de solicitar um reembolso.": "pt-p-289-ex2",
    "Posso ouvir?": "pt-b-295-ex1",
    "Agora posso ouvir?": "pt-b-295-ex2",
    "A que distância fica o teatro?": "pt-t-301-ex1",
    "Desculpe, a que distância fica o teatro?": "pt-t-301-ex2",
    "Eu gostaria de enviar uma proposta.": "pt-p-290-ex1",
    "Com prazer, eu gostaria de enviar uma proposta.": "pt-p-290-ex2",
    "Posso olhar?": "pt-b-296-ex1",
    "Agora posso olhar?": "pt-b-296-ex2",
    "A que distância fica a estação de trem?": "pt-t-302-ex1",
    "Desculpe, a que distância fica a estação de trem?": "pt-t-302-ex2",
    "Eu gostaria de discutir o contrato.": "pt-p-291-ex1",
    "Com prazer, eu gostaria de discutir o contrato.": "pt-p-291-ex2",
    "Posso ajudar?": "pt-b-297-ex1",
    "Agora posso ajudar?": "pt-b-297-ex2",
    "A que distância fica o aeroporto?": "pt-t-303-ex1",
    "Desculpe, a que distância fica o aeroporto?": "pt-t-303-ex2",
    "Eu gostaria de confirmar entrega.": "pt-p-292-ex1",
    "Com prazer, eu gostaria de confirmar entrega.": "pt-p-292-ex2",
    "Posso esperar?": "pt-b-298-ex1",
    "Agora posso esperar?": "pt-b-298-ex2",
    "A que distância fica a igreja?": "pt-t-304-ex1",
    "Desculpe, a que distância fica a igreja?": "pt-t-304-ex2",
    "Eu gostaria de cancelar o pedido.": "pt-p-293-ex1",
    "Com prazer, eu gostaria de cancelar o pedido.": "pt-p-293-ex2",
    "Posso ligar?": "pt-b-299-ex1",
    "Agora posso ligar?": "pt-b-299-ex2",
    "A que distância fica o parque?": "pt-t-305-ex1",
    "Desculpe, a que distância fica o parque?": "pt-t-305-ex2",
    "Eu gostaria de mudar o prazo.": "pt-p-294-ex1",
    "Com prazer, eu gostaria de mudar o prazo.": "pt-p-294-ex2",
    "Posso pegar?": "pt-b-300-ex1",
    "Agora posso pegar?": "pt-b-300-ex2",
    "A que distância fica a ponte?": "pt-t-306-ex1",
    "Desculpe, a que distância fica a ponte?": "pt-t-306-ex2",
    "Eu gostaria de anexar os documentos.": "pt-p-295-ex1",
    "Com prazer, eu gostaria de anexar os documentos.": "pt-p-295-ex2",
    "Posso entender?": "pt-b-301-ex1",
    "Agora posso entender?": "pt-b-301-ex2",
    "A que distância fica o porto?": "pt-t-307-ex1",
    "Desculpe, a que distância fica o porto?": "pt-t-307-ex2",
    "Eu gostaria de marcar uma reunião.": "pt-p-296-ex1",
    "Com prazer, eu gostaria de marcar uma reunião.": "pt-p-296-ex2",
    "Posso saber?": "pt-b-302-ex1",
    "Agora posso saber?": "pt-b-302-ex2",
    "A que distância fica a padaria?": "pt-t-308-ex1",
    "Desculpe, a que distância fica a padaria?": "pt-t-308-ex2",
    "Eu gostaria de organizar a viagem.": "pt-p-297-ex1",
    "Com prazer, eu gostaria de organizar a viagem.": "pt-p-297-ex2",
    "Posso ver?": "pt-b-303-ex1",
    "Agora posso ver?": "pt-b-303-ex2",
    "A que distância fica a sorveteria?": "pt-t-309-ex1",
    "Desculpe, a que distância fica a sorveteria?": "pt-t-309-ex2",
    "Eu gostaria de verificar disponibilidade.": "pt-p-298-ex1",
    "Com prazer, eu gostaria de verificar disponibilidade.": "pt-p-298-ex2",
    "Posso sentir?": "pt-b-304-ex1",
    "Agora posso sentir?": "pt-b-304-ex2",
    "A que distância fica a banca de jornal?": "pt-t-310-ex1",
    "Desculpe, a que distância fica a banca de jornal?": "pt-t-310-ex2",
    "Eu gostaria de obter um reembolso.": "pt-p-299-ex1",
    "Com prazer, eu gostaria de obter um reembolso.": "pt-p-299-ex2",
    "Posso abrir?": "pt-b-305-ex1",
    "Agora posso abrir?": "pt-b-305-ex2",
    "um café para mim, por favor.": "pt-t-311-ex1",
    "Então, um café para mim, por favor.": "pt-t-311-ex2",
    "Eu gostaria de ter um orçamento.": "pt-p-300-ex1",
    "Com prazer, eu gostaria de ter um orçamento.": "pt-p-300-ex2",
    "Posso fechar?": "pt-b-306-ex1",
    "Agora posso fechar?": "pt-b-306-ex2",
    "um chá para mim, por favor.": "pt-t-312-ex1",
    "Então, um chá para mim, por favor.": "pt-t-312-ex2",
    "Eu gostaria de esclarecer um pedido.": "pt-p-301-ex1",
    "Com prazer, eu gostaria de esclarecer um pedido.": "pt-p-301-ex2",
    "Posso começar?": "pt-b-307-ex1",
    "Agora posso começar?": "pt-b-307-ex2",
    "um capuccino para mim, por favor.": "pt-t-313-ex1",
    "Então, um capuccino para mim, por favor.": "pt-t-313-ex2",
    "Eu gostaria de confirmar o pedido.": "pt-p-302-ex1",
    "Com prazer, eu gostaria de confirmar o pedido.": "pt-p-302-ex2",
    "Posso terminar?": "pt-b-308-ex1",
    "Agora posso terminar?": "pt-b-308-ex2",
    "um copo de água para mim, por favor.": "pt-t-314-ex1",
    "Então, um copo de água para mim, por favor.": "pt-t-314-ex2",
    "Eu gostaria de verificar o status do pedido.": "pt-p-303-ex1",
    "Com prazer, eu gostaria de verificar o status do pedido.": "pt-p-303-ex2",
    "Posso escolher?": "pt-b-309-ex1",
    "Agora posso escolher?": "pt-b-309-ex2",
    "uma cerveja para mim, por favor.": "pt-t-315-ex1",
    "Então, uma cerveja para mim, por favor.": "pt-t-315-ex2",
    "Eu gostaria de deixar uma mensagem.": "pt-p-304-ex1",
    "Com prazer, eu gostaria de deixar uma mensagem.": "pt-p-304-ex2",
    "Eu tenho que comer.": "pt-b-311-ex1",
    "Hoje eu tenho que comer.": "pt-b-311-ex2",
    "um suco de laranja para mim, por favor.": "pt-t-316-ex1",
    "Então, um suco de laranja para mim, por favor.": "pt-t-316-ex2",
    "Eu gostaria de agendar uma entrevista.": "pt-p-305-ex1",
    "Com prazer, eu gostaria de agendar uma entrevista.": "pt-p-305-ex2",
    "Eu tenho que dormir.": "pt-b-312-ex1",
    "Hoje eu tenho que dormir.": "pt-b-312-ex2",
    "um chocolate quente para mim, por favor.": "pt-t-317-ex1",
    "Então, um chocolate quente para mim, por favor.": "pt-t-317-ex2",
    "Eu gostaria de iniciar uma colaboração.": "pt-p-307-ex1",
    "Com prazer, eu gostaria de iniciar uma colaboração.": "pt-p-307-ex2",
    "Eu tenho que trabalhar.": "pt-b-313-ex1",
    "Hoje eu tenho que trabalhar.": "pt-b-313-ex2",
    "um copo de vinho para mim, por favor.": "pt-t-318-ex1",
    "Então, um copo de vinho para mim, por favor.": "pt-t-318-ex2",
    "Eu gostaria de marcar uma consulta.": "pt-p-308-ex1",
    "Com prazer, eu gostaria de marcar uma consulta.": "pt-p-308-ex2",
    "Eu tenho que estudar.": "pt-b-314-ex1",
    "Hoje eu tenho que estudar.": "pt-b-314-ex2",
    "uma limonada para mim, por favor.": "pt-t-319-ex1",
    "Então, uma limonada para mim, por favor.": "pt-t-319-ex2",
    "Eu gostaria de pagar o sinal.": "pt-p-309-ex1",
    "Com prazer, eu gostaria de pagar o sinal.": "pt-p-309-ex2",
    "Eu tenho que sair.": "pt-b-315-ex1",
    "Hoje eu tenho que sair.": "pt-b-315-ex2",
    "uma laranjada para mim, por favor.": "pt-t-320-ex1",
    "Então, uma laranjada para mim, por favor.": "pt-t-320-ex2",
    "Eu gostaria de receber uma cotação.": "pt-p-310-ex1",
    "Com prazer, eu gostaria de receber uma cotação.": "pt-p-310-ex2",
    "Eu tenho que vir.": "pt-b-316-ex1",
    "Hoje eu tenho que vir.": "pt-b-316-ex2",
    "uma água com gás para mim, por favor.": "pt-t-321-ex1",
    "Então, uma água com gás para mim, por favor.": "pt-t-321-ex2",
    "Você poderia confirmar o compromisso?": "pt-p-311-ex1",
    "Bom dia, você poderia confirmar o compromisso?": "pt-p-311-ex2",
    "Eu tenho que ir.": "pt-b-317-ex1",
    "Hoje eu tenho que ir.": "pt-b-317-ex2",
    "um café com leite para mim, por favor.": "pt-t-322-ex1",
    "Então, um café com leite para mim, por favor.": "pt-t-322-ex2",
    "Você poderia pedir um orçamento?": "pt-p-312-ex1",
    "Bom dia, você poderia pedir um orçamento?": "pt-p-312-ex2",
    "Eu tenho que partir.": "pt-b-318-ex1",
    "Hoje eu tenho que partir.": "pt-b-318-ex2",
    "um suco para mim, por favor.": "pt-t-323-ex1",
    "Então, um suco para mim, por favor.": "pt-t-323-ex2",
    "Você poderia organizar uma reunião?": "pt-p-313-ex1",
    "Bom dia, você poderia organizar uma reunião?": "pt-p-313-ex2",
    "Eu tenho que chegar.": "pt-b-319-ex1",
    "Hoje eu tenho que chegar.": "pt-b-319-ex2",
    "Levaram o som do carro.": "svx-perdidos-067",
    "Quebraram o vidro do carro.": "svx-perdidos-068",
    "O seguro pediu o boletim.": "svx-perdidos-069",
    "Preciso do número do boletim.": "svx-perdidos-070",
    "Posso tirar foto do boletim?": "svx-perdidos-071",
    "Assinei o boletim ontem.": "svx-perdidos-072",
    "O escrivão pediu meu passaporte.": "svx-perdidos-073",
    "Não tenho cópia do passaporte.": "svx-perdidos-074",
    "Tenho foto do passaporte no celular.": "svx-perdidos-075",
    "O escrivão foi atencioso.": "svx-perdidos-076",
    "Preciso de um tradutor juramentado?": "svx-perdidos-077",
    "O consulado pede duas fotos.": "svx-perdidos-078",
    "Paguei a taxa da segunda via.": "svx-perdidos-079",
    "Onde retiro o passaporte novo?": "svx-perdidos-080",
    "Quanto tempo leva o passaporte novo?": "svx-perdidos-081",
    "Perdi as chaves do apartamento.": "svx-perdidos-082",
    "Preciso chamar um chaveiro.": "svx-perdidos-083",
    "O chaveiro abriu a porta.": "svx-perdidos-084",
    "Deixei as chaves dentro do carro.": "svx-perdidos-085",
    "Perdi o cartão do hotel.": "svx-perdidos-086",
    "A recepção fez uma segunda via.": "svx-perdidos-087",
    "Perdi o ingresso do show.": "svx-perdidos-088",
    "O ingresso era digital.": "svx-perdidos-089",
    "Pode reenviar o meu ingresso?": "svx-perdidos-090",
    "Levaram minha mochila na praia.": "svx-perdidos-091",
    "Deixei a mochila na areia e fui nadar.": "svx-perdidos-092",
    "Alguém viu uma mochila azul?": "svx-perdidos-093",
    "Falei com o salva-vidas.": "svx-perdidos-094",
    "O salva-vidas chamou a polícia.": "svx-perdidos-095",
    "A polícia chegou rápido.": "svx-perdidos-096",
    "Preciso de uma declaração de perda.": "svx-perdidos-097",
    "A declaração precisa de firma reconhecida?": "svx-perdidos-098",
    "Obrigado pela ajuda, foi importante.": "svx-perdidos-099",
    "Vou ficar mais atento da próxima vez.": "svx-perdidos-100",
    "Preciso pagar fiador?": "svx-aluguel-006",
    "Posso pagar com depósito de garantia?": "svx-aluguel-007",
    "Quanto é o depósito de garantia?": "svx-aluguel-008",
    "Tem contrato de aluguel?": "svx-aluguel-009",
    "O contrato é em português.": "svx-aluguel-010",
    "Pode explicar as cláusulas do contrato?": "svx-aluguel-011",
    "Qual é o prazo do contrato?": "svx-aluguel-012",
    "Posso prorrogar o contrato?": "svx-aluguel-013",
    "Tem multa para sair antes?": "svx-aluguel-014",
    "Quantos meses de antecedência preciso avisar?": "svx-aluguel-015",
    "O apartamento está disponível a partir de quando?": "svx-aluguel-016",
    "Posso visitar hoje?": "svx-aluguel-017",
    "O apartamento tem banheira?": "svx-aluguel-018",
    "O chuveiro é quente?": "svx-aluguel-019",
    "A água quente funciona?": "svx-aluguel-020",
    "Tem gás encanado?": "svx-aluguel-021",
    "O gás é botijão?": "svx-aluguel-022",
    "Onde troca o botijão de gás?": "svx-aluguel-023",
    "Tem máquina de lavar?": "svx-aluguel-024",
    "Tem tanque de lavar roupa?": "svx-aluguel-025",
    "Tem varal ou secadora?": "svx-aluguel-026",
    "A cozinha é equipada?": "svx-aluguel-027",
    "Tem micro-ondas?": "svx-aluguel-028",
    "Tem geladeira nova?": "svx-aluguel-029",
    "A cama é de casal?": "svx-aluguel-030",
    "Tem roupa de cama?": "svx-aluguel-031",
    "Tem toalhas de banho?": "svx-aluguel-032",
    "Tem elevador no prédio?": "svx-aluguel-033",
    "O prédio tem porteiro?": "svx-aluguel-034",
    "Tem portaria 24 horas?": "svx-aluguel-035",
    "Tem câmeras no prédio?": "svx-aluguel-036",
    "Tem garagem para carro?": "svx-aluguel-037",
    "A vaga é coberta?": "svx-aluguel-038",
    "Tem bicicletário?": "svx-aluguel-039",
    "Tem piscina no condomínio?": "svx-aluguel-040",
    "A piscina é aquecida?": "svx-aluguel-041",
    "Tem academia no prédio?": "svx-aluguel-042",
    "Tem salão de festas?": "svx-aluguel-043",
    "Quais são as regras do condomínio?": "svx-aluguel-044",
    "Pode fazer barulho à noite?": "svx-aluguel-045",
    "Tem restrição para visitantes?": "svx-aluguel-046",
    "Os vizinhos são tranquilos?": "svx-aluguel-047",
    "Tem problema de barulho na rua?": "svx-aluguel-048",
    "A rua é movimentada?": "svx-aluguel-049",
    "É seguro andar aqui à noite?": "svx-aluguel-050",
    "Tem mercado por perto?": "svx-aluguel-051",
    "Tem farmácia na esquina?": "svx-aluguel-052",
    "Tem padaria aberta de manhã?": "svx-aluguel-053",
    "Tem metrô perto do prédio?": "svx-aluguel-054",
    "Quanto tempo a pé até o metrô?": "svx-aluguel-055",
    "Tem ponto de ônibus na frente?": "svx-aluguel-056",
    "O bairro tem feira na quarta?": "svx-aluguel-057",
    "Qual é o nome do bairro?": "svx-aluguel-058",
    "O CEP do apartamento é este?": "svx-aluguel-059",
    "Preciso do endereço completo para o cadastro.": "svx-aluguel-060",
    "Posso receber encomendas aqui?": "svx-aluguel-061",
    "A portaria recebe entregas?": "svx-aluguel-062",
    "O carteiro deixa carta na caixa?": "svx-aluguel-063",
    "Tem internet fibra?": "svx-aluguel-064",
    "Qual é a velocidade da internet?": "svx-aluguel-065",
    "O sinal de celular funciona bem aqui?": "svx-aluguel-066",
    "A janela é voltada para a rua?": "svx-aluguel-067",
    "O apartamento é barulhento?": "svx-aluguel-068",
    "Tem mofo na parede?": "svx-aluguel-069",
    "A torneira está vazando.": "svx-aluguel-070",
    "A descarga não está funcionando.": "svx-aluguel-071",
    "A luz do corredor queimou.": "svx-aluguel-072",
    "Tem tomada na cozinha?": "svx-aluguel-073",
    "A tomada está solta.": "svx-aluguel-074",
    "O disjuntor desarmou.": "svx-aluguel-075",
    "Quem chamo para consertar?": "svx-aluguel-076",
    "O senhorio resolve rápido?": "svx-aluguel-077",
    "Pode mandar alguém para consertar?": "svx-aluguel-078",
    "O chuveiro precisa de reparo.": "svx-aluguel-079",
    "O ar-condicionado não gela.": "svx-aluguel-080",
    "A fechadura está dura.": "svx-aluguel-081",
    "Perdi a chave do apartamento.": "svx-aluguel-082",
    "Quero fazer uma vistoria antes de entrar.": "svx-aluguel-083",
    "A vistoria de saída é amanhã.": "svx-aluguel-084",
    "Pode tirar fotos do apartamento?": "svx-aluguel-085",
    "As contas de luz vêm no meu nome?": "svx-aluguel-086",
    "Como faço para pôr a luz no meu nome?": "svx-aluguel-087",
    "A conta de água está atrasada?": "svx-aluguel-088",
    "Quanto foi a conta de luz do mês passado?": "svx-aluguel-089",
    "Preciso do comprovante de residência.": "svx-aluguel-090",
    "Onde consigo um comprovante de endereço?": "svx-aluguel-091",
    "A imobiliária cobra taxa de administração?": "svx-aluguel-092",
    "Tem taxa de limpeza?": "svx-aluguel-093",
    "Preciso de seguro contra incêndio?": "svx-aluguel-094",
    "Posso ter animais de estimação?": "svx-aluguel-095",
    "O cachorro é pequeno e quieto.": "svx-aluguel-096",
    "Posso pintar a parede?": "svx-aluguel-097",
    "A que horas é a mudança?": "svx-aluguel-098",
    "Quero fazer a mudança no sábado.": "svx-aluguel-099",
    "Obrigado, gostei muito do apartamento.": "svx-aluguel-100",
    "Onde fica a entrada da balada?": "svx-balada-006",
    "Quanto custa entrar na balada?": "svx-balada-007",
    "Tem lista amiga?": "svx-balada-008",
    "Tem consumação mínima?": "svx-balada-009",
    "Qual é o valor da consumação?": "svx-balada-010",
    "Tem open bar?": "svx-balada-011",
    "Quanto custa o open bar?": "svx-balada-012",
    "A casa aceita cartão?": "svx-balada-013",
    "Tem taxa de couvert artístico?": "svx-balada-014",
    "Tem música ao vivo hoje?": "svx-balada-015",
    "Que banda toca hoje?": "svx-balada-016",
    "Que horas começa o show?": "svx-balada-017",
    "Tem área de fumantes?": "svx-balada-018",
    "Posso entrar de chinelo?": "svx-balada-019",
    "Tem código de vestimenta?": "svx-balada-020",
    "Pode entrar com mochila?": "svx-balada-021",
    "A casa tem guarda-volumes?": "svx-balada-022",
    "Tem fila para entrar?": "svx-balada-023",
    "Quanto tempo de fila?": "svx-balada-024",
    "A fila é só de homens?": "svx-balada-025",
    "Tem fila separada para mulheres?": "svx-balada-026",
    "Posso pagar a entrada antecipada?": "svx-balada-027",
    "Quero reservar uma mesa.": "svx-balada-028",
    "Tem mesa para quatro pessoas?": "svx-balada-029",
    "Tem mesa na área externa?": "svx-balada-030",
    "O som está muito alto.": "svx-balada-031",
    "Pode baixar um pouco o som?": "svx-balada-032",
    "Quero pedir uma rodada de cerveja.": "svx-balada-033",
    "Quero uma cerveja gelada.": "svx-balada-034",
    "Tem cerveja artesanal?": "svx-balada-035",
    "Tem opção sem álcool?": "svx-balada-036",
    "Quero um drink de frutas.": "svx-balada-037",
    "Qual é o drink da casa?": "svx-balada-038",
    "Quero uma caipirinha de limão.": "svx-balada-039",
    "Essa caipirinha está fraca.": "svx-balada-040",
    "Pode colocar mais gelo?": "svx-balada-041",
    "Quero um copo de água.": "svx-balada-042",
    "Quero dividir a conta.": "svx-balada-043",
    "Pode trazer a conta, por favor?": "svx-balada-044",
    "A conta veio errada.": "svx-balada-045",
    "Não pedi essa bebida.": "svx-balada-046",
    "Pode conferir a conta?": "svx-balada-047",
    "Vamos pagar separado.": "svx-balada-048",
    "Aceita Pix no bar?": "svx-balada-049",
    "Aceita dividir em dois cartões?": "svx-balada-050",
    "Vou ao banheiro, volto já.": "svx-balada-051",
    "Tem fila no banheiro feminino?": "svx-balada-053",
    "Não tem papel no banheiro.": "svx-balada-054",
    "A pia do banheiro está entupida.": "svx-balada-055",
    "Vamos para outra casa?": "svx-balada-056",
    "Conhece uma balada de samba aqui?": "svx-balada-057",
    "Tem forró ao vivo hoje?": "svx-balada-058",
    "Onde tem pagode hoje?": "svx-balada-059",
    "Tem festa universitária hoje?": "svx-balada-060",
    "Tem festa open bar hoje?": "svx-balada-061",
    "A entrada é por QR Code?": "svx-balada-062",
    "A casa pede documento?": "svx-balada-063",
    "Meu documento ficou no hotel.": "svx-balada-064",
    "Aceita cópia do documento?": "svx-balada-065",
    "Tem idade mínima?": "svx-balada-066",
    "Meus amigos ainda estão chegando.": "svx-balada-067",
    "Posso esperar meus amigos na entrada?": "svx-balada-068",
    "A entrada é só com nome na lista?": "svx-balada-069",
    "Pode tirar foto aqui?": "svx-balada-070",
    "Essa música é ótima!": "svx-balada-071",
    "Vamos dançar ali na pista.": "svx-balada-073",
    "Tem espaço na pista?": "svx-balada-074",
    "O DJ é muito bom.": "svx-balada-075",
    "Adiciona essa na playlist?": "svx-balada-076",
    "Quem é esse DJ?": "svx-balada-077",
    "Tem show de comédia depois?": "svx-balada-078",
    "Tem karaokê aqui?": "svx-balada-079",
    "Quanto custa uma música no karaokê?": "svx-balada-080",
    "Vamos cantar juntos?": "svx-balada-081",
    "Desculpe, não entendi.": "svx-balada-082",
    "Fala inglês comigo?": "svx-balada-083",
    "Você é daqui?": "svx-balada-084",
    "Estou de passagem pela cidade.": "svx-balada-085",
    "Quer um brinde?": "svx-balada-086",
    "Obrigado pelo convite, foi ótimo.": "svx-balada-087",
    "Me passa o seu contato?": "svx-balada-088",
    "Quero te chamar para sair amanhã.": "svx-balada-089",
    "Qual o seu nome mesmo?": "svx-balada-090",
    "Foi ótimo te conhecer.": "svx-balada-091",
    "Choveu na saída.": "svx-balada-092",
    "Quer dividir o transporte?": "svx-balada-093",
    "Vamos pedir um carro por aplicativo.": "svx-balada-094",
    "O motorista já está aqui.": "svx-balada-095",
    "Tem táxi na saída?": "svx-balada-096",
    "A parada de táxi fica ali.": "svx-balada-097",
    "Cuidado para não esquecer o celular.": "svx-balada-098",
    "Vou embora, boa noite!": "svx-balada-099",
    "Até a próxima!": "svx-balada-100",
    "Quanto tempo demora a entrega?": "svx-correio-006",
    "Tem envio expresso?": "svx-correio-007",
    "Qual é o prazo do Sedex?": "svx-correio-008",
    "Qual é o prazo do PAC?": "svx-correio-009",
    "Qual é a diferença entre Sedex e PAC?": "svx-correio-010",
    "Quero enviar por Sedex.": "svx-correio-011",
    "Vou enviar por PAC, é mais barato.": "svx-correio-012",
    "Preciso preencher o formulário?": "svx-correio-013",
    "Onde pego a etiqueta?": "svx-correio-014",
    "Qual é o código de rastreamento?": "svx-correio-015",
    "Como rastreio minha encomenda?": "svx-correio-016",
    "Quero declarar o valor do pacote.": "svx-correio-017",
    "O pacote precisa de nota fiscal?": "svx-correio-018",
    "O pacote contém roupas.": "svx-correio-019",
    "Posso enviar líquidos?": "svx-correio-020",
    "Posso enviar alimentos?": "svx-correio-021",
    "Posso enviar remédios?": "svx-correio-022",
    "Pode pesar o pacote, por favor?": "svx-correio-023",
    "O pacote está dentro do limite de peso?": "svx-correio-024",
    "Quanto custa o seguro do envio?": "svx-correio-025",
    "Quero enviar como carta registrada.": "svx-correio-026",
    "A carta registrada tem rastreio?": "svx-correio-027",
    "Quero enviar um cartão-postal.": "svx-correio-028",
    "Qual selo uso para este cartão?": "svx-correio-029",
    "Onde compro selos?": "svx-correio-030",
    "Quanto custa um selo comum?": "svx-correio-031",
    "Quero cinco selos.": "svx-correio-032",
    "Quero enviar uma encomenda internacional.": "svx-correio-033",
    "Precisa da declaração de conteúdo?": "svx-correio-034",
    "Como preencho a declaração?": "svx-correio-035",
    "Qual é o prazo para o exterior?": "svx-correio-036",
    "Quanto custa enviar para os Estados Unidos?": "svx-correio-037",
    "Posso rastrear encomenda internacional?": "svx-correio-038",
    "A encomenda foi tributada?": "svx-correio-039",
    "Preciso pagar imposto de importação?": "svx-correio-040",
    "Onde retiro encomenda taxada?": "svx-correio-041",
    "Como pago a taxa de importação?": "svx-correio-042",
    "Minha encomenda está atrasada.": "svx-correio-043",
    "A encomenda não chegou até hoje.": "svx-correio-044",
    "O rastreio diz que está em trânsito.": "svx-correio-045",
    "O rastreio não atualiza há uma semana.": "svx-correio-046",
    "Quero abrir uma reclamação.": "svx-correio-047",
    "Quero registrar um extravio.": "svx-correio-048",
    "Onde faço a reclamação?": "svx-correio-049",
    "Preciso do número do pedido.": "svx-correio-050",
    "Minha encomenda chegou danificada.": "svx-correio-051",
    "O pacote chegou aberto.": "svx-correio-052",
    "Faltou um item na entrega.": "svx-correio-053",
    "Quero solicitar reembolso.": "svx-correio-054",
    "Qual é o prazo para reclamar?": "svx-correio-055",
    "Tenho o comprovante de envio.": "svx-correio-056",
    "Perdi o comprovante de envio.": "svx-correio-057",
    "Pode reimprimir o comprovante?": "svx-correio-058",
    "Quero reenviar a encomenda.": "svx-correio-059",
    "O endereço está correto?": "svx-correio-060",
    "Qual é o CEP do endereço?": "svx-correio-061",
    "Preciso do CEP para calcular o frete.": "svx-correio-062",
    "O CEP não existe.": "svx-correio-063",
    "O número do apartamento está faltando.": "svx-correio-064",
    "Quero enviar para um apartamento.": "svx-correio-065",
    "Os Correios entregam no sábado?": "svx-correio-066",
    "Tem entrega no domingo?": "svx-correio-067",
    "Quem pode receber a encomenda?": "svx-correio-068",
    "A encomenda precisa de assinatura?": "svx-correio-069",
    "Pode deixar na portaria?": "svx-correio-070",
    "Como funciona o aviso de ausência?": "svx-correio-071",
    "Recebi um aviso na caixa de correio.": "svx-correio-072",
    "Posso retirar a encomenda na agência?": "svx-correio-073",
    "Qual é o prazo para retirar?": "svx-correio-074",
    "Preciso levar documento para retirar.": "svx-correio-075",
    "Pode retirar para outra pessoa?": "svx-correio-076",
    "A outra pessoa precisa de procuração?": "svx-correio-077",
    "A caixa de correio está cheia.": "svx-correio-078",
    "Minha carta foi devolvida.": "svx-correio-079",
    "O destinatário mudou de endereço.": "svx-correio-080",
    "Quero alterar o endereço de entrega.": "svx-correio-081",
    "Quero cancelar o envio.": "svx-correio-082",
    "O envio já saiu da agência?": "svx-correio-083",
    "Quero um recibo do pagamento.": "svx-correio-084",
    "Aceita cartão aqui no caixa?": "svx-correio-085",
    "Aceita Pix no caixa?": "svx-correio-086",
    "Tem atendimento preferencial?": "svx-correio-087",
    "Tem muita fila hoje?": "svx-correio-088",
    "Tem uma agência mais perto?": "svx-correio-089",
    "Quero o código dos Correios da minha rua.": "svx-correio-090",
    "O carteiro passou ontem?": "svx-correio-091",
    "A entrega é feita de bicicleta?": "svx-correio-092",
    "A agência tem caixa eletrônico?": "svx-correio-093",
    "O balcão de encomendas é ali?": "svx-correio-094",
    "Preciso da etiqueta e do recibo.": "svx-correio-095",
    "Quero embalar melhor o pacote.": "svx-correio-096",
    "Tem capa para envelope aqui?": "svx-correio-097",
    "Quanto custa a caixa dos Correios?": "svx-correio-098",
    "Obrigado, foi rápido.": "svx-correio-099",
    "Pode me avisar quando chegar?": "svx-correio-100",
    "Quero comprar ingressos para sábado.": "svx-ingressos-006",
    "Quero comprar online.": "svx-ingressos-007",
    "O site de venda está fora do ar.": "svx-ingressos-008",
    "A compra não finalizou.": "svx-ingressos-009",
    "Recebi o ingresso por e-mail.": "svx-ingressos-010",
    "O ingresso é por QR Code.": "svx-ingressos-011",
    "Posso levar o ingresso no celular?": "svx-ingressos-012",
    "Preciso imprimir o ingresso?": "svx-ingressos-013",
    "Meu nome está errado no ingresso.": "svx-ingressos-014",
    "Quero trocar o dia do ingresso.": "svx-ingressos-015",
    "Quero fazer upgrade de setor.": "svx-ingressos-016",
    "Quero trocar de lugar.": "svx-ingressos-017",
    "Onde fica o setor azul?": "svx-ingressos-018",
    "Onde fica a arquibancada?": "svx-ingressos-019",
    "Onde fica a área da pista?": "svx-ingressos-020",
    "Onde fica a área VIP?": "svx-ingressos-021",
    "Quanto custa a área VIP?": "svx-ingressos-022",
    "O porteiro não leu o QR Code.": "svx-ingressos-023",
    "O QR Code não está abrindo.": "svx-ingressos-024",
    "Pode conferir o código do ingresso?": "svx-ingressos-025",
    "O ingresso foi cancelado.": "svx-ingressos-026",
    "O show foi adiado.": "svx-ingressos-027",
    "Qual é a nova data do show?": "svx-ingressos-028",
    "Quero pedir reembolso.": "svx-ingressos-029",
    "Quero o reembolso do ingresso.": "svx-ingressos-030",
    "Qual é o prazo do reembolso?": "svx-ingressos-031",
    "Pode remarcar meu ingresso?": "svx-ingressos-032",
    "Perdi o ingresso.": "svx-ingressos-033",
    "A empresa pode reenviar o ingresso?": "svx-ingressos-034",
    "Tenho direito a meia-entrada?": "svx-ingressos-035",
    "Preciso de documento com foto?": "svx-ingressos-036",
    "Pode esquecer a carteirinha em casa?": "svx-ingressos-037",
    "A fila está longa.": "svx-ingressos-038",
    "A fila anda rápido?": "svx-ingressos-039",
    "Qual é a entrada do show?": "svx-ingressos-040",
    "Onde fica a fila da entrada?": "svx-ingressos-041",
    "Tem fila para meia-entrada?": "svx-ingressos-042",
    "Tem revista na entrada?": "svx-ingressos-043",
    "Posso levar garrafa?": "svx-ingressos-044",
    "Pode entrar bebida?": "svx-ingressos-045",
    "Pode entrar comida?": "svx-ingressos-046",
    "Tem lanchonete dentro?": "svx-ingressos-047",
    "Tem água gratuita?": "svx-ingressos-048",
    "Qual é o horário da abertura dos portões?": "svx-ingressos-049",
    "A que horas começa o show?": "svx-ingressos-050",
    "Que horas o show termina?": "svx-ingressos-051",
    "Quanto tempo dura o show?": "svx-ingressos-052",
    "Tem banheiro fora?": "svx-ingressos-053",
    "Quanto é o estacionamento aqui?": "svx-ingressos-054",
    "Tem estacionamento no local?": "svx-ingressos-055",
    "Tem uma vaga para moto?": "svx-ingressos-056",
    "Posso entrar com mochila?": "svx-ingressos-057",
    "Tem guarda-volumes?": "svx-ingressos-058",
    "Onde fica o guarda-volumes?": "svx-ingressos-059",
    "Quanto custa o guarda-volumes?": "svx-ingressos-060",
    "Quero comprar uma camiseta do show.": "svx-ingressos-061",
    "Quanto custa a camiseta?": "svx-ingressos-062",
    "Aceita cartão na loja?": "svx-ingressos-063",
    "Aceita Pix aqui dentro?": "svx-ingressos-064",
    "Onde compro comida aqui dentro?": "svx-ingressos-065",
    "Qual é o palco principal?": "svx-ingressos-066",
    "Onde fica o telão?": "svx-ingressos-067",
    "Onde fica a saída de emergência?": "svx-ingressos-068",
    "Tem equipe de primeiros socorros?": "svx-ingressos-069",
    "Alguém passou mal aqui.": "svx-ingressos-070",
    "Onde fica o posto médico?": "svx-ingressos-071",
    "Preciso de água.": "svx-ingressos-072",
    "Tem uma cadeira de rodas para empréstimo?": "svx-ingressos-073",
    "Tem acesso para cadeirante?": "svx-ingressos-074",
    "O banheiro acessível fica onde?": "svx-ingressos-075",
    "Quero um ingresso para o tour.": "svx-ingressos-076",
    "Quero ingresso para o museu.": "svx-ingressos-077",
    "Quero ingresso para o parque.": "svx-ingressos-078",
    "Quero ingresso para o teatro.": "svx-ingressos-079",
    "O show tem classificação etária?": "svx-ingressos-080",
    "Tem lugar marcado?": "svx-ingressos-081",
    "O lugar está livre?": "svx-ingressos-082",
    "Esse é o meu lugar.": "svx-ingressos-083",
    "Posso ocupar este lugar?": "svx-ingressos-084",
    "Onde fica o meu assento?": "svx-ingressos-085",
    "Quero trocar para um lugar mais perto.": "svx-ingressos-086",
    "O show atrasou quanto tempo?": "svx-ingressos-087",
    "Vai chover no show?": "svx-ingressos-088",
    "Tenho guarda-chuva na bolsa.": "svx-ingressos-089",
    "O show foi cancelado por causa da chuva.": "svx-ingressos-090",
    "Vou pedir o dinheiro de volta.": "svx-ingressos-091",
    "Acompanhe o site oficial.": "svx-ingressos-092",
    "Obrigado, o show foi incrível!": "svx-ingressos-093",
    "Quero comprar o próximo ingresso.": "svx-ingressos-094",
    "Tem desconto para crianças?": "svx-ingressos-095",
    "Criança até cinco anos paga?": "svx-ingressos-096",
    "Meu ingresso é para o camarote.": "svx-ingressos-097",
    "Quero subir ao camarote.": "svx-ingressos-098",
    "Tem um lugar para deixar o carrinho de bebê?": "svx-ingressos-099",
    "Pode levar o ingresso impresso?": "svx-ingressos-100",
    "Tem horário hoje?": "svx-salao-006",
    "Tem vaga para amanhã?": "svx-salao-007",
    "Quero marcar para sexta.": "svx-salao-008",
    "Qual é o horário de funcionamento?": "svx-salao-009",
    "Vocês atendem no domingo?": "svx-salao-010",
    "Quero cortar só as pontas.": "svx-salao-011",
    "Quero cortar bem curto.": "svx-salao-012",
    "Quero cortar um pouco.": "svx-salao-013",
    "Pode tirar dois dedos?": "svx-salao-014",
    "Quero manter o comprimento.": "svx-salao-015",
    "Quero um corte degradê.": "svx-salao-016",
    "Quero um corte social.": "svx-salao-017",
    "Quero máquina nas laterais.": "svx-salao-018",
    "Quero máquina três.": "svx-salao-019",
    "Quero máquina um.": "svx-salao-020",
    "Quero tesoura em cima.": "svx-salao-021",
    "Quero um corte reto.": "svx-salao-022",
    "Quero as pontas alinhadas.": "svx-salao-023",
    "Quero fazer uma franja.": "svx-salao-024",
    "Quero franja lateral.": "svx-salao-025",
    "Quero camadas no cabelo.": "svx-salao-026",
    "Quero um corte em camadas.": "svx-salao-027",
    "Pode repicar as pontas?": "svx-salao-028",
    "Quero cortar o cabelo com máquina.": "svx-salao-029",
    "Não quero raspar a cabeça.": "svx-salao-030",
    "Quero raspar a nuca.": "svx-salao-031",
    "Quero fazer a barba.": "svx-salao-032",
    "Quero aparar a barba.": "svx-salao-033",
    "Quero fazer a barba com navalha.": "svx-salao-034",
    "Quero deixar o bigode.": "svx-salao-035",
    "Quero desenhar a barba.": "svx-salao-036",
    "Quero tirar o bigode.": "svx-salao-037",
    "Quero só apara a sobrancelha.": "svx-salao-038",
    "Quero fazer a sobrancelha.": "svx-salao-039",
    "Quero passar cera na barba.": "svx-salao-040",
    "Quero fazer escova.": "svx-salao-041",
    "Quero escova lisa.": "svx-salao-042",
    "Quero escova modelada.": "svx-salao-043",
    "Quero fazer chapinha.": "svx-salao-044",
    "Quero fazer cachos.": "svx-salao-045",
    "Quero alisar o cabelo.": "svx-salao-046",
    "Quero descolorir o cabelo.": "svx-salao-047",
    "Quero pintar o cabelo.": "svx-salao-048",
    "Quero um tom mais claro.": "svx-salao-049",
    "Quero um tom mais escuro.": "svx-salao-050",
    "Quero cobrir os fios brancos.": "svx-salao-051",
    "Quero fazer mechas.": "svx-salao-052",
    "Quero fazer luzes.": "svx-salao-053",
    "Quero fazer uma progressiva.": "svx-salao-054",
    "Quero fazer um botox capilar.": "svx-salao-055",
    "Quero fazer hidratação.": "svx-salao-056",
    "Quero fazer cronograma capilar.": "svx-salao-057",
    "Quero fazer corte e hidratação.": "svx-salao-058",
    "Quero fazer unha.": "svx-salao-059",
    "Quero fazer a mão.": "svx-salao-060",
    "Quero fazer os pés.": "svx-salao-061",
    "Quero esmalte vermelho.": "svx-salao-062",
    "Quero esmalte claro.": "svx-salao-063",
    "Quero francesinha.": "svx-salao-064",
    "Quero alongamento de unha.": "svx-salao-065",
    "Quero remover o esmalte.": "svx-salao-066",
    "Quero cortar as unhas.": "svx-salao-067",
    "Quero fazer sobrancelha com henna.": "svx-salao-068",
    "Quero fazer design de sobrancelha.": "svx-salao-069",
    "Quero fazer micropigmentação.": "svx-salao-070",
    "Quero depilação de buço.": "svx-salao-071",
    "Quero depilação de pernas.": "svx-salao-072",
    "Quero depilação com cera.": "svx-salao-073",
    "Quero depilação a laser.": "svx-salao-074",
    "Quero depilação com linha.": "svx-salao-075",
    "Quero massagem.": "svx-salao-076",
    "Quero uma massagem relaxante.": "svx-salao-077",
    "Quero peeling.": "svx-salao-078",
    "Quero limpeza de pele.": "svx-salao-079",
    "Quero uma maquiagem.": "svx-salao-080",
    "Quero maquiagem para festa.": "svx-salao-081",
    "Quero maquiagem de noiva.": "svx-salao-082",
    "Quero lavar o cabelo.": "svx-salao-083",
    "Qual é o shampoo que vocês usam?": "svx-salao-084",
    "Tenho alergia a tintura.": "svx-salao-085",
    "Quero testar a tintura primeiro.": "svx-salao-086",
    "Esse produto é vegano?": "svx-salao-087",
    "Dá para pagar no cartão?": "svx-salao-088",
    "Aceita Pix no salão?": "svx-salao-089",
    "Tem desconto para pagamento em dinheiro?": "svx-salao-090",
    "Ficou ótimo, obrigado!": "svx-salao-091",
    "Achei um pouco curto.": "svx-salao-092",
    "Achei o corte ótimo.": "svx-salao-093",
    "Eu tenho que comprar.": "pt-b-320-ex1",
    "Hoje eu tenho que comprar.": "pt-b-320-ex2",
    "um chá de limão para mim, por favor.": "pt-t-324-ex1",
    "Então, um chá de limão para mim, por favor.": "pt-t-324-ex2",
    "Você poderia agradecer pela disponibilidade?": "pt-p-314-ex1",
    "Bom dia, você poderia agradecer pela disponibilidade?": "pt-p-314-ex2",
    "Eu tenho que pagar.": "pt-b-321-ex1",
    "Hoje eu tenho que pagar.": "pt-b-321-ex2",
    "um sorvete para mim, por favor.": "pt-t-325-ex1",
    "Então, um sorvete para mim, por favor.": "pt-t-325-ex2",
    "Você poderia enviar a fatura?": "pt-p-315-ex1",
    "Bom dia, você poderia enviar a fatura?": "pt-p-315-ex2",
    "Eu tenho que falar.": "pt-b-322-ex1",
    "Hoje eu tenho que falar.": "pt-b-322-ex2",
    "um sanduíche para mim, por favor.": "pt-t-326-ex1",
    "Então, um sanduíche para mim, por favor.": "pt-t-326-ex2",
    "Você poderia verificar preços?": "pt-p-316-ex1",
    "Bom dia, você poderia verificar preços?": "pt-p-316-ex2",
    "Eu tenho que escrever.": "pt-b-323-ex1",
    "Hoje eu tenho que escrever.": "pt-b-323-ex2",
    "uma pizza para mim, por favor.": "pt-t-327-ex1",
    "Então, uma pizza para mim, por favor.": "pt-t-327-ex2",
    "Você poderia reservar uma mesa?": "pt-p-317-ex1",
    "Bom dia, você poderia reservar uma mesa?": "pt-p-317-ex2",
    "Eu tenho que ler.": "pt-b-324-ex1",
    "Hoje eu tenho que ler.": "pt-b-324-ex2",
    "um prato de macarrão para mim, por favor.": "pt-t-328-ex1",
    "Então, um prato de macarrão para mim, por favor.": "pt-t-328-ex2",
    "Você poderia modificar sua reserva?": "pt-p-318-ex1",
    "Bom dia, você poderia modificar sua reserva?": "pt-p-318-ex2",
    "Eu tenho que ouvir.": "pt-b-325-ex1",
    "Hoje eu tenho que ouvir.": "pt-b-325-ex2",
    "uma sobremesa para mim, por favor.": "pt-t-329-ex1",
    "Então, uma sobremesa para mim, por favor.": "pt-t-329-ex2",
    "Você poderia solicitar um reembolso?": "pt-p-319-ex1",
    "Bom dia, você poderia solicitar um reembolso?": "pt-p-319-ex2",
    "Eu tenho que olhar.": "pt-b-326-ex1",
    "Hoje eu tenho que olhar.": "pt-b-326-ex2",
    "a conta para mim, por favor.": "pt-t-330-ex1",
    "Então, a conta para mim, por favor.": "pt-t-330-ex2",
    "Você poderia enviar uma proposta?": "pt-p-320-ex1",
    "Bom dia, você poderia enviar uma proposta?": "pt-p-320-ex2",
    "Eu tenho que ajudar.": "pt-b-327-ex1",
    "Hoje eu tenho que ajudar.": "pt-b-327-ex2",
    "um croissant para mim, por favor.": "pt-t-331-ex1",
    "Então, um croissant para mim, por favor.": "pt-t-331-ex2",
    "Você poderia discutir o contrato?": "pt-p-321-ex1",
    "Bom dia, você poderia discutir o contrato?": "pt-p-321-ex2",
    "Eu tenho que esperar.": "pt-b-328-ex1",
    "Hoje eu tenho que esperar.": "pt-b-328-ex2",
    "um brioche para mim, por favor.": "pt-t-332-ex1",
    "Então, um brioche para mim, por favor.": "pt-t-332-ex2",
    "Você poderia confirmar entrega?": "pt-p-322-ex1",
    "Bom dia, você poderia confirmar entrega?": "pt-p-322-ex2",
    "Eu tenho que ligar.": "pt-b-329-ex1",
    "Hoje eu tenho que ligar.": "pt-b-329-ex2",
    "um toast para mim, por favor.": "pt-t-333-ex1",
    "Então, um toast para mim, por favor.": "pt-t-333-ex2",
    "Você poderia cancelar o pedido?": "pt-p-323-ex1",
    "Bom dia, você poderia cancelar o pedido?": "pt-p-323-ex2",
    "Eu tenho que pegar.": "pt-b-330-ex1",
    "Hoje eu tenho que pegar.": "pt-b-330-ex2",
    "um primeiro prato para mim, por favor.": "pt-t-334-ex1",
    "Então, um primeiro prato para mim, por favor.": "pt-t-334-ex2",
    "Você poderia mudar o prazo?": "pt-p-324-ex1",
    "Bom dia, você poderia mudar o prazo?": "pt-p-324-ex2",
    "Eu tenho que entender.": "pt-b-331-ex1",
    "Hoje eu tenho que entender.": "pt-b-331-ex2",
    "um prato principal para mim, por favor.": "pt-t-335-ex1",
    "Então, um prato principal para mim, por favor.": "pt-t-335-ex2",
    "Você poderia anexar os documentos?": "pt-p-325-ex1",
    "Bom dia, você poderia anexar os documentos?": "pt-p-325-ex2",
    "Eu tenho que saber.": "pt-b-332-ex1",
    "Hoje eu tenho que saber.": "pt-b-332-ex2",
    "um acompanhamento para mim, por favor.": "pt-t-336-ex1",
    "Então, um acompanhamento para mim, por favor.": "pt-t-336-ex2",
    "Você poderia marcar uma reunião?": "pt-p-326-ex1",
    "Bom dia, você poderia marcar uma reunião?": "pt-p-326-ex2",
    "Eu tenho que ver.": "pt-b-333-ex1",
    "Hoje eu tenho que ver.": "pt-b-333-ex2",
    "uma salada para mim, por favor.": "pt-t-337-ex1",
    "Então, uma salada para mim, por favor.": "pt-t-337-ex2",
    "Você poderia organizar a viagem?": "pt-p-327-ex1",
    "Bom dia, você poderia organizar a viagem?": "pt-p-327-ex2",
    "Eu tenho que sentir.": "pt-b-334-ex1",
    "Hoje eu tenho que sentir.": "pt-b-334-ex2",
    "uma água sem gás para mim, por favor.": "pt-t-338-ex1",
    "Então, uma água sem gás para mim, por favor.": "pt-t-338-ex2",
    "Você poderia verificar disponibilidade?": "pt-p-328-ex1",
    "Bom dia, você poderia verificar disponibilidade?": "pt-p-328-ex2",
    "Eu tenho que abrir.": "pt-b-335-ex1",
    "Hoje eu tenho que abrir.": "pt-b-335-ex2",
    "um vinho tinto para mim, por favor.": "pt-t-339-ex1",
    "Então, um vinho tinto para mim, por favor.": "pt-t-339-ex2",
    "Você poderia obter um reembolso?": "pt-p-329-ex1",
    "Bom dia, você poderia obter um reembolso?": "pt-p-329-ex2",
    "Eu tenho que fechar.": "pt-b-336-ex1",
    "Hoje eu tenho que fechar.": "pt-b-336-ex2",
    "um prosecco para mim, por favor.": "pt-t-340-ex1",
    "Então, um prosecco para mim, por favor.": "pt-t-340-ex2",
    "Você poderia ter um orçamento?": "pt-p-330-ex1",
    "Bom dia, você poderia ter um orçamento?": "pt-p-330-ex2",
    "Eu tenho que começar.": "pt-b-337-ex1",
    "Hoje eu tenho que começar.": "pt-b-337-ex2",
    "Você tem um café mesmo?": "pt-t-341-ex1",
    "Desculpe, você tem um café mesmo?": "pt-t-341-ex2",
    "Você poderia esclarecer um pedido?": "pt-p-331-ex1",
    "Bom dia, você poderia esclarecer um pedido?": "pt-p-331-ex2",
    "Eu tenho que terminar.": "pt-b-338-ex1",
    "Hoje eu tenho que terminar.": "pt-b-338-ex2",
    "Você tem um chá mesmo?": "pt-t-342-ex1",
    "Desculpe, você tem um chá mesmo?": "pt-t-342-ex2",
    "Você poderia confirmar o pedido?": "pt-p-332-ex1",
    "Bom dia, você poderia confirmar o pedido?": "pt-p-332-ex2",
    "Eu tenho que escolher.": "pt-b-339-ex1",
    "Hoje eu tenho que escolher.": "pt-b-339-ex2",
    "Você tem um capuccino mesmo?": "pt-t-343-ex1",
    "Desculpe, você tem um capuccino mesmo?": "pt-t-343-ex2",
    "Você poderia verificar o status do pedido?": "pt-p-333-ex1",
    "Bom dia, você poderia verificar o status do pedido?": "pt-p-333-ex2",
    "Eu tenho que tentar.": "pt-b-340-ex1",
    "Hoje eu tenho que tentar.": "pt-b-340-ex2",
    "Você tem um copo de água mesmo?": "pt-t-344-ex1",
    "Desculpe, você tem um copo de água mesmo?": "pt-t-344-ex2",
    "Você poderia deixar uma mensagem?": "pt-p-334-ex1",
    "Bom dia, você poderia deixar uma mensagem?": "pt-p-334-ex2",
    "Você quer comer?": "pt-b-341-ex1",
    "Agora você quer comer?": "pt-b-341-ex2",
    "Você tem uma cerveja mesmo?": "pt-t-345-ex1",
    "Desculpe, você tem uma cerveja mesmo?": "pt-t-345-ex2",
    "Você poderia agendar uma entrevista?": "pt-p-335-ex1",
    "Bom dia, você poderia agendar uma entrevista?": "pt-p-335-ex2",
    "Você quer dormir?": "pt-b-342-ex1",
    "Agora você quer dormir?": "pt-b-342-ex2",
    "Você tem um suco de laranja mesmo?": "pt-t-346-ex1",
    "Desculpe, você tem um suco de laranja mesmo?": "pt-t-346-ex2",
    "Você poderia mudar a data?": "pt-p-336-ex1",
    "Bom dia, você poderia mudar a data?": "pt-p-336-ex2",
    "Você quer trabalhar?": "pt-b-343-ex1",
    "Agora você quer trabalhar?": "pt-b-343-ex2",
    "Você tem um chocolate quente mesmo?": "pt-t-347-ex1",
    "Desculpe, você tem um chocolate quente mesmo?": "pt-t-347-ex2",
    "Você poderia iniciar uma colaboração?": "pt-p-337-ex1",
    "Bom dia, você poderia iniciar uma colaboração?": "pt-p-337-ex2",
    "Você quer estudar?": "pt-b-344-ex1",
    "Agora você quer estudar?": "pt-b-344-ex2",
    "Você tem um copo de vinho mesmo?": "pt-t-348-ex1",
    "Desculpe, você tem um copo de vinho mesmo?": "pt-t-348-ex2",
    "Você poderia marcar uma consulta?": "pt-p-338-ex1",
    "Bom dia, você poderia marcar uma consulta?": "pt-p-338-ex2",
    "Você quer sair?": "pt-b-345-ex1",
    "Agora você quer sair?": "pt-b-345-ex2",
    "Você tem uma limonada mesmo?": "pt-t-349-ex1",
    "Desculpe, você tem uma limonada mesmo?": "pt-t-349-ex2",
    "Você poderia pagar o sinal?": "pt-p-339-ex1",
    "Bom dia, você poderia pagar o sinal?": "pt-p-339-ex2",
    "Você quer vir?": "pt-b-346-ex1",
    "Agora você quer vir?": "pt-b-346-ex2",
    "Você tem uma laranjada mesmo?": "pt-t-350-ex1",
    "Desculpe, você tem uma laranjada mesmo?": "pt-t-350-ex2",
    "Você poderia receber uma cotação?": "pt-p-340-ex1",
    "Bom dia, você poderia receber uma cotação?": "pt-p-340-ex2",
    "Você quer ir?": "pt-b-347-ex1",
    "Agora você quer ir?": "pt-b-347-ex2",
    "Você tem uma água com gás mesmo?": "pt-t-351-ex1",
    "Desculpe, você tem uma água com gás mesmo?": "pt-t-351-ex2",
    "Continuo à disposição para confirmar o compromisso.": "pt-p-341-ex1",
    "Claro, continuo à disposição para confirmar o compromisso.": "pt-p-341-ex2",
    "Você quer partir?": "pt-b-348-ex1",
    "Agora você quer partir?": "pt-b-348-ex2",
    "Você tem um café com leite mesmo?": "pt-t-352-ex1",
    "Desculpe, você tem um café com leite mesmo?": "pt-t-352-ex2",
    "Continuo à disposição para pedir um orçamento.": "pt-p-342-ex1",
    "Claro, continuo à disposição para pedir um orçamento.": "pt-p-342-ex2",
    "Você quer chegar?": "pt-b-349-ex1",
    "Agora você quer chegar?": "pt-b-349-ex2",
    "Você tem um suco mesmo?": "pt-t-353-ex1",
    "Desculpe, você tem um suco mesmo?": "pt-t-353-ex2",
    "Continuo à disposição para organizar uma reunião.": "pt-p-343-ex1",
    "Claro, continuo à disposição para organizar uma reunião.": "pt-p-343-ex2",
    "Você quer comprar?": "pt-b-350-ex1",
    "Agora você quer comprar?": "pt-b-350-ex2",
    "Você tem um chá de limão mesmo?": "pt-t-354-ex1",
    "Desculpe, você tem um chá de limão mesmo?": "pt-t-354-ex2",
    "Continuo à disposição para agradecer pela disponibilidade.": "pt-p-344-ex1",
    "Claro, continuo à disposição para agradecer pela disponibilidade.": "pt-p-344-ex2",
    "Você quer pagar?": "pt-b-351-ex1",
    "Agora você quer pagar?": "pt-b-351-ex2",
    "Você tem um sorvete mesmo?": "pt-t-355-ex1",
    "Desculpe, você tem um sorvete mesmo?": "pt-t-355-ex2",
    "Continuo à disposição para enviar a fatura.": "pt-p-345-ex1",
    "Claro, continuo à disposição para enviar a fatura.": "pt-p-345-ex2",
    "Você quer falar?": "pt-b-352-ex1",
    "Agora você quer falar?": "pt-b-352-ex2",
    "Você tem um sanduíche mesmo?": "pt-t-356-ex1",
    "Desculpe, você tem um sanduíche mesmo?": "pt-t-356-ex2",
    "Continuo à disposição para verificar preços.": "pt-p-346-ex1",
    "Claro, continuo à disposição para verificar preços.": "pt-p-346-ex2",
    "Você quer escrever?": "pt-b-353-ex1",
    "Agora você quer escrever?": "pt-b-353-ex2",
    "Você tem uma pizza mesmo?": "pt-t-357-ex1",
    "Desculpe, você tem uma pizza mesmo?": "pt-t-357-ex2",
    "Continuo à disposição para reservar uma mesa.": "pt-p-347-ex1",
    "Claro, continuo à disposição para reservar uma mesa.": "pt-p-347-ex2",
    "Você quer ler?": "pt-b-354-ex1",
    "Agora você quer ler?": "pt-b-354-ex2",
    "Você tem um prato de macarrão mesmo?": "pt-t-358-ex1",
    "Desculpe, você tem um prato de macarrão mesmo?": "pt-t-358-ex2",
    "Continuo à disposição para modificar sua reserva.": "pt-p-348-ex1",
    "Claro, continuo à disposição para modificar sua reserva.": "pt-p-348-ex2",
    "Você quer ouvir?": "pt-b-355-ex1",
    "Agora você quer ouvir?": "pt-b-355-ex2",
    "Você tem uma sobremesa mesmo?": "pt-t-359-ex1",
    "Desculpe, você tem uma sobremesa mesmo?": "pt-t-359-ex2",
    "Continuo à disposição para solicitar um reembolso.": "pt-p-349-ex1",
    "Claro, continuo à disposição para solicitar um reembolso.": "pt-p-349-ex2",
    "Você quer olhar?": "pt-b-356-ex1",
    "Agora você quer olhar?": "pt-b-356-ex2",
    "Você tem a conta mesmo?": "pt-t-360-ex1",
    "Desculpe, você tem a conta mesmo?": "pt-t-360-ex2",
    "Continuo à disposição para enviar uma proposta.": "pt-p-350-ex1",
    "Claro, continuo à disposição para enviar uma proposta.": "pt-p-350-ex2",
    "Você quer ajudar?": "pt-b-357-ex1",
    "Agora você quer ajudar?": "pt-b-357-ex2",
    "Você tem um croissant mesmo?": "pt-t-361-ex1",
    "Desculpe, você tem um croissant mesmo?": "pt-t-361-ex2",
    "Continuo à disposição para discutir o contrato.": "pt-p-351-ex1",
    "Claro, continuo à disposição para discutir o contrato.": "pt-p-351-ex2",
    "Você quer esperar?": "pt-b-358-ex1",
    "Agora você quer esperar?": "pt-b-358-ex2",
    "Você tem um brioche mesmo?": "pt-t-362-ex1",
    "Desculpe, você tem um brioche mesmo?": "pt-t-362-ex2",
    "Continuo à disposição para confirmar entrega.": "pt-p-352-ex1",
    "Claro, continuo à disposição para confirmar entrega.": "pt-p-352-ex2",
    "Você quer ligar?": "pt-b-359-ex1",
    "Agora você quer ligar?": "pt-b-359-ex2",
    "Você tem um toast mesmo?": "pt-t-363-ex1",
    "Desculpe, você tem um toast mesmo?": "pt-t-363-ex2",
    "Continuo à disposição para cancelar o pedido.": "pt-p-353-ex1",
    "Claro, continuo à disposição para cancelar o pedido.": "pt-p-353-ex2",
    "Você quer pegar?": "pt-b-360-ex1",
    "Agora você quer pegar?": "pt-b-360-ex2",
    "Você tem um primeiro prato mesmo?": "pt-t-364-ex1",
    "Desculpe, você tem um primeiro prato mesmo?": "pt-t-364-ex2",
    "Continuo à disposição para mudar o prazo.": "pt-p-354-ex1",
    "Claro, continuo à disposição para mudar o prazo.": "pt-p-354-ex2",
    "Você quer entender?": "pt-b-361-ex1",
    "Agora você quer entender?": "pt-b-361-ex2",
    "Você tem um prato principal mesmo?": "pt-t-365-ex1",
    "Desculpe, você tem um prato principal mesmo?": "pt-t-365-ex2",
    "Continuo à disposição para anexar os documentos.": "pt-p-355-ex1",
    "Claro, continuo à disposição para anexar os documentos.": "pt-p-355-ex2",
    "Você quer saber?": "pt-b-362-ex1",
    "Agora você quer saber?": "pt-b-362-ex2",
    "Você tem um acompanhamento mesmo?": "pt-t-366-ex1",
    "Desculpe, você tem um acompanhamento mesmo?": "pt-t-366-ex2",
    "Continuo à disposição para marcar uma reunião.": "pt-p-356-ex1",
    "Claro, continuo à disposição para marcar uma reunião.": "pt-p-356-ex2",
    "Você quer ver?": "pt-b-363-ex1",
    "Agora você quer ver?": "pt-b-363-ex2",
    "Você tem uma salada mesmo?": "pt-t-367-ex1",
    "Desculpe, você tem uma salada mesmo?": "pt-t-367-ex2",
    "Continuo à disposição para organizar a viagem.": "pt-p-357-ex1",
    "Claro, continuo à disposição para organizar a viagem.": "pt-p-357-ex2",
    "Você quer sentir?": "pt-b-364-ex1",
    "Agora você quer sentir?": "pt-b-364-ex2",
    "Você tem uma água sem gás mesmo?": "pt-t-368-ex1",
    "Desculpe, você tem uma água sem gás mesmo?": "pt-t-368-ex2",
    "Continuo à disposição para verificar disponibilidade.": "pt-p-358-ex1",
    "Claro, continuo à disposição para verificar disponibilidade.": "pt-p-358-ex2",
    "Você quer abrir?": "pt-b-365-ex1",
    "Agora você quer abrir?": "pt-b-365-ex2",
    "Você tem um vinho tinto mesmo?": "pt-t-369-ex1",
    "Desculpe, você tem um vinho tinto mesmo?": "pt-t-369-ex2",
    "Continuo à disposição para obter um reembolso.": "pt-p-359-ex1",
    "Claro, continuo à disposição para obter um reembolso.": "pt-p-359-ex2",
    "Você quer fechar?": "pt-b-366-ex1",
    "Agora você quer fechar?": "pt-b-366-ex2",
    "Você tem um prosecco mesmo?": "pt-t-370-ex1",
    "Desculpe, você tem um prosecco mesmo?": "pt-t-370-ex2",
    "Continuo à disposição para ter um orçamento.": "pt-p-360-ex1",
    "Claro, continuo à disposição para ter um orçamento.": "pt-p-360-ex2",
    "Você quer começar?": "pt-b-367-ex1",
    "Agora você quer começar?": "pt-b-367-ex2",
    "Quanto custa um café?": "pt-t-371-ex1",
    "Desculpe, quanto custa um café?": "pt-t-371-ex2",
    "Continuo à disposição para esclarecer um pedido.": "pt-p-361-ex1",
    "Claro, continuo à disposição para esclarecer um pedido.": "pt-p-361-ex2",
    "Você quer terminar?": "pt-b-368-ex1",
    "Agora você quer terminar?": "pt-b-368-ex2",
    "Quanto custa um chá?": "pt-t-372-ex1",
    "Desculpe, quanto custa um chá?": "pt-t-372-ex2",
    "Continuo à disposição para confirmar o pedido.": "pt-p-362-ex1",
    "Claro, continuo à disposição para confirmar o pedido.": "pt-p-362-ex2",
    "Você quer escolher?": "pt-b-369-ex1",
    "Agora você quer escolher?": "pt-b-369-ex2",
    "Quanto custa um capuccino?": "pt-t-373-ex1",
    "Desculpe, quanto custa um capuccino?": "pt-t-373-ex2",
    "Continuo à disposição para verificar o status do pedido.": "pt-p-363-ex1",
    "Claro, continuo à disposição para verificar o status do pedido.": "pt-p-363-ex2",
    "Você quer tentar?": "pt-b-370-ex1",
    "Agora você quer tentar?": "pt-b-370-ex2",
    "Quanto custa um copo de água?": "pt-t-374-ex1",
    "Desculpe, quanto custa um copo de água?": "pt-t-374-ex2",
    "Continuo à disposição para deixar uma mensagem.": "pt-p-364-ex1",
    "Claro, continuo à disposição para deixar uma mensagem.": "pt-p-364-ex2",
    "Eu prefiro comer.": "pt-b-371-ex1",
    "Esta noite eu prefiro comer.": "pt-b-371-ex2",
    "Quanto custa uma cerveja?": "pt-t-375-ex1",
    "Desculpe, quanto custa uma cerveja?": "pt-t-375-ex2",
    "Continuo à disposição para agendar uma entrevista.": "pt-p-365-ex1",
    "Claro, continuo à disposição para agendar uma entrevista.": "pt-p-365-ex2",
    "Eu prefiro dormir.": "pt-b-372-ex1",
    "Esta noite eu prefiro dormir.": "pt-b-372-ex2",
    "Quanto custa um suco de laranja?": "pt-t-376-ex1",
    "Desculpe, quanto custa um suco de laranja?": "pt-t-376-ex2",
    "Continuo à disposição para mudar a data.": "pt-p-366-ex1",
    "Claro, continuo à disposição para mudar a data.": "pt-p-366-ex2",
    "Eu prefiro trabalhar.": "pt-b-373-ex1",
    "Esta noite eu prefiro trabalhar.": "pt-b-373-ex2",
    "Quanto custa um chocolate quente?": "pt-t-377-ex1",
    "Desculpe, quanto custa um chocolate quente?": "pt-t-377-ex2",
    "Continuo à disposição para iniciar uma colaboração.": "pt-p-367-ex1",
    "Claro, continuo à disposição para iniciar uma colaboração.": "pt-p-367-ex2",
    "Eu prefiro estudar.": "pt-b-374-ex1",
    "Esta noite eu prefiro estudar.": "pt-b-374-ex2",
    "Quanto custa um copo de vinho?": "pt-t-378-ex1",
    "Desculpe, quanto custa um copo de vinho?": "pt-t-378-ex2",
    "Continuo à disposição para marcar uma consulta.": "pt-p-368-ex1",
    "Claro, continuo à disposição para marcar uma consulta.": "pt-p-368-ex2",
    "Eu prefiro sair.": "pt-b-375-ex1",
    "Esta noite eu prefiro sair.": "pt-b-375-ex2",
    "Quanto custa uma limonada?": "pt-t-379-ex1",
    "Desculpe, quanto custa uma limonada?": "pt-t-379-ex2",
    "Continuo à disposição para pagar o sinal.": "pt-p-369-ex1",
    "Claro, continuo à disposição para pagar o sinal.": "pt-p-369-ex2",
    "Eu prefiro vir.": "pt-b-376-ex1",
    "Esta noite eu prefiro vir.": "pt-b-376-ex2",
    "Quanto custa uma laranjada?": "pt-t-380-ex1",
    "Desculpe, quanto custa uma laranjada?": "pt-t-380-ex2",
    "Continuo à disposição para receber uma cotação.": "pt-p-370-ex1",
    "Claro, continuo à disposição para receber uma cotação.": "pt-p-370-ex2",
    "Eu prefiro ir.": "pt-b-377-ex1",
    "Esta noite eu prefiro ir.": "pt-b-377-ex2",
    "Quanto custa uma água com gás?": "pt-t-381-ex1",
    "Desculpe, quanto custa uma água com gás?": "pt-t-381-ex2",
    "Poderia confirmar o compromisso, por favor?": "pt-p-371-ex1",
    "Prezado cliente, poderia confirmar o compromisso, por favor?": "pt-p-371-ex2",
    "Eu prefiro partir.": "pt-b-378-ex1",
    "Esta noite eu prefiro partir.": "pt-b-378-ex2",
    "Quanto custa um café com leite?": "pt-t-382-ex1",
    "Desculpe, quanto custa um café com leite?": "pt-t-382-ex2",
    "Poderia pedir um orçamento, por favor?": "pt-p-372-ex1",
    "Prezado cliente, poderia pedir um orçamento, por favor?": "pt-p-372-ex2",
    "Eu prefiro chegar.": "pt-b-379-ex1",
    "Esta noite eu prefiro chegar.": "pt-b-379-ex2",
    "Quanto custa um suco?": "pt-t-383-ex1",
    "Desculpe, quanto custa um suco?": "pt-t-383-ex2",
    "Poderia organizar uma reunião, por favor?": "pt-p-373-ex1",
    "Prezado cliente, poderia organizar uma reunião, por favor?": "pt-p-373-ex2",
    "Eu prefiro comprar.": "pt-b-380-ex1",
    "Esta noite eu prefiro comprar.": "pt-b-380-ex2",
    "Quanto custa um chá de limão?": "pt-t-384-ex1",
    "Desculpe, quanto custa um chá de limão?": "pt-t-384-ex2",
    "Poderia agradecer pela disponibilidade, por favor?": "pt-p-374-ex1",
    "Prezado cliente, poderia agradecer pela disponibilidade, por favor?": "pt-p-374-ex2",
    "Eu prefiro pagar.": "pt-b-381-ex1",
    "Esta noite eu prefiro pagar.": "pt-b-381-ex2",
    "Quanto custa um sorvete?": "pt-t-385-ex1",
    "Desculpe, quanto custa um sorvete?": "pt-t-385-ex2",
    "Poderia enviar a fatura, por favor?": "pt-p-375-ex1",
    "Prezado cliente, poderia enviar a fatura, por favor?": "pt-p-375-ex2",
    "Eu prefiro falar.": "pt-b-382-ex1",
    "Esta noite eu prefiro falar.": "pt-b-382-ex2",
    "Quanto custa um sanduíche?": "pt-t-386-ex1",
    "Desculpe, quanto custa um sanduíche?": "pt-t-386-ex2",
    "Poderia verificar preços, por favor?": "pt-p-376-ex1",
    "Prezado cliente, poderia verificar preços, por favor?": "pt-p-376-ex2",
    "Eu prefiro escrever.": "pt-b-383-ex1",
    "Esta noite eu prefiro escrever.": "pt-b-383-ex2",
    "Quanto custa uma pizza?": "pt-t-387-ex1",
    "Desculpe, quanto custa uma pizza?": "pt-t-387-ex2",
    "Poderia reservar uma mesa, por favor?": "pt-p-377-ex1",
    "Prezado cliente, poderia reservar uma mesa, por favor?": "pt-p-377-ex2",
    "Eu prefiro ler.": "pt-b-384-ex1",
    "Esta noite eu prefiro ler.": "pt-b-384-ex2",
    "Quanto custa um prato de macarrão?": "pt-t-388-ex1",
    "Desculpe, quanto custa um prato de macarrão?": "pt-t-388-ex2",
    "Poderia modificar sua reserva, por favor?": "pt-p-378-ex1",
    "Prezado cliente, poderia modificar sua reserva, por favor?": "pt-p-378-ex2",
    "Eu prefiro ouvir.": "pt-b-385-ex1",
    "Esta noite eu prefiro ouvir.": "pt-b-385-ex2",
    "Quanto custa uma sobremesa?": "pt-t-389-ex1",
    "Desculpe, quanto custa uma sobremesa?": "pt-t-389-ex2",
    "Poderia solicitar um reembolso, por favor?": "pt-p-379-ex1",
    "Prezado cliente, poderia solicitar um reembolso, por favor?": "pt-p-379-ex2",
    "Eu prefiro olhar.": "pt-b-386-ex1",
    "Esta noite eu prefiro olhar.": "pt-b-386-ex2",
    "Quanto custa a conta?": "pt-t-390-ex1",
    "Desculpe, quanto custa a conta?": "pt-t-390-ex2",
    "Poderia enviar uma proposta, por favor?": "pt-p-380-ex1",
    "Prezado cliente, poderia enviar uma proposta, por favor?": "pt-p-380-ex2",
    "Eu prefiro ajudar.": "pt-b-387-ex1",
    "Esta noite eu prefiro ajudar.": "pt-b-387-ex2",
    "Quanto custa um croissant?": "pt-t-391-ex1",
    "Desculpe, quanto custa um croissant?": "pt-t-391-ex2",
    "Poderia discutir o contrato, por favor?": "pt-p-381-ex1",
    "Prezado cliente, poderia discutir o contrato, por favor?": "pt-p-381-ex2",
    "Eu prefiro esperar.": "pt-b-388-ex1",
    "Esta noite eu prefiro esperar.": "pt-b-388-ex2",
    "Quanto custa um brioche?": "pt-t-392-ex1",
    "Desculpe, quanto custa um brioche?": "pt-t-392-ex2",
    "Poderia confirmar entrega, por favor?": "pt-p-382-ex1",
    "Prezado cliente, poderia confirmar entrega, por favor?": "pt-p-382-ex2",
    "Eu prefiro ligar.": "pt-b-389-ex1",
    "Esta noite eu prefiro ligar.": "pt-b-389-ex2",
    "Quanto custa um toast?": "pt-t-393-ex1",
    "Desculpe, quanto custa um toast?": "pt-t-393-ex2",
    "Poderia cancelar o pedido, por favor?": "pt-p-383-ex1",
    "Prezado cliente, poderia cancelar o pedido, por favor?": "pt-p-383-ex2",
    "Eu prefiro pegar.": "pt-b-390-ex1",
    "Esta noite eu prefiro pegar.": "pt-b-390-ex2",
    "Quanto custa um primeiro prato?": "pt-t-394-ex1",
    "Desculpe, quanto custa um primeiro prato?": "pt-t-394-ex2",
    "Poderia mudar o prazo, por favor?": "pt-p-384-ex1",
    "Prezado cliente, poderia mudar o prazo, por favor?": "pt-p-384-ex2",
    "Eu prefiro entender.": "pt-b-391-ex1",
    "Esta noite eu prefiro entender.": "pt-b-391-ex2",
    "Quanto custa um prato principal?": "pt-t-395-ex1",
    "Desculpe, quanto custa um prato principal?": "pt-t-395-ex2",
    "Poderia anexar os documentos, por favor?": "pt-p-385-ex1",
    "Prezado cliente, poderia anexar os documentos, por favor?": "pt-p-385-ex2",
    "Eu prefiro saber.": "pt-b-392-ex1",
    "Esta noite eu prefiro saber.": "pt-b-392-ex2",
    "Quanto custa um acompanhamento?": "pt-t-396-ex1",
    "Desculpe, quanto custa um acompanhamento?": "pt-t-396-ex2",
    "Poderia marcar uma reunião, por favor?": "pt-p-386-ex1",
    "Prezado cliente, poderia marcar uma reunião, por favor?": "pt-p-386-ex2",
    "Eu prefiro ver.": "pt-b-393-ex1",
    "Esta noite eu prefiro ver.": "pt-b-393-ex2",
    "Quanto custa uma salada?": "pt-t-397-ex1",
    "Desculpe, quanto custa uma salada?": "pt-t-397-ex2",
    "Poderia organizar a viagem, por favor?": "pt-p-387-ex1",
    "Prezado cliente, poderia organizar a viagem, por favor?": "pt-p-387-ex2",
    "Eu prefiro sentir.": "pt-b-394-ex1",
    "Esta noite eu prefiro sentir.": "pt-b-394-ex2",
    "Quanto custa uma água sem gás?": "pt-t-398-ex1",
    "Desculpe, quanto custa uma água sem gás?": "pt-t-398-ex2",
    "Poderia verificar disponibilidade, por favor?": "pt-p-388-ex1",
    "Prezado cliente, poderia verificar disponibilidade, por favor?": "pt-p-388-ex2",
    "Eu prefiro abrir.": "pt-b-395-ex1",
    "Esta noite eu prefiro abrir.": "pt-b-395-ex2",
    "Quanto custa um vinho tinto?": "pt-t-399-ex1",
    "Desculpe, quanto custa um vinho tinto?": "pt-t-399-ex2",
    "Poderia obter um reembolso, por favor?": "pt-p-389-ex1",
    "Prezado cliente, poderia obter um reembolso, por favor?": "pt-p-389-ex2",
    "Eu prefiro fechar.": "pt-b-396-ex1",
    "Esta noite eu prefiro fechar.": "pt-b-396-ex2",
    "Quanto custa um prosecco?": "pt-t-400-ex1",
    "Desculpe, quanto custa um prosecco?": "pt-t-400-ex2",
    "Poderia ter um orçamento, por favor?": "pt-p-390-ex1",
    "Prezado cliente, poderia ter um orçamento, por favor?": "pt-p-390-ex2",
    "Eu prefiro começar.": "pt-b-397-ex1",
    "Esta noite eu prefiro começar.": "pt-b-397-ex2",
    "Posso tomar um chá?": "pt-t-402-ex1",
    "Desculpe, posso tomar um chá?": "pt-t-402-ex2",
    "Poderia esclarecer um pedido, por favor?": "pt-p-391-ex1",
    "Prezado cliente, poderia esclarecer um pedido, por favor?": "pt-p-391-ex2",
    "Eu prefiro terminar.": "pt-b-398-ex1",
    "Esta noite eu prefiro terminar.": "pt-b-398-ex2",
    "Posso tomar um capuccino?": "pt-t-403-ex1",
    "Desculpe, posso tomar um capuccino?": "pt-t-403-ex2",
    "Poderia confirmar o pedido, por favor?": "pt-p-392-ex1",
    "Prezado cliente, poderia confirmar o pedido, por favor?": "pt-p-392-ex2",
    "Eu prefiro escolher.": "pt-b-399-ex1",
    "Esta noite eu prefiro escolher.": "pt-b-399-ex2",
    "Posso tomar uma cerveja?": "pt-t-405-ex1",
    "Desculpe, posso tomar uma cerveja?": "pt-t-405-ex2",
    "Poderia verificar o status do pedido, por favor?": "pt-p-393-ex1",
    "Prezado cliente, poderia verificar o status do pedido, por favor?": "pt-p-393-ex2",
    "Eu prefiro tentar.": "pt-b-400-ex1",
    "Esta noite eu prefiro tentar.": "pt-b-400-ex2",
    "Posso tomar um suco de laranja?": "pt-t-406-ex1",
    "Desculpe, posso tomar um suco de laranja?": "pt-t-406-ex2",
    "Poderia deixar uma mensagem, por favor?": "pt-p-394-ex1",
    "Prezado cliente, poderia deixar uma mensagem, por favor?": "pt-p-394-ex2",
    "Amanhã onde fica o banheiro?": "pt-b-401-ex1",
    "Desculpe, onde fica o banheiro?": "pt-b-401-ex2",
    "Posso tomar um chocolate quente?": "pt-t-407-ex1",
    "Desculpe, posso tomar um chocolate quente?": "pt-t-407-ex2",
    "Poderia agendar uma entrevista, por favor?": "pt-p-395-ex1",
    "Prezado cliente, poderia agendar uma entrevista, por favor?": "pt-p-395-ex2",
    "Amanhã onde fica a estação?": "pt-b-402-ex1",
    "Desculpe, onde fica a estação?": "pt-b-402-ex2",
    "Posso tomar um copo de vinho?": "pt-t-408-ex1",
    "Desculpe, posso tomar um copo de vinho?": "pt-t-408-ex2",
    "Poderia mudar a data, por favor?": "pt-p-396-ex1",
    "Prezado cliente, poderia mudar a data, por favor?": "pt-p-396-ex2",
    "Onde fica o museu?": "pt-b-403-ex1",
    "Desculpe, onde fica o museu?": "pt-b-403-ex2",
    "Pode tirar só um pouquinho mais?": "svx-salao-094",
    "Pode fazer o acabamento?": "svx-salao-095",
    "Como faço para cuidar desse corte?": "svx-salao-096",
    "Qual é o próximo horário?": "svx-salao-097",
    "Quero marcar para a semana que vem.": "svx-salao-098",
    "Obrigado pela atenção.": "svx-salao-099",
    "Quero pintar só a raiz.": "svx-salao-100",
    "Quero fazer uma aula experimental.": "svx-academia-006",
    "A aula experimental é gratuita?": "svx-academia-007",
    "Qual é o horário de funcionamento da academia?": "svx-academia-008",
    "A academia abre aos domingos?": "svx-academia-009",
    "Abre no feriado?": "svx-academia-010",
    "Quero treinar pela manhã.": "svx-academia-011",
    "Quero treinar à noite.": "svx-academia-012",
    "Tem aula de spinning?": "svx-academia-013",
    "Tem aula de ritmo?": "svx-academia-014",
    "Tem aula de funcional?": "svx-academia-015",
    "Tem aula de musculação?": "svx-academia-016",
    "Tem lutas?": "svx-academia-017",
    "Tem jiu-jitsu na academia?": "svx-academia-018",
    "Tem boxe?": "svx-academia-019",
    "Tem muay thai?": "svx-academia-020",
    "Tem natação?": "svx-academia-021",
    "A piscina daqui é aquecida?": "svx-academia-022",
    "Tem aula de hidroginástica?": "svx-academia-023",
    "Tem aula de pilates?": "svx-academia-024",
    "Tem aula de yoga?": "svx-academia-025",
    "Quero experimentar a aula.": "svx-academia-026",
    "Preciso agendar a aula?": "svx-academia-027",
    "Tem vaga na turma da manhã?": "svx-academia-028",
    "Qual é o horário da aula?": "svx-academia-029",
    "A aula é para iniciante?": "svx-academia-030",
    "Tem professor para iniciante?": "svx-academia-031",
    "Como funciona a avaliação física?": "svx-academia-032",
    "A avaliação é obrigatória?": "svx-academia-033",
    "Quero fazer avaliação física.": "svx-academia-034",
    "Onde fica a sala de musculação?": "svx-academia-035",
    "Onde ficam os halteres?": "svx-academia-036",
    "Tem aparelho para pernas?": "svx-academia-037",
    "Esse aparelho está livre?": "svx-academia-038",
    "Quanto tempo posso usar o aparelho?": "svx-academia-039",
    "Pode me explicar o aparelho?": "svx-academia-040",
    "Como ajusto o banco?": "svx-academia-041",
    "Qual é o peso inicial?": "svx-academia-042",
    "Quantas repetições devo fazer?": "svx-academia-043",
    "Quero fazer treino de pernas.": "svx-academia-044",
    "Quero um treino de braço.": "svx-academia-045",
    "Tenho dor no joelho.": "svx-academia-046",
    "Preciso evitar este exercício?": "svx-academia-047",
    "Tem bicicleta ergométrica?": "svx-academia-048",
    "Tem esteira?": "svx-academia-049",
    "Quanto tempo usa a esteira?": "svx-academia-050",
    "Tem elíptico?": "svx-academia-051",
    "Como funciona o spinning?": "svx-academia-052",
    "Preciso reservar a bike?": "svx-academia-053",
    "Qual é o tamanho da bike?": "svx-academia-054",
    "Tem armário?": "svx-academia-055",
    "Onde fica o vestiário?": "svx-academia-056",
    "Onde fica o chuveiro?": "svx-academia-057",
    "O chuveiro tem água quente?": "svx-academia-058",
    "Preciso levar cadeado?": "svx-academia-059",
    "Tem toalha para emprestar?": "svx-academia-060",
    "Tem secador no vestiário?": "svx-academia-061",
    "Tem sauna?": "svx-academia-062",
    "A sauna é masculina ou feminina?": "svx-academia-063",
    "Qual é o horário da sauna?": "svx-academia-064",
    "Tem aula de alongamento?": "svx-academia-065",
    "Quero fazer alongamento antes.": "svx-academia-066",
    "Tem espelho na sala?": "svx-academia-067",
    "Tem bebedouro?": "svx-academia-068",
    "Onde fica o bebedouro?": "svx-academia-069",
    "Tem loja de suplementos?": "svx-academia-070",
    "Tem lanchonete na academia?": "svx-academia-071",
    "Tem personal trainer?": "svx-academia-072",
    "Quanto custa a sessão de personal?": "svx-academia-073",
    "Quero contratar personal.": "svx-academia-074",
    "Tem outdoor?": "svx-academia-075",
    "O outdoor é coberto?": "svx-academia-076",
    "A academia tem estacionamento?": "svx-academia-077",
    "Tem estacionamento para bicicleta?": "svx-academia-078",
    "Quero trancar a matrícula.": "svx-academia-079",
    "Como faço para trancar a matrícula?": "svx-academia-080",
    "Quero cancelar o plano.": "svx-academia-081",
    "Tem multa para cancelar?": "svx-academia-082",
    "Qual é o prazo para cancelar?": "svx-academia-083",
    "Quero mudar para academia de outra cidade.": "svx-academia-084",
    "Pode congelar a matrícula por um mês?": "svx-academia-085",
    "Quero ver a tabela de preços.": "svx-academia-086",
    "Tem desconto para estudante?": "svx-academia-087",
    "Tem desconto para idoso?": "svx-academia-088",
    "Tem desconto para casal?": "svx-academia-089",
    "Aceita cartão de crédito no plano?": "svx-academia-090",
    "Aceita Pix na mensalidade?": "svx-academia-091",
    "A mensalidade reajusta?": "svx-academia-092",
    "O que está incluído no plano?": "svx-academia-093",
    "O plano inclui as aulas?": "svx-academia-094",
    "O plano inclui a piscina?": "svx-academia-095",
    "Quero usar a academia só hoje.": "svx-academia-096",
    "Tem day use?": "svx-academia-097",
    "Quanto custa o day use?": "svx-academia-098",
    "Obrigado, gostei muito das aulas!": "svx-academia-099",
    "Volto amanhã para treinar.": "svx-academia-100",
    "Qual é o horário do gerente?": "svy-banco2-006",
    "Tem taxa para receber salário nesta conta?": "svy-banco2-007",
    "Quero aumentar o limite do cartão.": "svy-banco2-008",
    "Posso parcelar a fatura?": "svy-banco2-009",
    "Como funciona o consignado?": "svy-banco2-010",
    "Qual é a diferença entre débito e crédito?": "svy-banco2-011",
    "O boleto vence hoje, dá para pagar depois?": "svy-banco2-012",
    "Perdi o comprovante do depósito.": "svy-banco2-013",
    "Como saco dinheiro sem cartão?": "svy-banco2-014",
    "A maquininha não aceitou meu cartão.": "svy-banco2-015",
    "Vocês têm câmbio para reais?": "svy-banco2-016",
    "Qual é a cotação de hoje para euro?": "svy-banco2-017",
    "Preciso declarar dinheiro em espécie na alfândega.": "svy-banco2-018",
    "Como abro uma conta para a minha empresa?": "svy-banco2-019",
    "A conta é conjunta com minha esposa.": "svy-banco2-020",
    "Esqueci a senha do internet banking.": "svy-banco2-021",
    "O Pix tem limite por transação?": "svy-banco2-022",
    "Como faço Pix para outra pessoa?": "svy-banco2-023",
    "Posso agendar uma transferência para amanhã?": "svy-banco2-024",
    "Preciso do comprovante de renda.": "svy-banco2-025",
    "O cartão adicional tem anuidade?": "svy-banco2-026",
    "Como contesto uma compra que não fiz?": "svy-banco2-027",
    "Quero bloquear compras internacionais.": "svy-banco2-028",
    "O pagamento caiu mas não baixou.": "svy-banco2-029",
    "Tem caixa 24 horas perto daqui?": "svy-banco2-030",
    "Qual é a tarifa de manutenção da conta?": "svy-banco2-031",
    "Vocês aceitam cheque?": "svy-banco2-032",
    "Como faço para quitar o empréstimo?": "svy-banco2-033",
    "Tem penalidade para quitação antecipada?": "svy-banco2-034",
    "Quero renegociar minha dívida.": "svy-banco2-035",
    "O desconto no consórcio é real?": "svy-banco2-036",
    "Posso usar o FGTS para o financiamento?": "svy-banco2-037",
    "Preciso avaliar o imóvel para o crédito.": "svy-banco2-038",
    "Qual é a taxa de juros efetiva?": "svy-banco2-039",
    "Tem seguro dentro do financiamento?": "svy-banco2-040",
    "Como funciona a portabilidade de dívida?": "svy-banco2-041",
    "O cartão virtual tem limite próprio?": "svy-banco2-042",
    "Recebi um cobrança que não reconheço.": "svy-banco2-043",
    "Quero denunciar golpe no Pix.": "svy-banco2-044",
    "O golpe veio por mensagem.": "svy-banco2-045",
    "Como atualizo meu telefone no cadastro?": "svy-banco2-046",
    "Posso trocar minha chave Pix?": "svy-banco2-047",
    "Qual é o limite do saque no caixa?": "svy-banco2-048",
    "O gerente pode liberar o empréstimo hoje?": "svy-banco2-049",
    "Preciso levar comprovante de residência?": "svy-banco2-050",
    "A agência abre no sábado?": "svy-banco2-051",
    "Tem fila para atendimento?": "svy-banco2-052",
    "Como tiro extrato dos últimos meses?": "svy-banco2-053",
    "O saldo disponível é diferente do total?": "svy-banco2-054",
    "Quero fechar esta conta.": "svy-banco2-055",
    "Tem taxa para encerrar a conta?": "svy-banco2-056",
    "Posso movimentar a conta pelo celular?": "svy-banco2-057",
    "O pagamento por aproximação tem limite?": "svy-banco2-058",
    "Preciso assinar o contrato de crédito.": "svy-banco2-059",
    "Onde assino a proposta?": "svy-banco2-060",
    "Quanto tempo leva a análise do crédito?": "svy-banco2-061",
    "O crédito foi aprovado, quando cai?": "svy-banco2-062",
    "A parcela desconta direto do salário?": "svy-banco2-063",
    "Posso antecipar a restituição?": "svy-banco2-064",
    "Qual é o prazo da restituição?": "svy-banco2-065",
    "Tem cobrança por transferência entre bancos?": "svy-banco2-066",
    "Quero enviar dinheiro para o exterior.": "svy-banco2-067",
    "Qual é o IOF da transferência?": "svy-banco2-068",
    "Como recebo dinheiro do exterior?": "svy-banco2-069",
    "O banco cobra spread no câmbio?": "svy-banco2-070",
    "Preciso de comprovante para câmbio acima do limite.": "svy-banco2-071",
    "Posso comprar dólares para viagem?": "svy-banco2-072",
    "Têm cartão pré-pago em dólar?": "svy-banco2-073",
    "O cartão pré-pago tem anuidade?": "svy-banco2-074",
    "Como recarrego o cartão de viagem?": "svy-banco2-075",
    "A conta poupança rende quanto?": "svy-banco2-076",
    "Qual é melhor, poupança ou CDB?": "svy-banco2-077",
    "CDB tem garantia do FGC?": "svy-banco2-078",
    "Como investir com pouco dinheiro?": "svy-banco2-079",
    "Preciso declarar meus investimentos.": "svy-banco2-080",
    "Qual é o imposto sobre ações?": "svy-banco2-081",
    "O fundo cobra taxa de administração?": "svy-banco2-082",
    "Tem carência para resgatar?": "svy-banco2-083",
    "Quero resgatar um investimento.": "svy-banco2-084",
    "O resgate cai em quantos dias?": "svy-banco2-085",
    "Como acompanho meu rendimento?": "svy-banco2-086",
    "Tem aplicativo para investir?": "svy-banco2-087",
    "A corretora cobra taxa de custódia?": "svy-banco2-088",
    "Quero abrir conta em corretora.": "svy-banco2-089",
    "O que é tesouro direto?": "svy-banco2-090",
    "O título vence em quantos anos?": "svy-banco2-091",
    "Posso vender o título antes do vencimento?": "svy-banco2-092",
    "Qual é o risco do tesouro?": "svy-banco2-093",
    "Como funciona o consórcio de imóvel?": "svy-banco2-094",
    "Perdi a carta de crédito.": "svy-banco2-095",
    "O lance fixo garante a contemplação?": "svy-banco2-096",
    "Preciso transferir o consórcio para meu filho.": "svy-banco2-097",
    "Quanto falta para minha contemplação?": "svy-banco2-098",
    "Qual é a linha para o aeroporto?": "svy-transporte2-006",
    "Esse ônibus vai até a Rodoviária?": "svy-transporte2-007",
    "Em que parada desço para o museu?": "svy-transporte2-008",
    "Qual é o último horário do metrô?": "svy-transporte2-009",
    "O metrô funciona no domingo?": "svy-transporte2-010",
    "Este trem é direto?": "svy-transporte2-011",
    "Onde faço a baldeação?": "svy-transporte2-012",
    "A linha está em manutenção hoje?": "svy-transporte2-013",
    "Há greve de transporte hoje?": "svy-transporte2-014",
    "Onde fica o ponto de táxi?": "svy-transporte2-015",
    "Como chamo um aplicativo de carro?": "svy-transporte2-016",
    "O carro do aplicativo chegou onde?": "svy-transporte2-017",
    "Posso pegar um carro com cadeirinha?": "svy-transporte2-018",
    "Quanto custa a corrida até o centro?": "svy-transporte2-019",
    "A corrida pode ser dividida?": "svy-transporte2-020",
    "Preciso de recibo da corrida.": "svy-transporte2-021",
    "O motorista pode me levar na loja em frente?": "svy-transporte2-022",
    "Compartilho o trajeto com minha mãe.": "svy-transporte2-023",
    "O carro está sujo demais.": "svy-transporte2-024",
    "Esqueci meu celular no carro.": "svy-transporte2-025",
    "Onde está o terminal de barcas?": "svy-transporte2-026",
    "Quanto custa a travessia de barca?": "svy-transporte2-027",
    "Quais horários das barcas para sábado?": "svy-transporte2-028",
    "A barca leva carros?": "svy-transporte2-029",
    "Onde compro o bilhete do trem?": "svy-transporte2-030",
    "Posso levar bicicleta no trem?": "svy-transporte2-031",
    "De qual plataforma sai o trem?": "svy-transporte2-032",
    "O trem está atrasado quanto?": "svy-transporte2-033",
    "Perdi o trem, vale o bilhete no próximo?": "svy-transporte2-034",
    "Como faço para mudar o bilhete?": "svy-transporte2-035",
    "Onde fica o elevador para a plataforma?": "svy-transporte2-036",
    "Há banheiro dentro da estação?": "svy-transporte2-037",
    "Onde fica o armário para bagagem?": "svy-transporte2-038",
    "Quanto custa guardar a mala?": "svy-transporte2-039",
    "Tem tomada para carregar o celular?": "svy-transporte2-040",
    "Onde é a saída para a Rua do Porto?": "svy-transporte2-041",
    "Este assento é reservado?": "svy-transporte2-042",
    "Posso sentar aqui com minha mala?": "svy-transporte2-043",
    "Não entendi o que significa este cartão.": "svy-transporte2-044",
    "Meu bilhete não passou na catraca.": "svy-transporte2-045",
    "O validador não funcionou.": "svy-transporte2-046",
    "Tem trilhos fechados para o centro?": "svy-transporte2-047",
    "Quanto custa o trem noturno?": "svy-transporte2-048",
    "Preciso reservar lugar no trem noturno?": "svy-transporte2-049",
    "Tem vagão restaurante?": "svy-transporte2-050",
    "Posso levar meu cachorro no trem?": "svy-transporte2-051",
    "Onde fica o vagão número sete?": "svy-transporte2-052",
    "Estou no vagão errado.": "svy-transporte2-053",
    "Quanto custa ir de metrô ao aeroporto?": "svy-transporte2-054",
    "Tem bilhete diário?": "svy-transporte2-055",
    "Vale a pena o bilhete semanal?": "svy-transporte2-056",
    "O bilhete cobre o ônibus da praia?": "svy-transporte2-057",
    "Onde recarrego o bilhete no aeroporto?": "svy-transporte2-058",
    "Posso pagar o ônibus com dinheiro?": "svy-transporte2-059",
    "O motorista dá troco?": "svy-transporte2-060",
    "Tem parada perto do hotel?": "svy-transporte2-061",
    "Este ponto é seguro à noite?": "svy-transporte2-062",
    "O ônibus está lotado.": "svy-transporte2-063",
    "Onde desço para o mercado?": "svy-transporte2-064",
    "Quantas paradas até lá?": "svy-transporte2-065",
    "O ônibus tem ar-condicionado?": "svy-transporte2-066",
    "Quanto tempo até o próximo ônibus?": "svy-transporte2-067",
    "A app mostra o ônibus em tempo real?": "svy-transporte2-068",
    "O ônibus da noite passa a cada hora?": "svy-transporte2-069",
    "Tem polícia no metrô à noite?": "svy-transporte2-070",
    "Fiquei com o bilhete da entrada errada.": "svy-transporte2-071",
    "Quanto de multa por não validar?": "svy-transporte2-072",
    "Fiscalizadores falam inglês?": "svy-transporte2-073",
    "Levei multa sem querer.": "svy-transporte2-074",
    "Onde pago a multa de transporte?": "svy-transporte2-075",
    "Posso recorrer da multa?": "svy-transporte2-076",
    "O bilhete estudantil é meu.": "svy-transporte2-077",
    "A catraca pegou minha mochila.": "svy-transporte2-078",
    "O elevador da estação está quebrado.": "svy-transporte2-079",
    "Tem espaço para cadeira de rodas?": "svy-transporte2-080",
    "O motorista abaixou a rampa.": "svy-transporte2-081",
    "Como viajo com meu carrinho de bebê?": "svy-transporte2-082",
    "Esse ônibus vai até o hospital?": "svy-transporte2-083",
    "Onde fica o ponto final da linha?": "svy-transporte2-084",
    "O terminal tem banheiro?": "svy-transporte2-085",
    "O terminal tem comida?": "svy-transporte2-086",
    "Quanto custa estacionar no terminal?": "svy-transporte2-087",
    "Onde pego o carro aplicativo no aeroporto?": "svy-transporte2-088",
    "Quanto custa o estacionamento do aeroporto?": "svy-transporte2-089",
    "Perdi meu cartão de transporte.": "svy-transporte2-090",
    "O cartão ficou negativo.": "svy-transporte2-091",
    "Posso transferir o saldo do cartão?": "svy-transporte2-092",
    "Tem bilhete para turista?": "svy-transporte2-093",
    "O bilhete turista inclui museus?": "svy-transporte2-094",
    "Compro o bilhete turista onde?": "svy-transporte2-095",
    "Vale a pena para três dias?": "svy-transporte2-096",
    "Como uso o bilhete turista?": "svy-transporte2-097",
    "O bilhete tem nome?": "svy-transporte2-098",
    "Meu filho precisa de bilhete?": "svy-transporte2-099",
    "Bebê paga passagem?": "svy-transporte2-100",
    "Quanto custa para duas pessoas?": "svy-transporte2-101",
    "Posso pagar para dois no mesmo cartão?": "svy-transporte2-102",
    "O cartão precisa ser individual?": "svy-transporte2-103",
    "Cadê a validação?": "svy-transporte2-104",
    "Tem desconto no segundo item?": "svy-mercado-006",
    "Este preço é para membros?": "svy-mercado-007",
    "Onde fica o balcão de frios?": "svy-mercado-008",
    "Quero duzentos gramas de presunto.": "svy-mercado-009",
    "Pode fatiar o queijo fino?": "svy-mercado-010",
    "O pão saiu do forno agora?": "svy-mercado-011",
    "Tem pão integral?": "svy-mercado-012",
    "Onde estão os pães de ontem?": "svy-mercado-013",
    "Quero um bolo confeitado.": "svy-mercado-014",
    "Fazem bolo sem açúcar?": "svy-mercado-015",
    "Onde fica o açougue?": "svy-mercado-016",
    "Qual carne recomenda para churrasco?": "svy-mercado-017",
    "Quanto está o kg da picanha?": "svy-mercado-018",
    "Pode moer a carne para mim?": "svy-mercado-019",
    "Tem carne maturada?": "svy-mercado-020",
    "O peixe é fresco ou congelado?": "svy-mercado-021",
    "De onde vem o peixe?": "svy-mercado-022",
    "Pode limpar o peixe?": "svy-mercado-023",
    "Tem camarão médio?": "svy-mercado-024",
    "Onde fica a padaria da loja?": "svy-mercado-025",
    "Ainda tem pão francês?": "svy-mercado-026",
    "Tem amostra de queijo?": "svy-mercado-027",
    "Onde estão os laticínios?": "svy-mercado-028",
    "Este iogurte está na promoção?": "svy-mercado-029",
    "Qual a validade deste leite?": "svy-mercado-030",
    "Tem leite sem lactose?": "svy-mercado-031",
    "Onde ficam os congelados?": "svy-mercado-032",
    "O congelador vai embalar para viagem?": "svy-mercado-033",
    "Tem sorvete em pote grande?": "svy-mercado-034",
    "Onde ficam as bebidas geladas?": "svy-mercado-035",
    "Tem gelo em saco?": "svy-mercado-036",
    "Onde está a seção de limpeza?": "svy-mercado-037",
    "Tem detergente em refil?": "svy-mercado-038",
    "Onde estão os produtos higiênicos?": "svy-mercado-039",
    "Tem papel higiênico em oferta?": "svy-mercado-040",
    "Onde ficam as frutas e verduras?": "svy-mercado-041",
    "A verdura está fresca?": "svy-mercado-042",
    "Tem alface hidropônica?": "svy-mercado-043",
    "Onde estão as ervas frescas?": "svy-mercado-044",
    "Tem manjericão hoje?": "svy-mercado-045",
    "Onde fica a seção de grãos?": "svy-mercado-046",
    "Posso trazer meu pote?": "svy-mercado-047",
    "O balance pesa o pote antes?": "svy-mercado-048",
    "Onde está a seção importada?": "svy-mercado-049",
    "Tem chocolate suíço?": "svy-mercado-050",
    "Onde ficam os produtos veganos?": "svy-mercado-051",
    "Tem leite vegetal?": "svy-mercado-052",
    "Onde estão os produtos sem glúten?": "svy-mercado-053",
    "Este produto tem rótulo em português?": "svy-mercado-054",
    "Onde fica o caixa rápido?": "svy-mercado-055",
    "Quantos itens no caixa rápido?": "svy-mercado-056",
    "Posso pagar com Pix no caixa?": "svy-mercado-057",
    "A maquininha aceita aproximação?": "svy-mercado-058",
    "Posso pedir nota no CPF?": "svy-mercado-059",
    "Onde ficam as sacolas?": "svy-mercado-060",
    "Preciso de sacola grande.": "svy-mercado-061",
    "Vocês embalam a compra?": "svy-mercado-062",
    "Pode separar o congelado?": "svy-mercado-063",
    "Onde fica o atendimento ao cliente?": "svy-mercado-064",
    "Quero devolver um produto.": "svy-mercado-065",
    "O produto veio com defeito.": "svy-mercado-066",
    "Qual é o prazo de troca?": "svy-mercado-067",
    "Tem troca sem nota?": "svy-mercado-068",
    "Onde faço o cadastro para comprar?": "svy-mercado-069",
    "O cadastro dá desconto na hora?": "svy-mercado-070",
    "Tem estacionamento coberto?": "svy-mercado-071",
    "O estacionamento é grátis quanto tempo?": "svy-mercado-072",
    "Onde fica a saída do estacionamento?": "svy-mercado-073",
    "Perdi o ticket do estacionamento.": "svy-mercado-074",
    "Onde ficam os carrinhos?": "svy-mercado-075",
    "O carrinho precisa de moeda?": "svy-mercado-076",
    "Tem carrinho para bebê?": "svy-mercado-077",
    "Onde ficam as cestas?": "svy-mercado-078",
    "A loja tem escada rolante?": "svy-mercado-079",
    "O elevador de carga funciona?": "svy-mercado-080",
    "Tem fraldário?": "svy-mercado-081",
    "Onde fica o fraldário?": "svy-mercado-082",
    "Tem brinquedoteca?": "svy-mercado-083",
    "A loja aceita troca de pilhas?": "svy-mercado-084",
    "Onde fica a coleta de óleo de cozinha?": "svy-mercado-085",
    "Tem sacola retornável?": "svy-mercado-086",
    "A loja abre no feriado?": "svy-mercado-087",
    "Qual horário de funcionamento hoje?": "svy-mercado-088",
    "Às quantas fecha hoje?": "svy-mercado-089",
    "Tem promoção de véspera de feriado?": "svy-mercado-090",
    "Onde fica a fila do Pix?": "svy-mercado-091",
    "Posso passar no caixa com carrinho?": "svy-mercado-092",
    "O caixa preferencial é para quem?": "svy-mercado-093",
    "Engravidei, posso usar o caixa preferencial?": "svy-mercado-094",
    "Sou idoso, tem fila própria?": "svy-mercado-095",
    "Onde reclamar do atendimento?": "svy-mercado-096",
    "Quero elogiar uma funcionária.": "svy-mercado-097",
    "O gerente está na loja?": "svy-mercado-098",
    "Perdi meu filho na loja.": "svy-mercado-099",
    "Onde fica o ponto de encontro?": "svy-mercado-100",
    "Anuncie pelo alto-falante, por favor.": "svy-mercado-101",
    "Tem câmera no corredor?": "svy-mercado-102",
    "Furtaram minha bolsa no estacionamento.": "svy-mercado-103",
    "O ar-condicionado do quarto não gela.": "svy-hotel2-006",
    "Tem wifi no quarto?": "svy-hotel2-007",
    "A internet do quarto está lenta.": "svy-hotel2-008",
    "Qual é o horário do café da manhã?": "svy-hotel2-009",
    "O café pode ser adiado?": "svy-hotel2-010",
    "Posso pedir café na cama?": "svy-hotel2-011",
    "Quanto custa o room service?": "svy-hotel2-012",
    "Tem restaurante no hotel?": "svy-hotel2-013",
    "Onde fica o ginásio?": "svy-hotel2-014",
    "O ginásio abre a que horas?": "svy-hotel2-015",
    "A piscina aquecida está aberta?": "svy-hotel2-016",
    "Tem toalha para a piscina?": "svy-hotel2-017",
    "Preciso reservar a sauna.": "svy-hotel2-018",
    "A sauna é inclusa?": "svy-hotel2-019",
    "Onde posso deixar minha bagagem?": "svy-hotel2-020",
    "Posso deixar a bagagem após o check-out?": "svy-hotel2-021",
    "Quanto tempo posso guardar?": "svy-hotel2-022",
    "Tem serviço de lavanderia?": "svy-hotel2-023",
    "Quanto custa lavar uma camisa?": "svy-hotel2-024",
    "A roupa fica pronta quando?": "svy-hotel2-025",
    "Preciso passar uma roupa para a reunião.": "svy-hotel2-026",
    "Tem ferro no quarto?": "svy-hotel2-027",
    "Posso pedir uma tábua de passar?": "svy-hotel2-028",
    "O chuveiro do banheiro está frio.": "svy-hotel2-029",
    "A água do chuveiro não aquece.": "svy-hotel2-030",
    "O vaso sanitário está entupido.": "svy-hotel2-031",
    "A torneira está pingando a noite toda.": "svy-hotel2-032",
    "Falta papel higiênico no banheiro.": "svy-hotel2-033",
    "Preciso de sabonete extra.": "svy-hotel2-034",
    "O secador de cabelo não liga.": "svy-hotel2-035",
    "O cofre do quarto não abre.": "svy-hotel2-036",
    "Esqueci o código do cofre.": "svy-hotel2-037",
    "Minha joia ficou no cofre, posso conferir?": "svy-hotel2-038",
    "O telefone do quarto não funciona.": "svy-hotel2-039",
    "Como faço ligação para fora do hotel?": "svy-hotel2-040",
    "Quanto custa a ligação local?": "svy-hotel2-041",
    "Tem chamada a cobrar?": "svy-hotel2-042",
    "Despertador para seis da manhã, por favor.": "svy-hotel2-043",
    "Preciso de um despertar extra às seis e meia.": "svy-hotel2-044",
    "O despertador não tocou.": "svy-hotel2-045",
    "Posso estender o check-out?": "svy-hotel2-046",
    "Quanto custa sair às três?": "svy-hotel2-047",
    "Preciso fazer early check-in.": "svy-hotel2-048",
    "O quarto fica pronto a que horas?": "svy-hotel2-049",
    "Meu quarto não está pronto.": "svy-hotel2-050",
    "Troquei de quarto, e agora?": "svy-hotel2-051",
    "O quarto novo tem vista?": "svy-hotel2-052",
    "Preciso de berço para bebê.": "svy-hotel2-053",
    "Tem quarto conectado?": "svy-hotel2-054",
    "Quartos adjacentes têm porta?": "svy-hotel2-055",
    "O barulho da rua incomoda.": "svy-hotel2-056",
    "O vizinho está festando.": "svy-hotel2-057",
    "Tem quarto mais silencioso?": "svy-hotel2-058",
    "Preciso de quarto para não fumantes.": "svy-hotel2-059",
    "O quarto tem cheiro de cigarro.": "svy-hotel2-060",
    "Tem espaço para fumantes?": "svy-hotel2-061",
    "Onde fica a sala de conferência?": "svy-hotel2-062",
    "Preciso projetar uma apresentação.": "svy-hotel2-063",
    "Tem projetor no salão?": "svy-hotel2-064",
    "Quanto custa alugar a sala?": "svy-hotel2-065",
    "Tem café para os participantes?": "svy-hotel2-066",
    "Preciso de wi-fi para dez pessoas.": "svy-hotel2-067",
    "O evento é amanhã às nove.": "svy-hotel2-068",
    "Tem estacionamento para convidados?": "svy-hotel2-069",
    "Onde os convidados estacionam?": "svy-hotel2-070",
    "Preciso de vagas reservadas.": "svy-hotel2-071",
    "Tem translado para o aeroporto?": "svy-hotel2-072",
    "Quanto custa o translado?": "svy-hotel2-073",
    "A que horas sai o translado?": "svy-hotel2-074",
    "Preciso cancelar o translado.": "svy-hotel2-075",
    "Tem carro alugado no hotel?": "svy-hotel2-076",
    "Onde fica a locadora?": "svy-hotel2-077",
    "Preciso devolver o carro no aeroporto.": "svy-hotel2-078",
    "Tem taxi no hotel?": "svy-hotel2-079",
    "Pode pedir um táxi para as seis?": "svy-hotel2-080",
    "O táxi pode pagar com cartão?": "svy-hotel2-081",
    "Preciso de recibo do táxi.": "svy-hotel2-082",
    "O motorista do táxi me cobrou demais.": "svy-hotel2-083",
    "Tem serviço de babá?": "svy-hotel2-084",
    "Quanto custa a babá por hora?": "svy-hotel2-085",
    "A babá fala inglês?": "svy-hotel2-086",
    "Tem espaço para crianças?": "svy-hotel2-087",
    "Onde fica a área infantil?": "svy-hotel2-088",
    "Preciso de cadeirão no restaurante.": "svy-hotel2-089",
    "Tem menu infantil?": "svy-hotel2-090",
    "O buffet tem opção sem glúten?": "svy-hotel2-091",
    "Tem opção vegetariana no buffet?": "svy-hotel2-092",
    "Preciso de dieta sem lactose.": "svy-hotel2-093",
    "Onde fica o banheiro do lobby?": "svy-hotel2-094",
    "O banheiro do lobby precisa de chave?": "svy-hotel2-095",
    "Tem água no lobby?": "svy-hotel2-096",
    "Onde encho minha garrafa?": "svy-hotel2-097",
    "Tem cobertor extra?": "svy-hotel2-098",
    "Preciso de travesseiro mais firme.": "svy-hotel2-099",
    "O ar está muito seco.": "svy-hotel2-100",
    "Tem umidade no quarto?": "svy-hotel2-101",
    "O quarto está muito frio.": "svy-hotel2-102",
    "Como regulo a temperatura?": "svy-hotel2-103",
    "O termostato não funciona.": "svy-hotel2-104",
    "Tem vista para o mar?": "svy-hotel2-105",
    "A vista do meu quarto é para o pátio.": "svy-hotel2-106",
    "Posso ver outro quarto?": "svy-hotel2-107",
    "O quarto é maior que na foto?": "svy-hotel2-108",
    "Preciso de quarto com escrivaninha.": "svy-hotel2-109",
    "Tem cadeira no quarto?": "svy-hotel2-110",
    "Preciso imprimir um documento.": "svy-hotel2-111",
    "Onde fica o business center?": "svy-hotel2-112",
    "A impressora está sem papel.": "svy-hotel2-113",
    "Onde fica a farmácia?": "pt-b-404-ex1",
    "Desculpe, onde fica a farmácia?": "pt-b-404-ex2",
    "Posso tomar uma limonada?": "pt-t-409-ex1",
    "Desculpe, posso tomar uma limonada?": "pt-t-409-ex2",
    "Poderia iniciar uma colaboração, por favor?": "pt-p-397-ex1",
    "Prezado cliente, poderia iniciar uma colaboração, por favor?": "pt-p-397-ex2",
    "Onde fica o supermercado?": "pt-b-405-ex1",
    "Desculpe, onde fica o supermercado?": "pt-b-405-ex2",
    "Posso tomar uma laranjada?": "pt-t-410-ex1",
    "Desculpe, posso tomar uma laranjada?": "pt-t-410-ex2",
    "Poderia marcar uma consulta, por favor?": "pt-p-398-ex1",
    "Prezado cliente, poderia marcar uma consulta, por favor?": "pt-p-398-ex2",
    "Onde fica o banco?": "pt-b-406-ex1",
    "Desculpe, onde fica o banco?": "pt-b-406-ex2",
    "Posso tomar uma água com gás?": "pt-t-411-ex1",
    "Desculpe, posso tomar uma água com gás?": "pt-t-411-ex2",
    "Poderia pagar o sinal, por favor?": "pt-p-399-ex1",
    "Prezado cliente, poderia pagar o sinal, por favor?": "pt-p-399-ex2",
    "Onde fica o correio?": "pt-b-407-ex1",
    "Desculpe, onde fica o correio?": "pt-b-407-ex2",
    "Posso tomar um café com leite?": "pt-t-412-ex1",
    "Desculpe, posso tomar um café com leite?": "pt-t-412-ex2",
    "Poderia receber uma cotação, por favor?": "pt-p-400-ex1",
    "Prezado cliente, poderia receber uma cotação, por favor?": "pt-p-400-ex2",
    "Onde fica o bar?": "pt-b-408-ex1",
    "Desculpe, onde fica o bar?": "pt-b-408-ex2",
    "Posso tomar um suco?": "pt-t-413-ex1",
    "Desculpe, posso tomar um suco?": "pt-t-413-ex2",
    "Gostaria de pedir para confirmar o compromisso.": "pt-p-401-ex1",
    "Prezado cliente, gostaria de pedir para confirmar o compromisso.": "pt-p-401-ex2",
    "Onde fica o restaurante?": "pt-b-409-ex1",
    "Desculpe, onde fica o restaurante?": "pt-b-409-ex2",
    "Posso tomar um chá de limão?": "pt-t-414-ex1",
    "Desculpe, posso tomar um chá de limão?": "pt-t-414-ex2",
    "Gostaria de pedir para pedir um orçamento.": "pt-p-402-ex1",
    "Prezado cliente, gostaria de pedir para pedir um orçamento.": "pt-p-402-ex2",
    "Onde fica o hotel?": "pt-b-410-ex1",
    "Desculpe, onde fica o hotel?": "pt-b-410-ex2",
    "Posso tomar um sorvete?": "pt-t-415-ex1",
    "Desculpe, posso tomar um sorvete?": "pt-t-415-ex2",
    "Gostaria de pedir para organizar uma reunião.": "pt-p-403-ex1",
    "Prezado cliente, gostaria de pedir para organizar uma reunião.": "pt-p-403-ex2",
    "Onde fica a praça?": "pt-b-413-ex1",
    "Desculpe, onde fica a praça?": "pt-b-413-ex2",
    "Posso tomar um sanduíche?": "pt-t-416-ex1",
    "Desculpe, posso tomar um sanduíche?": "pt-t-416-ex2",
    "Gostaria de pedir para agradecer pela disponibilidade.": "pt-p-404-ex1",
    "Prezado cliente, gostaria de pedir para agradecer pela disponibilidade.": "pt-p-404-ex2",
    "Onde fica a catedral?": "pt-b-414-ex1",
    "Desculpe, onde fica a catedral?": "pt-b-414-ex2",
    "Posso tomar uma pizza?": "pt-t-417-ex1",
    "Desculpe, posso tomar uma pizza?": "pt-t-417-ex2",
    "Gostaria de pedir para enviar a fatura.": "pt-p-405-ex1",
    "Prezado cliente, gostaria de pedir para enviar a fatura.": "pt-p-405-ex2",
    "Onde fica o mercado?": "pt-b-415-ex1",
    "Desculpe, onde fica o mercado?": "pt-b-415-ex2",
    "Posso tomar um prato de macarrão?": "pt-t-418-ex1",
    "Desculpe, posso tomar um prato de macarrão?": "pt-t-418-ex2",
    "Gostaria de pedir para verificar preços.": "pt-p-406-ex1",
    "Prezado cliente, gostaria de pedir para verificar preços.": "pt-p-406-ex2",
    "Onde fica a praia?": "pt-b-416-ex1",
    "Desculpe, onde fica a praia?": "pt-b-416-ex2",
    "Posso tomar uma sobremesa?": "pt-t-419-ex1",
    "Desculpe, posso tomar uma sobremesa?": "pt-t-419-ex2",
    "Gostaria de pedir para reservar uma mesa.": "pt-p-407-ex1",
    "Prezado cliente, gostaria de pedir para reservar uma mesa.": "pt-p-407-ex2",
    "Onde fica o centro comercial?": "pt-b-417-ex1",
    "Desculpe, onde fica o centro comercial?": "pt-b-417-ex2",
    "Posso tomar a conta?": "pt-t-420-ex1",
    "Desculpe, posso tomar a conta?": "pt-t-420-ex2",
    "Gostaria de pedir para modificar sua reserva.": "pt-p-408-ex1",
    "Prezado cliente, gostaria de pedir para modificar sua reserva.": "pt-p-408-ex2",
    "Onde fica o hospital?": "pt-b-418-ex1",
    "Desculpe, onde fica o hospital?": "pt-b-418-ex2",
    "Posso tomar um croissant?": "pt-t-421-ex1",
    "Desculpe, posso tomar um croissant?": "pt-t-421-ex2",
    "Gostaria de pedir para solicitar um reembolso.": "pt-p-409-ex1",
    "Prezado cliente, gostaria de pedir para solicitar um reembolso.": "pt-p-409-ex2",
    "Onde fica a biblioteca?": "pt-b-419-ex1",
    "Desculpe, onde fica a biblioteca?": "pt-b-419-ex2",
    "Posso tomar um brioche?": "pt-t-422-ex1",
    "Desculpe, posso tomar um brioche?": "pt-t-422-ex2",
    "Gostaria de pedir para enviar uma proposta.": "pt-p-410-ex1",
    "Prezado cliente, gostaria de pedir para enviar uma proposta.": "pt-p-410-ex2",
    "Onde fica o cinema?": "pt-b-420-ex1",
    "Desculpe, onde fica o cinema?": "pt-b-420-ex2",
    "Posso tomar um toast?": "pt-t-423-ex1",
    "Desculpe, posso tomar um toast?": "pt-t-423-ex2",
    "Gostaria de pedir para discutir o contrato.": "pt-p-411-ex1",
    "Prezado cliente, gostaria de pedir para discutir o contrato.": "pt-p-411-ex2",
    "Onde fica o teatro?": "pt-b-421-ex1",
    "Desculpe, onde fica o teatro?": "pt-b-421-ex2",
    "Posso tomar um primeiro prato?": "pt-t-424-ex1",
    "Desculpe, posso tomar um primeiro prato?": "pt-t-424-ex2",
    "Gostaria de pedir para confirmar entrega.": "pt-p-412-ex1",
    "Prezado cliente, gostaria de pedir para confirmar entrega.": "pt-p-412-ex2",
    "Onde fica a estação de trem?": "pt-b-422-ex1",
    "Desculpe, onde fica a estação de trem?": "pt-b-422-ex2",
    "Posso tomar um prato principal?": "pt-t-425-ex1",
    "Desculpe, posso tomar um prato principal?": "pt-t-425-ex2",
    "Gostaria de pedir para cancelar o pedido.": "pt-p-413-ex1",
    "Prezado cliente, gostaria de pedir para cancelar o pedido.": "pt-p-413-ex2",
    "Onde fica o aeroporto?": "pt-b-423-ex1",
    "Desculpe, onde fica o aeroporto?": "pt-b-423-ex2",
    "Posso tomar um acompanhamento?": "pt-t-426-ex1",
    "Desculpe, posso tomar um acompanhamento?": "pt-t-426-ex2",
    "Gostaria de pedir para mudar o prazo.": "pt-p-414-ex1",
    "Prezado cliente, gostaria de pedir para mudar o prazo.": "pt-p-414-ex2",
    "Onde fica a igreja?": "pt-b-424-ex1",
    "Desculpe, onde fica a igreja?": "pt-b-424-ex2",
    "Posso tomar uma salada?": "pt-t-427-ex1",
    "Desculpe, posso tomar uma salada?": "pt-t-427-ex2",
    "Gostaria de pedir para anexar os documentos.": "pt-p-415-ex1",
    "Prezado cliente, gostaria de pedir para anexar os documentos.": "pt-p-415-ex2",
    "Onde fica o parque?": "pt-b-425-ex1",
    "Desculpe, onde fica o parque?": "pt-b-425-ex2",
    "Posso tomar uma água sem gás?": "pt-t-428-ex1",
    "Desculpe, posso tomar uma água sem gás?": "pt-t-428-ex2",
    "Gostaria de pedir para marcar uma reunião.": "pt-p-416-ex1",
    "Prezado cliente, gostaria de pedir para marcar uma reunião.": "pt-p-416-ex2",
    "Onde fica a ponte?": "pt-b-426-ex1",
    "Desculpe, onde fica a ponte?": "pt-b-426-ex2",
    "Posso tomar um vinho tinto?": "pt-t-429-ex1",
    "Desculpe, posso tomar um vinho tinto?": "pt-t-429-ex2",
    "Gostaria de pedir para organizar a viagem.": "pt-p-417-ex1",
    "Prezado cliente, gostaria de pedir para organizar a viagem.": "pt-p-417-ex2",
    "Onde fica o porto?": "pt-b-427-ex1",
    "Desculpe, onde fica o porto?": "pt-b-427-ex2",
    "Posso tomar um prosecco?": "pt-t-430-ex1",
    "Desculpe, posso tomar um prosecco?": "pt-t-430-ex2",
    "Gostaria de pedir para verificar disponibilidade.": "pt-p-418-ex1",
    "Prezado cliente, gostaria de pedir para verificar disponibilidade.": "pt-p-418-ex2",
    "Onde fica a padaria?": "pt-b-428-ex1",
    "Desculpe, onde fica a padaria?": "pt-b-428-ex2",
    "Eu gostaria de café da manhã, por favor.": "pt-t-434-ex1",
    "Boa noite, eu gostaria de café da manhã, por favor.": "pt-t-434-ex2",
    "Gostaria de pedir para obter um reembolso.": "pt-p-419-ex1",
    "Prezado cliente, gostaria de pedir para obter um reembolso.": "pt-p-419-ex2",
    "Onde fica a sorveteria?": "pt-b-429-ex1",
    "Desculpe, onde fica a sorveteria?": "pt-b-429-ex2",
    "Eu gostaria de check-in, por favor.": "pt-t-435-ex1",
    "Boa noite, eu gostaria de check-in, por favor.": "pt-t-435-ex2",
    "Gostaria de pedir para ter um orçamento.": "pt-p-420-ex1",
    "Prezado cliente, gostaria de pedir para ter um orçamento.": "pt-p-420-ex2",
    "Onde fica a banca de jornal?": "pt-b-430-ex1",
    "Desculpe, onde fica a banca de jornal?": "pt-b-430-ex2",
    "Eu gostaria de o check-out, por favor.": "pt-t-436-ex1",
    "Boa noite, eu gostaria de o check-out, por favor.": "pt-t-436-ex2",
    "Gostaria de pedir para esclarecer um pedido.": "pt-p-421-ex1",
    "Prezado cliente, gostaria de pedir para esclarecer um pedido.": "pt-p-421-ex2",
    "Tem o banheiro por perto?": "pt-b-431-ex1",
    "Desculpe, tem o banheiro por perto?": "pt-b-431-ex2",
    "Eu gostaria de a recepção, por favor.": "pt-t-437-ex1",
    "Boa noite, eu gostaria de a recepção, por favor.": "pt-t-437-ex2",
    "Gostaria de pedir para confirmar o pedido.": "pt-p-422-ex1",
    "Prezado cliente, gostaria de pedir para confirmar o pedido.": "pt-p-422-ex2",
    "Tem a estação por perto?": "pt-b-432-ex1",
    "Desculpe, tem a estação por perto?": "pt-b-432-ex2",
    "Eu gostaria de a chave, por favor.": "pt-t-438-ex1",
    "Boa noite, eu gostaria de a chave, por favor.": "pt-t-438-ex2",
    "Gostaria de pedir para verificar o status do pedido.": "pt-p-423-ex1",
    "Prezado cliente, gostaria de pedir para verificar o status do pedido.": "pt-p-423-ex2",
    "Tem o museu por perto?": "pt-b-433-ex1",
    "Desculpe, tem o museu por perto?": "pt-b-433-ex2",
    "Eu gostaria de o passaporte, por favor.": "pt-t-440-ex1",
    "Boa noite, eu gostaria de o passaporte, por favor.": "pt-t-440-ex2",
    "Gostaria de pedir para deixar uma mensagem.": "pt-p-424-ex1",
    "Prezado cliente, gostaria de pedir para deixar uma mensagem.": "pt-p-424-ex2",
    "Tem a farmácia por perto?": "pt-b-434-ex1",
    "Desculpe, tem a farmácia por perto?": "pt-b-434-ex2",
    "Eu gostaria de o berço, por favor.": "pt-t-441-ex1",
    "Boa noite, eu gostaria de o berço, por favor.": "pt-t-441-ex2",
    "Gostaria de pedir para agendar uma entrevista.": "pt-p-425-ex1",
    "Prezado cliente, gostaria de pedir para agendar uma entrevista.": "pt-p-425-ex2",
    "Tem o supermercado por perto?": "pt-b-435-ex1",
    "Desculpe, tem o supermercado por perto?": "pt-b-435-ex2",
    "Eu gostaria de o ar condicionado, por favor.": "pt-t-442-ex1",
    "Boa noite, eu gostaria de o ar condicionado, por favor.": "pt-t-442-ex2",
    "Gostaria de pedir para mudar a data.": "pt-p-426-ex1",
    "Prezado cliente, gostaria de pedir para mudar a data.": "pt-p-426-ex2",
    "Tem o banco por perto?": "pt-b-436-ex1",
    "Desculpe, tem o banco por perto?": "pt-b-436-ex2",
    "Eu gostaria de o wi-fi, por favor.": "pt-t-443-ex1",
    "Boa noite, eu gostaria de o wi-fi, por favor.": "pt-t-443-ex2",
    "Gostaria de pedir para iniciar uma colaboração.": "pt-p-427-ex1",
    "Prezado cliente, gostaria de pedir para iniciar uma colaboração.": "pt-p-427-ex2",
    "Tem o correio por perto?": "pt-b-437-ex1",
    "Desculpe, tem o correio por perto?": "pt-b-437-ex2",
    "Eu gostaria de o estacionamento, por favor.": "pt-t-444-ex1",
    "Boa noite, eu gostaria de o estacionamento, por favor.": "pt-t-444-ex2",
    "Gostaria de pedir para marcar uma consulta.": "pt-p-428-ex1",
    "Prezado cliente, gostaria de pedir para marcar uma consulta.": "pt-p-428-ex2",
    "Tem o bar por perto?": "pt-b-438-ex1",
    "Desculpe, tem o bar por perto?": "pt-b-438-ex2",
    "Eu gostaria de a piscina, por favor.": "pt-t-445-ex1",
    "Boa noite, eu gostaria de a piscina, por favor.": "pt-t-445-ex2",
    "Gostaria de pedir para pagar o sinal.": "pt-p-429-ex1",
    "Prezado cliente, gostaria de pedir para pagar o sinal.": "pt-p-429-ex2",
    "Tem o restaurante por perto?": "pt-b-439-ex1",
    "Desculpe, tem o restaurante por perto?": "pt-b-439-ex2",
    "Eu gostaria de a academia, por favor.": "pt-t-446-ex1",
    "Boa noite, eu gostaria de a academia, por favor.": "pt-t-446-ex2",
    "Gostaria de pedir para receber uma cotação.": "pt-p-430-ex1",
    "Prezado cliente, gostaria de pedir para receber uma cotação.": "pt-p-430-ex2",
    "Tem o hotel por perto?": "pt-b-440-ex1",
    "Desculpe, tem o hotel por perto?": "pt-b-440-ex2",
    "Eu gostaria de a vista do mar, por favor.": "pt-t-450-ex1",
    "Boa noite, eu gostaria de a vista do mar, por favor.": "pt-t-450-ex2",
    "Vou confirmar o compromisso.": "pt-p-431-ex1",
    "Claro, vou confirmar o compromisso.": "pt-p-431-ex2",
    "Tem o ponto de ônibus por perto?": "pt-b-441-ex1",
    "Desculpe, tem o ponto de ônibus por perto?": "pt-b-441-ex2",
    "Eu gostaria de a varanda, por favor.": "pt-t-451-ex1",
    "Boa noite, eu gostaria de a varanda, por favor.": "pt-t-451-ex2",
    "Vou pedir um orçamento.": "pt-p-432-ex1",
    "Claro, vou pedir um orçamento.": "pt-p-432-ex2",
    "Tem o estacionamento por perto?": "pt-b-442-ex1",
    "Desculpe, tem o estacionamento por perto?": "pt-b-442-ex2",
    "Eu gostaria de o andar, por favor.": "pt-t-452-ex1",
    "Boa noite, eu gostaria de o andar, por favor.": "pt-t-452-ex2",
    "Vou organizar uma reunião.": "pt-p-433-ex1",
    "Claro, vou organizar uma reunião.": "pt-p-433-ex2",
    "Tem a praça por perto?": "pt-b-443-ex1",
    "Desculpe, tem a praça por perto?": "pt-b-443-ex2",
    "Eu gostaria de o elevador, por favor.": "pt-t-453-ex1",
    "Boa noite, eu gostaria de o elevador, por favor.": "pt-t-453-ex2",
    "Vou agradecer pela disponibilidade.": "pt-p-434-ex1",
    "Claro, vou agradecer pela disponibilidade.": "pt-p-434-ex2",
    "Tem a catedral por perto?": "pt-b-444-ex1",
    "Desculpe, tem a catedral por perto?": "pt-b-444-ex2",
    "Eu gostaria de o cofre, por favor.": "pt-t-454-ex1",
    "Boa noite, eu gostaria de o cofre, por favor.": "pt-t-454-ex2",
    "Vou enviar a fatura.": "pt-p-435-ex1",
    "Claro, vou enviar a fatura.": "pt-p-435-ex2",
    "Tem o mercado por perto?": "pt-b-445-ex1",
    "Desculpe, tem o mercado por perto?": "pt-b-445-ex2",
    "Eu gostaria de a lavanderia, por favor.": "pt-t-455-ex1",
    "Boa noite, eu gostaria de a lavanderia, por favor.": "pt-t-455-ex2",
    "Vou verificar preços.": "pt-p-436-ex1",
    "Claro, vou verificar preços.": "pt-p-436-ex2",
    "Tem a praia por perto?": "pt-b-446-ex1",
    "Desculpe, tem a praia por perto?": "pt-b-446-ex2",
    "Eu gostaria de uma cama de casal, por favor.": "pt-t-456-ex1",
    "Boa noite, eu gostaria de uma cama de casal, por favor.": "pt-t-456-ex2",
    "Vou reservar uma mesa.": "pt-p-437-ex1",
    "Claro, vou reservar uma mesa.": "pt-p-437-ex2",
    "Tem o centro comercial por perto?": "pt-b-447-ex1",
    "Desculpe, tem o centro comercial por perto?": "pt-b-447-ex2",
    "Eu gostaria de duas camas de solteiro, por favor.": "pt-t-457-ex1",
    "Boa noite, eu gostaria de duas camas de solteiro, por favor.": "pt-t-457-ex2",
    "Vou modificar sua reserva.": "pt-p-438-ex1",
    "Claro, vou modificar sua reserva.": "pt-p-438-ex2",
    "Tem o hospital por perto?": "pt-b-448-ex1",
    "Desculpe, tem o hospital por perto?": "pt-b-448-ex2",
    "Eu gostaria de o frigobar, por favor.": "pt-t-458-ex1",
    "Boa noite, eu gostaria de o frigobar, por favor.": "pt-t-458-ex2",
    "Vou solicitar um reembolso.": "pt-p-439-ex1",
    "Claro, vou solicitar um reembolso.": "pt-p-439-ex2",
    "Tem a biblioteca por perto?": "pt-b-449-ex1",
    "Desculpe, tem a biblioteca por perto?": "pt-b-449-ex2",
    "Eu gostaria de o chuveiro, por favor.": "pt-t-459-ex1",
    "Boa noite, eu gostaria de o chuveiro, por favor.": "pt-t-459-ex2",
    "Vou enviar uma proposta.": "pt-p-440-ex1",
    "Claro, vou enviar uma proposta.": "pt-p-440-ex2",
    "Tem o cinema por perto?": "pt-b-450-ex1",
    "Desculpe, tem o cinema por perto?": "pt-b-450-ex2",
    "Reservei um quarto individual.": "pt-t-461-ex1",
    "Boa noite, reservei um quarto individual.": "pt-t-461-ex2",
    "Vou discutir o contrato.": "pt-p-441-ex1",
    "Claro, vou discutir o contrato.": "pt-p-441-ex2",
    "Tem o teatro por perto?": "pt-b-451-ex1",
    "Desculpe, tem o teatro por perto?": "pt-b-451-ex2",
    "Reservei um quarto duplo.": "pt-t-462-ex1",
    "Boa noite, reservei um quarto duplo.": "pt-t-462-ex2",
    "Vou confirmar entrega.": "pt-p-442-ex1",
    "Claro, vou confirmar entrega.": "pt-p-442-ex2",
    "Tem a estação de trem por perto?": "pt-b-452-ex1",
    "Desculpe, tem a estação de trem por perto?": "pt-b-452-ex2",
    "Reservei uma suíte.": "pt-t-463-ex1",
    "Boa noite, reservei uma suíte.": "pt-t-463-ex2",
    "Vou cancelar o pedido.": "pt-p-443-ex1",
    "Claro, vou cancelar o pedido.": "pt-p-443-ex2",
    "Tem o aeroporto por perto?": "pt-b-453-ex1",
    "Desculpe, tem o aeroporto por perto?": "pt-b-453-ex2",
    "Reservei café da manhã.": "pt-t-464-ex1",
    "Boa noite, reservei café da manhã.": "pt-t-464-ex2",
    "Vou mudar o prazo.": "pt-p-444-ex1",
    "Claro, vou mudar o prazo.": "pt-p-444-ex2",
    "Tem a igreja por perto?": "pt-b-454-ex1",
    "Desculpe, tem a igreja por perto?": "pt-b-454-ex2",
    "Reservei check-in.": "pt-t-465-ex1",
    "Boa noite, reservei check-in.": "pt-t-465-ex2",
    "Vou anexar os documentos.": "pt-p-445-ex1",
    "Claro, vou anexar os documentos.": "pt-p-445-ex2",
    "Tem o parque por perto?": "pt-b-455-ex1",
    "Desculpe, tem o parque por perto?": "pt-b-455-ex2",
    "Reservei o check-out.": "pt-t-466-ex1",
    "Boa noite, reservei o check-out.": "pt-t-466-ex2",
    "Vou marcar uma reunião.": "pt-p-446-ex1",
    "Claro, vou marcar uma reunião.": "pt-p-446-ex2",
    "Tem a ponte por perto?": "pt-b-456-ex1",
    "Desculpe, tem a ponte por perto?": "pt-b-456-ex2",
    "Reservei a recepção.": "pt-t-467-ex1",
    "Boa noite, reservei a recepção.": "pt-t-467-ex2",
    "Vou organizar a viagem.": "pt-p-447-ex1",
    "Claro, vou organizar a viagem.": "pt-p-447-ex2",
    "Tem o porto por perto?": "pt-b-457-ex1",
    "Desculpe, tem o porto por perto?": "pt-b-457-ex2",
    "Reservei a chave.": "pt-t-468-ex1",
    "Boa noite, reservei a chave.": "pt-t-468-ex2",
    "Vou verificar disponibilidade.": "pt-p-448-ex1",
    "Claro, vou verificar disponibilidade.": "pt-p-448-ex2",
    "Tem a padaria por perto?": "pt-b-458-ex1",
    "Desculpe, tem a padaria por perto?": "pt-b-458-ex2",
    "Reservei um quarto com vista.": "pt-t-469-ex1",
    "Boa noite, reservei um quarto com vista.": "pt-t-469-ex2",
    "Vou obter um reembolso.": "pt-p-449-ex1",
    "Claro, vou obter um reembolso.": "pt-p-449-ex2",
    "Tem a sorveteria por perto?": "pt-b-459-ex1",
    "Desculpe, tem a sorveteria por perto?": "pt-b-459-ex2",
    "Reservei o passaporte.": "pt-t-470-ex1",
    "Boa noite, reservei o passaporte.": "pt-t-470-ex2",
    "Vou ter um orçamento.": "pt-p-450-ex1",
    "Claro, vou ter um orçamento.": "pt-p-450-ex2",
    "Tem a banca de jornal por perto?": "pt-b-460-ex1",
    "Desculpe, tem a banca de jornal por perto?": "pt-b-460-ex2",
    "Reservei o berço.": "pt-t-471-ex1",
    "Boa noite, reservei o berço.": "pt-t-471-ex2",
    "Vou esclarecer um pedido.": "pt-p-451-ex1",
    "Claro, vou esclarecer um pedido.": "pt-p-451-ex2",
    "Este é o livro.": "pt-b-461-ex1",
    "Aqui, este é o livro.": "pt-b-461-ex2",
    "Reservei o ar condicionado.": "pt-t-472-ex1",
    "Boa noite, reservei o ar condicionado.": "pt-t-472-ex2",
    "Vou confirmar o pedido.": "pt-p-452-ex1",
    "Claro, vou confirmar o pedido.": "pt-p-452-ex2",
    "Este é a chave.": "pt-b-462-ex1",
    "Aqui, este é a chave.": "pt-b-462-ex2",
    "Reservei o wi-fi.": "pt-t-473-ex1",
    "Boa noite, reservei o wi-fi.": "pt-t-473-ex2",
    "Vou verificar o status do pedido.": "pt-p-453-ex1",
    "Claro, vou verificar o status do pedido.": "pt-p-453-ex2",
    "Este é o telefone.": "pt-b-463-ex1",
    "Aqui, este é o telefone.": "pt-b-463-ex2",
    "Reservei o estacionamento.": "pt-t-474-ex1",
    "Boa noite, reservei o estacionamento.": "pt-t-474-ex2",
    "Vou deixar uma mensagem.": "pt-p-454-ex1",
    "Claro, vou deixar uma mensagem.": "pt-p-454-ex2",
    "Este é a bolsa.": "pt-b-464-ex1",
    "Aqui, este é a bolsa.": "pt-b-464-ex2",
    "Reservei a piscina.": "pt-t-475-ex1",
    "Boa noite, reservei a piscina.": "pt-t-475-ex2",
    "Vou agendar uma entrevista.": "pt-p-455-ex1",
    "Claro, vou agendar uma entrevista.": "pt-p-455-ex2",
    "Este é a carteira.": "pt-b-465-ex1",
    "Aqui, este é a carteira.": "pt-b-465-ex2",
    "Reservei a academia.": "pt-t-476-ex1",
    "Boa noite, reservei a academia.": "pt-t-476-ex2",
    "Vou mudar a data.": "pt-p-456-ex1",
    "Claro, vou mudar a data.": "pt-p-456-ex2",
    "Este é a garrafa.": "pt-b-466-ex1",
    "Aqui, este é a garrafa.": "pt-b-466-ex2",
    "Reservei serviço de quarto.": "pt-t-477-ex1",
    "Boa noite, reservei serviço de quarto.": "pt-t-477-ex2",
    "Vou iniciar uma colaboração.": "pt-p-457-ex1",
    "Claro, vou iniciar uma colaboração.": "pt-p-457-ex2",
    "Este é o copo.": "pt-b-467-ex1",
    "Aqui, este é o copo.": "pt-b-467-ex2",
    "Reservei uma toalha limpa.": "pt-t-478-ex1",
    "Boa noite, reservei uma toalha limpa.": "pt-t-478-ex2",
    "Vou marcar uma consulta.": "pt-p-458-ex1",
    "Claro, vou marcar uma consulta.": "pt-p-458-ex2",
    "Este é o prato.": "pt-b-468-ex1",
    "Aqui, este é o prato.": "pt-b-468-ex2",
    "Reservei um cobertor extra.": "pt-t-479-ex1",
    "Boa noite, reservei um cobertor extra.": "pt-t-479-ex2",
    "Vou pagar o sinal.": "pt-p-459-ex1",
    "Claro, vou pagar o sinal.": "pt-p-459-ex2",
    "Este é o garfo.": "pt-b-469-ex1",
    "Aqui, este é o garfo.": "pt-b-469-ex2",
    "Reservei a vista do mar.": "pt-t-480-ex1",
    "Boa noite, reservei a vista do mar.": "pt-t-480-ex2",
    "Vou receber uma cotação.": "pt-p-460-ex1",
    "Claro, vou receber uma cotação.": "pt-p-460-ex2",
    "Este é a faca.": "pt-b-470-ex1",
    "Aqui, este é a faca.": "pt-b-470-ex2",
    "Reservei a varanda.": "pt-t-481-ex1",
    "Boa noite, reservei a varanda.": "pt-t-481-ex2",
    "Decidimos confirmar o compromisso.": "pt-p-461-ex1",
    "Em reunião, decidimos confirmar o compromisso.": "pt-p-461-ex2",
    "Este é a colher.": "pt-b-471-ex1",
    "Aqui, este é a colher.": "pt-b-471-ex2",
    "Reservei o andar.": "pt-t-482-ex1",
    "Boa noite, reservei o andar.": "pt-t-482-ex2",
    "Decidimos pedir um orçamento.": "pt-p-462-ex1",
    "Em reunião, decidimos pedir um orçamento.": "pt-p-462-ex2",
    "Este é a xícara.": "pt-b-472-ex1",
    "Aqui, este é a xícara.": "pt-b-472-ex2",
    "Reservei o elevador.": "pt-t-483-ex1",
    "Boa noite, reservei o elevador.": "pt-t-483-ex2",
    "Decidimos organizar uma reunião.": "pt-p-463-ex1",
    "Em reunião, decidimos organizar uma reunião.": "pt-p-463-ex2",
    "Este é o bilhete.": "pt-b-473-ex1",
    "Aqui, este é o bilhete.": "pt-b-473-ex2",
    "Reservei o cofre.": "pt-t-484-ex1",
    "Boa noite, reservei o cofre.": "pt-t-484-ex2",
    "Decidimos agradecer pela disponibilidade.": "pt-p-464-ex1",
    "Em reunião, decidimos agradecer pela disponibilidade.": "pt-p-464-ex2",
    "Este é o mapa.": "pt-b-474-ex1",
    "Aqui, este é o mapa.": "pt-b-474-ex2",
    "Reservei a lavanderia.": "pt-t-485-ex1",
    "Boa noite, reservei a lavanderia.": "pt-t-485-ex2",
    "Decidimos enviar a fatura.": "pt-p-465-ex1",
    "Em reunião, decidimos enviar a fatura.": "pt-p-465-ex2",
    "Este é a jaqueta.": "pt-b-475-ex1",
    "Aqui, este é a jaqueta.": "pt-b-475-ex2",
    "Reservei uma cama de casal.": "pt-t-486-ex1",
    "Boa noite, reservei uma cama de casal.": "pt-t-486-ex2",
    "Decidimos verificar preços.": "pt-p-466-ex1",
    "Em reunião, decidimos verificar preços.": "pt-p-466-ex2",
    "Este é o guarda-chuva.": "pt-b-476-ex1",
    "Aqui, este é o guarda-chuva.": "pt-b-476-ex2",
    "Reservei duas camas de solteiro.": "pt-t-487-ex1",
    "Boa noite, reservei duas camas de solteiro.": "pt-t-487-ex2",
    "Decidimos reservar uma mesa.": "pt-p-467-ex1",
    "Em reunião, decidimos reservar uma mesa.": "pt-p-467-ex2",
    "Este é a caneta.": "pt-b-477-ex1",
    "Aqui, este é a caneta.": "pt-b-477-ex2",
    "Reservei o frigobar.": "pt-t-488-ex1",
    "Boa noite, reservei o frigobar.": "pt-t-488-ex2",
    "Decidimos modificar sua reserva.": "pt-p-468-ex1",
    "Em reunião, decidimos modificar sua reserva.": "pt-p-468-ex2",
    "Este é o caderno.": "pt-b-478-ex1",
    "Aqui, este é o caderno.": "pt-b-478-ex2",
    "Reservei o chuveiro.": "pt-t-489-ex1",
    "Boa noite, reservei o chuveiro.": "pt-t-489-ex2",
    "Decidimos solicitar um reembolso.": "pt-p-469-ex1",
    "Em reunião, decidimos solicitar um reembolso.": "pt-p-469-ex2",
    "Este é a cadeira.": "pt-b-479-ex1",
    "Aqui, este é a cadeira.": "pt-b-479-ex2",
    "Reservei um banheiro privativo.": "pt-t-490-ex1",
    "Boa noite, reservei um banheiro privativo.": "pt-t-490-ex2",
    "Decidimos enviar uma proposta.": "pt-p-470-ex1",
    "Em reunião, decidimos enviar uma proposta.": "pt-p-470-ex2",
    "Este é a mesa.": "pt-b-480-ex1",
    "Aqui, este é a mesa.": "pt-b-480-ex2",
    "Queria reservar uma mesa para dois.": "pt-t-491-ex1",
    "Boa noite, queria reservar uma mesa para dois.": "pt-t-491-ex2",
    "Decidimos discutir o contrato.": "pt-p-471-ex1",
    "Em reunião, decidimos discutir o contrato.": "pt-p-471-ex2",
    "Este é o espelho.": "pt-b-481-ex1",
    "Aqui, este é o espelho.": "pt-b-481-ex2",
    "Queria reservar o cardápio.": "pt-t-492-ex1",
    "Boa noite, queria reservar o cardápio.": "pt-t-492-ex2",
    "Decidimos confirmar entrega.": "pt-p-472-ex1",
    "Em reunião, decidimos confirmar entrega.": "pt-p-472-ex2",
    "Este é a toalha.": "pt-b-482-ex1",
    "Aqui, este é a toalha.": "pt-b-482-ex2",
    "Queria reservar o cardápio do dia.": "pt-t-493-ex1",
    "Boa noite, queria reservar o cardápio do dia.": "pt-t-493-ex2",
    "Decidimos cancelar o pedido.": "pt-p-473-ex1",
    "Em reunião, decidimos cancelar o pedido.": "pt-p-473-ex2",
    "Este é a escova de dentes.": "pt-b-483-ex1",
    "Aqui, este é a escova de dentes.": "pt-b-483-ex2",
    "Queria reservar um aperitivo.": "pt-t-494-ex1",
    "Boa noite, queria reservar um aperitivo.": "pt-t-494-ex2",
    "Decidimos mudar o prazo.": "pt-p-474-ex1",
    "Em reunião, decidimos mudar o prazo.": "pt-p-474-ex2",
    "Este é o creme.": "pt-b-484-ex1",
    "Aqui, este é o creme.": "pt-b-484-ex2",
    "Queria reservar o primeiro prato.": "pt-t-495-ex1",
    "Boa noite, queria reservar o primeiro prato.": "pt-t-495-ex2",
    "Decidimos anexar os documentos.": "pt-p-475-ex1",
    "Em reunião, decidimos anexar os documentos.": "pt-p-475-ex2",
    "Este é o carregador.": "pt-b-485-ex1",
    "Aqui, este é o carregador.": "pt-b-485-ex2",
    "Queria reservar o prato principal.": "pt-t-496-ex1",
    "Boa noite, queria reservar o prato principal.": "pt-t-496-ex2",
    "Decidimos marcar uma reunião.": "pt-p-476-ex1",
    "Em reunião, decidimos marcar uma reunião.": "pt-p-476-ex2",
    "Este é o fone de ouvido.": "pt-b-486-ex1",
    "Aqui, este é o fone de ouvido.": "pt-b-486-ex2",
    "Queria reservar o acompanhamento.": "pt-t-497-ex1",
    "Boa noite, queria reservar o acompanhamento.": "pt-t-497-ex2",
    "Decidimos organizar a viagem.": "pt-p-477-ex1",
    "Em reunião, decidimos organizar a viagem.": "pt-p-477-ex2",
    "Este é a pilha.": "pt-b-487-ex1",
    "Aqui, este é a pilha.": "pt-b-487-ex2",
    "Queria reservar a sobremesa.": "pt-t-498-ex1",
    "Boa noite, queria reservar a sobremesa.": "pt-t-498-ex2",
    "Decidimos verificar disponibilidade.": "pt-p-478-ex1",
    "Em reunião, decidimos verificar disponibilidade.": "pt-p-478-ex2",
    "Este é o passaporte.": "pt-b-488-ex1",
    "Aqui, este é o passaporte.": "pt-b-488-ex2",
    "Queria reservar a conta.": "pt-t-499-ex1",
    "Boa noite, queria reservar a conta.": "pt-t-499-ex2",
    "Decidimos obter um reembolso.": "pt-p-479-ex1",
    "Em reunião, decidimos obter um reembolso.": "pt-p-479-ex2",
    "Este é a mala.": "pt-b-489-ex1",
    "Aqui, este é a mala.": "pt-b-489-ex2",
    "Tem computador para hóspedes?": "svy-hotel2-114",
    "Onde carrego meu celular?": "svy-hotel2-115",
    "Preciso de adaptador de tomada.": "svy-hotel2-116",
    "Tem adaptador para tomada brasileira?": "svy-hotel2-117",
    "Quanto custa imprimir por página?": "svy-hotel2-118",
    "Tem scanner disponível?": "svy-hotel2-119",
    "Posso enviar fax?": "svy-hotel2-120",
    "Preciso de envelopes e papel.": "svy-hotel2-121",
    "Onde compro selo no hotel?": "svy-hotel2-122",
    "Tem caixa 24 horas no hotel?": "svy-hotel2-123",
    "Preciso trocar dinheiro.": "svy-hotel2-124",
    "Ele comeu chocolate.": "svy-pet-006",
    "Ele engoliu uma bolinha.": "svy-pet-007",
    "Ele caiu da janela.": "svy-pet-008",
    "Ele está mancando.": "svy-pet-009",
    "A pata dele está sangrando.": "svy-pet-010",
    "Ele está com pulgas.": "svy-pet-011",
    "Ele tem carrapato.": "svy-pet-012",
    "Ele está coçando muito.": "svy-pet-013",
    "A orelha dele está com cheiro forte.": "svy-pet-014",
    "Os olhos dele estão vermelhos.": "svy-pet-015",
    "Ele está com tosse.": "svy-pet-016",
    "Ele espirra muito.": "svy-pet-017",
    "Ele não quer andar.": "svy-pet-018",
    "Ele está muito agitado.": "svy-pet-019",
    "Ele anda em círculos.": "svy-pet-020",
    "Ele está com convulsão.": "svy-pet-021",
    "Ele não consegue urinar.": "svy-pet-022",
    "Está com sangue na urina.": "svy-pet-023",
    "Está com sangue nas fezes.": "svy-pet-024",
    "Ele precisa de exame de sangue.": "svy-pet-025",
    "Quanto custa uma consulta?": "svy-pet-026",
    "Precisa de exames complementares?": "svy-pet-027",
    "Podem fazer ultrassom aqui?": "svy-pet-028",
    "Precisa de raio-x?": "svy-pet-029",
    "Ele vai precisar de cirurgia.": "svy-pet-030",
    "Quanto custa a cirurgia?": "svy-pet-031",
    "Preciso internar meu gato.": "svy-pet-032",
    "Quando posso visitar ele?": "svy-pet-033",
    "Ele pode receber alta hoje?": "svy-pet-034",
    "Quais são as instruções de alta?": "svy-pet-035",
    "Precisa de remédio?": "svy-pet-036",
    "Como dou o remédio para ele?": "svy-pet-037",
    "Ele não toma remédio.": "svy-pet-038",
    "Precisa de colar elizabetano?": "svy-pet-039",
    "O colar incomoda ele.": "svy-pet-040",
    "Quando volto para o retorno?": "svy-pet-041",
    "O retorno é cobrado?": "svy-pet-042",
    "Ele precisa de vacina?": "svy-pet-043",
    "Quais vacinas são obrigatórias?": "svy-pet-044",
    "Quando é a próxima vacina?": "svy-pet-045",
    "A vacina pode dar reação?": "svy-pet-046",
    "Ele está com a vacina atrasada.": "svy-pet-047",
    "Precisa de vermífugo?": "svy-pet-048",
    "Qual é o peso dele?": "svy-pet-049",
    "Quanto ele pesa agora?": "svy-pet-050",
    "Ele está acima do peso.": "svy-pet-051",
    "Preciso de dieta para ele.": "svy-pet-052",
    "Qual ração vocês recomendam?": "svy-pet-053",
    "Tem ração de venda aqui?": "svy-pet-054",
    "Ele não está bebendo água.": "svy-pet-055",
    "Podem dar soro nele?": "svy-pet-056",
    "Ele está idoso, precisa de check-up.": "svy-pet-057",
    "Qual idade ele tem em anos humanos?": "svy-pet-058",
    "Preciso castrar ele.": "svy-pet-059",
    "A castração tem risco?": "svy-pet-060",
    "Com que idade posso castrar?": "svy-pet-061",
    "A castração muda o comportamento?": "svy-pet-062",
    "Ele marca território.": "svy-pet-063",
    "Preciso microchipar ele.": "svy-pet-064",
    "O microchip dói?": "svy-pet-065",
    "O microchip tem custo anual?": "svy-pet-066",
    "Como atualizo o cadastro do chip?": "svy-pet-067",
    "Perdi meu cachorro, ele tem chip.": "svy-pet-068",
    "Encontrei um cachorro com coleira.": "svy-pet-069",
    "Encontrei um gato ferido na rua.": "svy-pet-070",
    "Podem recolher o animal?": "svy-pet-071",
    "Preciso de atestado de saúde para viagem.": "svy-pet-072",
    "Quanto custa o atestado para viajar?": "svy-pet-073",
    "O atestado vale quanto tempo?": "svy-pet-074",
    "Precisa de vacina para levar no avião?": "svy-pet-075",
    "Quais documentos para voar com o cachorro?": "svy-pet-076",
    "A caixa de transporte tem tamanho padrão?": "svy-pet-077",
    "Meu cachorro pode ir na cabine?": "svy-pet-078",
    "O gato precisa de sedativo para voar?": "svy-pet-079",
    "Preciso de guia para deficiente com o cão.": "svy-pet-080",
    "O cão-guia entra no hotel?": "svy-pet-081",
    "Meu cão é de suporte emocional.": "svy-pet-082",
    "Onde deixo meu cachorro para viajar?": "svy-pet-083",
    "Quanto custa o pet hotel por dia?": "svy-pet-084",
    "O pet hotel exige vacinas?": "svy-pet-085",
    "Eles paseiam com ele?": "svy-pet-086",
    "Posso visitar meu cachorro lá?": "svy-pet-087",
    "Ele fica muito tempo sozinho.": "svy-pet-088",
    "Tem creche para cachorro?": "svy-pet-089",
    "Quanto custa a creche?": "svy-pet-090",
    "O que avaliam na entrevista?": "svy-pet-091",
    "Meu cão é bravo com outros cães.": "svy-pet-092",
    "Preciso de adestrador.": "svy-pet-093",
    "Quanto custa adestramento?": "svy-pet-094",
    "Quantas sessões precisa?": "svy-pet-095",
    "Vocês ensinam a fazer no lugar certo?": "svy-pet-096",
    "Ele faz xixi no sofá.": "svy-pet-097",
    "Ele late quando saio.": "svy-pet-098",
    "Ele destrói as coisas quando fico fora.": "svy-pet-099",
    "Ele tem medo de chuva.": "svy-pet-100",
    "Ele tem medo de fogos.": "svy-pet-101",
    "Como acalmo ele nos fogos?": "svy-pet-102",
    "Posso dar calmante sem receita?": "svy-pet-103",
    "O banho e tosa fica onde?": "svy-pet-104",
    "Quanto custa banho e tosa?": "svy-pet-105",
    "Tosa de poodle quanto fica?": "svy-pet-106",
    "Precisa de banho antes da tosa?": "svy-pet-107",
    "Vocês cortam unha?": "svy-pet-108",
    "A unha dele está enterrada.": "svy-pet-109",
    "Vocês limpam a orelha?": "svy-pet-110",
    "A tosa higiênica é o quê?": "svy-pet-111",
    "Meu gato deixa escovar?": "svy-pet-112",
    "Ele tem nós no pelo.": "svy-pet-113",
    "Quanto custa escovação?": "svy-pet-114",
    "O pelo dele está caindo muito.": "svy-pet-115",
    "Isso é normal ou doença?": "svy-pet-116",
    "A pele dele está descascando.": "svy-pet-117",
    "Ele tem pulga ou alergia?": "svy-pet-118",
    "Que remédio para pulga vocês vendem?": "svy-pet-119",
    "O antipulgas serve para gato?": "svy-pet-120",
    "Preciso de vermífugo para gato.": "svy-pet-121",
    "Posso dar remédio humano para ele?": "svy-pet-122",
    "O que é veneno para cão?": "svy-pet-123",
    "Ele comeu uva.": "svy-pet-124",
    "Ele comeu osso cozido.": "svy-pet-125",
    "Ele engoliu linha com agulha.": "svy-pet-126",
    "Ele comeu minha meia.": "svy-pet-127",
    "Ele quer comer grama.": "svy-pet-128",
    "Por que ele come grama?": "svy-pet-129",
    "Ele bebe leite pode?": "svy-pet-130",
    "Leite faz mal para gato?": "svy-pet-131",
    "Pode dar queijo para ele?": "svy-pet-132",
    "Pode dar banana para cachorro?": "svy-pet-133",
    "Cachorro pode comer manga?": "svy-pet-134",
    "Pode dar pipoca?": "svy-pet-135",
    "Pode dar maracujá?": "svy-pet-136",
    "Pode dar tomate?": "svy-pet-137",
    "Cebola faz mal para cão?": "svy-pet-138",
    "Alho faz mal?": "svy-pet-139",
    "Cachorro pode comer arroz?": "svy-pet-140",
    "Pode dar feijão?": "svy-pet-141",
    "Tem escola em tempo integral?": "svy-escola-006",
    "Tem desconto para irmãos?": "svy-escola-007",
    "O uniforme é obrigatório?": "svy-escola-008",
    "Onde compro o uniforme?": "svy-escola-009",
    "Quanto custa o uniforme completo?": "svy-escola-010",
    "Precisa de material escolar?": "svy-escola-011",
    "A lista de material é longa?": "svy-escola-012",
    "Tem material incluído?": "svy-escola-013",
    "Quando começa o ano letivo?": "svy-escola-014",
    "Quais são as férias escolares?": "svy-escola-015",
    "Tem aula no sábado?": "svy-escola-016",
    "Que horas começa a aula?": "svy-escola-017",
    "Que horas termina?": "svy-escola-018",
    "Tem aula de reforço?": "svy-escola-019",
    "Como funciona o transporte escolar?": "svy-escola-020",
    "O transporte é gratuito?": "svy-escola-021",
    "Onde pego o ônibus escolar?": "svy-escola-022",
    "Tem cantina na escola?": "svy-escola-023",
    "Quanto custa o lanche na cantina?": "svy-escola-024",
    "Posso mandar lanche de casa?": "svy-escola-025",
    "A escola tem lanche saudável?": "svy-escola-026",
    "Tem café da manhã na escola?": "svy-escola-027",
    "Meu filho tem alergia, e a merenda?": "svy-escola-028",
    "A merenda é gratuita?": "svy-escola-029",
    "Como funciona a merenda escolar?": "svy-escola-030",
    "Tem nutricionista na escola?": "svy-escola-031",
    "Quem cuida dos alunos na entrada?": "svy-escola-032",
    "O portão abre a que horas?": "svy-escola-033",
    "Posso entrar com meu filho?": "svy-escola-034",
    "Onde é a reunião de pais?": "svy-escola-035",
    "Quando é a próxima reunião?": "svy-escola-036",
    "A reunião é obrigatória?": "svy-escola-037",
    "Como falo com a professora?": "svy-escola-038",
    "A professora fala um pouco de inglês?": "svy-escola-039",
    "Como está o desempenho do meu filho?": "svy-escola-040",
    "O boletim sai quando?": "svy-escola-041",
    "Meu filho está com dificuldade em matemática.": "svy-escola-042",
    "Tem conselho de classe?": "svy-escola-043",
    "Como funciona o conselho?": "svy-escola-044",
    "O que é recuperação?": "svy-escola-045",
    "Quando é a recuperação?": "svy-escola-046",
    "Meu filho precisa de recuperação?": "svy-escola-047",
    "Tem aula no período da noite?": "svy-escola-048",
    "O ensino noturno é para adultos?": "svy-escola-049",
    "Quero concluir o ensino médio.": "svy-escola-050",
    "O EJA tem vaga agora?": "svy-escola-051",
    "Quanto tempo dura o EJA?": "svy-escola-052",
    "Tem certificado no fim?": "svy-escola-053",
    "O certificado vale para concurso?": "svy-escola-054",
    "Tem curso técnico?": "svy-escola-055",
    "Quais cursos técnicos existem?": "svy-escola-056",
    "O curso técnico é gratuito?": "svy-escola-057",
    "Como me inscrevo no curso técnico?": "svy-escola-058",
    "Precisa de prova de ingresso?": "svy-escola-059",
    "Tem prova de seleção?": "svy-escola-060",
    "Quando sai o resultado?": "svy-escola-061",
    "Tem lista de espera?": "svy-escola-062",
    "Fui aprovado na lista de espera.": "svy-escola-063",
    "Onde fica a secretaria?": "svy-escola-064",
    "A secretaria abre no sábado?": "svy-escola-065",
    "Preciso da declaração de matrícula.": "svy-escola-066",
    "Preciso do histórico escolar.": "svy-escola-067",
    "O histórico é autenticado?": "svy-escola-068",
    "Perdi meu certificado.": "svy-escola-069",
    "Como pido a segunda via?": "svy-escola-070",
    "Quanto custa a segunda via?": "svy-escola-071",
    "Tem aula online?": "svy-escola-072",
    "A aula online tem presença?": "svy-escola-073",
    "Como entro na sala online?": "svy-escola-074",
    "Preciso de computador em casa.": "svy-escola-075",
    "A escola empresta tablet?": "svy-escola-076",
    "Tem internet na escola?": "svy-escola-077",
    "O wi-fi é para alunos?": "svy-escola-078",
    "Onde fica a biblioteca da escola?": "svy-escola-079",
    "Posso levar livro emprestado?": "svy-escola-080",
    "A biblioteca abre à tarde?": "svy-escola-081",
    "Tem sala de informática?": "svy-escola-082",
    "Quem ensina informática?": "svy-escola-083",
    "Tem aula de música?": "svy-escola-084",
    "Quais esportes a escola oferece?": "svy-escola-085",
    "Tem time de futebol?": "svy-escola-086",
    "Como entro no time?": "svy-escola-087",
    "Tem treino no contra-turno?": "svy-escola-088",
    "O contra-turno é obrigatório?": "svy-escola-089",
    "Meu filho está sendo bullied.": "svy-escola-090",
    "Como a escola lida com bullying?": "svy-escola-091",
    "Quem cuida de bullying?": "svy-escola-092",
    "Tem psicólogo na escola?": "svy-escola-093",
    "Como marcar conversa com a psicóloga?": "svy-escola-094",
    "Meu filho não quer ir à escola.": "svy-escola-095",
    "Pode ser a rotina?": "svy-escola-096",
    "Tem adaptação para transferidos?": "svy-escola-097",
    "Como funciona a adaptação?": "svy-escola-098",
    "Quantos dias de adaptação?": "svy-escola-099",
    "O uniforme tem tamanho pequeno?": "svy-escola-100",
    "Troquei de endereço, preciso avisar a escola?": "svy-escola-101",
    "Mudou meu telefone, onde atualizo?": "svy-escola-102",
    "Preciso autorizar a saída do meu filho.": "svy-escola-103",
    "Tem saída para passeio?": "svy-escola-104",
    "O passeio custa quanto?": "svy-escola-105",
    "Onde assino a autorização?": "svy-escola-106",
    "Quem busca meu filho no fim?": "svy-escola-107",
    "Minha empregada pode buscar?": "svy-escola-108",
    "Preciso autorizar outra pessoa a buscar.": "svy-escola-109",
    "O irmão mais velho pode buscar?": "svy-escola-110",
    "Tem horário de saída tardia?": "svy-escola-111",
    "Como atualizo o endereço para o IPTU?": "svy-admin-006",
    "O imóvel mudou de dono, e o IPTU?": "svy-admin-007",
    "Preciso da certidão negativa de débitos.": "svy-admin-008",
    "Como tiro a certidão negativa?": "svy-admin-009",
    "A certidão negativa vale quanto tempo?": "svy-admin-010",
    "Preciso pagar a taxa de lixo.": "svy-admin-011",
    "A taxa de lixo veio errada.": "svy-admin-012",
    "Onde pago o boleto da prefeitura?": "svy-admin-013",
    "O boleto venceu, onde pago com multa?": "svy-admin-014",
    "Perdi o boleto, como segunda via?": "svy-admin-015",
    "Como emito a segunda via pela internet?": "svy-admin-016",
    "Preciso abrir um alvará de funcionamento.": "svy-admin-017",
    "Quais documentos para o alvará?": "svy-admin-018",
    "O alvará demora quanto tempo?": "svy-admin-019",
    "Preciso do alvará para a Vigilância Sanitária.": "svy-admin-020",
    "Quero abrir uma lanchonete.": "svy-admin-021",
    "Preciso de licença da vigilância sanitária.": "svy-admin-022",
    "Como funciona a vigilância sanitária?": "svy-admin-023",
    "Vocês fiscalizam os food trucks?": "svy-admin-024",
    "Preciso de licença para food truck.": "svy-admin-025",
    "Onde solicito a licença de food truck?": "svy-admin-026",
    "Preciso de licença para música alta?": "svy-admin-027",
    "O bar vizinho passa da hora da música.": "svy-admin-028",
    "Como faço uma reclamação de barulho?": "svy-admin-029",
    "O vizinho construiu sem licença.": "svy-admin-030",
    "Como denuncio obra irregular?": "svy-admin-031",
    "Preciso de licença para reforma no apartamento.": "svy-admin-032",
    "A reforma muda a fachada, precisa de licença?": "svy-admin-033",
    "Preciso aprovar a planta no posto.": "svy-admin-034",
    "Onde aprovo a planta da casa?": "svy-admin-035",
    "Preciso de habite-se.": "svy-admin-036",
    "Como consigo o habite-se?": "svy-admin-037",
    "A obra terminou, e agora?": "svy-admin-038",
    "Preciso de vistoria do corpo de bombeiros.": "svy-admin-039",
    "Onde marco a vistoria dos bombeiros?": "svy-admin-040",
    "Quanto custa a vistoria?": "svy-admin-041",
    "Preciso do AVCB.": "svy-admin-042",
    "Como renovo o AVCB?": "svy-admin-043",
    "O extintor está vencido.": "svy-admin-044",
    "Preciso de sinalização de emergência.": "svy-admin-045",
    "A saída de emergência está bloqueada.": "svy-admin-046",
    "Preciso legalizar um imóvel.": "svy-admin-047",
    "O imóvel tem pendência no cartório.": "svy-admin-048",
    "Como regularizo um imóvel sem escritura?": "svy-admin-049",
    "Preciso de escritura de usucapião.": "svy-admin-050",
    "Onde protocolo o processo de usucapião?": "svy-admin-051",
    "Preciso de advogado para usucapião?": "svy-admin-052",
    "A defensoria pública atende imóveis?": "svy-admin-053",
    "Como falo com a defensoria?": "svy-admin-054",
    "Preciso de assistência jurídica gratuita.": "svy-admin-055",
    "A defensoria abre a que horas?": "svy-admin-056",
    "Preciso protocolar uma reclamação.": "svy-admin-057",
    "Como faço uma reclamação formal?": "svy-admin-058",
    "Quero denunciar fraude em contrato.": "svy-admin-059",
    "Onde reclamo de cobrança indevida?": "svy-admin-060",
    "Preciso do PROCON.": "svy-admin-061",
    "Onde fica o PROCON da minha cidade?": "svy-admin-062",
    "Como faço reclamação no PROCON?": "svy-admin-063",
    "O PROCON resolve de verdade?": "svy-admin-064",
    "A empresa não respondeu minha reclamação.": "svy-admin-065",
    "Reclamei e nada aconteceu.": "svy-admin-066",
    "Como faço o boletim de ocorrência online?": "svy-admin-067",
    "Fui vítima de golpe financeiro.": "svy-admin-068",
    "Como cancelo um Pix de golpe?": "svy-admin-069",
    "Perdi dinheiro em golpe do falso emprego.": "svy-admin-070",
    "Como denuncio golpe de emprego?": "svy-admin-071",
    "Quero consultar meu antecedente criminal.": "svy-admin-072",
    "Como tiro o antecedente?": "svy-admin-073",
    "O antecedente vale para passaporte?": "svy-admin-074",
    "Preciso da folha de antecedentes.": "svy-admin-075",
    "Quanto custa o antecedente criminal?": "svy-admin-076",
    "Preciso de certidão de casamento atualizada.": "svy-admin-077",
    "Como retifico meu nome no registro?": "svy-admin-078",
    "Preciso corrigir a data de nascimento.": "svy-admin-079",
    "Como retifico a certidão?": "svy-admin-080",
    "Preciso reconhecer meu filho no registro.": "svy-admin-081",
    "Como faço o reconhecimento de paternidade?": "svy-admin-082",
    "Onde faço o teste de DNA?": "svy-admin-083",
    "Quanto custa o exame de DNA?": "svy-admin-084",
    "Preciso de guarda do meu neto.": "svy-admin-085",
    "Como funciona a guarda legal?": "svy-admin-086",
    "Preciso de pensão alimentícia.": "svy-admin-087",
    "Como peço pensão pelo meu filho?": "svy-admin-088",
    "O pai não paga a pensão.": "svy-admin-089",
    "Como cobro a pensão atrasada?": "svy-admin-090",
    "Quero mudar o valor da pensão.": "svy-admin-091",
    "Preciso de divórcio consensual.": "svy-admin-092",
    "Como faço o divórcio no cartório?": "svy-admin-093",
    "O divórcio custa quanto no cartório?": "svy-admin-094",
    "Preciso partilhar os bens.": "svy-admin-095",
    "A casa fica para quem?": "svy-admin-096",
    "Preciso fazer um testamento.": "svy-admin-097",
    "Onde registro um testamento?": "svy-admin-098",
    "O testamento pode ser cancelado?": "svy-admin-099",
    "Preciso de inventário.": "svy-admin-100",
    "Como funciona o inventário?": "svy-admin-101",
    "O inventário tem prazo?": "svy-admin-102",
    "Preciso do ITCMD.": "svy-admin-103",
    "Quanto custa o ITCMD?": "svy-admin-104",
    "Preciso abrir conta de falecido.": "svy-admin-105",
    "Como saco o FGTS do falecido?": "svy-admin-106",
    "Preciso da declaração de óbito.": "svy-admin-107",
    "Onde tiro a segunda via do óbito?": "svy-admin-108",
    "Como transfiro o carro do falecido?": "svy-admin-109",
    "Preciso de procuração para meu pai doente.": "svy-admin-110",
    "Como faço uma procuração?": "svy-admin-111",
    "A procuração vale para banco?": "svy-admin-112",
    "A procuração tem validade?": "svy-admin-113",
    "Posso cancelar a procuração?": "svy-admin-114",
    "Preciso de curatela do meu filho.": "svy-admin-115",
    "Como funciona a curatela?": "svy-admin-116",
    "A curatela precisa de médico?": "svy-admin-117",
    "Quanto tempo demora a curatela?": "svy-admin-118",
    "Preciso de interdição.": "svy-admin-119",
    "Onde faço a interdição?": "svy-admin-120",
    "Preciso de tutela para meu sobrinho.": "svy-admin-121",
    "A tutela precisa dos pais?": "svy-admin-122",
    "Como registro a tutela?": "svy-admin-123",
    "Preciso de certidão de antecedentes do imóvel.": "svy-admin-124",
    "Como sei se o imóvel tem dívida?": "svy-admin-125",
    "O imóvel tem hipoteca.": "svy-admin-126",
    "Como quito a hipoteca?": "svy-admin-127",
    "Preciso da quitação da hipoteca.": "svy-admin-128",
    "O contrato de aluguel precisa de registro?": "svy-admin-129",
    "Preciso notificar o inquilino por escrito.": "svy-admin-130",
    "Como notifico o inquilino atrasado?": "svy-admin-131",
    "Preciso desfazer o contrato de aluguel.": "svy-admin-132",
    "O inquilino não sai do imóvel.": "svy-admin-133",
    "Como faço uma ação de despejo?": "svy-admin-134",
    "Quanto custa um despejo?": "svy-admin-135",
    "Preciso de advogado para despejo.": "svy-admin-136",
    "Onde encontro advogado trabalhista?": "svy-admin-137",
    "Fui demitido sem justa causa.": "svy-admin-138",
    "Como calculo minhas verbas rescisórias?": "svy-admin-139",
    "O FGTS não foi depositado.": "svy-admin-140",
    "Preciso sacar o FGTS.": "svy-admin-141",
    "Como saco o FGTS pelo app?": "svy-admin-142",
    "Preciso de seguro-desemprego.": "svy-admin-143",
    "Quando recebo o seguro-desemprego?": "svy-admin-144",
    "Como recorro se negaram o seguro?": "svy-admin-145",
    "Preciso da carteira assinada.": "svy-admin-146",
    "O empregador não assinou a CTPS.": "svy-admin-147",
    "Como denuncio trabalho irregular?": "svy-admin-148",
    "Preciso de CTPS digital.": "svy-admin-149",
    "Como acesso a CTPS digital?": "svy-admin-150",
    "Meu FGTS está na conta antiga.": "svy-admin-151",
    "Preciso atualizar meu cadastro no gov.": "svy-admin-152",
    "Como recupero a conta gov.br?": "svy-admin-153",
    "Meu nível no gov.br é baixo.": "svy-admin-154",
    "Como aumento o nível gov.br?": "svy-admin-155",
    "Preciso tirar título de eleitor digital.": "svy-admin-156",
    "Posso pedir para viagem no buffet?": "svy-restaurante2-006",
    "O buffet acaba a que horas?": "svy-restaurante2-007",
    "Tem churrasco no rodízio?": "svy-restaurante2-008",
    "Posso pedir um corte específico?": "svy-restaurante2-009",
    "O garçom falou em português devagar.": "svy-restaurante2-010",
    "Preciso do menu em inglês.": "svy-restaurante2-011",
    "O menu tem fotos?": "svy-restaurante2-012",
    "O que é o prato do dia?": "svy-restaurante2-013",
    "O prato do dia vale a pena?": "svy-restaurante2-014",
    "Tem prato leve no menu?": "svy-restaurante2-015",
    "O que vocês recomendam?": "svy-restaurante2-016",
    "O que é tipicamente brasileiro aqui?": "svy-restaurante2-017",
    "Qual é o prato típico da região?": "svy-restaurante2-018",
    "O feijoada serve quantas pessoas?": "svy-restaurante2-019",
    "A feijoada é de quarta ou sábado?": "svy-restaurante2-020",
    "Vem acompanhamento no feijoado?": "svy-restaurante2-021",
    "Tem opção sem feijão?": "svy-restaurante2-022",
    "O arroz é solto ou empapado?": "svy-restaurante2-023",
    "Tem farofa?": "svy-restaurante2-024",
    "Posso pedir mais farofa?": "svy-restaurante2-025",
    "Tem pimenta na mesa?": "svy-restaurante2-026",
    "A pimenta é forte?": "svy-restaurante2-027",
    "Tem molho de pimenta caseiro?": "svy-restaurante2-028",
    "Posso levar um potinho do molho?": "svy-restaurante2-029",
    "O vinho tem carta?": "svy-restaurante2-030",
    "Tem vinho da casa?": "svy-restaurante2-031",
    "Qual vinho combina com peixe?": "svy-restaurante2-032",
    "O vinho é da serra gaúcha?": "svy-restaurante2-033",
    "Tem chope artesanal da casa?": "svy-restaurante2-034",
    "Qual chope é mais amargo?": "svy-restaurante2-035",
    "Tem chope sem álcool?": "svy-restaurante2-036",
    "O chope é gelado?": "svy-restaurante2-037",
    "Tem tira-gosto com o chope?": "svy-restaurante2-038",
    "Qual é o horário do happy hour?": "svy-restaurante2-039",
    "Tem couvert artístico?": "svy-restaurante2-040",
    "O couvert é cobrado por pessoa?": "svy-restaurante2-041",
    "O couvert vale a pena?": "svy-restaurante2-042",
    "Tem estacionamento com manobrista?": "svy-restaurante2-043",
    "Quanto custa o manobrista?": "svy-restaurante2-044",
    "Posso deixar o carro até tarde?": "svy-restaurante2-045",
    "O restaurante fecha a que horas?": "svy-restaurante2-046",
    "A cozinha fecha a que horas?": "svy-restaurante2-047",
    "Ainda dá para pedir?": "svy-restaurante2-048",
    "Tem sobremesa na casa?": "svy-restaurante2-049",
    "O que tem de sobremesa típica?": "svy-restaurante2-050",
    "A sobremesa vem quente?": "svy-restaurante2-051",
    "Tem sorvete artesanal?": "svy-restaurante2-052",
    "Quantas bolas de sorvete?": "svy-restaurante2-053",
    "Tem calda extra?": "svy-restaurante2-054",
    "Tem chantilly?": "svy-restaurante2-055",
    "Posso dividir a sobremesa?": "svy-restaurante2-056",
    "Posso dividir a conta?": "svy-restaurante2-057",
    "Podemos dividir em três?": "svy-restaurante2-058",
    "Aceitam dois cartões?": "svy-restaurante2-059",
    "Posso pagar um por um?": "svy-restaurante2-060",
    "Cada um paga o seu?": "svy-restaurante2-061",
    "Tem taxa de serviço?": "svy-restaurante2-062",
    "A taxa de serviço é obrigatória?": "svy-restaurante2-063",
    "Não quero pagar os dez por cento.": "svy-restaurante2-064",
    "Dei gorjeta em dinheiro.": "svy-restaurante2-065",
    "Posso dar gorjeta no cartão?": "svy-restaurante2-066",
    "O garçom recebe a gorjeta do cartão?": "svy-restaurante2-067",
    "Tem fila de espera?": "svy-restaurante2-068",
    "Quanto tempo de espera?": "svy-restaurante2-069",
    "Posso esperar no bar?": "svy-restaurante2-070",
    "Tem cadeira para esperar?": "svy-restaurante2-071",
    "Meu nome está na lista?": "svy-restaurante2-072",
    "Anote meu nome na lista.": "svy-restaurante2-073",
    "Quantas pessoas na mesa?": "svy-restaurante2-074",
    "Tem mesa na varanda?": "svy-restaurante2-075",
    "Prefiro mesa longe da porta.": "svy-restaurante2-076",
    "Pode tirar a mesa da corrente de ar?": "svy-restaurante2-077",
    "Tem cadeirinha para bebê?": "svy-restaurante2-078",
    "Posso levar o carrinho de bebê?": "svy-restaurante2-079",
    "O banheiro tem fraldário?": "svy-restaurante2-080",
    "Onde fica o fraldário do restaurante?": "svy-restaurante2-081",
    "O menu infantil vem com brinquedo?": "svy-restaurante2-082",
    "Tem desconto para criança?": "svy-restaurante2-083",
    "Criança paga metade?": "svy-restaurante2-084",
    "Meu filho tem alergia a ovo.": "svy-restaurante2-085",
    "O bolo leva ovo?": "svy-restaurante2-086",
    "O maionese leva ovo cru?": "svy-restaurante2-087",
    "Tem ovo pasteurizado na casa?": "svy-restaurante2-088",
    "Estou grávida, o que evito no menu?": "svy-restaurante2-089",
    "Tem álcool no sobremesa?": "svy-restaurante2-090",
    "Tem álcool no prato?": "svy-restaurante2-091",
    "Posso pedir sem álcool?": "svy-restaurante2-092",
    "O prato vem com álcool na preparação?": "svy-restaurante2-093",
    "Tem opção sem glúten no menu?": "svy-restaurante2-094",
    "O pão sem glúten é congelado?": "svy-restaurante2-095",
    "A fritura é compartilhada com glúten?": "svy-restaurante2-096",
    "O molho leva farinha?": "svy-restaurante2-097",
    "Tem cerveja sem glúten?": "svy-restaurante2-098",
    "Tem comida para quem faz dieta?": "svy-restaurante2-099",
    "O menu tem calorias?": "svy-restaurante2-100",
    "Tem prato vegano?": "svy-restaurante2-101",
    "Este é o cartão.": "pt-b-490-ex1",
    "Aqui, este é o cartão.": "pt-b-490-ex2",
    "Queria reservar uma garrafa de água.": "pt-t-500-ex1",
    "Boa noite, queria reservar uma garrafa de água.": "pt-t-500-ex2",
    "Decidimos ter um orçamento.": "pt-p-480-ex1",
    "Em reunião, decidimos ter um orçamento.": "pt-p-480-ex2",
    "Quanto custa o livro?": "pt-b-491-ex1",
    "Desculpe, quanto custa o livro?": "pt-b-491-ex2",
    "Queria reservar o vinho da casa.": "pt-t-501-ex1",
    "Boa noite, queria reservar o vinho da casa.": "pt-t-501-ex2",
    "Decidimos esclarecer um pedido.": "pt-p-481-ex1",
    "Em reunião, decidimos esclarecer um pedido.": "pt-p-481-ex2",
    "Quanto custa a chave?": "pt-b-492-ex1",
    "Desculpe, quanto custa a chave?": "pt-b-492-ex2",
    "Queria reservar um chope.": "pt-t-502-ex1",
    "Boa noite, queria reservar um chope.": "pt-t-502-ex2",
    "Decidimos confirmar o pedido.": "pt-p-482-ex1",
    "Em reunião, decidimos confirmar o pedido.": "pt-p-482-ex2",
    "Quanto custa o telefone?": "pt-b-493-ex1",
    "Desculpe, quanto custa o telefone?": "pt-b-493-ex2",
    "Queria reservar um café.": "pt-t-503-ex1",
    "Boa noite, queria reservar um café.": "pt-t-503-ex2",
    "Decidimos verificar o status do pedido.": "pt-p-483-ex1",
    "Em reunião, decidimos verificar o status do pedido.": "pt-p-483-ex2",
    "Quanto custa a bolsa?": "pt-b-494-ex1",
    "Desculpe, quanto custa a bolsa?": "pt-b-494-ex2",
    "Queria reservar um digestivo.": "pt-t-504-ex1",
    "Boa noite, queria reservar um digestivo.": "pt-t-504-ex2",
    "Decidimos deixar uma mensagem.": "pt-p-484-ex1",
    "Em reunião, decidimos deixar uma mensagem.": "pt-p-484-ex2",
    "Quanto custa a carteira?": "pt-b-495-ex1",
    "Desculpe, quanto custa a carteira?": "pt-b-495-ex2",
    "Queria reservar uma mesa para quatro.": "pt-t-505-ex1",
    "Boa noite, queria reservar uma mesa para quatro.": "pt-t-505-ex2",
    "Decidimos agendar uma entrevista.": "pt-p-485-ex1",
    "Em reunião, decidimos agendar uma entrevista.": "pt-p-485-ex2",
    "Quanto custa a garrafa?": "pt-b-496-ex1",
    "Desculpe, quanto custa a garrafa?": "pt-b-496-ex2",
    "Queria reservar uma mesa ao ar livre.": "pt-t-506-ex1",
    "Boa noite, queria reservar uma mesa ao ar livre.": "pt-t-506-ex2",
    "Decidimos mudar a data.": "pt-p-486-ex1",
    "Em reunião, decidimos mudar a data.": "pt-p-486-ex2",
    "Quanto custa o copo?": "pt-b-497-ex1",
    "Desculpe, quanto custa o copo?": "pt-b-497-ex2",
    "Queria reservar uma mesa perto da janela.": "pt-t-507-ex1",
    "Boa noite, queria reservar uma mesa perto da janela.": "pt-t-507-ex2",
    "Decidimos iniciar uma colaboração.": "pt-p-487-ex1",
    "Em reunião, decidimos iniciar uma colaboração.": "pt-p-487-ex2",
    "Quanto custa o prato?": "pt-b-498-ex1",
    "Desculpe, quanto custa o prato?": "pt-b-498-ex2",
    "Queria reservar o prato do dia.": "pt-t-508-ex1",
    "Boa noite, queria reservar o prato do dia.": "pt-t-508-ex2",
    "Decidimos marcar uma consulta.": "pt-p-488-ex1",
    "Em reunião, decidimos marcar uma consulta.": "pt-p-488-ex2",
    "Quanto custa o garfo?": "pt-b-499-ex1",
    "Desculpe, quanto custa o garfo?": "pt-b-499-ex2",
    "Queria reservar uma porção generosa.": "pt-t-509-ex1",
    "Boa noite, queria reservar uma porção generosa.": "pt-t-509-ex2",
    "Decidimos pagar o sinal.": "pt-p-489-ex1",
    "Em reunião, decidimos pagar o sinal.": "pt-p-489-ex2",
    "Quanto custa a faca?": "pt-b-500-ex1",
    "Desculpe, quanto custa a faca?": "pt-b-500-ex2",
    "Queria reservar um prato sem glúten.": "pt-t-510-ex1",
    "Boa noite, queria reservar um prato sem glúten.": "pt-t-510-ex2",
    "Decidimos receber uma cotação.": "pt-p-490-ex1",
    "Em reunião, decidimos receber uma cotação.": "pt-p-490-ex2",
    "Quanto custa a colher?": "pt-b-501-ex1",
    "Desculpe, quanto custa a colher?": "pt-b-501-ex2",
    "Queria reservar um prato vegetariano.": "pt-t-511-ex1",
    "Boa noite, queria reservar um prato vegetariano.": "pt-t-511-ex2",
    "Gostaríamos de confirmar o compromisso.": "pt-p-491-ex1",
    "Bom dia, gostaríamos de confirmar o compromisso.": "pt-p-491-ex2",
    "Quanto custa a xícara?": "pt-b-502-ex1",
    "Desculpe, quanto custa a xícara?": "pt-b-502-ex2",
    "Queria reservar uma pizza marguerita.": "pt-t-512-ex1",
    "Boa noite, queria reservar uma pizza marguerita.": "pt-t-512-ex2",
    "Gostaríamos de pedir um orçamento.": "pt-p-492-ex1",
    "Bom dia, gostaríamos de pedir um orçamento.": "pt-p-492-ex2",
    "Quanto custa o bilhete?": "pt-b-503-ex1",
    "Desculpe, quanto custa o bilhete?": "pt-b-503-ex2",
    "Queria reservar macarrão do dia.": "pt-t-513-ex1",
    "Boa noite, queria reservar macarrão do dia.": "pt-t-513-ex2",
    "Gostaríamos de organizar uma reunião.": "pt-p-493-ex1",
    "Bom dia, gostaríamos de organizar uma reunião.": "pt-p-493-ex2",
    "Quanto custa o mapa?": "pt-b-504-ex1",
    "Desculpe, quanto custa o mapa?": "pt-b-504-ex2",
    "Queria reservar uma salada mista.": "pt-t-514-ex1",
    "Boa noite, queria reservar uma salada mista.": "pt-t-514-ex2",
    "Gostaríamos de agradecer pela disponibilidade.": "pt-p-494-ex1",
    "Bom dia, gostaríamos de agradecer pela disponibilidade.": "pt-p-494-ex2",
    "Quanto custa a jaqueta?": "pt-b-505-ex1",
    "Desculpe, quanto custa a jaqueta?": "pt-b-505-ex2",
    "Queria reservar o pão.": "pt-t-515-ex1",
    "Boa noite, queria reservar o pão.": "pt-t-515-ex2",
    "Gostaríamos de enviar a fatura.": "pt-p-495-ex1",
    "Bom dia, gostaríamos de enviar a fatura.": "pt-p-495-ex2",
    "Quanto custa o guarda-chuva?": "pt-b-506-ex1",
    "Desculpe, quanto custa o guarda-chuva?": "pt-b-506-ex2",
    "Queria reservar azeite.": "pt-t-516-ex1",
    "Boa noite, queria reservar azeite.": "pt-t-516-ex2",
    "Gostaríamos de verificar preços.": "pt-p-496-ex1",
    "Bom dia, gostaríamos de verificar preços.": "pt-p-496-ex2",
    "Quanto custa a caneta?": "pt-b-507-ex1",
    "Desculpe, quanto custa a caneta?": "pt-b-507-ex2",
    "Queria reservar o parmesão.": "pt-t-517-ex1",
    "Boa noite, queria reservar o parmesão.": "pt-t-517-ex2",
    "Gostaríamos de reservar uma mesa.": "pt-p-497-ex1",
    "Bom dia, gostaríamos de reservar uma mesa.": "pt-p-497-ex2",
    "Quanto custa o caderno?": "pt-b-508-ex1",
    "Desculpe, quanto custa o caderno?": "pt-b-508-ex2",
    "Queria reservar a pimenta.": "pt-t-518-ex1",
    "Boa noite, queria reservar a pimenta.": "pt-t-518-ex2",
    "Gostaríamos de modificar sua reserva.": "pt-p-498-ex1",
    "Bom dia, gostaríamos de modificar sua reserva.": "pt-p-498-ex2",
    "Quanto custa a cadeira?": "pt-b-509-ex1",
    "Desculpe, quanto custa a cadeira?": "pt-b-509-ex2",
    "Queria reservar o sal.": "pt-t-519-ex1",
    "Boa noite, queria reservar o sal.": "pt-t-519-ex2",
    "Gostaríamos de solicitar um reembolso.": "pt-p-499-ex1",
    "Bom dia, gostaríamos de solicitar um reembolso.": "pt-p-499-ex2",
    "Quanto custa a mesa?": "pt-b-510-ex1",
    "Desculpe, quanto custa a mesa?": "pt-b-510-ex2",
    "Queria reservar um jarro de água.": "pt-t-520-ex1",
    "Boa noite, queria reservar um jarro de água.": "pt-t-520-ex2",
    "Gostaríamos de enviar uma proposta.": "pt-p-500-ex1",
    "Bom dia, gostaríamos de enviar uma proposta.": "pt-p-500-ex2",
    "Quanto custa o espelho?": "pt-b-511-ex1",
    "Desculpe, quanto custa o espelho?": "pt-b-511-ex2",
    "Reservei uma mesa para dois.": "pt-t-521-ex1",
    "Boa noite, reservei uma mesa para dois.": "pt-t-521-ex2",
    "Gostaríamos de discutir o contrato.": "pt-p-501-ex1",
    "Bom dia, gostaríamos de discutir o contrato.": "pt-p-501-ex2",
    "Quanto custa a toalha?": "pt-b-512-ex1",
    "Desculpe, quanto custa a toalha?": "pt-b-512-ex2",
    "Reservei o cardápio.": "pt-t-522-ex1",
    "Boa noite, reservei o cardápio.": "pt-t-522-ex2",
    "Gostaríamos de confirmar entrega.": "pt-p-502-ex1",
    "Bom dia, gostaríamos de confirmar entrega.": "pt-p-502-ex2",
    "Quanto custa a escova de dentes?": "pt-b-513-ex1",
    "Desculpe, quanto custa a escova de dentes?": "pt-b-513-ex2",
    "Reservei o cardápio do dia.": "pt-t-523-ex1",
    "Boa noite, reservei o cardápio do dia.": "pt-t-523-ex2",
    "Gostaríamos de cancelar o pedido.": "pt-p-503-ex1",
    "Bom dia, gostaríamos de cancelar o pedido.": "pt-p-503-ex2",
    "Quanto custa o creme?": "pt-b-514-ex1",
    "Desculpe, quanto custa o creme?": "pt-b-514-ex2",
    "Reservei um aperitivo.": "pt-t-524-ex1",
    "Boa noite, reservei um aperitivo.": "pt-t-524-ex2",
    "Gostaríamos de mudar o prazo.": "pt-p-504-ex1",
    "Bom dia, gostaríamos de mudar o prazo.": "pt-p-504-ex2",
    "Quanto custa o carregador?": "pt-b-515-ex1",
    "Desculpe, quanto custa o carregador?": "pt-b-515-ex2",
    "Reservei o primeiro prato.": "pt-t-525-ex1",
    "Boa noite, reservei o primeiro prato.": "pt-t-525-ex2",
    "Gostaríamos de anexar os documentos.": "pt-p-505-ex1",
    "Bom dia, gostaríamos de anexar os documentos.": "pt-p-505-ex2",
    "Quanto custa o fone de ouvido?": "pt-b-516-ex1",
    "Desculpe, quanto custa o fone de ouvido?": "pt-b-516-ex2",
    "Reservei o prato principal.": "pt-t-526-ex1",
    "Boa noite, reservei o prato principal.": "pt-t-526-ex2",
    "Gostaríamos de marcar uma reunião.": "pt-p-506-ex1",
    "Bom dia, gostaríamos de marcar uma reunião.": "pt-p-506-ex2",
    "Quanto custa a pilha?": "pt-b-517-ex1",
    "Desculpe, quanto custa a pilha?": "pt-b-517-ex2",
    "Reservei o acompanhamento.": "pt-t-527-ex1",
    "Boa noite, reservei o acompanhamento.": "pt-t-527-ex2",
    "Gostaríamos de organizar a viagem.": "pt-p-507-ex1",
    "Bom dia, gostaríamos de organizar a viagem.": "pt-p-507-ex2",
    "Quanto custa o passaporte?": "pt-b-518-ex1",
    "Desculpe, quanto custa o passaporte?": "pt-b-518-ex2",
    "Reservei a sobremesa.": "pt-t-528-ex1",
    "Boa noite, reservei a sobremesa.": "pt-t-528-ex2",
    "Gostaríamos de verificar disponibilidade.": "pt-p-508-ex1",
    "Bom dia, gostaríamos de verificar disponibilidade.": "pt-p-508-ex2",
    "Quanto custa a mala?": "pt-b-519-ex1",
    "Desculpe, quanto custa a mala?": "pt-b-519-ex2",
    "Reservei a conta.": "pt-t-529-ex1",
    "Boa noite, reservei a conta.": "pt-t-529-ex2",
    "Gostaríamos de obter um reembolso.": "pt-p-509-ex1",
    "Bom dia, gostaríamos de obter um reembolso.": "pt-p-509-ex2",
    "Quanto custa o cartão?": "pt-b-520-ex1",
    "Desculpe, quanto custa o cartão?": "pt-b-520-ex2",
    "Reservei uma garrafa de água.": "pt-t-530-ex1",
    "Boa noite, reservei uma garrafa de água.": "pt-t-530-ex2",
    "Gostaríamos de ter um orçamento.": "pt-p-510-ex1",
    "Bom dia, gostaríamos de ter um orçamento.": "pt-p-510-ex2",
    "Não consigo encontrar o livro.": "pt-b-521-ex1",
    "Hoje não consigo encontrar o livro.": "pt-b-521-ex2",
    "Reservei o vinho da casa.": "pt-t-531-ex1",
    "Boa noite, reservei o vinho da casa.": "pt-t-531-ex2",
    "Gostaríamos de esclarecer um pedido.": "pt-p-511-ex1",
    "Bom dia, gostaríamos de esclarecer um pedido.": "pt-p-511-ex2",
    "Não consigo encontrar a chave.": "pt-b-522-ex1",
    "Hoje não consigo encontrar a chave.": "pt-b-522-ex2",
    "Reservei um chope.": "pt-t-532-ex1",
    "Boa noite, reservei um chope.": "pt-t-532-ex2",
    "Gostaríamos de confirmar o pedido.": "pt-p-512-ex1",
    "Bom dia, gostaríamos de confirmar o pedido.": "pt-p-512-ex2",
    "Não consigo encontrar o telefone.": "pt-b-523-ex1",
    "Hoje não consigo encontrar o telefone.": "pt-b-523-ex2",
    "Reservei um café.": "pt-t-533-ex1",
    "Boa noite, reservei um café.": "pt-t-533-ex2",
    "Gostaríamos de verificar o status do pedido.": "pt-p-513-ex1",
    "Bom dia, gostaríamos de verificar o status do pedido.": "pt-p-513-ex2",
    "Não consigo encontrar a bolsa.": "pt-b-524-ex1",
    "Hoje não consigo encontrar a bolsa.": "pt-b-524-ex2",
    "Reservei um digestivo.": "pt-t-534-ex1",
    "Boa noite, reservei um digestivo.": "pt-t-534-ex2",
    "Gostaríamos de deixar uma mensagem.": "pt-p-514-ex1",
    "Bom dia, gostaríamos de deixar uma mensagem.": "pt-p-514-ex2",
    "Não consigo encontrar a carteira.": "pt-b-525-ex1",
    "Hoje não consigo encontrar a carteira.": "pt-b-525-ex2",
    "Reservei uma mesa para quatro.": "pt-t-535-ex1",
    "Boa noite, reservei uma mesa para quatro.": "pt-t-535-ex2",
    "Gostaríamos de agendar uma entrevista.": "pt-p-515-ex1",
    "Bom dia, gostaríamos de agendar uma entrevista.": "pt-p-515-ex2",
    "Não consigo encontrar a garrafa.": "pt-b-526-ex1",
    "Hoje não consigo encontrar a garrafa.": "pt-b-526-ex2",
    "Reservei uma mesa ao ar livre.": "pt-t-536-ex1",
    "Boa noite, reservei uma mesa ao ar livre.": "pt-t-536-ex2",
    "Gostaríamos de mudar a data.": "pt-p-516-ex1",
    "Bom dia, gostaríamos de mudar a data.": "pt-p-516-ex2",
    "Não consigo encontrar o copo.": "pt-b-527-ex1",
    "Hoje não consigo encontrar o copo.": "pt-b-527-ex2",
    "Reservei uma mesa perto da janela.": "pt-t-537-ex1",
    "Boa noite, reservei uma mesa perto da janela.": "pt-t-537-ex2",
    "Gostaríamos de iniciar uma colaboração.": "pt-p-517-ex1",
    "Bom dia, gostaríamos de iniciar uma colaboração.": "pt-p-517-ex2",
    "Não consigo encontrar o prato.": "pt-b-528-ex1",
    "Hoje não consigo encontrar o prato.": "pt-b-528-ex2",
    "Reservei o prato do dia.": "pt-t-538-ex1",
    "Boa noite, reservei o prato do dia.": "pt-t-538-ex2",
    "Gostaríamos de marcar uma consulta.": "pt-p-518-ex1",
    "Bom dia, gostaríamos de marcar uma consulta.": "pt-p-518-ex2",
    "Não consigo encontrar o garfo.": "pt-b-529-ex1",
    "Hoje não consigo encontrar o garfo.": "pt-b-529-ex2",
    "Reservei uma porção generosa.": "pt-t-539-ex1",
    "Boa noite, reservei uma porção generosa.": "pt-t-539-ex2",
    "Gostaríamos de pagar o sinal.": "pt-p-519-ex1",
    "Bom dia, gostaríamos de pagar o sinal.": "pt-p-519-ex2",
    "Não consigo encontrar a faca.": "pt-b-530-ex1",
    "Hoje não consigo encontrar a faca.": "pt-b-530-ex2",
    "Reservei um prato sem glúten.": "pt-t-540-ex1",
    "Boa noite, reservei um prato sem glúten.": "pt-t-540-ex2",
    "Gostaríamos de receber uma cotação.": "pt-p-520-ex1",
    "Bom dia, gostaríamos de receber uma cotação.": "pt-p-520-ex2",
    "Não consigo encontrar a colher.": "pt-b-531-ex1",
    "Hoje não consigo encontrar a colher.": "pt-b-531-ex2",
    "Reservei um prato vegetariano.": "pt-t-541-ex1",
    "Boa noite, reservei um prato vegetariano.": "pt-t-541-ex2",
    "Temos o prazer de confirmar o compromisso.": "pt-p-521-ex1",
    "Prezado cliente, temos o prazer de confirmar o compromisso.": "pt-p-521-ex2",
    "Não consigo encontrar a xícara.": "pt-b-532-ex1",
    "Hoje não consigo encontrar a xícara.": "pt-b-532-ex2",
    "Reservei uma pizza marguerita.": "pt-t-542-ex1",
    "Boa noite, reservei uma pizza marguerita.": "pt-t-542-ex2",
    "Temos o prazer de pedir um orçamento.": "pt-p-522-ex1",
    "Prezado cliente, temos o prazer de pedir um orçamento.": "pt-p-522-ex2",
    "Não consigo encontrar o bilhete.": "pt-b-533-ex1",
    "Hoje não consigo encontrar o bilhete.": "pt-b-533-ex2",
    "Reservei macarrão do dia.": "pt-t-543-ex1",
    "Boa noite, reservei macarrão do dia.": "pt-t-543-ex2",
    "Temos o prazer de organizar uma reunião.": "pt-p-523-ex1",
    "Prezado cliente, temos o prazer de organizar uma reunião.": "pt-p-523-ex2",
    "Não consigo encontrar o mapa.": "pt-b-534-ex1",
    "Hoje não consigo encontrar o mapa.": "pt-b-534-ex2",
    "Reservei uma salada mista.": "pt-t-544-ex1",
    "Boa noite, reservei uma salada mista.": "pt-t-544-ex2",
    "Temos o prazer de agradecer pela disponibilidade.": "pt-p-524-ex1",
    "Prezado cliente, temos o prazer de agradecer pela disponibilidade.": "pt-p-524-ex2",
    "Não consigo encontrar a jaqueta.": "pt-b-535-ex1",
    "Hoje não consigo encontrar a jaqueta.": "pt-b-535-ex2",
    "Reservei o pão.": "pt-t-545-ex1",
    "Boa noite, reservei o pão.": "pt-t-545-ex2",
    "Temos o prazer de enviar a fatura.": "pt-p-525-ex1",
    "Prezado cliente, temos o prazer de enviar a fatura.": "pt-p-525-ex2",
    "Não consigo encontrar o guarda-chuva.": "pt-b-536-ex1",
    "Hoje não consigo encontrar o guarda-chuva.": "pt-b-536-ex2",
    "Reservei azeite.": "pt-t-546-ex1",
    "Boa noite, reservei azeite.": "pt-t-546-ex2",
    "Temos o prazer de verificar preços.": "pt-p-526-ex1",
    "Prezado cliente, temos o prazer de verificar preços.": "pt-p-526-ex2",
    "Não consigo encontrar a caneta.": "pt-b-537-ex1",
    "Hoje não consigo encontrar a caneta.": "pt-b-537-ex2",
    "Reservei o parmesão.": "pt-t-547-ex1",
    "Boa noite, reservei o parmesão.": "pt-t-547-ex2",
    "Temos o prazer de reservar uma mesa.": "pt-p-527-ex1",
    "Prezado cliente, temos o prazer de reservar uma mesa.": "pt-p-527-ex2",
    "Não consigo encontrar o caderno.": "pt-b-538-ex1",
    "Hoje não consigo encontrar o caderno.": "pt-b-538-ex2",
    "Reservei a pimenta.": "pt-t-548-ex1",
    "Boa noite, reservei a pimenta.": "pt-t-548-ex2",
    "Temos o prazer de modificar sua reserva.": "pt-p-528-ex1",
    "Prezado cliente, temos o prazer de modificar sua reserva.": "pt-p-528-ex2",
    "Não consigo encontrar a cadeira.": "pt-b-539-ex1",
    "Hoje não consigo encontrar a cadeira.": "pt-b-539-ex2",
    "Reservei o sal.": "pt-t-549-ex1",
    "Boa noite, reservei o sal.": "pt-t-549-ex2",
    "Temos o prazer de solicitar um reembolso.": "pt-p-529-ex1",
    "Prezado cliente, temos o prazer de solicitar um reembolso.": "pt-p-529-ex2",
    "Não consigo encontrar a mesa.": "pt-b-540-ex1",
    "Hoje não consigo encontrar a mesa.": "pt-b-540-ex2",
    "Reservei um jarro de água.": "pt-t-550-ex1",
    "Boa noite, reservei um jarro de água.": "pt-t-550-ex2",
    "Temos o prazer de enviar uma proposta.": "pt-p-530-ex1",
    "Prezado cliente, temos o prazer de enviar uma proposta.": "pt-p-530-ex2",
    "Não consigo encontrar o espelho.": "pt-b-541-ex1",
    "Hoje não consigo encontrar o espelho.": "pt-b-541-ex2",
    "Queria uma mesa para dois.": "pt-t-551-ex1",
    "Então, queria uma mesa para dois.": "pt-t-551-ex2",
    "Temos o prazer de discutir o contrato.": "pt-p-531-ex1",
    "Prezado cliente, temos o prazer de discutir o contrato.": "pt-p-531-ex2",
    "Não consigo encontrar a toalha.": "pt-b-542-ex1",
    "Hoje não consigo encontrar a toalha.": "pt-b-542-ex2",
    "Queria o cardápio.": "pt-t-552-ex1",
    "Então, queria o cardápio.": "pt-t-552-ex2",
    "Temos o prazer de confirmar entrega.": "pt-p-532-ex1",
    "Prezado cliente, temos o prazer de confirmar entrega.": "pt-p-532-ex2",
    "Não consigo encontrar a escova de dentes.": "pt-b-543-ex1",
    "Hoje não consigo encontrar a escova de dentes.": "pt-b-543-ex2",
    "Queria o cardápio do dia.": "pt-t-553-ex1",
    "Então, queria o cardápio do dia.": "pt-t-553-ex2",
    "Temos o prazer de cancelar o pedido.": "pt-p-533-ex1",
    "Prezado cliente, temos o prazer de cancelar o pedido.": "pt-p-533-ex2",
    "Não consigo encontrar o creme.": "pt-b-544-ex1",
    "Hoje não consigo encontrar o creme.": "pt-b-544-ex2",
    "Queria um aperitivo.": "pt-t-554-ex1",
    "Então, queria um aperitivo.": "pt-t-554-ex2",
    "Temos o prazer de mudar o prazo.": "pt-p-534-ex1",
    "Prezado cliente, temos o prazer de mudar o prazo.": "pt-p-534-ex2",
    "Não consigo encontrar o carregador.": "pt-b-545-ex1",
    "Hoje não consigo encontrar o carregador.": "pt-b-545-ex2",
    "Queria o primeiro prato.": "pt-t-555-ex1",
    "Então, queria o primeiro prato.": "pt-t-555-ex2",
    "Temos o prazer de anexar os documentos.": "pt-p-535-ex1",
    "Prezado cliente, temos o prazer de anexar os documentos.": "pt-p-535-ex2",
    "Não consigo encontrar o fone de ouvido.": "pt-b-546-ex1",
    "Hoje não consigo encontrar o fone de ouvido.": "pt-b-546-ex2",
    "Queria o prato principal.": "pt-t-556-ex1",
    "Então, queria o prato principal.": "pt-t-556-ex2",
    "Temos o prazer de marcar uma reunião.": "pt-p-536-ex1",
    "Prezado cliente, temos o prazer de marcar uma reunião.": "pt-p-536-ex2",
    "Não consigo encontrar a pilha.": "pt-b-547-ex1",
    "Hoje não consigo encontrar a pilha.": "pt-b-547-ex2",
    "Queria o acompanhamento.": "pt-t-557-ex1",
    "Então, queria o acompanhamento.": "pt-t-557-ex2",
    "Temos o prazer de organizar a viagem.": "pt-p-537-ex1",
    "Prezado cliente, temos o prazer de organizar a viagem.": "pt-p-537-ex2",
    "Não consigo encontrar o passaporte.": "pt-b-548-ex1",
    "Hoje não consigo encontrar o passaporte.": "pt-b-548-ex2",
    "Queria a sobremesa.": "pt-t-558-ex1",
    "Então, queria a sobremesa.": "pt-t-558-ex2",
    "Temos o prazer de verificar disponibilidade.": "pt-p-538-ex1",
    "Prezado cliente, temos o prazer de verificar disponibilidade.": "pt-p-538-ex2",
    "Não consigo encontrar a mala.": "pt-b-549-ex1",
    "Hoje não consigo encontrar a mala.": "pt-b-549-ex2",
    "Queria a conta.": "pt-t-559-ex1",
    "Então, queria a conta.": "pt-t-559-ex2",
    "Temos o prazer de obter um reembolso.": "pt-p-539-ex1",
    "Prezado cliente, temos o prazer de obter um reembolso.": "pt-p-539-ex2",
    "Não consigo encontrar o cartão.": "pt-b-550-ex1",
    "Hoje não consigo encontrar o cartão.": "pt-b-550-ex2",
    "Queria uma garrafa de água.": "pt-t-560-ex1",
    "Então, queria uma garrafa de água.": "pt-t-560-ex2",
    "Temos o prazer de ter um orçamento.": "pt-p-540-ex1",
    "Prezado cliente, temos o prazer de ter um orçamento.": "pt-p-540-ex2",
    "Estou com fome.": "pt-b-551-ex1",
    "Hoje estou com fome.": "pt-b-551-ex2",
    "Queria o vinho da casa.": "pt-t-561-ex1",
    "Então, queria o vinho da casa.": "pt-t-561-ex2",
    "Temos o prazer de esclarecer um pedido.": "pt-p-541-ex1",
    "Prezado cliente, temos o prazer de esclarecer um pedido.": "pt-p-541-ex2",
    "Estou com sede.": "pt-b-552-ex1",
    "Hoje estou com sede.": "pt-b-552-ex2",
    "Queria um chope.": "pt-t-562-ex1",
    "Então, queria um chope.": "pt-t-562-ex2",
    "Temos o prazer de confirmar o pedido.": "pt-p-542-ex1",
    "Prezado cliente, temos o prazer de confirmar o pedido.": "pt-p-542-ex2",
    "Estou sono.": "pt-b-553-ex1",
    "Hoje estou sono.": "pt-b-553-ex2",
    "Queria um café.": "pt-t-563-ex1",
    "Então, queria um café.": "pt-t-563-ex2",
    "Temos o prazer de verificar o status do pedido.": "pt-p-543-ex1",
    "Prezado cliente, temos o prazer de verificar o status do pedido.": "pt-p-543-ex2",
    "Estou medo.": "pt-b-556-ex1",
    "Hoje estou medo.": "pt-b-556-ex2",
    "Queria um digestivo.": "pt-t-564-ex1",
    "Então, queria um digestivo.": "pt-t-564-ex2",
    "Temos o prazer de deixar uma mensagem.": "pt-p-544-ex1",
    "Prezado cliente, temos o prazer de deixar uma mensagem.": "pt-p-544-ex2",
    "Estou pressa.": "pt-b-557-ex1",
    "Hoje estou pressa.": "pt-b-557-ex2",
    "Queria uma mesa para quatro.": "pt-t-565-ex1",
    "Então, queria uma mesa para quatro.": "pt-t-565-ex2",
    "Temos o prazer de agendar uma entrevista.": "pt-p-545-ex1",
    "Prezado cliente, temos o prazer de agendar uma entrevista.": "pt-p-545-ex2",
    "Estou razão.": "pt-b-558-ex1",
    "Hoje estou razão.": "pt-b-558-ex2",
    "Queria uma mesa ao ar livre.": "pt-t-566-ex1",
    "Então, queria uma mesa ao ar livre.": "pt-t-566-ex2",
    "Temos o prazer de mudar a data.": "pt-p-546-ex1",
    "Prezado cliente, temos o prazer de mudar a data.": "pt-p-546-ex2",
    "Estou com necessidade.": "pt-b-559-ex1",
    "Hoje estou com necessidade.": "pt-b-559-ex2",
    "Queria uma mesa perto da janela.": "pt-t-567-ex1",
    "Então, queria uma mesa perto da janela.": "pt-t-567-ex2",
    "Temos o prazer de iniciar uma colaboração.": "pt-p-547-ex1",
    "Prezado cliente, temos o prazer de iniciar uma colaboração.": "pt-p-547-ex2",
    "Estou desejo.": "pt-b-560-ex1",
    "Hoje estou desejo.": "pt-b-560-ex2",
    "Queria o prato do dia.": "pt-t-568-ex1",
    "Então, queria o prato do dia.": "pt-t-568-ex2",
    "Temos o prazer de marcar uma consulta.": "pt-p-548-ex1",
    "Prezado cliente, temos o prazer de marcar uma consulta.": "pt-p-548-ex2",
    "Estou dor de cabeça.": "pt-b-561-ex1",
    "Hoje estou dor de cabeça.": "pt-b-561-ex2",
    "Queria uma porção generosa.": "pt-t-569-ex1",
    "Então, queria uma porção generosa.": "pt-t-569-ex2",
    "Temos o prazer de pagar o sinal.": "pt-p-549-ex1",
    "Prezado cliente, temos o prazer de pagar o sinal.": "pt-p-549-ex2",
    "Estou dor de garganta.": "pt-b-562-ex1",
    "Hoje estou dor de garganta.": "pt-b-562-ex2",
    "Queria um prato sem glúten.": "pt-t-570-ex1",
    "Então, queria um prato sem glúten.": "pt-t-570-ex2",
    "Temos o prazer de receber uma cotação.": "pt-p-550-ex1",
    "Prezado cliente, temos o prazer de receber uma cotação.": "pt-p-550-ex2",
    "Estou dor de estômago.": "pt-b-563-ex1",
    "Hoje estou dor de estômago.": "pt-b-563-ex2",
    "Queria um prato vegetariano.": "pt-t-571-ex1",
    "Então, queria um prato vegetariano.": "pt-t-571-ex2",
    "Tenho uma reunião às dez.": "pt-p-551-ex1",
    "Hoje tenho uma reunião às dez.": "pt-p-551-ex2",
    "Estou dor nas costas.": "pt-b-564-ex1",
    "Hoje estou dor nas costas.": "pt-b-564-ex2",
    "Queria uma pizza marguerita.": "pt-t-572-ex1",
    "Então, queria uma pizza marguerita.": "pt-t-572-ex2",
    "Tenho um compromisso às dez.": "pt-p-552-ex1",
    "Hoje tenho um compromisso às dez.": "pt-p-552-ex2",
    "Estou náusea.": "pt-b-565-ex1",
    "Hoje estou náusea.": "pt-b-565-ex2",
    "Queria macarrão do dia.": "pt-t-573-ex1",
    "Então, queria macarrão do dia.": "pt-t-573-ex2",
    "Tenho uma chamada às dez.": "pt-p-553-ex1",
    "Hoje tenho uma chamada às dez.": "pt-p-553-ex2",
    "Estou tosse.": "pt-b-566-ex1",
    "Hoje estou tosse.": "pt-b-566-ex2",
    "Queria uma salada mista.": "pt-t-574-ex1",
    "Então, queria uma salada mista.": "pt-t-574-ex2",
    "Tenho uma entrevista às dez.": "pt-p-554-ex1",
    "Hoje tenho uma entrevista às dez.": "pt-p-554-ex2",
    "Estou febre.": "pt-b-567-ex1",
    "Hoje estou febre.": "pt-b-567-ex2",
    "Queria o pão.": "pt-t-575-ex1",
    "Então, queria o pão.": "pt-t-575-ex2",
    "Tenho uma apresentação às dez.": "pt-p-555-ex1",
    "Hoje tenho uma apresentação às dez.": "pt-p-555-ex2",
    "Estou alergia.": "pt-b-568-ex1",
    "Hoje estou alergia.": "pt-b-568-ex2",
    "Queria azeite.": "pt-t-576-ex1",
    "Então, queria azeite.": "pt-t-576-ex2",
    "Tenho uma entrega às dez.": "pt-p-556-ex1",
    "Hoje tenho uma entrega às dez.": "pt-p-556-ex2",
    "Estou gripe.": "pt-b-569-ex1",
    "Hoje estou gripe.": "pt-b-569-ex2",
    "Queria o parmesão.": "pt-t-577-ex1",
    "Então, queria o parmesão.": "pt-t-577-ex2",
    "Tenho que preparar uma reunião.": "pt-p-557-ex1",
    "Hoje tenho que preparar uma reunião.": "pt-p-557-ex2",
    "Estou cansaço.": "pt-b-571-ex1",
    "Hoje estou cansaço.": "pt-b-571-ex2",
    "Queria a pimenta.": "pt-t-578-ex1",
    "Então, queria a pimenta.": "pt-t-578-ex2",
    "Tenho que preparar uma apresentação.": "pt-p-558-ex1",
    "Hoje tenho que preparar uma apresentação.": "pt-p-558-ex2",
    "Estou ansiedade.": "pt-b-572-ex1",
    "Hoje estou ansiedade.": "pt-b-572-ex2",
    "Queria o sal.": "pt-t-579-ex1",
    "Então, queria o sal.": "pt-t-579-ex2",
    "Tenho que preparar um relatório.": "pt-p-559-ex1",
    "Hoje tenho que preparar um relatório.": "pt-p-559-ex2",
    "Estou estresse.": "pt-b-573-ex1",
    "Hoje estou estresse.": "pt-b-573-ex2",
    "Queria um jarro de água.": "pt-t-580-ex1",
    "Então, queria um jarro de água.": "pt-t-580-ex2",
    "Tenho que preparar um projeto.": "pt-p-560-ex1",
    "Hoje tenho que preparar um projeto.": "pt-p-560-ex2",
    "Estou paciência.": "pt-b-574-ex1",
    "Hoje estou paciência.": "pt-b-574-ex2",
    "Posso ter o cardápio?": "pt-t-582-ex1",
    "Desculpe, posso ter o cardápio?": "pt-t-582-ex2",
    "Tenho que preparar uma proposta.": "pt-p-561-ex1",
    "Hoje tenho que preparar uma proposta.": "pt-p-561-ex2",
    "Estou sorte.": "pt-b-575-ex1",
    "Hoje estou sorte.": "pt-b-575-ex2",
    "Posso ter o cardápio do dia?": "pt-t-583-ex1",
    "Desculpe, posso ter o cardápio do dia?": "pt-t-583-ex2",
    "Tenho que preparar um orçamento.": "pt-p-562-ex1",
    "Hoje tenho que preparar um orçamento.": "pt-p-562-ex2",
    "Estou azar.": "pt-b-576-ex1",
    "Hoje estou azar.": "pt-b-576-ex2",
    "O queijo vegano é bom?": "svy-restaurante2-102",
    "Tem leite de amêndoa para o café?": "svy-restaurante2-103",
    "O café pode ser sem açúcar?": "svy-restaurante2-104",
    "Tem adoçante?": "svy-restaurante2-105",
    "Posso pedir sem açúcar?": "svy-restaurante2-106",
    "O suco é natural ou de pó?": "svy-restaurante2-107",
    "O suco é feito na hora?": "svy-restaurante2-108",
    "Tem suco sem açúcar?": "svy-restaurante2-109",
    "O laranja é doce?": "svy-restaurante2-110",
    "Tem água mineral com ou sem gás?": "svy-restaurante2-111",
    "A água é da marca?": "svy-restaurante2-112",
    "Tem água de coco no copo?": "svy-restaurante2-113",
    "O gelo é filtrado?": "svy-restaurante2-114",
    "Tem chá quente?": "svy-restaurante2-115",
    "Tem café coado na hora?": "svy-restaurante2-116",
    "O café é coado ou de máquina?": "svy-restaurante2-117",
    "Tem expresso duplo?": "svy-restaurante2-118",
    "Tem descafeinado à noite?": "svy-restaurante2-119",
    "O leite é integral ou desnatado?": "svy-restaurante2-120",
    "Tem cappuccino com canela?": "svy-restaurante2-121",
    "Tem chocolate quente?": "svy-restaurante2-122",
    "O chocolate quente é denso?": "svy-restaurante2-123",
    "Tem bebida gelada de café?": "svy-restaurante2-124",
    "Tem matcha?": "svy-restaurante2-125",
    "Tem kombucha da casa?": "svy-restaurante2-126",
    "Tem drink sem álcool?": "svy-restaurante2-127",
    "Qual drink vocês recomendam?": "svy-restaurante2-128",
    "O drink vem no copo grande?": "svy-restaurante2-129",
    "Tem drink típico brasileiro?": "svy-restaurante2-130",
    "A caipirinha vem com açúcar ou mel?": "svy-restaurante2-131",
    "Pode fazer sem açúcar?": "svy-restaurante2-132",
    "Tem caipirinha de sake?": "svy-restaurante2-133",
    "Tem caipirinha de saquê?": "svy-restaurante2-134",
    "Tem cachaça artesanal?": "svy-restaurante2-135",
    "A cachaça é de qual estado?": "svy-restaurante2-136",
    "Tem cerveja long neck?": "svy-restaurante2-137",
    "Tem cerveja sem álcool?": "svy-restaurante2-138",
    "Tem energético no bar?": "svy-restaurante2-139",
    "O drink tem energético incluso?": "svy-restaurante2-140",
    "Tem gelo no drink suficiente?": "svy-restaurante2-141",
    "O copo está trincado.": "svy-restaurante2-142",
    "O copo veio sujo.": "svy-restaurante2-143",
    "O talher está faltando.": "svy-restaurante2-144",
    "Faltou o guardanapo.": "svy-restaurante2-145",
    "Pode trocar o guardanapo?": "svy-restaurante2-146",
    "O guardanapo é de papel ou pano?": "svy-restaurante2-147",
    "Tem palito de dente?": "svy-restaurante2-148",
    "Tem creme dental no banheiro?": "svy-restaurante2-149",
    "O banheiro está limpo?": "svy-restaurante2-150",
    "O banheiro está sem papel.": "svy-restaurante2-151",
    "O banheiro está molhado.": "svy-restaurante2-152",
    "O descarga não funciona.": "svy-restaurante2-153",
    "A pia está entupida.": "svy-restaurante2-154",
    "O sabonete acabou.": "svy-restaurante2-155",
    "O espelho está embaçado.": "svy-restaurante2-156",
    "Tem secador de mãos?": "svy-restaurante2-157",
    "O secador não funciona.": "svy-restaurante2-158",
    "O puxador da porta está solto.": "svy-restaurante2-159",
    "Tem banco no banheiro?": "svy-restaurante2-160",
    "O banheiro é acessível?": "svy-restaurante2-161",
    "O corrimão está no banheiro?": "svy-restaurante2-162",
    "Tem trocador no banheiro masculino?": "svy-restaurante2-163",
    "Estou coragem.": "pt-b-577-ex1",
    "Hoje estou coragem.": "pt-b-577-ex2",
    "Posso ter um aperitivo?": "pt-t-584-ex1",
    "Desculpe, posso ter um aperitivo?": "pt-t-584-ex2",
    "Tenho que preparar uma estratégia.": "pt-p-563-ex1",
    "Hoje tenho que preparar uma estratégia.": "pt-p-563-ex2",
    "Estou tempo.": "pt-b-578-ex1",
    "Hoje estou tempo.": "pt-b-578-ex2",
    "Posso ter o primeiro prato?": "pt-t-585-ex1",
    "Desculpe, posso ter o primeiro prato?": "pt-t-585-ex2",
    "Mandei um e-mail para ela.": "pt-p-564-ex1",
    "Ontem mandei um e-mail para ela.": "pt-p-564-ex2",
    "Estou trabalho.": "pt-b-579-ex1",
    "Hoje estou trabalho.": "pt-b-579-ex2",
    "Posso ter o prato principal?": "pt-t-586-ex1",
    "Desculpe, posso ter o prato principal?": "pt-t-586-ex2",
    "Mandei uma fatura para ela.": "pt-p-565-ex1",
    "Ontem mandei uma fatura para ela.": "pt-p-565-ex2",
    "Estou dinheiro.": "pt-b-580-ex1",
    "Hoje estou dinheiro.": "pt-b-580-ex2",
    "Posso ter o acompanhamento?": "pt-t-587-ex1",
    "Desculpe, posso ter o acompanhamento?": "pt-t-587-ex2",
    "Mandei um contrato para ela.": "pt-p-566-ex1",
    "Ontem mandei um contrato para ela.": "pt-p-566-ex2",
    "Não estou com fome.": "pt-b-581-ex1",
    "Hoje não estou com fome.": "pt-b-581-ex2",
    "Posso ter a sobremesa?": "pt-t-588-ex1",
    "Desculpe, posso ter a sobremesa?": "pt-t-588-ex2",
    "Mandei um orçamento para ela.": "pt-p-567-ex1",
    "Ontem mandei um orçamento para ela.": "pt-p-567-ex2",
    "Não estou com sede.": "pt-b-582-ex1",
    "Hoje não estou com sede.": "pt-b-582-ex2",
    "Posso ter a conta?": "pt-t-589-ex1",
    "Desculpe, posso ter a conta?": "pt-t-589-ex2",
    "Mandei um anexo para ela.": "pt-p-568-ex1",
    "Ontem mandei um anexo para ela.": "pt-p-568-ex2",
    "Não estou sono.": "pt-b-583-ex1",
    "Hoje não estou sono.": "pt-b-583-ex2",
    "Posso ter uma garrafa de água?": "pt-t-590-ex1",
    "Desculpe, posso ter uma garrafa de água?": "pt-t-590-ex2",
    "Mandei uma mensagem para ela.": "pt-p-569-ex1",
    "Ontem mandei uma mensagem para ela.": "pt-p-569-ex2",
    "Não estou frio.": "pt-b-584-ex1",
    "Hoje não estou frio.": "pt-b-584-ex2",
    "Posso ter o vinho da casa?": "pt-t-591-ex1",
    "Desculpe, posso ter o vinho da casa?": "pt-t-591-ex2",
    "Mandei uma proposta para ela.": "pt-p-570-ex1",
    "Ontem mandei uma proposta para ela.": "pt-p-570-ex2",
    "Não estou quente.": "pt-b-585-ex1",
    "Hoje não estou quente.": "pt-b-585-ex2",
    "Posso ter um chope?": "pt-t-592-ex1",
    "Desculpe, posso ter um chope?": "pt-t-592-ex2",
    "Recebemos um e-mail.": "pt-p-571-ex1",
    "Hoje recebemos um e-mail.": "pt-p-571-ex2",
    "Não estou medo.": "pt-b-586-ex1",
    "Hoje não estou medo.": "pt-b-586-ex2",
    "Posso ter um café?": "pt-t-593-ex1",
    "Desculpe, posso ter um café?": "pt-t-593-ex2",
    "Recebemos uma ordem.": "pt-p-572-ex1",
    "Hoje recebemos uma ordem.": "pt-p-572-ex2",
    "Não estou pressa.": "pt-b-587-ex1",
    "Hoje não estou pressa.": "pt-b-587-ex2",
    "Posso ter um digestivo?": "pt-t-594-ex1",
    "Desculpe, posso ter um digestivo?": "pt-t-594-ex2",
    "Recebemos um pagamento.": "pt-p-573-ex1",
    "Hoje recebemos um pagamento.": "pt-p-573-ex2",
    "Não estou razão.": "pt-b-588-ex1",
    "Hoje não estou razão.": "pt-b-588-ex2",
    "Posso ter o prato do dia?": "pt-t-598-ex1",
    "Desculpe, posso ter o prato do dia?": "pt-t-598-ex2",
    "Recebemos um pedido.": "pt-p-574-ex1",
    "Hoje recebemos um pedido.": "pt-p-574-ex2",
    "Não estou com necessidade.": "pt-b-589-ex1",
    "Hoje não estou com necessidade.": "pt-b-589-ex2",
    "Posso ter uma porção generosa?": "pt-t-599-ex1",
    "Desculpe, posso ter uma porção generosa?": "pt-t-599-ex2",
    "Recebemos um contrato.": "pt-p-575-ex1",
    "Hoje recebemos um contrato.": "pt-p-575-ex2",
    "Não estou desejo.": "pt-b-590-ex1",
    "Hoje não estou desejo.": "pt-b-590-ex2",
    "Posso ter um prato sem glúten?": "pt-t-600-ex1",
    "Desculpe, posso ter um prato sem glúten?": "pt-t-600-ex2",
    "Recebemos uma fatura.": "pt-p-576-ex1",
    "Hoje recebemos uma fatura.": "pt-p-576-ex2",
    "Não estou dor de cabeça.": "pt-b-591-ex1",
    "Hoje não estou dor de cabeça.": "pt-b-591-ex2",
    "Posso ter um prato vegetariano?": "pt-t-601-ex1",
    "Desculpe, posso ter um prato vegetariano?": "pt-t-601-ex2",
    "Recebemos um anexo.": "pt-p-577-ex1",
    "Hoje recebemos um anexo.": "pt-p-577-ex2",
    "Não estou dor de garganta.": "pt-b-592-ex1",
    "Hoje não estou dor de garganta.": "pt-b-592-ex2",
    "Posso ter uma pizza marguerita?": "pt-t-602-ex1",
    "Desculpe, posso ter uma pizza marguerita?": "pt-t-602-ex2",
    "Estou preparando uma reunião.": "pt-p-578-ex1",
    "Agora estou preparando uma reunião.": "pt-p-578-ex2",
    "Não estou dor de estômago.": "pt-b-593-ex1",
    "Hoje não estou dor de estômago.": "pt-b-593-ex2",
    "Posso ter macarrão do dia?": "pt-t-603-ex1",
    "Desculpe, posso ter macarrão do dia?": "pt-t-603-ex2",
    "Estou preparando uma apresentação.": "pt-p-579-ex1",
    "Agora estou preparando uma apresentação.": "pt-p-579-ex2",
    "Não estou dor nas costas.": "pt-b-594-ex1",
    "Hoje não estou dor nas costas.": "pt-b-594-ex2",
    "Posso ter uma salada mista?": "pt-t-604-ex1",
    "Desculpe, posso ter uma salada mista?": "pt-t-604-ex2",
    "Estou preparando um relatório.": "pt-p-580-ex1",
    "Agora estou preparando um relatório.": "pt-p-580-ex2",
    "Não estou náusea.": "pt-b-595-ex1",
    "Hoje não estou náusea.": "pt-b-595-ex2",
    "Posso ter o pão?": "pt-t-605-ex1",
    "Desculpe, posso ter o pão?": "pt-t-605-ex2",
    "Estou preparando um projeto.": "pt-p-581-ex1",
    "Agora estou preparando um projeto.": "pt-p-581-ex2",
    "Não estou tosse.": "pt-b-596-ex1",
    "Hoje não estou tosse.": "pt-b-596-ex2",
    "Posso ter o parmesão?": "pt-t-607-ex1",
    "Desculpe, posso ter o parmesão?": "pt-t-607-ex2",
    "Estou preparando uma proposta.": "pt-p-582-ex1",
    "Agora estou preparando uma proposta.": "pt-p-582-ex2",
    "Não estou febre.": "pt-b-597-ex1",
    "Hoje não estou febre.": "pt-b-597-ex2",
    "Posso ter a pimenta?": "pt-t-608-ex1",
    "Desculpe, posso ter a pimenta?": "pt-t-608-ex2",
    "Estou preparando um orçamento.": "pt-p-583-ex1",
    "Agora estou preparando um orçamento.": "pt-p-583-ex2",
    "Não estou alergia.": "pt-b-598-ex1",
    "Hoje não estou alergia.": "pt-b-598-ex2",
    "Posso ter o sal?": "pt-t-609-ex1",
    "Desculpe, posso ter o sal?": "pt-t-609-ex2",
    "Estou preparando uma estratégia.": "pt-p-584-ex1",
    "Agora estou preparando uma estratégia.": "pt-p-584-ex2",
    "Não estou gripe.": "pt-b-599-ex1",
    "Hoje não estou gripe.": "pt-b-599-ex2",
    "Posso ter um jarro de água?": "pt-t-610-ex1",
    "Desculpe, posso ter um jarro de água?": "pt-t-610-ex2",
    "Eu li um e-mail.": "pt-p-585-ex1",
    "Ontem eu li um e-mail.": "pt-p-585-ex2",
    "Não estou cansaço.": "pt-b-601-ex1",
    "Hoje não estou cansaço.": "pt-b-601-ex2",
    "O banheiro fica à direita.": "pt-t-611-ex1",
    "Desculpe, o banheiro fica à direita.": "pt-t-611-ex2",
    "Eu li um relatório.": "pt-p-586-ex1",
    "Ontem eu li um relatório.": "pt-p-586-ex2",
    "Não estou ansiedade.": "pt-b-602-ex1",
    "Hoje não estou ansiedade.": "pt-b-602-ex2",
    "O banheiro fica à esquerda.": "pt-t-612-ex1",
    "Desculpe, o banheiro fica à esquerda.": "pt-t-612-ex2",
    "Eu li um contrato.": "pt-p-587-ex1",
    "Ontem eu li um contrato.": "pt-p-587-ex2",
    "Não estou estresse.": "pt-b-603-ex1",
    "Hoje não estou estresse.": "pt-b-603-ex2",
    "O banheiro fica sempre direto.": "pt-t-613-ex1",
    "Desculpe, o banheiro fica sempre direto.": "pt-t-613-ex2",
    "Eu li uma proposta.": "pt-p-588-ex1",
    "Ontem eu li uma proposta.": "pt-p-588-ex2",
    "Não estou paciência.": "pt-b-604-ex1",
    "Hoje não estou paciência.": "pt-b-604-ex2",
    "O banheiro fica na frente.": "pt-t-614-ex1",
    "Desculpe, o banheiro fica na frente.": "pt-t-614-ex2",
    "Eu li uma mensagem.": "pt-p-589-ex1",
    "Ontem eu li uma mensagem.": "pt-p-589-ex2",
    "Não estou sorte.": "pt-b-605-ex1",
    "Hoje não estou sorte.": "pt-b-605-ex2",
    "O banheiro fica aqui.": "pt-t-615-ex1",
    "Desculpe, o banheiro fica aqui.": "pt-t-615-ex2",
    "Eu li um pedido.": "pt-p-590-ex1",
    "Ontem eu li um pedido.": "pt-p-590-ex2",
    "Não estou azar.": "pt-b-606-ex1",
    "Hoje não estou azar.": "pt-b-606-ex2",
    "O banheiro fica lá.": "pt-t-616-ex1",
    "Desculpe, o banheiro fica lá.": "pt-t-616-ex2",
    "Estou esperando um pagamento.": "pt-p-591-ex1",
    "Claro, estou esperando um pagamento.": "pt-p-591-ex2",
    "Não estou coragem.": "pt-b-607-ex1",
    "Hoje não estou coragem.": "pt-b-607-ex2",
    "O banheiro fica perto.": "pt-t-617-ex1",
    "Desculpe, o banheiro fica perto.": "pt-t-617-ex2",
    "Estou esperando uma entrega.": "pt-p-592-ex1",
    "Claro, estou esperando uma entrega.": "pt-p-592-ex2",
    "Não estou tempo.": "pt-b-608-ex1",
    "Hoje não estou tempo.": "pt-b-608-ex2",
    "O banheiro fica longe.": "pt-t-618-ex1",
    "Desculpe, o banheiro fica longe.": "pt-t-618-ex2",
    "Estou esperando um orçamento.": "pt-p-593-ex1",
    "Claro, estou esperando um orçamento.": "pt-p-593-ex2",
    "Não estou trabalho.": "pt-b-609-ex1",
    "Hoje não estou trabalho.": "pt-b-609-ex2",
    "O banheiro fica na esquina.": "pt-t-619-ex1",
    "Desculpe, o banheiro fica na esquina.": "pt-t-619-ex2",
    "Estou esperando uma ordem.": "pt-p-594-ex1",
    "Claro, estou esperando uma ordem.": "pt-p-594-ex2",
    "Não estou dinheiro.": "pt-b-610-ex1",
    "Hoje não estou dinheiro.": "pt-b-610-ex2",
    "O banheiro fica no semáforo.": "pt-t-620-ex1",
    "Desculpe, o banheiro fica no semáforo.": "pt-t-620-ex2",
    "Estou esperando um contrato.": "pt-p-595-ex1",
    "Claro, estou esperando um contrato.": "pt-p-595-ex2",
    "Eu tenho dois anos.": "pt-b-611-ex1",
    "Hoje eu tenho dois anos.": "pt-b-611-ex2",
    "O banheiro fica na rotunda.": "pt-t-621-ex1",
    "Desculpe, o banheiro fica na rotunda.": "pt-t-621-ex2",
    "Marquei uma reunião para segunda-feira.": "pt-p-596-ex1",
    "Bem, marquei uma reunião para segunda-feira.": "pt-p-596-ex2",
    "Eu tenho três anos.": "pt-b-612-ex1",
    "Hoje eu tenho três anos.": "pt-b-612-ex2",
    "O banheiro fica depois da ponte.": "pt-t-622-ex1",
    "Desculpe, o banheiro fica depois da ponte.": "pt-t-622-ex2",
    "Marquei um compromisso para segunda-feira.": "pt-p-597-ex1",
    "Bem, marquei um compromisso para segunda-feira.": "pt-p-597-ex2",
    "Eu tenho quatro anos.": "pt-b-613-ex1",
    "Hoje eu tenho quatro anos.": "pt-b-613-ex2",
    "O banheiro fica antes da praça.": "pt-t-623-ex1",
    "Desculpe, o banheiro fica antes da praça.": "pt-t-623-ex2",
    "Marquei uma entrevista para segunda-feira.": "pt-p-598-ex1",
    "Bem, marquei uma entrevista para segunda-feira.": "pt-p-598-ex2",
    "Eu tenho cinco anos.": "pt-b-614-ex1",
    "Hoje eu tenho cinco anos.": "pt-b-614-ex2",
    "O banheiro fica no final.": "pt-t-624-ex1",
    "Desculpe, o banheiro fica no final.": "pt-t-624-ex2",
    "Marquei uma entrega para segunda-feira.": "pt-p-599-ex1",
    "Bem, marquei uma entrega para segunda-feira.": "pt-p-599-ex2",
    "Eu tenho você é anos.": "pt-b-615-ex1",
    "Hoje eu tenho você é anos.": "pt-b-615-ex2",
    "O banheiro fica a poucos passos de distância.": "pt-t-625-ex1",
    "Desculpe, o banheiro fica a poucos passos de distância.": "pt-t-625-ex2",
    "Marquei uma chamada para segunda-feira.": "pt-p-600-ex1",
    "Bem, marquei uma chamada para segunda-feira.": "pt-p-600-ex2",
    "Eu tenho seis anos.": "pt-b-616-ex1",
    "Hoje eu tenho seis anos.": "pt-b-616-ex2",
    "O banheiro fica do outro lado.": "pt-t-626-ex1",
    "Desculpe, o banheiro fica do outro lado.": "pt-t-626-ex2",
    "Podemos agendar uma reunião?": "pt-p-601-ex1",
    "Bom dia, podemos agendar uma reunião?": "pt-p-601-ex2",
    "Eu tenho oito anos.": "pt-b-617-ex1",
    "Hoje eu tenho oito anos.": "pt-b-617-ex2",
    "O banheiro fica em direção ao centro.": "pt-t-627-ex1",
    "Desculpe, o banheiro fica em direção ao centro.": "pt-t-627-ex2",
    "Podemos agendar um compromisso?": "pt-p-602-ex1",
    "Bom dia, podemos agendar um compromisso?": "pt-p-602-ex2",
    "Eu tenho nove anos.": "pt-b-618-ex1",
    "Hoje eu tenho nove anos.": "pt-b-618-ex2",
    "O banheiro fica fora da cidade.": "pt-t-628-ex1",
    "Desculpe, o banheiro fica fora da cidade.": "pt-t-628-ex2",
    "Amanhã podemos agendar uma entrevista?": "pt-p-603-ex1",
    "Hoje à noite podemos agendar uma entrevista?": "pt-p-603-ex2",
    "Eu tenho dez anos.": "pt-b-619-ex1",
    "Hoje eu tenho dez anos.": "pt-b-619-ex2",
    "O banheiro fica cinquenta metros de distância.": "pt-t-629-ex1",
    "Desculpe, o banheiro fica cinquenta metros de distância.": "pt-t-629-ex2",
    "Podemos agendar uma chamada?": "pt-p-604-ex1",
    "Bom dia, podemos agendar uma chamada?": "pt-p-604-ex2",
    "Eu tenho onze anos.": "pt-b-620-ex1",
    "Hoje eu tenho onze anos.": "pt-b-620-ex2",
    "O banheiro fica a dois minutos a pé.": "pt-t-630-ex1",
    "Desculpe, o banheiro fica a dois minutos a pé.": "pt-t-630-ex2",
    "Vou confirmar uma reunião para você.": "pt-p-605-ex1",
    "Bem, vou confirmar uma reunião para você.": "pt-p-605-ex2",
    "Eu tenho doze anos.": "pt-b-621-ex1",
    "Hoje eu tenho doze anos.": "pt-b-621-ex2",
    "O banheiro fica ao lado dele.": "pt-t-631-ex1",
    "Desculpe, o banheiro fica ao lado dele.": "pt-t-631-ex2",
    "Vou confirmar um compromisso para você.": "pt-p-606-ex1",
    "Bem, vou confirmar um compromisso para você.": "pt-p-606-ex2",
    "Eu tenho treze anos.": "pt-b-622-ex1",
    "Hoje eu tenho treze anos.": "pt-b-622-ex2",
    "O banheiro fica ao lado.": "pt-t-632-ex1",
    "Desculpe, o banheiro fica ao lado.": "pt-t-632-ex2",
    "Vou confirmar uma ordem para você.": "pt-p-607-ex1",
    "Bem, vou confirmar uma ordem para você.": "pt-p-607-ex2",
    "Eu tenho quatorze anos.": "pt-b-623-ex1",
    "Hoje eu tenho quatorze anos.": "pt-b-623-ex2",
    "O banheiro fica atrás.": "pt-t-633-ex1",
    "Desculpe, o banheiro fica atrás.": "pt-t-633-ex2",
    "Vou confirmar uma entrega para você.": "pt-p-608-ex1",
    "Bem, vou confirmar uma entrega para você.": "pt-p-608-ex2",
    "Eu tenho quinze anos.": "pt-b-624-ex1",
    "Hoje eu tenho quinze anos.": "pt-b-624-ex2",
    "O banheiro fica no centro.": "pt-t-634-ex1",
    "Desculpe, o banheiro fica no centro.": "pt-t-634-ex2",
    "Vou confirmar um pagamento para você.": "pt-p-609-ex1",
    "Bem, vou confirmar um pagamento para você.": "pt-p-609-ex2",
    "Eu tenho dezesseis anos.": "pt-b-625-ex1",
    "Hoje eu tenho dezesseis anos.": "pt-b-625-ex2",
    "O banheiro fica na periferia.": "pt-t-635-ex1",
    "Desculpe, o banheiro fica na periferia.": "pt-t-635-ex2",
    "Vou confirmar um orçamento para você.": "pt-p-610-ex1",
    "Bem, vou confirmar um orçamento para você.": "pt-p-610-ex2",
    "Eu tenho dezessete anos.": "pt-b-626-ex1",
    "Hoje eu tenho dezessete anos.": "pt-b-626-ex2",
    "O banheiro fica morro acima.": "pt-t-636-ex1",
    "Desculpe, o banheiro fica morro acima.": "pt-t-636-ex2",
    "Vou confirmar um contrato para você.": "pt-p-611-ex1",
    "Bem, vou confirmar um contrato para você.": "pt-p-611-ex2",
    "Eu tenho dezoito anos.": "pt-b-627-ex1",
    "Hoje eu tenho dezoito anos.": "pt-b-627-ex2",
    "O banheiro fica subindo.": "pt-t-637-ex1",
    "Desculpe, o banheiro fica subindo.": "pt-t-637-ex2",
    "Vou confirmar um pedido para você.": "pt-p-612-ex1",
    "Bem, vou confirmar um pedido para você.": "pt-p-612-ex2",
    "Eu tenho dezenove anos.": "pt-b-628-ex1",
    "Hoje eu tenho dezenove anos.": "pt-b-628-ex2",
    "O banheiro fica descendo.": "pt-t-638-ex1",
    "Desculpe, o banheiro fica descendo.": "pt-t-638-ex2",
    "Entro em contato com você para confirmar o compromisso.": "pt-p-613-ex1",
    "Prezado cliente, entro em contato com você para confirmar o compromisso.": "pt-p-613-ex2",
    "Eu tenho vinte anos.": "pt-b-629-ex1",
    "Hoje eu tenho vinte anos.": "pt-b-629-ex2",
    "O banheiro fica lá embaixo.": "pt-t-639-ex1",
    "Desculpe, o banheiro fica lá embaixo.": "pt-t-639-ex2",
    "Entro em contato com você para pedir um orçamento.": "pt-p-614-ex1",
    "Prezado cliente, entro em contato com você para pedir um orçamento.": "pt-p-614-ex2",
    "Eu tenho vinte e um anos.": "pt-b-630-ex1",
    "Hoje eu tenho vinte e um anos.": "pt-b-630-ex2",
    "O banheiro fica nas proximidades.": "pt-t-640-ex1",
    "Desculpe, o banheiro fica nas proximidades.": "pt-t-640-ex2",
    "Entro em contato com você para organizar uma reunião.": "pt-p-615-ex1",
    "Prezado cliente, entro em contato com você para organizar uma reunião.": "pt-p-615-ex2",
    "Eu tenho vinte e dois anos.": "pt-b-631-ex1",
    "Hoje eu tenho vinte e dois anos.": "pt-b-631-ex2",
    "Eu tenho que ir à direita.": "pt-t-641-ex1",
    "Desculpe, eu tenho que ir à direita.": "pt-t-641-ex2",
    "Entro em contato com você para agradecer pela disponibilidade.": "pt-p-616-ex1",
    "Prezado cliente, entro em contato com você para agradecer pela disponibilidade.": "pt-p-616-ex2",
    "Eu tenho vinte e cinco anos.": "pt-b-632-ex1",
    "Hoje eu tenho vinte e cinco anos.": "pt-b-632-ex2",
    "Eu tenho que ir à esquerda.": "pt-t-642-ex1",
    "Desculpe, eu tenho que ir à esquerda.": "pt-t-642-ex2",
    "Entro em contato com você para enviar a fatura.": "pt-p-617-ex1",
    "Prezado cliente, entro em contato com você para enviar a fatura.": "pt-p-617-ex2",
    "Eu tenho trinta anos.": "pt-b-633-ex1",
    "Hoje eu tenho trinta anos.": "pt-b-633-ex2",
    "Eu tenho que ir sempre direto.": "pt-t-643-ex1",
    "Desculpe, eu tenho que ir sempre direto.": "pt-t-643-ex2",
    "Entro em contato com você para verificar preços.": "pt-p-618-ex1",
    "Prezado cliente, entro em contato com você para verificar preços.": "pt-p-618-ex2",
    "Eu tenho trinta e cinco anos.": "pt-b-634-ex1",
    "Hoje eu tenho trinta e cinco anos.": "pt-b-634-ex2",
    "Eu tenho que ir na frente.": "pt-t-644-ex1",
    "Desculpe, eu tenho que ir na frente.": "pt-t-644-ex2",
    "Entro em contato com você para reservar uma mesa.": "pt-p-619-ex1",
    "Prezado cliente, entro em contato com você para reservar uma mesa.": "pt-p-619-ex2",
    "Eu tenho quarenta anos.": "pt-b-635-ex1",
    "Hoje eu tenho quarenta anos.": "pt-b-635-ex2",
    "Eu tenho que ir aqui.": "pt-t-645-ex1",
    "Desculpe, eu tenho que ir aqui.": "pt-t-645-ex2",
    "Entro em contato com você para modificar sua reserva.": "pt-p-620-ex1",
    "Prezado cliente, entro em contato com você para modificar sua reserva.": "pt-p-620-ex2",
    "Eu tenho cinquenta anos.": "pt-b-636-ex1",
    "Hoje eu tenho cinquenta anos.": "pt-b-636-ex2",
    "Eu tenho que ir lá.": "pt-t-646-ex1",
    "Desculpe, eu tenho que ir lá.": "pt-t-646-ex2",
    "Entro em contato com você para solicitar um reembolso.": "pt-p-621-ex1",
    "Prezado cliente, entro em contato com você para solicitar um reembolso.": "pt-p-621-ex2",
    "Eu tenho sessenta anos.": "pt-b-637-ex1",
    "Hoje eu tenho sessenta anos.": "pt-b-637-ex2",
    "Eu tenho que ir perto.": "pt-t-647-ex1",
    "Desculpe, eu tenho que ir perto.": "pt-t-647-ex2",
    "Entro em contato com você para enviar uma proposta.": "pt-p-622-ex1",
    "Prezado cliente, entro em contato com você para enviar uma proposta.": "pt-p-622-ex2",
    "Eu tenho setenta anos.": "pt-b-638-ex1",
    "Hoje eu tenho setenta anos.": "pt-b-638-ex2",
    "Eu tenho que ir longe.": "pt-t-648-ex1",
    "Desculpe, eu tenho que ir longe.": "pt-t-648-ex2",
    "Entro em contato com você para discutir o contrato.": "pt-p-623-ex1",
    "Prezado cliente, entro em contato com você para discutir o contrato.": "pt-p-623-ex2",
    "Eu tenho oitenta anos.": "pt-b-639-ex1",
    "Hoje eu tenho oitenta anos.": "pt-b-639-ex2",
    "Eu tenho que ir na esquina.": "pt-t-649-ex1",
    "Desculpe, eu tenho que ir na esquina.": "pt-t-649-ex2",
    "Entro em contato com você para confirmar entrega.": "pt-p-624-ex1",
    "Prezado cliente, entro em contato com você para confirmar entrega.": "pt-p-624-ex2",
    "Eu tenho cem anos.": "pt-b-640-ex1",
    "Hoje eu tenho cem anos.": "pt-b-640-ex2",
    "Eu tenho que ir no semáforo.": "pt-t-650-ex1",
    "Desculpe, eu tenho que ir no semáforo.": "pt-t-650-ex2",
    "Entro em contato com você para cancelar o pedido.": "pt-p-625-ex1",
    "Prezado cliente, entro em contato com você para cancelar o pedido.": "pt-p-625-ex2",
    "Eu gostaria de um chá, por favor.": "pt-b-642-ex1",
    "Desculpe, eu gostaria de um chá, por favor.": "pt-b-642-ex2",
    "Eu tenho que ir na rotunda.": "pt-t-651-ex1",
    "Desculpe, eu tenho que ir na rotunda.": "pt-t-651-ex2",
    "Entro em contato com você para mudar o prazo.": "pt-p-626-ex1",
    "Prezado cliente, entro em contato com você para mudar o prazo.": "pt-p-626-ex2",
    "Eu gostaria de um copo de água, por favor.": "pt-b-644-ex1",
    "Desculpe, eu gostaria de um copo de água, por favor.": "pt-b-644-ex2",
    "Eu tenho que ir depois da ponte.": "pt-t-652-ex1",
    "Desculpe, eu tenho que ir depois da ponte.": "pt-t-652-ex2",
    "Entro em contato com você para anexar os documentos.": "pt-p-627-ex1",
    "Prezado cliente, entro em contato com você para anexar os documentos.": "pt-p-627-ex2",
    "Eu gostaria de uma cerveja, por favor.": "pt-b-645-ex1",
    "Desculpe, eu gostaria de uma cerveja, por favor.": "pt-b-645-ex2",
    "Eu tenho que ir antes da praça.": "pt-t-653-ex1",
    "Desculpe, eu tenho que ir antes da praça.": "pt-t-653-ex2",
    "Entro em contato com você para marcar uma reunião.": "pt-p-628-ex1",
    "Prezado cliente, entro em contato com você para marcar uma reunião.": "pt-p-628-ex2",
    "Eu gostaria de um suco de laranja, por favor.": "pt-b-646-ex1",
    "Desculpe, eu gostaria de um suco de laranja, por favor.": "pt-b-646-ex2",
    "Eu tenho que ir no final.": "pt-t-654-ex1",
    "Desculpe, eu tenho que ir no final.": "pt-t-654-ex2",
    "Entro em contato com você para organizar a viagem.": "pt-p-629-ex1",
    "Prezado cliente, entro em contato com você para organizar a viagem.": "pt-p-629-ex2",
    "Eu gostaria de um copo de vinho, por favor.": "pt-b-648-ex1",
    "Desculpe, eu gostaria de um copo de vinho, por favor.": "pt-b-648-ex2",
    "Eu tenho que ir a poucos passos de distância.": "pt-t-655-ex1",
    "Desculpe, eu tenho que ir a poucos passos de distância.": "pt-t-655-ex2",
    "Entro em contato com você para verificar disponibilidade.": "pt-p-630-ex1",
    "Prezado cliente, entro em contato com você para verificar disponibilidade.": "pt-p-630-ex2",
    "Eu gostaria de uma limonada, por favor.": "pt-b-649-ex1",
    "Desculpe, eu gostaria de uma limonada, por favor.": "pt-b-649-ex2",
    "Eu tenho que ir do outro lado.": "pt-t-656-ex1",
    "Desculpe, eu tenho que ir do outro lado.": "pt-t-656-ex2",
    "Entro em contato com você para obter um reembolso.": "pt-p-631-ex1",
    "Prezado cliente, entro em contato com você para obter um reembolso.": "pt-p-631-ex2",
    "Eu gostaria de uma laranjada, por favor.": "pt-b-650-ex1",
    "Desculpe, eu gostaria de uma laranjada, por favor.": "pt-b-650-ex2",
    "Eu tenho que ir em direção ao centro.": "pt-t-657-ex1",
    "Desculpe, eu tenho que ir em direção ao centro.": "pt-t-657-ex2",
    "Entro em contato com você para ter um orçamento.": "pt-p-632-ex1",
    "Prezado cliente, entro em contato com você para ter um orçamento.": "pt-p-632-ex2",
    "Eu gostaria de uma água com gás, por favor.": "pt-b-651-ex1",
    "Desculpe, eu gostaria de uma água com gás, por favor.": "pt-b-651-ex2",
    "Eu tenho que ir fora da cidade.": "pt-t-658-ex1",
    "Desculpe, eu tenho que ir fora da cidade.": "pt-t-658-ex2",
    "Entro em contato com você para esclarecer um pedido.": "pt-p-633-ex1",
    "Prezado cliente, entro em contato com você para esclarecer um pedido.": "pt-p-633-ex2",
    "Eu gostaria de um suco, por favor.": "pt-b-653-ex1",
    "Desculpe, eu gostaria de um suco, por favor.": "pt-b-653-ex2",
    "Eu tenho que ir cinquenta metros de distância.": "pt-t-659-ex1",
    "Desculpe, eu tenho que ir cinquenta metros de distância.": "pt-t-659-ex2",
    "Entro em contato com você para confirmar o pedido.": "pt-p-634-ex1",
    "Prezado cliente, entro em contato com você para confirmar o pedido.": "pt-p-634-ex2",
    "Eu gostaria de um chá de limão, por favor.": "pt-b-654-ex1",
    "Desculpe, eu gostaria de um chá de limão, por favor.": "pt-b-654-ex2",
    "Eu tenho que ir a dois minutos a pé.": "pt-t-660-ex1",
    "Desculpe, eu tenho que ir a dois minutos a pé.": "pt-t-660-ex2",
    "Entro em contato com você para verificar o status do pedido.": "pt-p-635-ex1",
    "Prezado cliente, entro em contato com você para verificar o status do pedido.": "pt-p-635-ex2",
    "Eu gostaria de um sorvete, por favor.": "pt-b-655-ex1",
    "Desculpe, eu gostaria de um sorvete, por favor.": "pt-b-655-ex2",
    "Eu tenho que ir ao lado dele.": "pt-t-661-ex1",
    "Desculpe, eu tenho que ir ao lado dele.": "pt-t-661-ex2",
    "Entro em contato com você para deixar uma mensagem.": "pt-p-636-ex1",
    "Prezado cliente, entro em contato com você para deixar uma mensagem.": "pt-p-636-ex2",
    "Eu gostaria de uma pizza, por favor.": "pt-b-657-ex1",
    "Desculpe, eu gostaria de uma pizza, por favor.": "pt-b-657-ex2",
    "Eu tenho que ir ao lado.": "pt-t-662-ex1",
    "Desculpe, eu tenho que ir ao lado.": "pt-t-662-ex2",
    "Entro em contato com você para agendar uma entrevista.": "pt-p-637-ex1",
    "Prezado cliente, entro em contato com você para agendar uma entrevista.": "pt-p-637-ex2",
    "Eu gostaria de um prato de macarrão, por favor.": "pt-b-658-ex1",
    "Desculpe, eu gostaria de um prato de macarrão, por favor.": "pt-b-658-ex2",
    "Eu tenho que ir atrás.": "pt-t-663-ex1",
    "Desculpe, eu tenho que ir atrás.": "pt-t-663-ex2",
    "Entro em contato com você para mudar a data.": "pt-p-638-ex1",
    "Prezado cliente, entro em contato com você para mudar a data.": "pt-p-638-ex2",
    "Eu gostaria de uma sobremesa, por favor.": "pt-b-659-ex1",
    "Desculpe, eu gostaria de uma sobremesa, por favor.": "pt-b-659-ex2",
    "Eu tenho que ir no centro.": "pt-t-664-ex1",
    "Desculpe, eu tenho que ir no centro.": "pt-t-664-ex2",
    "Entro em contato com você para iniciar uma colaboração.": "pt-p-639-ex1",
    "Prezado cliente, entro em contato com você para iniciar uma colaboração.": "pt-p-639-ex2",
    "Eu gostaria de a conta, por favor.": "pt-b-660-ex1",
    "Desculpe, eu gostaria de a conta, por favor.": "pt-b-660-ex2",
    "Eu tenho que ir na periferia.": "pt-t-665-ex1",
    "Desculpe, eu tenho que ir na periferia.": "pt-t-665-ex2",
    "Entro em contato com você para marcar uma consulta.": "pt-p-640-ex1",
    "Prezado cliente, entro em contato com você para marcar uma consulta.": "pt-p-640-ex2",
    "Eu gostaria de um brioche, por favor.": "pt-b-662-ex1",
    "Desculpe, eu gostaria de um brioche, por favor.": "pt-b-662-ex2",
    "Eu tenho que ir morro acima.": "pt-t-666-ex1",
    "Desculpe, eu tenho que ir morro acima.": "pt-t-666-ex2",
    "Entro em contato com você para pagar o sinal.": "pt-p-641-ex1",
    "Prezado cliente, entro em contato com você para pagar o sinal.": "pt-p-641-ex2",
    "Eu gostaria de um toast, por favor.": "pt-b-663-ex1",
    "Desculpe, eu gostaria de um toast, por favor.": "pt-b-663-ex2",
    "Eu tenho que ir subindo.": "pt-t-667-ex1",
    "Desculpe, eu tenho que ir subindo.": "pt-t-667-ex2",
    "Entro em contato com você para receber uma cotação.": "pt-p-642-ex1",
    "Prezado cliente, entro em contato com você para receber uma cotação.": "pt-p-642-ex2",
    "Eu gostaria de um primeiro prato, por favor.": "pt-b-664-ex1",
    "Desculpe, eu gostaria de um primeiro prato, por favor.": "pt-b-664-ex2",
    "Eu tenho que ir descendo.": "pt-t-668-ex1",
    "Desculpe, eu tenho que ir descendo.": "pt-t-668-ex2",
    "Vejo você hoje.": "pt-p-643-ex1",
    "Perfeito, vejo você hoje.": "pt-p-643-ex2",
    "Eu gostaria de um prato principal, por favor.": "pt-b-665-ex1",
    "Desculpe, eu gostaria de um prato principal, por favor.": "pt-b-665-ex2",
    "Eu tenho que ir lá embaixo.": "pt-t-669-ex1",
    "Desculpe, eu tenho que ir lá embaixo.": "pt-t-669-ex2",
    "Vejo você amanhã.": "pt-p-644-ex1",
    "Perfeito, vejo você amanhã.": "pt-p-644-ex2",
    "Eu gostaria de um acompanhamento, por favor.": "pt-b-666-ex1",
    "Desculpe, eu gostaria de um acompanhamento, por favor.": "pt-b-666-ex2",
    "Eu tenho que ir nas proximidades.": "pt-t-670-ex1",
    "Desculpe, eu tenho que ir nas proximidades.": "pt-t-670-ex2",
    "Vejo você depois de amanhã.": "pt-p-645-ex1",
    "Perfeito, vejo você depois de amanhã.": "pt-p-645-ex2",
    "Eu gostaria de uma salada, por favor.": "pt-b-667-ex1",
    "Desculpe, eu gostaria de uma salada, por favor.": "pt-b-667-ex2",
    "Então eu tenho que ir à direita.": "pt-t-671-ex1",
    "Ah, então eu tenho que ir à direita.": "pt-t-671-ex2",
    "Vejo você esta noite.": "pt-p-646-ex1",
    "Perfeito, vejo você esta noite.": "pt-p-646-ex2",
    "Eu gostaria de uma água sem gás, por favor.": "pt-b-668-ex1",
    "Desculpe, eu gostaria de uma água sem gás, por favor.": "pt-b-668-ex2",
    "Então eu tenho que ir à esquerda.": "pt-t-672-ex1",
    "Ah, então eu tenho que ir à esquerda.": "pt-t-672-ex2",
    "Vejo você esta manhã.": "pt-p-647-ex1",
    "Perfeito, vejo você esta manhã.": "pt-p-647-ex2",
    "Eu gostaria de um vinho tinto, por favor.": "pt-b-669-ex1",
    "Desculpe, eu gostaria de um vinho tinto, por favor.": "pt-b-669-ex2",
    "Então eu tenho que ir sempre direto.": "pt-t-673-ex1",
    "Ah, então eu tenho que ir sempre direto.": "pt-t-673-ex2",
    "Vejo você esta tarde.": "pt-p-648-ex1",
    "Perfeito, vejo você esta tarde.": "pt-p-648-ex2",
    "Eu gostaria de um prosecco, por favor.": "pt-b-670-ex1",
    "Desculpe, eu gostaria de um prosecco, por favor.": "pt-b-670-ex2",
    "Então eu tenho que ir na frente.": "pt-t-674-ex1",
    "Ah, então eu tenho que ir na frente.": "pt-t-674-ex2",
    "Vejo você esta semana.": "pt-p-649-ex1",
    "Perfeito, vejo você esta semana.": "pt-p-649-ex2",
    "Vou tomar um chá, obrigado.": "pt-b-672-ex1",
    "Então, vou tomar um chá, obrigado.": "pt-b-672-ex2",
    "Então eu tenho que ir aqui.": "pt-t-675-ex1",
    "Ah, então eu tenho que ir aqui.": "pt-t-675-ex2",
    "Vejo você este fim de semana.": "pt-p-650-ex1",
    "Perfeito, vejo você este fim de semana.": "pt-p-650-ex2",
    "Vou tomar um capuccino, obrigado.": "pt-b-673-ex1",
    "Então, vou tomar um capuccino, obrigado.": "pt-b-673-ex2",
    "Então eu tenho que ir lá.": "pt-t-676-ex1",
    "Ah, então eu tenho que ir lá.": "pt-t-676-ex2",
    "Vejo você Segunda-feira.": "pt-p-651-ex1",
    "Perfeito, vejo você Segunda-feira.": "pt-p-651-ex2",
    "Vou tomar uma cerveja, obrigado.": "pt-b-675-ex1",
    "Então, vou tomar uma cerveja, obrigado.": "pt-b-675-ex2",
    "Então eu tenho que ir perto.": "pt-t-677-ex1",
    "Ah, então eu tenho que ir perto.": "pt-t-677-ex2",
    "Vejo você Terça-feira.": "pt-p-652-ex1",
    "Perfeito, vejo você Terça-feira.": "pt-p-652-ex2",
    "Vou tomar um suco de laranja, obrigado.": "pt-b-676-ex1",
    "Então, vou tomar um suco de laranja, obrigado.": "pt-b-676-ex2",
    "Então eu tenho que ir longe.": "pt-t-678-ex1",
    "Ah, então eu tenho que ir longe.": "pt-t-678-ex2",
    "Vejo você Quarta-feira.": "pt-p-653-ex1",
    "Perfeito, vejo você Quarta-feira.": "pt-p-653-ex2",
    "Vou tomar um chocolate quente, obrigado.": "pt-b-677-ex1",
    "Então, vou tomar um chocolate quente, obrigado.": "pt-b-677-ex2",
    "Então eu tenho que ir na esquina.": "pt-t-679-ex1",
    "Ah, então eu tenho que ir na esquina.": "pt-t-679-ex2",
    "Vejo você Quinta-feira.": "pt-p-654-ex1",
    "Perfeito, vejo você Quinta-feira.": "pt-p-654-ex2",
    "Vou tomar um copo de vinho, obrigado.": "pt-b-678-ex1",
    "Então, vou tomar um copo de vinho, obrigado.": "pt-b-678-ex2",
    "Então eu tenho que ir no semáforo.": "pt-t-680-ex1",
    "Ah, então eu tenho que ir no semáforo.": "pt-t-680-ex2",
    "Vejo você Sexta-feira.": "pt-p-655-ex1",
    "Perfeito, vejo você Sexta-feira.": "pt-p-655-ex2",
    "Vou tomar uma limonada, obrigado.": "pt-b-679-ex1",
    "Então, vou tomar uma limonada, obrigado.": "pt-b-679-ex2",
    "Então eu tenho que ir na rotunda.": "pt-t-681-ex1",
    "Ah, então eu tenho que ir na rotunda.": "pt-t-681-ex2",
    "Vejo você Sábado.": "pt-p-656-ex1",
    "Perfeito, vejo você Sábado.": "pt-p-656-ex2",
    "Vou tomar uma laranjada, obrigado.": "pt-b-680-ex1",
    "Então, vou tomar uma laranjada, obrigado.": "pt-b-680-ex2",
    "Então eu tenho que ir depois da ponte.": "pt-t-682-ex1",
    "Ah, então eu tenho que ir depois da ponte.": "pt-t-682-ex2",
    "Vejo você Domingo.": "pt-p-657-ex1",
    "Perfeito, vejo você Domingo.": "pt-p-657-ex2",
    "Vou tomar uma água com gás, obrigado.": "pt-b-681-ex1",
    "Então, vou tomar uma água com gás, obrigado.": "pt-b-681-ex2",
    "Então eu tenho que ir antes da praça.": "pt-t-683-ex1",
    "Ah, então eu tenho que ir antes da praça.": "pt-t-683-ex2",
    "Vejo você mais tarde.": "pt-p-658-ex1",
    "Perfeito, vejo você mais tarde.": "pt-p-658-ex2",
    "Vou tomar um café com leite, obrigado.": "pt-b-682-ex1",
    "Então, vou tomar um café com leite, obrigado.": "pt-b-682-ex2",
    "Então eu tenho que ir no final.": "pt-t-684-ex1",
    "Ah, então eu tenho que ir no final.": "pt-t-684-ex2",
    "Vejo você em breve.": "pt-p-659-ex1",
    "Perfeito, vejo você em breve.": "pt-p-659-ex2",
    "Vou tomar um suco, obrigado.": "pt-b-683-ex1",
    "Então, vou tomar um suco, obrigado.": "pt-b-683-ex2",
    "Então eu tenho que ir a poucos passos de distância.": "pt-t-685-ex1",
    "Ah, então eu tenho que ir a poucos passos de distância.": "pt-t-685-ex2",
    "Vejo você às oito.": "pt-p-660-ex1",
    "Perfeito, vejo você às oito.": "pt-p-660-ex2",
    "Vou tomar um chá de limão, obrigado.": "pt-b-684-ex1",
    "Então, vou tomar um chá de limão, obrigado.": "pt-b-684-ex2",
    "Então eu tenho que ir do outro lado.": "pt-t-686-ex1",
    "Ah, então eu tenho que ir do outro lado.": "pt-t-686-ex2",
    "Vejo você às nove.": "pt-p-661-ex1",
    "Perfeito, vejo você às nove.": "pt-p-661-ex2",
    "Vou tomar um sorvete, obrigado.": "pt-b-685-ex1",
    "Então, vou tomar um sorvete, obrigado.": "pt-b-685-ex2",
    "Então eu tenho que ir em direção ao centro.": "pt-t-687-ex1",
    "Ah, então eu tenho que ir em direção ao centro.": "pt-t-687-ex2",
    "Vejo você às dez.": "pt-p-662-ex1",
    "Perfeito, vejo você às dez.": "pt-p-662-ex2",
    "Vou tomar um sanduíche, obrigado.": "pt-b-686-ex1",
    "Então, vou tomar um sanduíche, obrigado.": "pt-b-686-ex2",
    "Então eu tenho que ir fora da cidade.": "pt-t-688-ex1",
    "Ah, então eu tenho que ir fora da cidade.": "pt-t-688-ex2",
    "Vejo você ao meio-dia.": "pt-p-663-ex1",
    "Perfeito, vejo você ao meio-dia.": "pt-p-663-ex2",
    "Vou tomar uma pizza, obrigado.": "pt-b-687-ex1",
    "Então, vou tomar uma pizza, obrigado.": "pt-b-687-ex2",
    "Então eu tenho que ir cinquenta metros de distância.": "pt-t-689-ex1",
    "Ah, então eu tenho que ir cinquenta metros de distância.": "pt-t-689-ex2",
    "Vejo você à meia-noite.": "pt-p-664-ex1",
    "Perfeito, vejo você à meia-noite.": "pt-p-664-ex2",
    "Vou tomar um prato de macarrão, obrigado.": "pt-b-688-ex1",
    "Então, vou tomar um prato de macarrão, obrigado.": "pt-b-688-ex2",
    "Então eu tenho que ir a dois minutos a pé.": "pt-t-690-ex1",
    "Ah, então eu tenho que ir a dois minutos a pé.": "pt-t-690-ex2",
    "Vejo você todos os dias.": "pt-p-665-ex1",
    "Perfeito, vejo você todos os dias.": "pt-p-665-ex2",
    "Vou tomar uma sobremesa, obrigado.": "pt-b-689-ex1",
    "Então, vou tomar uma sobremesa, obrigado.": "pt-b-689-ex2",
    "Então eu tenho que ir ao lado dele.": "pt-t-691-ex1",
    "Ah, então eu tenho que ir ao lado dele.": "pt-t-691-ex2",
    "Vejo você todas as manhãs.": "pt-p-666-ex1",
    "Perfeito, vejo você todas as manhãs.": "pt-p-666-ex2",
    "Vou tomar a conta, obrigado.": "pt-b-690-ex1",
    "Então, vou tomar a conta, obrigado.": "pt-b-690-ex2",
    "Então eu tenho que ir ao lado.": "pt-t-692-ex1",
    "Ah, então eu tenho que ir ao lado.": "pt-t-692-ex2",
    "Vejo você todas as noites.": "pt-p-667-ex1",
    "Perfeito, vejo você todas as noites.": "pt-p-667-ex2",
    "Vou tomar um croissant, obrigado.": "pt-b-691-ex1",
    "Então, vou tomar um croissant, obrigado.": "pt-b-691-ex2",
    "Então eu tenho que ir atrás.": "pt-t-693-ex1",
    "Ah, então eu tenho que ir atrás.": "pt-t-693-ex2",
    "Vejo você uma vez por semana.": "pt-p-668-ex1",
    "Perfeito, vejo você uma vez por semana.": "pt-p-668-ex2",
    "Vou tomar um brioche, obrigado.": "pt-b-692-ex1",
    "Então, vou tomar um brioche, obrigado.": "pt-b-692-ex2",
    "Então eu tenho que ir no centro.": "pt-t-694-ex1",
    "Ah, então eu tenho que ir no centro.": "pt-t-694-ex2",
    "Vejo você duas vezes por mês.": "pt-p-669-ex1",
    "Perfeito, vejo você duas vezes por mês.": "pt-p-669-ex2",
    "Vou tomar um toast, obrigado.": "pt-b-693-ex1",
    "Então, vou tomar um toast, obrigado.": "pt-b-693-ex2",
    "Então eu tenho que ir na periferia.": "pt-t-695-ex1",
    "Ah, então eu tenho que ir na periferia.": "pt-t-695-ex2",
    "Vejo você este ano.": "pt-p-670-ex1",
    "Perfeito, vejo você este ano.": "pt-p-670-ex2",
    "Vou tomar um primeiro prato, obrigado.": "pt-b-694-ex1",
    "Então, vou tomar um primeiro prato, obrigado.": "pt-b-694-ex2",
    "Então eu tenho que ir morro acima.": "pt-t-696-ex1",
    "Ah, então eu tenho que ir morro acima.": "pt-t-696-ex2",
    "Vejo você próximo ano.": "pt-p-671-ex1",
    "Perfeito, vejo você próximo ano.": "pt-p-671-ex2",
    "Vou tomar um prato principal, obrigado.": "pt-b-695-ex1",
    "Então, vou tomar um prato principal, obrigado.": "pt-b-695-ex2",
    "Então eu tenho que ir subindo.": "pt-t-697-ex1",
    "Ah, então eu tenho que ir subindo.": "pt-t-697-ex2",
    "Vejo você próximo mês.": "pt-p-672-ex1",
    "Perfeito, vejo você próximo mês.": "pt-p-672-ex2",
    "Vou tomar um acompanhamento, obrigado.": "pt-b-696-ex1",
    "Então, vou tomar um acompanhamento, obrigado.": "pt-b-696-ex2",
    "Então eu tenho que ir descendo.": "pt-t-698-ex1",
    "Ah, então eu tenho que ir descendo.": "pt-t-698-ex2",
    "Te ligo de volta hoje.": "pt-p-673-ex1",
    "Claro, te ligo de volta hoje.": "pt-p-673-ex2",
    "Vou tomar uma salada, obrigado.": "pt-b-697-ex1",
    "Então, vou tomar uma salada, obrigado.": "pt-b-697-ex2",
    "Então eu tenho que ir lá embaixo.": "pt-t-699-ex1",
    "Ah, então eu tenho que ir lá embaixo.": "pt-t-699-ex2",
    "Te ligo de volta amanhã.": "pt-p-674-ex1",
    "Claro, te ligo de volta amanhã.": "pt-p-674-ex2",
    "Vou tomar uma água sem gás, obrigado.": "pt-b-698-ex1",
    "Então, vou tomar uma água sem gás, obrigado.": "pt-b-698-ex2",
    "Então eu tenho que ir nas proximidades.": "pt-t-700-ex1",
    "Ah, então eu tenho que ir nas proximidades.": "pt-t-700-ex2",
    "Te ligo de volta depois de amanhã.": "pt-p-675-ex1",
    "Claro, te ligo de volta depois de amanhã.": "pt-p-675-ex2",
    "Vou tomar um vinho tinto, obrigado.": "pt-b-699-ex1",
    "Então, vou tomar um vinho tinto, obrigado.": "pt-b-699-ex2",
    "O ônibus vai à direita?": "pt-t-701-ex1",
    "Desculpe, o ônibus vai à direita?": "pt-t-701-ex2",
    "Te ligo de volta esta noite.": "pt-p-676-ex1",
    "Claro, te ligo de volta esta noite.": "pt-p-676-ex2",
    "Vou tomar um prosecco, obrigado.": "pt-b-700-ex1",
    "Então, vou tomar um prosecco, obrigado.": "pt-b-700-ex2",
    "O ônibus vai à esquerda?": "pt-t-702-ex1",
    "Desculpe, o ônibus vai à esquerda?": "pt-t-702-ex2",
    "Te ligo de volta esta manhã.": "pt-p-677-ex1",
    "Claro, te ligo de volta esta manhã.": "pt-p-677-ex2",
    "Eu estou indo para Rio de Janeiro.": "pt-b-701-ex1",
    "Amanhã eu estou indo para Rio de Janeiro.": "pt-b-701-ex2",
    "O ônibus vai sempre direto?": "pt-t-703-ex1",
    "Desculpe, o ônibus vai sempre direto?": "pt-t-703-ex2",
    "Te ligo de volta esta tarde.": "pt-p-678-ex1",
    "Claro, te ligo de volta esta tarde.": "pt-p-678-ex2",
    "Eu estou indo para São Paulo.": "pt-b-702-ex1",
    "Amanhã eu estou indo para São Paulo.": "pt-b-702-ex2",
    "O ônibus vai na frente?": "pt-t-704-ex1",
    "Desculpe, o ônibus vai na frente?": "pt-t-704-ex2",
    "Te ligo de volta esta semana.": "pt-p-679-ex1",
    "Claro, te ligo de volta esta semana.": "pt-p-679-ex2",
    "Eu estou indo para Salvador.": "pt-b-703-ex1",
    "Amanhã eu estou indo para Salvador.": "pt-b-703-ex2",
    "O ônibus vai aqui?": "pt-t-705-ex1",
    "Desculpe, o ônibus vai aqui?": "pt-t-705-ex2",
    "Te ligo de volta este fim de semana.": "pt-p-680-ex1",
    "Claro, te ligo de volta este fim de semana.": "pt-p-680-ex2",
    "Eu estou indo para Belo Horizonte.": "pt-b-704-ex1",
    "Amanhã eu estou indo para Belo Horizonte.": "pt-b-704-ex2",
    "O ônibus vai lá?": "pt-t-706-ex1",
    "Desculpe, o ônibus vai lá?": "pt-t-706-ex2",
    "Te ligo de volta Segunda-feira.": "pt-p-681-ex1",
    "Claro, te ligo de volta Segunda-feira.": "pt-p-681-ex2",
    "Eu estou indo para Recife.": "pt-b-705-ex1",
    "Amanhã eu estou indo para Recife.": "pt-b-705-ex2",
    "O ônibus vai perto?": "pt-t-707-ex1",
    "Desculpe, o ônibus vai perto?": "pt-t-707-ex2",
    "Te ligo de volta Terça-feira.": "pt-p-682-ex1",
    "Claro, te ligo de volta Terça-feira.": "pt-p-682-ex2",
    "Eu estou indo para Curitiba.": "pt-b-706-ex1",
    "Amanhã eu estou indo para Curitiba.": "pt-b-706-ex2",
    "O ônibus vai longe?": "pt-t-708-ex1",
    "Desculpe, o ônibus vai longe?": "pt-t-708-ex2",
    "Te ligo de volta Quarta-feira.": "pt-p-683-ex1",
    "Claro, te ligo de volta Quarta-feira.": "pt-p-683-ex2",
    "Eu estou indo para Fortaleza.": "pt-b-707-ex1",
    "Amanhã eu estou indo para Fortaleza.": "pt-b-707-ex2",
    "O ônibus vai na esquina?": "pt-t-709-ex1",
    "Desculpe, o ônibus vai na esquina?": "pt-t-709-ex2",
    "Te ligo de volta Quinta-feira.": "pt-p-684-ex1",
    "Claro, te ligo de volta Quinta-feira.": "pt-p-684-ex2",
    "Eu estou indo para Porto Alegre.": "pt-b-708-ex1",
    "Amanhã eu estou indo para Porto Alegre.": "pt-b-708-ex2",
    "O ônibus vai no semáforo?": "pt-t-710-ex1",
    "Desculpe, o ônibus vai no semáforo?": "pt-t-710-ex2",
    "Te ligo de volta Sexta-feira.": "pt-p-685-ex1",
    "Claro, te ligo de volta Sexta-feira.": "pt-p-685-ex2",
    "Eu estou indo para Belém.": "pt-b-709-ex1",
    "Amanhã eu estou indo para Belém.": "pt-b-709-ex2",
    "O ônibus vai na rotunda?": "pt-t-711-ex1",
    "Desculpe, o ônibus vai na rotunda?": "pt-t-711-ex2",
    "Te ligo de volta Sábado.": "pt-p-686-ex1",
    "Claro, te ligo de volta Sábado.": "pt-p-686-ex2",
    "Eu estou indo para Manaus.": "pt-b-710-ex1",
    "Amanhã eu estou indo para Manaus.": "pt-b-710-ex2",
    "O ônibus vai depois da ponte?": "pt-t-712-ex1",
    "Desculpe, o ônibus vai depois da ponte?": "pt-t-712-ex2",
    "Te ligo de volta Domingo.": "pt-p-687-ex1",
    "Claro, te ligo de volta Domingo.": "pt-p-687-ex2",
    "Eu estou indo para Brasília.": "pt-b-711-ex1",
    "Amanhã eu estou indo para Brasília.": "pt-b-711-ex2",
    "O ônibus vai antes da praça?": "pt-t-713-ex1",
    "Desculpe, o ônibus vai antes da praça?": "pt-t-713-ex2",
    "Te ligo de volta mais tarde.": "pt-p-688-ex1",
    "Claro, te ligo de volta mais tarde.": "pt-p-688-ex2",
    "Eu estou indo para Goiânia.": "pt-b-712-ex1",
    "Amanhã eu estou indo para Goiânia.": "pt-b-712-ex2",
    "O ônibus vai no final?": "pt-t-714-ex1",
    "Desculpe, o ônibus vai no final?": "pt-t-714-ex2",
    "Te ligo de volta em breve.": "pt-p-689-ex1",
    "Claro, te ligo de volta em breve.": "pt-p-689-ex2",
    "Eu estou indo para Natal.": "pt-b-713-ex1",
    "Amanhã eu estou indo para Natal.": "pt-b-713-ex2",
    "O ônibus vai a poucos passos de distância?": "pt-t-715-ex1",
    "Desculpe, o ônibus vai a poucos passos de distância?": "pt-t-715-ex2",
    "Te ligo de volta à meia-noite.": "pt-p-694-ex1",
    "Claro, te ligo de volta à meia-noite.": "pt-p-694-ex2",
    "Eu estou indo para Maceió.": "pt-b-714-ex1",
    "Amanhã eu estou indo para Maceió.": "pt-b-714-ex2",
    "O ônibus vai do outro lado?": "pt-t-716-ex1",
    "Desculpe, o ônibus vai do outro lado?": "pt-t-716-ex2",
    "Te ligo de volta todos os dias.": "pt-p-695-ex1",
    "Claro, te ligo de volta todos os dias.": "pt-p-695-ex2",
    "Eu estou indo para Vitória.": "pt-b-715-ex1",
    "Amanhã eu estou indo para Vitória.": "pt-b-715-ex2",
    "O ônibus vai em direção ao centro?": "pt-t-717-ex1",
    "Desculpe, o ônibus vai em direção ao centro?": "pt-t-717-ex2",
    "Te ligo de volta todas as manhãs.": "pt-p-696-ex1",
    "Claro, te ligo de volta todas as manhãs.": "pt-p-696-ex2",
    "Eu estou indo para Campo Grande.": "pt-b-716-ex1",
    "Amanhã eu estou indo para Campo Grande.": "pt-b-716-ex2",
    "O ônibus vai fora da cidade?": "pt-t-718-ex1",
    "Desculpe, o ônibus vai fora da cidade?": "pt-t-718-ex2",
    "Te ligo de volta todas as noites.": "pt-p-697-ex1",
    "Claro, te ligo de volta todas as noites.": "pt-p-697-ex2",
    "Eu estou indo para João Pessoa.": "pt-b-717-ex1",
    "Amanhã eu estou indo para João Pessoa.": "pt-b-717-ex2",
    "O ônibus vai cinquenta metros de distância?": "pt-t-719-ex1",
    "Desculpe, o ônibus vai cinquenta metros de distância?": "pt-t-719-ex2",
    "Te ligo de volta uma vez por semana.": "pt-p-698-ex1",
    "Claro, te ligo de volta uma vez por semana.": "pt-p-698-ex2",
    "Eu estou indo para Teresina.": "pt-b-718-ex1",
    "Amanhã eu estou indo para Teresina.": "pt-b-718-ex2",
    "O ônibus vai a dois minutos a pé?": "pt-t-720-ex1",
    "Desculpe, o ônibus vai a dois minutos a pé?": "pt-t-720-ex2",
    "Te ligo de volta duas vezes por mês.": "pt-p-699-ex1",
    "Claro, te ligo de volta duas vezes por mês.": "pt-p-699-ex2",
    "Eu estou indo para Cuiabá.": "pt-b-719-ex1",
    "Amanhã eu estou indo para Cuiabá.": "pt-b-719-ex2",
    "O ônibus vai ao lado dele?": "pt-t-721-ex1",
    "Desculpe, o ônibus vai ao lado dele?": "pt-t-721-ex2",
    "Te ligo de volta este ano.": "pt-p-700-ex1",
    "Claro, te ligo de volta este ano.": "pt-p-700-ex2",
    "Eu estou indo para São Luís.": "pt-b-720-ex1",
    "Amanhã eu estou indo para São Luís.": "pt-b-720-ex2",
    "O ônibus vai ao lado?": "pt-t-722-ex1",
    "Desculpe, o ônibus vai ao lado?": "pt-t-722-ex2",
    "Te ligo de volta próximo ano.": "pt-p-701-ex1",
    "Claro, te ligo de volta próximo ano.": "pt-p-701-ex2",
    "Eu estou indo para Aracaju.": "pt-b-721-ex1",
    "Amanhã eu estou indo para Aracaju.": "pt-b-721-ex2",
    "O ônibus vai atrás?": "pt-t-723-ex1",
    "Desculpe, o ônibus vai atrás?": "pt-t-723-ex2",
    "Te ligo de volta próximo mês.": "pt-p-702-ex1",
    "Claro, te ligo de volta próximo mês.": "pt-p-702-ex2",
    "Eu estou indo para Campinas.": "pt-b-722-ex1",
    "Amanhã eu estou indo para Campinas.": "pt-b-722-ex2",
    "O ônibus vai no centro?": "pt-t-724-ex1",
    "Desculpe, o ônibus vai no centro?": "pt-t-724-ex2",
    "Podemos mudar o compromisso para hoje?": "pt-p-703-ex1",
    "Desculpe, podemos mudar o compromisso para hoje?": "pt-p-703-ex2",
    "Eu estou indo para Santos.": "pt-b-723-ex1",
    "Amanhã eu estou indo para Santos.": "pt-b-723-ex2",
    "O ônibus vai na periferia?": "pt-t-725-ex1",
    "Desculpe, o ônibus vai na periferia?": "pt-t-725-ex2",
    "Podemos mudar o compromisso para amanhã?": "pt-p-704-ex1",
    "Desculpe, podemos mudar o compromisso para amanhã?": "pt-p-704-ex2",
    "Eu estou indo para Olinda.": "pt-b-724-ex1",
    "Amanhã eu estou indo para Olinda.": "pt-b-724-ex2",
    "O ônibus vai morro acima?": "pt-t-726-ex1",
    "Desculpe, o ônibus vai morro acima?": "pt-t-726-ex2",
    "Podemos mudar o compromisso para depois de amanhã?": "pt-p-705-ex1",
    "Desculpe, podemos mudar o compromisso para depois de amanhã?": "pt-p-705-ex2",
    "Eu estou indo para Paraty.": "pt-b-725-ex1",
    "Amanhã eu estou indo para Paraty.": "pt-b-725-ex2",
    "O ônibus vai subindo?": "pt-t-727-ex1",
    "Desculpe, o ônibus vai subindo?": "pt-t-727-ex2",
    "Podemos mudar o compromisso para esta noite?": "pt-p-706-ex1",
    "Desculpe, podemos mudar o compromisso para esta noite?": "pt-p-706-ex2",
    "Eu estou indo para Búzios.": "pt-b-726-ex1",
    "Amanhã eu estou indo para Búzios.": "pt-b-726-ex2",
    "O ônibus vai descendo?": "pt-t-728-ex1",
    "Desculpe, o ônibus vai descendo?": "pt-t-728-ex2",
    "Podemos mudar o compromisso para esta manhã?": "pt-p-707-ex1",
    "Desculpe, podemos mudar o compromisso para esta manhã?": "pt-p-707-ex2",
    "Eu estou indo para Gramado.": "pt-b-727-ex1",
    "Amanhã eu estou indo para Gramado.": "pt-b-727-ex2",
    "O ônibus vai lá embaixo?": "pt-t-729-ex1",
    "Desculpe, o ônibus vai lá embaixo?": "pt-t-729-ex2",
    "Podemos mudar o compromisso para esta tarde?": "pt-p-708-ex1",
    "Desculpe, podemos mudar o compromisso para esta tarde?": "pt-p-708-ex2",
    "Eu estou indo para Fernando de Noronha.": "pt-b-728-ex1",
    "Amanhã eu estou indo para Fernando de Noronha.": "pt-b-728-ex2",
    "O ônibus vai nas proximidades?": "pt-t-730-ex1",
    "Desculpe, o ônibus vai nas proximidades?": "pt-t-730-ex2",
    "Podemos mudar o compromisso para esta semana?": "pt-p-709-ex1",
    "Desculpe, podemos mudar o compromisso para esta semana?": "pt-p-709-ex2",
    "Eu estou indo para Ouro Preto.": "pt-b-729-ex1",
    "Amanhã eu estou indo para Ouro Preto.": "pt-b-729-ex2",
    "A que horas o metrô sai?": "pt-t-733-ex1",
    "Desculpe, a que horas o metrô sai?": "pt-t-733-ex2",
    "Podemos mudar o compromisso para este fim de semana?": "pt-p-710-ex1",
    "Desculpe, podemos mudar o compromisso para este fim de semana?": "pt-p-710-ex2",
    "Eu estou indo para Petrópolis.": "pt-b-730-ex1",
    "Amanhã eu estou indo para Petrópolis.": "pt-b-730-ex2",
    "A que horas o bonde sai?": "pt-t-734-ex1",
    "Desculpe, a que horas o bonde sai?": "pt-t-734-ex2",
    "Podemos mudar o compromisso para Segunda-feira?": "pt-p-711-ex1",
    "Desculpe, podemos mudar o compromisso para Segunda-feira?": "pt-p-711-ex2",
    "Eu venho de Rio de Janeiro.": "pt-b-731-ex1",
    "Hoje eu venho de Rio de Janeiro.": "pt-b-731-ex2",
    "A que horas o táxi sai?": "pt-t-735-ex1",
    "Desculpe, a que horas o táxi sai?": "pt-t-735-ex2",
    "Podemos mudar o compromisso para Terça-feira?": "pt-p-712-ex1",
    "Desculpe, podemos mudar o compromisso para Terça-feira?": "pt-p-712-ex2",
    "Eu venho de São Paulo.": "pt-b-732-ex1",
    "Hoje eu venho de São Paulo.": "pt-b-732-ex2",
    "A que horas o avião sai?": "pt-t-736-ex1",
    "Desculpe, a que horas o avião sai?": "pt-t-736-ex2",
    "Podemos mudar o compromisso para Quarta-feira?": "pt-p-713-ex1",
    "Desculpe, podemos mudar o compromisso para Quarta-feira?": "pt-p-713-ex2",
    "Eu venho de Salvador.": "pt-b-733-ex1",
    "Hoje eu venho de Salvador.": "pt-b-733-ex2",
    "A que horas o navio sai?": "pt-t-737-ex1",
    "Desculpe, a que horas o navio sai?": "pt-t-737-ex2",
    "Podemos mudar o compromisso para Quinta-feira?": "pt-p-714-ex1",
    "Desculpe, podemos mudar o compromisso para Quinta-feira?": "pt-p-714-ex2",
    "Eu venho de Belo Horizonte.": "pt-b-734-ex1",
    "Hoje eu venho de Belo Horizonte.": "pt-b-734-ex2",
    "A que horas a balsa sai?": "pt-t-738-ex1",
    "Desculpe, a que horas a balsa sai?": "pt-t-738-ex2",
    "Podemos mudar o compromisso para Sexta-feira?": "pt-p-715-ex1",
    "Desculpe, podemos mudar o compromisso para Sexta-feira?": "pt-p-715-ex2",
    "Eu venho de Recife.": "pt-b-735-ex1",
    "Hoje eu venho de Recife.": "pt-b-735-ex2",
    "A que horas o ônibus regional sai?": "pt-t-739-ex1",
    "Desculpe, a que horas o ônibus regional sai?": "pt-t-739-ex2",
    "Podemos mudar o compromisso para Sábado?": "pt-p-716-ex1",
    "Desculpe, podemos mudar o compromisso para Sábado?": "pt-p-716-ex2",
    "Eu venho de Curitiba.": "pt-b-736-ex1",
    "Hoje eu venho de Curitiba.": "pt-b-736-ex2",
    "A que horas o trem regional sai?": "pt-t-740-ex1",
    "Desculpe, a que horas o trem regional sai?": "pt-t-740-ex2",
    "Podemos mudar o compromisso para Domingo?": "pt-p-717-ex1",
    "Desculpe, podemos mudar o compromisso para Domingo?": "pt-p-717-ex2",
    "Eu venho de Fortaleza.": "pt-b-737-ex1",
    "Hoje eu venho de Fortaleza.": "pt-b-737-ex2",
    "A que horas o barco sai?": "pt-t-741-ex1",
    "Desculpe, a que horas o barco sai?": "pt-t-741-ex2",
    "Podemos mudar o compromisso para mais tarde?": "pt-p-718-ex1",
    "Desculpe, podemos mudar o compromisso para mais tarde?": "pt-p-718-ex2",
    "Eu venho de Porto Alegre.": "pt-b-738-ex1",
    "Hoje eu venho de Porto Alegre.": "pt-b-738-ex2",
    "A que horas o ônibus rodoviário sai?": "pt-t-742-ex1",
    "Desculpe, a que horas o ônibus rodoviário sai?": "pt-t-742-ex2",
    "Podemos mudar o compromisso para em breve?": "pt-p-719-ex1",
    "Desculpe, podemos mudar o compromisso para em breve?": "pt-p-719-ex2",
    "Eu venho de Belém.": "pt-b-739-ex1",
    "Hoje eu venho de Belém.": "pt-b-739-ex2",
    "A que horas o ônibus noturno sai?": "pt-t-743-ex1",
    "Desculpe, a que horas o ônibus noturno sai?": "pt-t-743-ex2",
    "Podemos mudar o compromisso para as oito?": "pt-p-720-ex1",
    "Desculpe, podemos mudar o compromisso para as oito?": "pt-p-720-ex2",
    "Eu venho de Manaus.": "pt-b-740-ex1",
    "Hoje eu venho de Manaus.": "pt-b-740-ex2",
    "A que horas a linha de metrô sai?": "pt-t-744-ex1",
    "Desculpe, a que horas a linha de metrô sai?": "pt-t-744-ex2",
    "Podemos mudar o compromisso para as nove?": "pt-p-721-ex1",
    "Desculpe, podemos mudar o compromisso para as nove?": "pt-p-721-ex2",
    "Eu venho de Brasília.": "pt-b-741-ex1",
    "Hoje eu venho de Brasília.": "pt-b-741-ex2",
    "Onde está o metrô?": "pt-t-748-ex1",
    "Desculpe, onde está o metrô?": "pt-t-748-ex2",
    "Podemos mudar o compromisso para as dez?": "pt-p-722-ex1",
    "Desculpe, podemos mudar o compromisso para as dez?": "pt-p-722-ex2",
    "Eu venho de Goiânia.": "pt-b-742-ex1",
    "Hoje eu venho de Goiânia.": "pt-b-742-ex2",
    "Eu venho de Natal.": "pt-b-743-ex1",
    "Hoje eu venho de Natal.": "pt-b-743-ex2",
    "Onde está o bonde?": "pt-t-749-ex1",
    "Desculpe, onde está o bonde?": "pt-t-749-ex2",
    "Podemos mudar o compromisso para ao meio-dia?": "pt-p-723-ex1",
    "Desculpe, podemos mudar o compromisso para ao meio-dia?": "pt-p-723-ex2",
    "Eu venho de Maceió.": "pt-b-744-ex1",
    "Hoje eu venho de Maceió.": "pt-b-744-ex2",
    "Onde está a balsa?": "pt-t-753-ex1",
    "Desculpe, onde está a balsa?": "pt-t-753-ex2",
    "Podemos mudar o compromisso para à meia-noite?": "pt-p-724-ex1",
    "Desculpe, podemos mudar o compromisso para à meia-noite?": "pt-p-724-ex2",
    "Eu venho de Vitória.": "pt-b-745-ex1",
    "Hoje eu venho de Vitória.": "pt-b-745-ex2",
    "Onde está o ônibus rodoviário?": "pt-t-757-ex1",
    "Desculpe, onde está o ônibus rodoviário?": "pt-t-757-ex2",
    "Podemos mudar o compromisso para todos os dias?": "pt-p-725-ex1",
    "Desculpe, podemos mudar o compromisso para todos os dias?": "pt-p-725-ex2",
    "Eu venho de Campo Grande.": "pt-b-746-ex1",
    "Hoje eu venho de Campo Grande.": "pt-b-746-ex2",
    "Onde está a linha de metrô?": "pt-t-758-ex1",
    "Desculpe, onde está a linha de metrô?": "pt-t-758-ex2",
    "Podemos mudar o compromisso para todas as manhãs?": "pt-p-726-ex1",
    "Desculpe, podemos mudar o compromisso para todas as manhãs?": "pt-p-726-ex2",
    "Eu venho de João Pessoa.": "pt-b-747-ex1",
    "Hoje eu venho de João Pessoa.": "pt-b-747-ex2",
    "Onde está o bilhete de trem?": "pt-t-760-ex1",
    "Desculpe, onde está o bilhete de trem?": "pt-t-760-ex2",
    "Podemos mudar o compromisso para todas as noites?": "pt-p-727-ex1",
    "Desculpe, podemos mudar o compromisso para todas as noites?": "pt-p-727-ex2",
    "Eu venho de Teresina.": "pt-b-748-ex1",
    "Hoje eu venho de Teresina.": "pt-b-748-ex2",
    "Onde está o binário?": "pt-t-761-ex1",
    "Desculpe, onde está o binário?": "pt-t-761-ex2",
    "Podemos mudar o compromisso para uma vez por semana?": "pt-p-728-ex1",
    "Desculpe, podemos mudar o compromisso para uma vez por semana?": "pt-p-728-ex2",
    "Eu venho de Cuiabá.": "pt-b-749-ex1",
    "Hoje eu venho de Cuiabá.": "pt-b-749-ex2",
    "Onde está a parada?": "pt-t-762-ex1",
    "Desculpe, onde está a parada?": "pt-t-762-ex2",
    "Podemos mudar o compromisso para duas vezes por mês?": "pt-p-729-ex1",
    "Desculpe, podemos mudar o compromisso para duas vezes por mês?": "pt-p-729-ex2",
    "Eu venho de São Luís.": "pt-b-750-ex1",
    "Hoje eu venho de São Luís.": "pt-b-750-ex2",
    "Onde está o ônibus regional?": "pt-t-763-ex1",
    "Desculpe, onde está o ônibus regional?": "pt-t-763-ex2",
    "Podemos mudar o compromisso para este ano?": "pt-p-730-ex1",
    "Desculpe, podemos mudar o compromisso para este ano?": "pt-p-730-ex2",
    "Eu venho de Aracaju.": "pt-b-751-ex1",
    "Hoje eu venho de Aracaju.": "pt-b-751-ex2",
    "Onde está o trem regional?": "pt-t-764-ex1",
    "Desculpe, onde está o trem regional?": "pt-t-764-ex2",
    "Podemos mudar o compromisso para próximo ano?": "pt-p-731-ex1",
    "Desculpe, podemos mudar o compromisso para próximo ano?": "pt-p-731-ex2",
    "Eu venho de Campinas.": "pt-b-752-ex1",
    "Hoje eu venho de Campinas.": "pt-b-752-ex2",
    "Onde está o barco?": "pt-t-765-ex1",
    "Desculpe, onde está o barco?": "pt-t-765-ex2",
    "Podemos mudar o compromisso para próximo mês?": "pt-p-732-ex1",
    "Desculpe, podemos mudar o compromisso para próximo mês?": "pt-p-732-ex2",
    "Eu venho de Santos.": "pt-b-753-ex1",
    "Hoje eu venho de Santos.": "pt-b-753-ex2",
    "Onde está o posto de gasolina?": "pt-t-766-ex1",
    "Desculpe, onde está o posto de gasolina?": "pt-t-766-ex2",
    "Estou escrevendo para você hoje.": "pt-p-733-ex1",
    "Claro, estou escrevendo para você hoje.": "pt-p-733-ex2",
    "Eu venho de Olinda.": "pt-b-754-ex1",
    "Hoje eu venho de Olinda.": "pt-b-754-ex2",
    "Onde está o ônibus noturno?": "pt-t-767-ex1",
    "Desculpe, onde está o ônibus noturno?": "pt-t-767-ex2",
    "Estou escrevendo para você amanhã.": "pt-p-734-ex1",
    "Claro, estou escrevendo para você amanhã.": "pt-p-734-ex2",
    "Eu venho de Paraty.": "pt-b-755-ex1",
    "Hoje eu venho de Paraty.": "pt-b-755-ex2",
    "Onde está a rodovia?": "pt-t-768-ex1",
    "Desculpe, onde está a rodovia?": "pt-t-768-ex2",
    "Estou escrevendo para você depois de amanhã.": "pt-p-735-ex1",
    "Claro, estou escrevendo para você depois de amanhã.": "pt-p-735-ex2",
    "Eu venho de Búzios.": "pt-b-756-ex1",
    "Hoje eu venho de Búzios.": "pt-b-756-ex2",
    "Onde está o bilhete?": "pt-t-769-ex1",
    "Desculpe, onde está o bilhete?": "pt-t-769-ex2",
    "Estou escrevendo para você esta noite.": "pt-p-736-ex1",
    "Claro, estou escrevendo para você esta noite.": "pt-p-736-ex2",
    "Eu venho de Gramado.": "pt-b-757-ex1",
    "Hoje eu venho de Gramado.": "pt-b-757-ex2",
    "Onde está a passagem?": "pt-t-770-ex1",
    "Desculpe, onde está a passagem?": "pt-t-770-ex2",
    "Estou escrevendo para você esta manhã.": "pt-p-737-ex1",
    "Claro, estou escrevendo para você esta manhã.": "pt-p-737-ex2",
    "Eu venho de Fernando de Noronha.": "pt-b-758-ex1",
    "Hoje eu venho de Fernando de Noronha.": "pt-b-758-ex2",
    "Onde está o assento?": "pt-t-773-ex1",
    "Desculpe, onde está o assento?": "pt-t-773-ex2",
    "Estou escrevendo para você esta tarde.": "pt-p-738-ex1",
    "Claro, estou escrevendo para você esta tarde.": "pt-p-738-ex2",
    "Eu venho de Ouro Preto.": "pt-b-759-ex1",
    "Hoje eu venho de Ouro Preto.": "pt-b-759-ex2",
    "Onde está a conexão?": "pt-t-775-ex1",
    "Desculpe, onde está a conexão?": "pt-t-775-ex2",
    "Estou escrevendo para você esta semana.": "pt-p-739-ex1",
    "Claro, estou escrevendo para você esta semana.": "pt-p-739-ex2",
    "Eu venho de Petrópolis.": "pt-b-760-ex1",
    "Hoje eu venho de Petrópolis.": "pt-b-760-ex2",
    "Quanto custa o ônibus rodoviário?": "pt-t-787-ex1",
    "Desculpe, quanto custa o ônibus rodoviário?": "pt-t-787-ex2",
    "Estou escrevendo para você este fim de semana.": "pt-p-740-ex1",
    "Claro, estou escrevendo para você este fim de semana.": "pt-p-740-ex2",
    "Você é de Rio de Janeiro?": "pt-b-761-ex1",
    "Desculpe, você é de Rio de Janeiro?": "pt-b-761-ex2",
    "Quanto custa a linha de metrô?": "pt-t-788-ex1",
    "Desculpe, quanto custa a linha de metrô?": "pt-t-788-ex2",
    "Estou escrevendo para você Segunda-feira.": "pt-p-741-ex1",
    "Claro, estou escrevendo para você Segunda-feira.": "pt-p-741-ex2",
    "Você é de São Paulo?": "pt-b-762-ex1",
    "Desculpe, você é de São Paulo?": "pt-b-762-ex2",
    "Quanto custa o bilhete de trem?": "pt-t-790-ex1",
    "Desculpe, quanto custa o bilhete de trem?": "pt-t-790-ex2",
    "Estou escrevendo para você Terça-feira.": "pt-p-742-ex1",
    "Claro, estou escrevendo para você Terça-feira.": "pt-p-742-ex2",
    "Você é de Salvador?": "pt-b-763-ex1",
    "Desculpe, você é de Salvador?": "pt-b-763-ex2",
    "Quanto custa o binário?": "pt-t-791-ex1",
    "Desculpe, quanto custa o binário?": "pt-t-791-ex2",
    "Estou escrevendo para você Quarta-feira.": "pt-p-743-ex1",
    "Claro, estou escrevendo para você Quarta-feira.": "pt-p-743-ex2",
    "Você é de Belo Horizonte?": "pt-b-764-ex1",
    "Desculpe, você é de Belo Horizonte?": "pt-b-764-ex2",
    "Quanto custa o ônibus regional?": "pt-t-793-ex1",
    "Desculpe, quanto custa o ônibus regional?": "pt-t-793-ex2",
    "Estou escrevendo para você Quinta-feira.": "pt-p-744-ex1",
    "Claro, estou escrevendo para você Quinta-feira.": "pt-p-744-ex2",
    "Você é de Recife?": "pt-b-765-ex1",
    "Desculpe, você é de Recife?": "pt-b-765-ex2",
    "Quanto custa o barco?": "pt-t-795-ex1",
    "Desculpe, quanto custa o barco?": "pt-t-795-ex2",
    "Estou escrevendo para você Sexta-feira.": "pt-p-745-ex1",
    "Claro, estou escrevendo para você Sexta-feira.": "pt-p-745-ex2",
    "Você é de Curitiba?": "pt-b-766-ex1",
    "Desculpe, você é de Curitiba?": "pt-b-766-ex2",
    "Quanto custa o ônibus noturno?": "pt-t-797-ex1",
    "Desculpe, quanto custa o ônibus noturno?": "pt-t-797-ex2",
    "Estou escrevendo para você Sábado.": "pt-p-746-ex1",
    "Claro, estou escrevendo para você Sábado.": "pt-p-746-ex2",
    "Você é de Fortaleza?": "pt-b-767-ex1",
    "Desculpe, você é de Fortaleza?": "pt-b-767-ex2",
    "Amanhã quanto custa a passagem?": "pt-t-800-ex1",
    "Desculpe, quanto custa a passagem?": "pt-t-800-ex2",
    "Estou escrevendo para você Domingo.": "pt-p-747-ex1",
    "Claro, estou escrevendo para você Domingo.": "pt-p-747-ex2",
    "Você é de Porto Alegre?": "pt-b-768-ex1",
    "Desculpe, você é de Porto Alegre?": "pt-b-768-ex2",
    "Quanto custa o assento?": "pt-t-803-ex1",
    "Desculpe, quanto custa o assento?": "pt-t-803-ex2",
    "Estou escrevendo para você mais tarde.": "pt-p-748-ex1",
    "Claro, estou escrevendo para você mais tarde.": "pt-p-748-ex2",
    "Você é de Belém?": "pt-b-769-ex1",
    "Desculpe, você é de Belém?": "pt-b-769-ex2",
    "Perdi o ônibus.": "pt-t-806-ex1",
    "Desculpe, perdi o ônibus.": "pt-t-806-ex2",
    "Estou escrevendo para você em breve.": "pt-p-749-ex1",
    "Claro, estou escrevendo para você em breve.": "pt-p-749-ex2",
    "Você é de Manaus?": "pt-b-770-ex1",
    "Desculpe, você é de Manaus?": "pt-b-770-ex2",
    "Perdi o trem.": "pt-t-807-ex1",
    "Desculpe, perdi o trem.": "pt-t-807-ex2",
    "Estou escrevendo para você às oito.": "pt-p-750-ex1",
    "Claro, estou escrevendo para você às oito.": "pt-p-750-ex2",
    "Você é de Brasília?": "pt-b-771-ex1",
    "Desculpe, você é de Brasília?": "pt-b-771-ex2",
    "Perdi o metrô.": "pt-t-808-ex1",
    "Desculpe, perdi o metrô.": "pt-t-808-ex2",
    "Estou escrevendo para você às nove.": "pt-p-751-ex1",
    "Claro, estou escrevendo para você às nove.": "pt-p-751-ex2",
    "Você é de Goiânia?": "pt-b-772-ex1",
    "Desculpe, você é de Goiânia?": "pt-b-772-ex2",
    "Perdi o bonde.": "pt-t-809-ex1",
    "Desculpe, perdi o bonde.": "pt-t-809-ex2",
    "Estou escrevendo para você às dez.": "pt-p-752-ex1",
    "Claro, estou escrevendo para você às dez.": "pt-p-752-ex2",
    "Você é de Natal?": "pt-b-773-ex1",
    "Desculpe, você é de Natal?": "pt-b-773-ex2",
    "Perdi o táxi.": "pt-t-810-ex1",
    "Desculpe, perdi o táxi.": "pt-t-810-ex2",
    "Estou escrevendo para você ao meio-dia.": "pt-p-753-ex1",
    "Claro, estou escrevendo para você ao meio-dia.": "pt-p-753-ex2",
    "Você é de Maceió?": "pt-b-774-ex1",
    "Desculpe, você é de Maceió?": "pt-b-774-ex2",
    "Perdi o avião.": "pt-t-811-ex1",
    "Desculpe, perdi o avião.": "pt-t-811-ex2",
    "Estou escrevendo para você à meia-noite.": "pt-p-754-ex1",
    "Claro, estou escrevendo para você à meia-noite.": "pt-p-754-ex2",
    "Você é de Vitória?": "pt-b-775-ex1",
    "Desculpe, você é de Vitória?": "pt-b-775-ex2",
    "Perdi o navio.": "pt-t-812-ex1",
    "Desculpe, perdi o navio.": "pt-t-812-ex2",
    "Estou escrevendo para você todos os dias.": "pt-p-755-ex1",
    "Claro, estou escrevendo para você todos os dias.": "pt-p-755-ex2",
    "Você é de Campo Grande?": "pt-b-776-ex1",
    "Desculpe, você é de Campo Grande?": "pt-b-776-ex2",
    "Perdi a balsa.": "pt-t-813-ex1",
    "Desculpe, perdi a balsa.": "pt-t-813-ex2",
    "Estou escrevendo para você todas as manhãs.": "pt-p-756-ex1",
    "Claro, estou escrevendo para você todas as manhãs.": "pt-p-756-ex2",
    "Você é de João Pessoa?": "pt-b-777-ex1",
    "Desculpe, você é de João Pessoa?": "pt-b-777-ex2",
    "Perdi a bicicleta.": "pt-t-814-ex1",
    "Desculpe, perdi a bicicleta.": "pt-t-814-ex2",
    "Estou escrevendo para você todas as noites.": "pt-p-757-ex1",
    "Claro, estou escrevendo para você todas as noites.": "pt-p-757-ex2",
    "Você é de Teresina?": "pt-b-778-ex1",
    "Desculpe, você é de Teresina?": "pt-b-778-ex2",
    "Perdi a scooter.": "pt-t-815-ex1",
    "Desculpe, perdi a scooter.": "pt-t-815-ex2",
    "Estou escrevendo para você uma vez por semana.": "pt-p-758-ex1",
    "Claro, estou escrevendo para você uma vez por semana.": "pt-p-758-ex2",
    "Você é de Cuiabá?": "pt-b-779-ex1",
    "Desculpe, você é de Cuiabá?": "pt-b-779-ex2",
    "Perdi o carro.": "pt-t-816-ex1",
    "Desculpe, perdi o carro.": "pt-t-816-ex2",
    "Estou escrevendo para você duas vezes por mês.": "pt-p-759-ex1",
    "Claro, estou escrevendo para você duas vezes por mês.": "pt-p-759-ex2",
    "Você é de São Luís?": "pt-b-780-ex1",
    "Desculpe, você é de São Luís?": "pt-b-780-ex2",
    "Perdi o ônibus rodoviário.": "pt-t-817-ex1",
    "Desculpe, perdi o ônibus rodoviário.": "pt-t-817-ex2",
    "Estou escrevendo para você este ano.": "pt-p-760-ex1",
    "Claro, estou escrevendo para você este ano.": "pt-p-760-ex2",
    "Você é de Aracaju?": "pt-b-781-ex1",
    "Desculpe, você é de Aracaju?": "pt-b-781-ex2",
    "Perdi a linha de metrô.": "pt-t-818-ex1",
    "Desculpe, perdi a linha de metrô.": "pt-t-818-ex2",
    "Estou escrevendo para você próximo ano.": "pt-p-761-ex1",
    "Claro, estou escrevendo para você próximo ano.": "pt-p-761-ex2",
    "Você é de Campinas?": "pt-b-782-ex1",
    "Desculpe, você é de Campinas?": "pt-b-782-ex2",
    "Perdi o voo.": "pt-t-819-ex1",
    "Desculpe, perdi o voo.": "pt-t-819-ex2",
    "Estou escrevendo para você próximo mês.": "pt-p-762-ex1",
    "Claro, estou escrevendo para você próximo mês.": "pt-p-762-ex2",
    "Você é de Santos?": "pt-b-783-ex1",
    "Desculpe, você é de Santos?": "pt-b-783-ex2",
    "Perdi o bilhete de trem.": "pt-t-820-ex1",
    "Desculpe, perdi o bilhete de trem.": "pt-t-820-ex2",
    "Estou escrevendo para você para confirmar o compromisso.": "pt-p-763-ex1",
    "Prezado cliente, estou escrevendo para você para confirmar o compromisso.": "pt-p-763-ex2",
    "Você é de Olinda?": "pt-b-784-ex1",
    "Desculpe, você é de Olinda?": "pt-b-784-ex2",
    "Perdi o binário.": "pt-t-821-ex1",
    "Desculpe, perdi o binário.": "pt-t-821-ex2",
    "Estou escrevendo para você para pedir um orçamento.": "pt-p-764-ex1",
    "Prezado cliente, estou escrevendo para você para pedir um orçamento.": "pt-p-764-ex2",
    "Você é de Paraty?": "pt-b-785-ex1",
    "Desculpe, você é de Paraty?": "pt-b-785-ex2",
    "Perdi a parada.": "pt-t-822-ex1",
    "Desculpe, perdi a parada.": "pt-t-822-ex2",
    "Estou escrevendo para você para organizar uma reunião.": "pt-p-765-ex1",
    "Prezado cliente, estou escrevendo para você para organizar uma reunião.": "pt-p-765-ex2",
    "Você é de Búzios?": "pt-b-786-ex1",
    "Desculpe, você é de Búzios?": "pt-b-786-ex2",
    "Perdi o ônibus regional.": "pt-t-823-ex1",
    "Desculpe, perdi o ônibus regional.": "pt-t-823-ex2",
    "Estou escrevendo para você para agradecer pela disponibilidade.": "pt-p-766-ex1",
    "Prezado cliente, estou escrevendo para você para agradecer pela disponibilidade.": "pt-p-766-ex2",
    "Você é de Gramado?": "pt-b-787-ex1",
    "Desculpe, você é de Gramado?": "pt-b-787-ex2",
    "Perdi o trem regional.": "pt-t-824-ex1",
    "Desculpe, perdi o trem regional.": "pt-t-824-ex2",
    "Estou escrevendo para você para enviar a fatura.": "pt-p-767-ex1",
    "Prezado cliente, estou escrevendo para você para enviar a fatura.": "pt-p-767-ex2",
    "Você é de Fernando de Noronha?": "pt-b-788-ex1",
    "Desculpe, você é de Fernando de Noronha?": "pt-b-788-ex2",
    "Perdi o barco.": "pt-t-825-ex1",
    "Desculpe, perdi o barco.": "pt-t-825-ex2",
    "Estou escrevendo para você para verificar preços.": "pt-p-768-ex1",
    "Prezado cliente, estou escrevendo para você para verificar preços.": "pt-p-768-ex2",
    "Você é de Ouro Preto?": "pt-b-789-ex1",
    "Desculpe, você é de Ouro Preto?": "pt-b-789-ex2",
    "Perdi o posto de gasolina.": "pt-t-826-ex1",
    "Desculpe, perdi o posto de gasolina.": "pt-t-826-ex2",
    "Estou escrevendo para você para reservar uma mesa.": "pt-p-769-ex1",
    "Prezado cliente, estou escrevendo para você para reservar uma mesa.": "pt-p-769-ex2",
    "Você é de Petrópolis?": "pt-b-790-ex1",
    "Desculpe, você é de Petrópolis?": "pt-b-790-ex2",
    "Perdi o ônibus noturno.": "pt-t-827-ex1",
    "Desculpe, perdi o ônibus noturno.": "pt-t-827-ex2",
    "Estou escrevendo para você para modificar sua reserva.": "pt-p-770-ex1",
    "Prezado cliente, estou escrevendo para você para modificar sua reserva.": "pt-p-770-ex2",
    "Eu gosto muito de ir ao cinema.": "pt-b-791-ex1",
    "Hoje eu gosto muito de ir ao cinema.": "pt-b-791-ex2",
    "Perdi a rodovia.": "pt-t-828-ex1",
    "Desculpe, perdi a rodovia.": "pt-t-828-ex2",
    "Estou escrevendo para você para solicitar um reembolso.": "pt-p-771-ex1",
    "Prezado cliente, estou escrevendo para você para solicitar um reembolso.": "pt-p-771-ex2",
    "Eu gosto muito de dar um passeio.": "pt-b-792-ex1",
    "Hoje eu gosto muito de dar um passeio.": "pt-b-792-ex2",
    "Perdi o bilhete.": "pt-t-829-ex1",
    "Desculpe, perdi o bilhete.": "pt-t-829-ex2",
    "Estou escrevendo para você para enviar uma proposta.": "pt-p-772-ex1",
    "Prezado cliente, estou escrevendo para você para enviar uma proposta.": "pt-p-772-ex2",
    "Eu gosto muito de ler um livro.": "pt-b-793-ex1",
    "Hoje eu gosto muito de ler um livro.": "pt-b-793-ex2",
    "Perdi a passagem.": "pt-t-830-ex1",
    "Desculpe, perdi a passagem.": "pt-t-830-ex2",
    "Estou escrevendo para você para discutir o contrato.": "pt-p-773-ex1",
    "Prezado cliente, estou escrevendo para você para discutir o contrato.": "pt-p-773-ex2",
    "Eu gosto muito de ouvir música.": "pt-b-794-ex1",
    "Hoje eu gosto muito de ouvir música.": "pt-b-794-ex2",
    "Perdi o cartão de embarque.": "pt-t-831-ex1",
    "Desculpe, perdi o cartão de embarque.": "pt-t-831-ex2",
    "Estou escrevendo para você para confirmar entrega.": "pt-p-774-ex1",
    "Prezado cliente, estou escrevendo para você para confirmar entrega.": "pt-p-774-ex2",
    "Eu gosto muito de assistir a um filme.": "pt-b-795-ex1",
    "Hoje eu gosto muito de assistir a um filme.": "pt-b-795-ex2",
    "Perdi a bagagem.": "pt-t-832-ex1",
    "Desculpe, perdi a bagagem.": "pt-t-832-ex2",
    "Estou escrevendo para você para cancelar o pedido.": "pt-p-775-ex1",
    "Prezado cliente, estou escrevendo para você para cancelar o pedido.": "pt-p-775-ex2",
    "Eu gosto muito de cozinhar.": "pt-b-796-ex1",
    "Hoje eu gosto muito de cozinhar.": "pt-b-796-ex2",
    "Perdi o assento.": "pt-t-833-ex1",
    "Desculpe, perdi o assento.": "pt-t-833-ex2",
    "Estou escrevendo para você para mudar o prazo.": "pt-p-776-ex1",
    "Prezado cliente, estou escrevendo para você para mudar o prazo.": "pt-p-776-ex2",
    "Eu gosto muito de sair com amigos.": "pt-b-797-ex1",
    "Hoje eu gosto muito de sair com amigos.": "pt-b-797-ex2",
    "Perdi o atraso.": "pt-t-834-ex1",
    "Desculpe, perdi o atraso.": "pt-t-834-ex2",
    "Estou escrevendo para você para anexar os documentos.": "pt-p-777-ex1",
    "Prezado cliente, estou escrevendo para você para anexar os documentos.": "pt-p-777-ex2",
    "Eu gosto muito de praticar esportes.": "pt-b-798-ex1",
    "Hoje eu gosto muito de praticar esportes.": "pt-b-798-ex2",
    "Perdi a conexão.": "pt-t-835-ex1",
    "Desculpe, perdi a conexão.": "pt-t-835-ex2",
    "Estou escrevendo para você para marcar uma reunião.": "pt-p-778-ex1",
    "Prezado cliente, estou escrevendo para você para marcar uma reunião.": "pt-p-778-ex2",
    "Eu gosto muito de ir para a academia.": "pt-b-799-ex1",
    "Hoje eu gosto muito de ir para a academia.": "pt-b-799-ex2",
    "Onde posso comprar o livro?": "pt-t-836-ex1",
    "Desculpe, onde posso comprar o livro?": "pt-t-836-ex2",
    "Estou escrevendo para você para organizar a viagem.": "pt-p-779-ex1",
    "Prezado cliente, estou escrevendo para você para organizar a viagem.": "pt-p-779-ex2",
    "Eu gosto muito de nadar.": "pt-b-800-ex1",
    "Hoje eu gosto muito de nadar.": "pt-b-800-ex2",
    "Onde posso comprar a chave?": "pt-t-837-ex1",
    "Desculpe, onde posso comprar a chave?": "pt-t-837-ex2",
    "Estou escrevendo para você para verificar disponibilidade.": "pt-p-780-ex1",
    "Prezado cliente, estou escrevendo para você para verificar disponibilidade.": "pt-p-780-ex2",
    "Eu gosto muito de correr.": "pt-b-801-ex1",
    "Hoje eu gosto muito de correr.": "pt-b-801-ex2",
    "Onde posso comprar o telefone?": "pt-t-838-ex1",
    "Desculpe, onde posso comprar o telefone?": "pt-t-838-ex2",
    "Estou escrevendo para você para obter um reembolso.": "pt-p-781-ex1",
    "Prezado cliente, estou escrevendo para você para obter um reembolso.": "pt-p-781-ex2",
    "Eu gosto muito de andar de bicicleta.": "pt-b-802-ex1",
    "Hoje eu gosto muito de andar de bicicleta.": "pt-b-802-ex2",
    "Onde posso comprar a bolsa?": "pt-t-839-ex1",
    "Desculpe, onde posso comprar a bolsa?": "pt-t-839-ex2",
    "Estou escrevendo para você para ter um orçamento.": "pt-p-782-ex1",
    "Prezado cliente, estou escrevendo para você para ter um orçamento.": "pt-p-782-ex2",
    "Eu gosto muito de visitar um museu.": "pt-b-803-ex1",
    "Hoje eu gosto muito de visitar um museu.": "pt-b-803-ex2",
    "Onde posso comprar a carteira?": "pt-t-840-ex1",
    "Desculpe, onde posso comprar a carteira?": "pt-t-840-ex2",
    "Estou escrevendo para você para esclarecer um pedido.": "pt-p-783-ex1",
    "Prezado cliente, estou escrevendo para você para esclarecer um pedido.": "pt-p-783-ex2",
    "Eu gosto muito de ir às compras.": "pt-b-804-ex1",
    "Hoje eu gosto muito de ir às compras.": "pt-b-804-ex2",
    "Onde posso comprar a garrafa?": "pt-t-841-ex1",
    "Desculpe, onde posso comprar a garrafa?": "pt-t-841-ex2",
    "Estou escrevendo para você para confirmar o pedido.": "pt-p-784-ex1",
    "Prezado cliente, estou escrevendo para você para confirmar o pedido.": "pt-p-784-ex2",
    "Eu gosto muito de tomar um café.": "pt-b-805-ex1",
    "Hoje eu gosto muito de tomar um café.": "pt-b-805-ex2",
    "Onde posso comprar o copo?": "pt-t-842-ex1",
    "Desculpe, onde posso comprar o copo?": "pt-t-842-ex2",
    "Estou escrevendo para você para verificar o status do pedido.": "pt-p-785-ex1",
    "Prezado cliente, estou escrevendo para você para verificar o status do pedido.": "pt-p-785-ex2",
    "Eu gosto muito de tirar uma foto.": "pt-b-806-ex1",
    "Hoje eu gosto muito de tirar uma foto.": "pt-b-806-ex2",
    "Onde posso comprar o prato?": "pt-t-843-ex1",
    "Desculpe, onde posso comprar o prato?": "pt-t-843-ex2",
    "Estou escrevendo para você para deixar uma mensagem.": "pt-p-786-ex1",
    "Prezado cliente, estou escrevendo para você para deixar uma mensagem.": "pt-p-786-ex2",
    "Eu gosto muito de jogar futebol.": "pt-b-807-ex1",
    "Hoje eu gosto muito de jogar futebol.": "pt-b-807-ex2",
    "Onde posso comprar o garfo?": "pt-t-844-ex1",
    "Desculpe, onde posso comprar o garfo?": "pt-t-844-ex2",
    "Estou escrevendo para você para agendar uma entrevista.": "pt-p-787-ex1",
    "Prezado cliente, estou escrevendo para você para agendar uma entrevista.": "pt-p-787-ex2",
    "Eu gosto muito de tocar violão.": "pt-b-808-ex1",
    "Hoje eu gosto muito de tocar violão.": "pt-b-808-ex2",
    "Onde posso comprar a faca?": "pt-t-845-ex1",
    "Desculpe, onde posso comprar a faca?": "pt-t-845-ex2",
    "Estou escrevendo para você para mudar a data.": "pt-p-788-ex1",
    "Prezado cliente, estou escrevendo para você para mudar a data.": "pt-p-788-ex2",
    "Eu gosto muito de dançar.": "pt-b-809-ex1",
    "Hoje eu gosto muito de dançar.": "pt-b-809-ex2",
    "Onde posso comprar a colher?": "pt-t-846-ex1",
    "Desculpe, onde posso comprar a colher?": "pt-t-846-ex2",
    "Estou escrevendo para você para iniciar uma colaboração.": "pt-p-789-ex1",
    "Prezado cliente, estou escrevendo para você para iniciar uma colaboração.": "pt-p-789-ex2",
    "Eu gosto muito de cantar.": "pt-b-810-ex1",
    "Hoje eu gosto muito de cantar.": "pt-b-810-ex2",
    "Onde posso comprar a xícara?": "pt-t-847-ex1",
    "Desculpe, onde posso comprar a xícara?": "pt-t-847-ex2",
    "Estou escrevendo para você para marcar uma consulta.": "pt-p-790-ex1",
    "Prezado cliente, estou escrevendo para você para marcar uma consulta.": "pt-p-790-ex2",
    "Eu gosto muito de dormir tarde.": "pt-b-811-ex1",
    "Hoje eu gosto muito de dormir tarde.": "pt-b-811-ex2",
    "Onde posso comprar o bilhete?": "pt-t-848-ex1",
    "Desculpe, onde posso comprar o bilhete?": "pt-t-848-ex2",
    "Estou escrevendo para você para pagar o sinal.": "pt-p-791-ex1",
    "Prezado cliente, estou escrevendo para você para pagar o sinal.": "pt-p-791-ex2",
    "Eu gosto muito de fazer uma viagem.": "pt-b-812-ex1",
    "Hoje eu gosto muito de fazer uma viagem.": "pt-b-812-ex2",
    "Onde posso comprar o mapa?": "pt-t-849-ex1",
    "Desculpe, onde posso comprar o mapa?": "pt-t-849-ex2",
    "Estou escrevendo para você para receber uma cotação.": "pt-p-792-ex1",
    "Prezado cliente, estou escrevendo para você para receber uma cotação.": "pt-p-792-ex2",
    "Eu gosto muito de ir para o mar.": "pt-b-813-ex1",
    "Hoje eu gosto muito de ir para o mar.": "pt-b-813-ex2",
    "Onde posso comprar a jaqueta?": "pt-t-850-ex1",
    "Desculpe, onde posso comprar a jaqueta?": "pt-t-850-ex2",
    "Peço para confirmar o compromisso.": "pt-p-793-ex1",
    "Prezado cliente, peço para confirmar o compromisso.": "pt-p-793-ex2",
    "Eu gosto muito de ir para as montanhas.": "pt-b-814-ex1",
    "Hoje eu gosto muito de ir para as montanhas.": "pt-b-814-ex2",
    "Onde posso comprar o guarda-chuva?": "pt-t-851-ex1",
    "Desculpe, onde posso comprar o guarda-chuva?": "pt-t-851-ex2",
    "Peço para pedir um orçamento.": "pt-p-794-ex1",
    "Prezado cliente, peço para pedir um orçamento.": "pt-p-794-ex2",
    "Eu gosto muito de fazer um piquenique.": "pt-b-815-ex1",
    "Hoje eu gosto muito de fazer um piquenique.": "pt-b-815-ex2",
    "Onde posso comprar a caneta?": "pt-t-852-ex1",
    "Desculpe, onde posso comprar a caneta?": "pt-t-852-ex2",
    "Peço para organizar uma reunião.": "pt-p-795-ex1",
    "Prezado cliente, peço para organizar uma reunião.": "pt-p-795-ex2",
    "Eu gosto muito de escrever uma carta.": "pt-b-816-ex1",
    "Hoje eu gosto muito de escrever uma carta.": "pt-b-816-ex2",
    "Onde posso comprar o caderno?": "pt-t-853-ex1",
    "Desculpe, onde posso comprar o caderno?": "pt-t-853-ex2",
    "Peço para agradecer pela disponibilidade.": "pt-p-796-ex1",
    "Prezado cliente, peço para agradecer pela disponibilidade.": "pt-p-796-ex2",
    "Eu gosto muito de aprender português.": "pt-b-817-ex1",
    "Hoje eu gosto muito de aprender português.": "pt-b-817-ex2",
    "Onde posso comprar a cadeira?": "pt-t-854-ex1",
    "Desculpe, onde posso comprar a cadeira?": "pt-t-854-ex2",
    "Peço para enviar a fatura.": "pt-p-797-ex1",
    "Prezado cliente, peço para enviar a fatura.": "pt-p-797-ex2",
    "Eu gosto muito de fazer lição de casa.": "pt-b-818-ex1",
    "Hoje eu gosto muito de fazer lição de casa.": "pt-b-818-ex2",
    "Onde posso comprar a mesa?": "pt-t-855-ex1",
    "Desculpe, onde posso comprar a mesa?": "pt-t-855-ex2",
    "Peço para verificar preços.": "pt-p-798-ex1",
    "Prezado cliente, peço para verificar preços.": "pt-p-798-ex2",
    "Eu gosto muito de limpar a casa.": "pt-b-819-ex1",
    "Hoje eu gosto muito de limpar a casa.": "pt-b-819-ex2",
    "Onde posso comprar o espelho?": "pt-t-856-ex1",
    "Desculpe, onde posso comprar o espelho?": "pt-t-856-ex2",
    "Peço para reservar uma mesa.": "pt-p-799-ex1",
    "Prezado cliente, peço para reservar uma mesa.": "pt-p-799-ex2",
    "Eu gosto muito de fazer as compras.": "pt-b-820-ex1",
    "Hoje eu gosto muito de fazer as compras.": "pt-b-820-ex2",
    "Onde posso comprar a toalha?": "pt-t-857-ex1",
    "Desculpe, onde posso comprar a toalha?": "pt-t-857-ex2",
    "Peço para modificar sua reserva.": "pt-p-800-ex1",
    "Prezado cliente, peço para modificar sua reserva.": "pt-p-800-ex2",
    "Eu não gosto de ir ao cinema.": "pt-b-821-ex1",
    "Exatamente eu não gosto de ir ao cinema.": "pt-b-821-ex2",
    "Onde posso comprar a escova de dentes?": "pt-t-858-ex1",
    "Desculpe, onde posso comprar a escova de dentes?": "pt-t-858-ex2",
    "Peço para solicitar um reembolso.": "pt-p-801-ex1",
    "Prezado cliente, peço para solicitar um reembolso.": "pt-p-801-ex2",
    "Eu não gosto de dar um passeio.": "pt-b-822-ex1",
    "Exatamente eu não gosto de dar um passeio.": "pt-b-822-ex2",
    "Onde posso comprar o creme?": "pt-t-859-ex1",
    "Desculpe, onde posso comprar o creme?": "pt-t-859-ex2",
    "Peço para enviar uma proposta.": "pt-p-802-ex1",
    "Prezado cliente, peço para enviar uma proposta.": "pt-p-802-ex2",
    "Eu não gosto de ler um livro.": "pt-b-823-ex1",
    "Exatamente eu não gosto de ler um livro.": "pt-b-823-ex2",
    "Onde posso comprar o carregador?": "pt-t-860-ex1",
    "Desculpe, onde posso comprar o carregador?": "pt-t-860-ex2",
    "Peço para discutir o contrato.": "pt-p-803-ex1",
    "Prezado cliente, peço para discutir o contrato.": "pt-p-803-ex2",
    "Eu não gosto de ouvir música.": "pt-b-824-ex1",
    "Exatamente eu não gosto de ouvir música.": "pt-b-824-ex2",
    "Onde posso comprar o fone de ouvido?": "pt-t-861-ex1",
    "Desculpe, onde posso comprar o fone de ouvido?": "pt-t-861-ex2",
    "Peço para confirmar entrega.": "pt-p-804-ex1",
    "Prezado cliente, peço para confirmar entrega.": "pt-p-804-ex2",
    "Eu não gosto de assistir a um filme.": "pt-b-825-ex1",
    "Exatamente eu não gosto de assistir a um filme.": "pt-b-825-ex2",
    "Onde posso comprar a pilha?": "pt-t-862-ex1",
    "Desculpe, onde posso comprar a pilha?": "pt-t-862-ex2",
    "Peço para cancelar o pedido.": "pt-p-805-ex1",
    "Prezado cliente, peço para cancelar o pedido.": "pt-p-805-ex2",
    "Eu não gosto de cozinhar.": "pt-b-826-ex1",
    "Exatamente eu não gosto de cozinhar.": "pt-b-826-ex2",
    "Onde posso comprar o passaporte?": "pt-t-863-ex1",
    "Desculpe, onde posso comprar o passaporte?": "pt-t-863-ex2",
    "Peço para mudar o prazo.": "pt-p-806-ex1",
    "Prezado cliente, peço para mudar o prazo.": "pt-p-806-ex2",
    "Eu não gosto de sair com amigos.": "pt-b-827-ex1",
    "Exatamente eu não gosto de sair com amigos.": "pt-b-827-ex2",
    "Onde posso comprar a mala?": "pt-t-864-ex1",
    "Desculpe, onde posso comprar a mala?": "pt-t-864-ex2",
    "Peço para anexar os documentos.": "pt-p-807-ex1",
    "Prezado cliente, peço para anexar os documentos.": "pt-p-807-ex2",
    "Eu não gosto de praticar esportes.": "pt-b-828-ex1",
    "Exatamente eu não gosto de praticar esportes.": "pt-b-828-ex2",
    "Onde posso comprar o cartão?": "pt-t-865-ex1",
    "Desculpe, onde posso comprar o cartão?": "pt-t-865-ex2",
    "Peço para marcar uma reunião.": "pt-p-808-ex1",
    "Prezado cliente, peço para marcar uma reunião.": "pt-p-808-ex2",
    "Eu não gosto de ir para a academia.": "pt-b-829-ex1",
    "Exatamente eu não gosto de ir para a academia.": "pt-b-829-ex2",
    "Quanto custa uma camisa?": "pt-t-866-ex1",
    "Desculpe, quanto custa uma camisa?": "pt-t-866-ex2",
    "Peço para organizar a viagem.": "pt-p-809-ex1",
    "Prezado cliente, peço para organizar a viagem.": "pt-p-809-ex2",
    "Eu não gosto de nadar.": "pt-b-830-ex1",
    "Exatamente eu não gosto de nadar.": "pt-b-830-ex2",
    "Quanto custa uma camiseta?": "pt-t-867-ex1",
    "Desculpe, quanto custa uma camiseta?": "pt-t-867-ex2",
    "Peço para verificar disponibilidade.": "pt-p-810-ex1",
    "Prezado cliente, peço para verificar disponibilidade.": "pt-p-810-ex2",
    "Eu não gosto de correr.": "pt-b-831-ex1",
    "Exatamente eu não gosto de correr.": "pt-b-831-ex2",
    "Quanto custa um suéter?": "pt-t-868-ex1",
    "Desculpe, quanto custa um suéter?": "pt-t-868-ex2",
    "Peço para obter um reembolso.": "pt-p-811-ex1",
    "Prezado cliente, peço para obter um reembolso.": "pt-p-811-ex2",
    "Eu não gosto de andar de bicicleta.": "pt-b-832-ex1",
    "Exatamente eu não gosto de andar de bicicleta.": "pt-b-832-ex2",
    "Quanto custa uma jaqueta?": "pt-t-869-ex1",
    "Desculpe, quanto custa uma jaqueta?": "pt-t-869-ex2",
    "Peço para ter um orçamento.": "pt-p-812-ex1",
    "Prezado cliente, peço para ter um orçamento.": "pt-p-812-ex2",
    "Eu não gosto de visitar um museu.": "pt-b-833-ex1",
    "Exatamente eu não gosto de visitar um museu.": "pt-b-833-ex2",
    "Quanto custa um casaco?": "pt-t-870-ex1",
    "Desculpe, quanto custa um casaco?": "pt-t-870-ex2",
    "Peço para esclarecer um pedido.": "pt-p-813-ex1",
    "Prezado cliente, peço para esclarecer um pedido.": "pt-p-813-ex2",
    "Eu não gosto de ir às compras.": "pt-b-834-ex1",
    "Exatamente eu não gosto de ir às compras.": "pt-b-834-ex2",
    "Quanto custa um vestido?": "pt-t-871-ex1",
    "Desculpe, quanto custa um vestido?": "pt-t-871-ex2",
    "Peço para confirmar o pedido.": "pt-p-814-ex1",
    "Prezado cliente, peço para confirmar o pedido.": "pt-p-814-ex2",
    "Eu não gosto de tomar um café.": "pt-b-835-ex1",
    "Exatamente eu não gosto de tomar um café.": "pt-b-835-ex2",
    "Quanto custa uma saia?": "pt-t-872-ex1",
    "Desculpe, quanto custa uma saia?": "pt-t-872-ex2",
    "Peço para verificar o status do pedido.": "pt-p-815-ex1",
    "Prezado cliente, peço para verificar o status do pedido.": "pt-p-815-ex2",
    "Eu não gosto de tirar uma foto.": "pt-b-836-ex1",
    "Exatamente eu não gosto de tirar uma foto.": "pt-b-836-ex2",
    "Quanto custa um par de calças?": "pt-t-873-ex1",
    "Desculpe, quanto custa um par de calças?": "pt-t-873-ex2",
    "Peço para deixar uma mensagem.": "pt-p-816-ex1",
    "Prezado cliente, peço para deixar uma mensagem.": "pt-p-816-ex2",
    "Eu não gosto de jogar futebol.": "pt-b-837-ex1",
    "Exatamente eu não gosto de jogar futebol.": "pt-b-837-ex2",
    "Quanto custa um par de sapatos?": "pt-t-874-ex1",
    "Desculpe, quanto custa um par de sapatos?": "pt-t-874-ex2",
    "Peço para agendar uma entrevista.": "pt-p-817-ex1",
    "Prezado cliente, peço para agendar uma entrevista.": "pt-p-817-ex2",
    "Eu não gosto de tocar violão.": "pt-b-838-ex1",
    "Exatamente eu não gosto de tocar violão.": "pt-b-838-ex2",
    "Quanto custa um par de botas?": "pt-t-875-ex1",
    "Desculpe, quanto custa um par de botas?": "pt-t-875-ex2",
    "Peço para mudar a data.": "pt-p-818-ex1",
    "Prezado cliente, peço para mudar a data.": "pt-p-818-ex2",
    "Eu não gosto de dançar.": "pt-b-839-ex1",
    "Exatamente eu não gosto de dançar.": "pt-b-839-ex2",
    "Quanto custa uma gravata?": "pt-t-876-ex1",
    "Desculpe, quanto custa uma gravata?": "pt-t-876-ex2",
    "Peço para iniciar uma colaboração.": "pt-p-819-ex1",
    "Prezado cliente, peço para iniciar uma colaboração.": "pt-p-819-ex2",
    "Eu não gosto de cantar.": "pt-b-840-ex1",
    "Exatamente eu não gosto de cantar.": "pt-b-840-ex2",
    "Quanto custa um lenço?": "pt-t-877-ex1",
    "Desculpe, quanto custa um lenço?": "pt-t-877-ex2",
    "Peço para marcar uma consulta.": "pt-p-820-ex1",
    "Prezado cliente, peço para marcar uma consulta.": "pt-p-820-ex2",
    "Eu não gosto de dormir tarde.": "pt-b-841-ex1",
    "Exatamente eu não gosto de dormir tarde.": "pt-b-841-ex2",
    "Quanto custa um chapéu?": "pt-t-878-ex1",
    "Desculpe, quanto custa um chapéu?": "pt-t-878-ex2",
    "Peço para pagar o sinal.": "pt-p-821-ex1",
    "Prezado cliente, peço para pagar o sinal.": "pt-p-821-ex2",
    "Eu não gosto de fazer uma viagem.": "pt-b-842-ex1",
    "Exatamente eu não gosto de fazer uma viagem.": "pt-b-842-ex2",
    "Quanto custa algumas luvas?": "pt-t-879-ex1",
    "Desculpe, quanto custa algumas luvas?": "pt-t-879-ex2",
    "Peço para receber uma cotação.": "pt-p-822-ex1",
    "Prezado cliente, peço para receber uma cotação.": "pt-p-822-ex2",
    "Eu não gosto de ir para o mar.": "pt-b-843-ex1",
    "Exatamente eu não gosto de ir para o mar.": "pt-b-843-ex2",
    "Quanto custa um par de meias?": "pt-t-880-ex1",
    "Desculpe, quanto custa um par de meias?": "pt-t-880-ex2",
    "Queria pedir-lhe para confirmar o compromisso.": "pt-p-823-ex1",
    "Prezado cliente, queria pedir-lhe para confirmar o compromisso.": "pt-p-823-ex2",
    "Eu não gosto de ir para as montanhas.": "pt-b-844-ex1",
    "Exatamente eu não gosto de ir para as montanhas.": "pt-b-844-ex2",
    "Quanto custa um par de óculos?": "pt-t-881-ex1",
    "Desculpe, quanto custa um par de óculos?": "pt-t-881-ex2",
    "Queria pedir-lhe para pedir um orçamento.": "pt-p-824-ex1",
    "Prezado cliente, queria pedir-lhe para pedir um orçamento.": "pt-p-824-ex2",
    "Eu não gosto de fazer um piquenique.": "pt-b-845-ex1",
    "Exatamente eu não gosto de fazer um piquenique.": "pt-b-845-ex2",
    "Quanto custa um relógio?": "pt-t-882-ex1",
    "Desculpe, quanto custa um relógio?": "pt-t-882-ex2",
    "Queria pedir-lhe para organizar uma reunião.": "pt-p-825-ex1",
    "Prezado cliente, queria pedir-lhe para organizar uma reunião.": "pt-p-825-ex2",
    "Eu não gosto de escrever uma carta.": "pt-b-846-ex1",
    "Exatamente eu não gosto de escrever uma carta.": "pt-b-846-ex2",
    "Quanto custa uma bolsa?": "pt-t-883-ex1",
    "Desculpe, quanto custa uma bolsa?": "pt-t-883-ex2",
    "Queria pedir-lhe para agradecer pela disponibilidade.": "pt-p-826-ex1",
    "Prezado cliente, queria pedir-lhe para agradecer pela disponibilidade.": "pt-p-826-ex2",
    "Eu não gosto de aprender português.": "pt-b-847-ex1",
    "Exatamente eu não gosto de aprender português.": "pt-b-847-ex2",
    "Quanto custa uma mochila?": "pt-t-884-ex1",
    "Desculpe, quanto custa uma mochila?": "pt-t-884-ex2",
    "Queria pedir-lhe para enviar a fatura.": "pt-p-827-ex1",
    "Prezado cliente, queria pedir-lhe para enviar a fatura.": "pt-p-827-ex2",
    "Eu não gosto de fazer lição de casa.": "pt-b-848-ex1",
    "Exatamente eu não gosto de fazer lição de casa.": "pt-b-848-ex2",
    "Quanto custa um cinto?": "pt-t-885-ex1",
    "Desculpe, quanto custa um cinto?": "pt-t-885-ex2",
    "Queria pedir-lhe para verificar preços.": "pt-p-828-ex1",
    "Prezado cliente, queria pedir-lhe para verificar preços.": "pt-p-828-ex2",
    "Eu não gosto de limpar a casa.": "pt-b-849-ex1",
    "Exatamente eu não gosto de limpar a casa.": "pt-b-849-ex2",
    "Quanto custa um anel?": "pt-t-886-ex1",
    "Desculpe, quanto custa um anel?": "pt-t-886-ex2",
    "Queria pedir-lhe para reservar uma mesa.": "pt-p-829-ex1",
    "Prezado cliente, queria pedir-lhe para reservar uma mesa.": "pt-p-829-ex2",
    "Eu não gosto de fazer as compras.": "pt-b-850-ex1",
    "Exatamente eu não gosto de fazer as compras.": "pt-b-850-ex2",
    "Quanto custa um colar?": "pt-t-887-ex1",
    "Desculpe, quanto custa um colar?": "pt-t-887-ex2",
    "Queria pedir-lhe para modificar sua reserva.": "pt-p-830-ex1",
    "Prezado cliente, queria pedir-lhe para modificar sua reserva.": "pt-p-830-ex2",
    "um café é muito bom.": "pt-b-851-ex1",
    "Hum, um café é muito bom.": "pt-b-851-ex2",
    "Quanto custa uma pulseira?": "pt-t-888-ex1",
    "Desculpe, quanto custa uma pulseira?": "pt-t-888-ex2",
    "Queria pedir-lhe para solicitar um reembolso.": "pt-p-831-ex1",
    "Prezado cliente, queria pedir-lhe para solicitar um reembolso.": "pt-p-831-ex2",
    "um chá é muito bom.": "pt-b-852-ex1",
    "Hum, um chá é muito bom.": "pt-b-852-ex2",
    "Quanto custa um moletom?": "pt-t-889-ex1",
    "Desculpe, quanto custa um moletom?": "pt-t-889-ex2",
    "Queria pedir-lhe para enviar uma proposta.": "pt-p-832-ex1",
    "Prezado cliente, queria pedir-lhe para enviar uma proposta.": "pt-p-832-ex2",
    "um capuccino é muito bom.": "pt-b-853-ex1",
    "Hum, um capuccino é muito bom.": "pt-b-853-ex2",
    "Quanto custa um maiô?": "pt-t-890-ex1",
    "Desculpe, quanto custa um maiô?": "pt-t-890-ex2",
    "Queria pedir-lhe para discutir o contrato.": "pt-p-833-ex1",
    "Prezado cliente, queria pedir-lhe para discutir o contrato.": "pt-p-833-ex2",
    "um copo de água é muito bom.": "pt-b-854-ex1",
    "Hum, um copo de água é muito bom.": "pt-b-854-ex2",
    "Quanto custa um pijama?": "pt-t-891-ex1",
    "Desculpe, quanto custa um pijama?": "pt-t-891-ex2",
    "Queria pedir-lhe para confirmar entrega.": "pt-p-834-ex1",
    "Prezado cliente, queria pedir-lhe para confirmar entrega.": "pt-p-834-ex2",
    "uma cerveja é muito bom.": "pt-b-855-ex1",
    "Hum, uma cerveja é muito bom.": "pt-b-855-ex2",
    "Quanto custa um terno?": "pt-t-892-ex1",
    "Desculpe, quanto custa um terno?": "pt-t-892-ex2",
    "Queria pedir-lhe para cancelar o pedido.": "pt-p-835-ex1",
    "Prezado cliente, queria pedir-lhe para cancelar o pedido.": "pt-p-835-ex2",
    "um suco de laranja é muito bom.": "pt-b-856-ex1",
    "Hum, um suco de laranja é muito bom.": "pt-b-856-ex2",
    "Quanto custa um paletó?": "pt-t-893-ex1",
    "Desculpe, quanto custa um paletó?": "pt-t-893-ex2",
    "Queria pedir-lhe para mudar o prazo.": "pt-p-836-ex1",
    "Prezado cliente, queria pedir-lhe para mudar o prazo.": "pt-p-836-ex2",
    "um chocolate quente é muito bom.": "pt-b-857-ex1",
    "Hum, um chocolate quente é muito bom.": "pt-b-857-ex2",
    "Quanto custa uma camisa pólo?": "pt-t-894-ex1",
    "Desculpe, quanto custa uma camisa pólo?": "pt-t-894-ex2",
    "Queria pedir-lhe para anexar os documentos.": "pt-p-837-ex1",
    "Prezado cliente, queria pedir-lhe para anexar os documentos.": "pt-p-837-ex2",
    "um copo de vinho é muito bom.": "pt-b-858-ex1",
    "Hum, um copo de vinho é muito bom.": "pt-b-858-ex2",
    "Quanto custa um par de jeans?": "pt-t-895-ex1",
    "Desculpe, quanto custa um par de jeans?": "pt-t-895-ex2",
    "Queria pedir-lhe para marcar uma reunião.": "pt-p-838-ex1",
    "Prezado cliente, queria pedir-lhe para marcar uma reunião.": "pt-p-838-ex2",
    "uma limonada é muito bom.": "pt-b-859-ex1",
    "Hum, uma limonada é muito bom.": "pt-b-859-ex2",
    "Posso experimentar uma camisa?": "pt-t-896-ex1",
    "Desculpe, posso experimentar uma camisa?": "pt-t-896-ex2",
    "Queria pedir-lhe para organizar a viagem.": "pt-p-839-ex1",
    "Prezado cliente, queria pedir-lhe para organizar a viagem.": "pt-p-839-ex2",
    "uma laranjada é muito bom.": "pt-b-860-ex1",
    "Hum, uma laranjada é muito bom.": "pt-b-860-ex2",
    "Posso experimentar uma camiseta?": "pt-t-897-ex1",
    "Desculpe, posso experimentar uma camiseta?": "pt-t-897-ex2",
    "Queria pedir-lhe para verificar disponibilidade.": "pt-p-840-ex1",
    "Prezado cliente, queria pedir-lhe para verificar disponibilidade.": "pt-p-840-ex2",
    "uma água com gás é muito bom.": "pt-b-861-ex1",
    "Hum, uma água com gás é muito bom.": "pt-b-861-ex2",
    "Posso experimentar um suéter?": "pt-t-898-ex1",
    "Desculpe, posso experimentar um suéter?": "pt-t-898-ex2",
    "Queria pedir-lhe para obter um reembolso.": "pt-p-841-ex1",
    "Prezado cliente, queria pedir-lhe para obter um reembolso.": "pt-p-841-ex2",
    "um café com leite é muito bom.": "pt-b-862-ex1",
    "Hum, um café com leite é muito bom.": "pt-b-862-ex2",
    "Posso experimentar uma jaqueta?": "pt-t-899-ex1",
    "Desculpe, posso experimentar uma jaqueta?": "pt-t-899-ex2",
    "Queria pedir-lhe para ter um orçamento.": "pt-p-842-ex1",
    "Prezado cliente, queria pedir-lhe para ter um orçamento.": "pt-p-842-ex2",
    "um suco é muito bom.": "pt-b-863-ex1",
    "Hum, um suco é muito bom.": "pt-b-863-ex2",
    "Posso experimentar um casaco?": "pt-t-900-ex1",
    "Desculpe, posso experimentar um casaco?": "pt-t-900-ex2",
    "Queria pedir-lhe para esclarecer um pedido.": "pt-p-843-ex1",
    "Prezado cliente, queria pedir-lhe para esclarecer um pedido.": "pt-p-843-ex2",
    "um chá de limão é muito bom.": "pt-b-864-ex1",
    "Hum, um chá de limão é muito bom.": "pt-b-864-ex2",
    "Posso experimentar um vestido?": "pt-t-901-ex1",
    "Desculpe, posso experimentar um vestido?": "pt-t-901-ex2",
    "Queria pedir-lhe para confirmar o pedido.": "pt-p-844-ex1",
    "Prezado cliente, queria pedir-lhe para confirmar o pedido.": "pt-p-844-ex2",
    "um sorvete é muito bom.": "pt-b-865-ex1",
    "Hum, um sorvete é muito bom.": "pt-b-865-ex2",
    "Posso experimentar uma saia?": "pt-t-902-ex1",
    "Desculpe, posso experimentar uma saia?": "pt-t-902-ex2",
    "Queria pedir-lhe para verificar o status do pedido.": "pt-p-845-ex1",
    "Prezado cliente, queria pedir-lhe para verificar o status do pedido.": "pt-p-845-ex2",
    "um sanduíche é muito bom.": "pt-b-866-ex1",
    "Hum, um sanduíche é muito bom.": "pt-b-866-ex2",
    "Posso experimentar um par de calças?": "pt-t-903-ex1",
    "Desculpe, posso experimentar um par de calças?": "pt-t-903-ex2",
    "Queria pedir-lhe para deixar uma mensagem.": "pt-p-846-ex1",
    "Prezado cliente, queria pedir-lhe para deixar uma mensagem.": "pt-p-846-ex2",
    "uma pizza é muito bom.": "pt-b-867-ex1",
    "Hum, uma pizza é muito bom.": "pt-b-867-ex2",
    "Posso experimentar um par de sapatos?": "pt-t-904-ex1",
    "Desculpe, posso experimentar um par de sapatos?": "pt-t-904-ex2",
    "Queria pedir-lhe para agendar uma entrevista.": "pt-p-847-ex1",
    "Prezado cliente, queria pedir-lhe para agendar uma entrevista.": "pt-p-847-ex2",
    "um prato de macarrão é muito bom.": "pt-b-868-ex1",
    "Hum, um prato de macarrão é muito bom.": "pt-b-868-ex2",
    "Posso experimentar um par de botas?": "pt-t-905-ex1",
    "Desculpe, posso experimentar um par de botas?": "pt-t-905-ex2",
    "Queria pedir-lhe para mudar a data.": "pt-p-848-ex1",
    "Prezado cliente, queria pedir-lhe para mudar a data.": "pt-p-848-ex2",
    "uma sobremesa é muito bom.": "pt-b-869-ex1",
    "Hum, uma sobremesa é muito bom.": "pt-b-869-ex2",
    "Posso experimentar uma gravata?": "pt-t-906-ex1",
    "Desculpe, posso experimentar uma gravata?": "pt-t-906-ex2",
    "Queria pedir-lhe para iniciar uma colaboração.": "pt-p-849-ex1",
    "Prezado cliente, queria pedir-lhe para iniciar uma colaboração.": "pt-p-849-ex2",
    "a conta é muito bom.": "pt-b-870-ex1",
    "Hum, a conta é muito bom.": "pt-b-870-ex2",
    "Posso experimentar um lenço?": "pt-t-907-ex1",
    "Desculpe, posso experimentar um lenço?": "pt-t-907-ex2",
    "Queria pedir-lhe para marcar uma consulta.": "pt-p-850-ex1",
    "Prezado cliente, queria pedir-lhe para marcar uma consulta.": "pt-p-850-ex2",
    "um croissant é muito bom.": "pt-b-871-ex1",
    "Hum, um croissant é muito bom.": "pt-b-871-ex2",
    "Posso experimentar um chapéu?": "pt-t-908-ex1",
    "Desculpe, posso experimentar um chapéu?": "pt-t-908-ex2",
    "Queria pedir-lhe para pagar o sinal.": "pt-p-851-ex1",
    "Prezado cliente, queria pedir-lhe para pagar o sinal.": "pt-p-851-ex2",
    "um brioche é muito bom.": "pt-b-872-ex1",
    "Hum, um brioche é muito bom.": "pt-b-872-ex2",
    "Posso experimentar algumas luvas?": "pt-t-909-ex1",
    "Desculpe, posso experimentar algumas luvas?": "pt-t-909-ex2",
    "Queria pedir-lhe para receber uma cotação.": "pt-p-852-ex1",
    "Prezado cliente, queria pedir-lhe para receber uma cotação.": "pt-p-852-ex2",
    "um toast é muito bom.": "pt-b-873-ex1",
    "Hum, um toast é muito bom.": "pt-b-873-ex2",
    "Posso experimentar um par de meias?": "pt-t-910-ex1",
    "Desculpe, posso experimentar um par de meias?": "pt-t-910-ex2",
    "Posso confirmar o compromisso?": "pt-p-853-ex1",
    "Bom dia, posso confirmar o compromisso?": "pt-p-853-ex2",
    "um primeiro prato é muito bom.": "pt-b-874-ex1",
    "Hum, um primeiro prato é muito bom.": "pt-b-874-ex2",
    "Posso experimentar um par de óculos?": "pt-t-911-ex1",
    "Desculpe, posso experimentar um par de óculos?": "pt-t-911-ex2",
    "Posso pedir um orçamento?": "pt-p-854-ex1",
    "Bom dia, posso pedir um orçamento?": "pt-p-854-ex2",
    "um prato principal é muito bom.": "pt-b-875-ex1",
    "Hum, um prato principal é muito bom.": "pt-b-875-ex2",
    "Posso experimentar um relógio?": "pt-t-912-ex1",
    "Desculpe, posso experimentar um relógio?": "pt-t-912-ex2",
    "Posso organizar uma reunião?": "pt-p-855-ex1",
    "Bom dia, posso organizar uma reunião?": "pt-p-855-ex2",
    "um acompanhamento é muito bom.": "pt-b-876-ex1",
    "Hum, um acompanhamento é muito bom.": "pt-b-876-ex2",
    "Posso experimentar uma bolsa?": "pt-t-913-ex1",
    "Desculpe, posso experimentar uma bolsa?": "pt-t-913-ex2",
    "Posso agradecer pela disponibilidade?": "pt-p-856-ex1",
    "Bom dia, posso agradecer pela disponibilidade?": "pt-p-856-ex2",
    "uma salada é muito bom.": "pt-b-877-ex1",
    "Hum, uma salada é muito bom.": "pt-b-877-ex2",
    "Posso experimentar uma mochila?": "pt-t-914-ex1",
    "Desculpe, posso experimentar uma mochila?": "pt-t-914-ex2",
    "Posso enviar a fatura?": "pt-p-857-ex1",
    "Bom dia, posso enviar a fatura?": "pt-p-857-ex2",
    "uma água sem gás é muito bom.": "pt-b-878-ex1",
    "Hum, uma água sem gás é muito bom.": "pt-b-878-ex2",
    "Posso experimentar um cinto?": "pt-t-915-ex1",
    "Desculpe, posso experimentar um cinto?": "pt-t-915-ex2",
    "Posso verificar preços?": "pt-p-858-ex1",
    "Bom dia, posso verificar preços?": "pt-p-858-ex2",
    "um vinho tinto é muito bom.": "pt-b-879-ex1",
    "Hum, um vinho tinto é muito bom.": "pt-b-879-ex2",
    "Posso experimentar um anel?": "pt-t-916-ex1",
    "Desculpe, posso experimentar um anel?": "pt-t-916-ex2",
    "Posso reservar uma mesa?": "pt-p-859-ex1",
    "Bom dia, posso reservar uma mesa?": "pt-p-859-ex2",
    "um prosecco é muito bom.": "pt-b-880-ex1",
    "Hum, um prosecco é muito bom.": "pt-b-880-ex2",
    "Posso experimentar um colar?": "pt-t-917-ex1",
    "Desculpe, posso experimentar um colar?": "pt-t-917-ex2",
    "Posso modificar sua reserva?": "pt-p-860-ex1",
    "Bom dia, posso modificar sua reserva?": "pt-p-860-ex2",
    "Quem é minha mãe?": "pt-b-881-ex1",
    "Desculpe, quem é minha mãe?": "pt-b-881-ex2",
    "Posso experimentar uma pulseira?": "pt-t-918-ex1",
    "Desculpe, posso experimentar uma pulseira?": "pt-t-918-ex2",
    "Posso solicitar um reembolso?": "pt-p-861-ex1",
    "Bom dia, posso solicitar um reembolso?": "pt-p-861-ex2",
    "Quem é meu pai?": "pt-b-882-ex1",
    "Desculpe, quem é meu pai?": "pt-b-882-ex2",
    "Posso experimentar um moletom?": "pt-t-919-ex1",
    "Desculpe, posso experimentar um moletom?": "pt-t-919-ex2",
    "Posso enviar uma proposta?": "pt-p-862-ex1",
    "Bom dia, posso enviar uma proposta?": "pt-p-862-ex2",
    "Quem é meu irmão?": "pt-b-883-ex1",
    "Desculpe, quem é meu irmão?": "pt-b-883-ex2",
    "Posso experimentar um maiô?": "pt-t-920-ex1",
    "Desculpe, posso experimentar um maiô?": "pt-t-920-ex2",
    "Posso discutir o contrato?": "pt-p-863-ex1",
    "Bom dia, posso discutir o contrato?": "pt-p-863-ex2",
    "Quem é minha irmã?": "pt-b-884-ex1",
    "Desculpe, quem é minha irmã?": "pt-b-884-ex2",
    "Posso experimentar um pijama?": "pt-t-921-ex1",
    "Desculpe, posso experimentar um pijama?": "pt-t-921-ex2",
    "Posso confirmar entrega?": "pt-p-864-ex1",
    "Bom dia, posso confirmar entrega?": "pt-p-864-ex2",
    "Quem é meu marido?": "pt-b-885-ex1",
    "Desculpe, quem é meu marido?": "pt-b-885-ex2",
    "Posso experimentar um terno?": "pt-t-922-ex1",
    "Desculpe, posso experimentar um terno?": "pt-t-922-ex2",
    "Posso cancelar o pedido?": "pt-p-865-ex1",
    "Bom dia, posso cancelar o pedido?": "pt-p-865-ex2",
    "Quem é minha esposa?": "pt-b-886-ex1",
    "Desculpe, quem é minha esposa?": "pt-b-886-ex2",
    "Posso experimentar um paletó?": "pt-t-923-ex1",
    "Desculpe, posso experimentar um paletó?": "pt-t-923-ex2",
    "Posso mudar o prazo?": "pt-p-866-ex1",
    "Bom dia, posso mudar o prazo?": "pt-p-866-ex2",
    "Quem é meu namorado?": "pt-b-887-ex1",
    "Desculpe, quem é meu namorado?": "pt-b-887-ex2",
    "Posso experimentar uma camisa pólo?": "pt-t-924-ex1",
    "Desculpe, posso experimentar uma camisa pólo?": "pt-t-924-ex2",
    "Posso anexar os documentos?": "pt-p-867-ex1",
    "Bom dia, posso anexar os documentos?": "pt-p-867-ex2",
    "Quem é minha namorada?": "pt-b-888-ex1",
    "Desculpe, quem é minha namorada?": "pt-b-888-ex2",
    "Posso experimentar um par de jeans?": "pt-t-925-ex1",
    "Desculpe, posso experimentar um par de jeans?": "pt-t-925-ex2",
    "Posso marcar uma reunião?": "pt-p-868-ex1",
    "Bom dia, posso marcar uma reunião?": "pt-p-868-ex2",
    "Quem é meu amigo?": "pt-b-889-ex1",
    "Desculpe, quem é meu amigo?": "pt-b-889-ex2",
    "Estou procurando um suéter.": "pt-t-928-ex1",
    "Desculpe, estou procurando um suéter.": "pt-t-928-ex2",
    "Posso organizar a viagem?": "pt-p-869-ex1",
    "Bom dia, posso organizar a viagem?": "pt-p-869-ex2",
    "Quem é minha amiga?": "pt-b-890-ex1",
    "Desculpe, quem é minha amiga?": "pt-b-890-ex2",
    "Estou procurando um casaco.": "pt-t-930-ex1",
    "Desculpe, estou procurando um casaco.": "pt-t-930-ex2",
    "Posso verificar disponibilidade?": "pt-p-870-ex1",
    "Bom dia, posso verificar disponibilidade?": "pt-p-870-ex2",
    "Quem é meu filho?": "pt-b-891-ex1",
    "Desculpe, quem é meu filho?": "pt-b-891-ex2",
    "Estou procurando um chapéu.": "pt-t-938-ex1",
    "Desculpe, estou procurando um chapéu.": "pt-t-938-ex2",
    "Posso ter um orçamento?": "pt-p-872-ex1",
    "Bom dia, posso ter um orçamento?": "pt-p-872-ex2",
    "Quem é minha filha?": "pt-b-892-ex1",
    "Desculpe, quem é minha filha?": "pt-b-892-ex2",
    "Estou procurando algumas luvas.": "pt-t-939-ex1",
    "Desculpe, estou procurando algumas luvas.": "pt-t-939-ex2",
    "Posso esclarecer um pedido?": "pt-p-873-ex1",
    "Bom dia, posso esclarecer um pedido?": "pt-p-873-ex2",
    "Quem é meu avô?": "pt-b-893-ex1",
    "Desculpe, quem é meu avô?": "pt-b-893-ex2",
    "Estou procurando um par de meias.": "pt-t-940-ex1",
    "Desculpe, estou procurando um par de meias.": "pt-t-940-ex2",
    "Posso confirmar o pedido?": "pt-p-874-ex1",
    "Bom dia, posso confirmar o pedido?": "pt-p-874-ex2",
    "Quem é minha avó?": "pt-b-894-ex1",
    "Desculpe, quem é minha avó?": "pt-b-894-ex2",
    "Estou procurando um par de óculos.": "pt-t-941-ex1",
    "Desculpe, estou procurando um par de óculos.": "pt-t-941-ex2",
    "Posso verificar o status do pedido?": "pt-p-875-ex1",
    "Bom dia, posso verificar o status do pedido?": "pt-p-875-ex2",
    "Quem é meu tio?": "pt-b-895-ex1",
    "Desculpe, quem é meu tio?": "pt-b-895-ex2",
    "Estou procurando um relógio.": "pt-t-942-ex1",
    "Desculpe, estou procurando um relógio.": "pt-t-942-ex2",
    "Posso deixar uma mensagem?": "pt-p-876-ex1",
    "Bom dia, posso deixar uma mensagem?": "pt-p-876-ex2",
    "Quem é minha tia?": "pt-b-896-ex1",
    "Desculpe, quem é minha tia?": "pt-b-896-ex2",
    "Estou procurando uma bolsa.": "pt-t-943-ex1",
    "Desculpe, estou procurando uma bolsa.": "pt-t-943-ex2",
    "Posso agendar uma entrevista?": "pt-p-877-ex1",
    "Bom dia, posso agendar uma entrevista?": "pt-p-877-ex2",
    "Quem é meu primo?": "pt-b-897-ex1",
    "Desculpe, quem é meu primo?": "pt-b-897-ex2",
    "Estou procurando uma mochila.": "pt-t-944-ex1",
    "Desculpe, estou procurando uma mochila.": "pt-t-944-ex2",
    "Posso mudar a data?": "pt-p-878-ex1",
    "Bom dia, posso mudar a data?": "pt-p-878-ex2",
    "Quem é meu chefe?": "pt-b-898-ex1",
    "Desculpe, quem é meu chefe?": "pt-b-898-ex2",
    "Estou procurando um cinto.": "pt-t-945-ex1",
    "Desculpe, estou procurando um cinto.": "pt-t-945-ex2",
    "Posso iniciar uma colaboração?": "pt-p-879-ex1",
    "Bom dia, posso iniciar uma colaboração?": "pt-p-879-ex2",
    "Quem é meu colega?": "pt-b-899-ex1",
    "Desculpe, quem é meu colega?": "pt-b-899-ex2",
    "Estou procurando um anel.": "pt-t-946-ex1",
    "Desculpe, estou procurando um anel.": "pt-t-946-ex2",
    "Posso marcar uma consulta?": "pt-p-880-ex1",
    "Bom dia, posso marcar uma consulta?": "pt-p-880-ex2",
    "Quem é meu professor?": "pt-b-900-ex1",
    "Desculpe, quem é meu professor?": "pt-b-900-ex2",
    "Estou procurando um colar.": "pt-t-947-ex1",
    "Desculpe, estou procurando um colar.": "pt-t-947-ex2",
    "Posso pagar o sinal?": "pt-p-881-ex1",
    "Bom dia, posso pagar o sinal?": "pt-p-881-ex2",
    "Quem é meu vizinho?": "pt-b-901-ex1",
    "Desculpe, quem é meu vizinho?": "pt-b-901-ex2",
    "Estou procurando uma pulseira.": "pt-t-948-ex1",
    "Desculpe, estou procurando uma pulseira.": "pt-t-948-ex2",
    "Posso receber uma cotação?": "pt-p-882-ex1",
    "Bom dia, posso receber uma cotação?": "pt-p-882-ex2",
    "Quem é o garçom?": "pt-b-902-ex1",
    "Desculpe, quem é o garçom?": "pt-b-902-ex2",
    "Estou procurando um moletom.": "pt-t-949-ex1",
    "Desculpe, estou procurando um moletom.": "pt-t-949-ex2",
    "Precisamos confirmar o compromisso.": "pt-p-883-ex1",
    "Hoje precisamos confirmar o compromisso.": "pt-p-883-ex2",
    "Quem é a garçonete?": "pt-b-903-ex1",
    "Desculpe, quem é a garçonete?": "pt-b-903-ex2",
    "Estou procurando um maiô.": "pt-t-950-ex1",
    "Desculpe, estou procurando um maiô.": "pt-t-950-ex2",
    "Precisamos pedir um orçamento.": "pt-p-884-ex1",
    "Hoje precisamos pedir um orçamento.": "pt-p-884-ex2",
    "Quem é o médico?": "pt-b-904-ex1",
    "Desculpe, quem é o médico?": "pt-b-904-ex2",
    "Estou procurando um pijama.": "pt-t-951-ex1",
    "Desculpe, estou procurando um pijama.": "pt-t-951-ex2",
    "Precisamos organizar uma reunião.": "pt-p-885-ex1",
    "Hoje precisamos organizar uma reunião.": "pt-p-885-ex2",
    "Quem é o farmacêutico?": "pt-b-905-ex1",
    "Desculpe, quem é o farmacêutico?": "pt-b-905-ex2",
    "Estou procurando um terno.": "pt-t-952-ex1",
    "Desculpe, estou procurando um terno.": "pt-t-952-ex2",
    "Precisamos agradecer pela disponibilidade.": "pt-p-886-ex1",
    "Hoje precisamos agradecer pela disponibilidade.": "pt-p-886-ex2",
    "Quem é o policial?": "pt-b-906-ex1",
    "Desculpe, quem é o policial?": "pt-b-906-ex2",
    "Estou procurando um paletó.": "pt-t-953-ex1",
    "Desculpe, estou procurando um paletó.": "pt-t-953-ex2",
    "Precisamos enviar a fatura.": "pt-p-887-ex1",
    "Hoje precisamos enviar a fatura.": "pt-p-887-ex2",
    "Quem é o taxista?": "pt-b-907-ex1",
    "Desculpe, quem é o taxista?": "pt-b-907-ex2",
    "Estou procurando uma camisa pólo.": "pt-t-954-ex1",
    "Desculpe, estou procurando uma camisa pólo.": "pt-t-954-ex2",
    "Precisamos verificar preços.": "pt-p-888-ex1",
    "Hoje precisamos verificar preços.": "pt-p-888-ex2",
    "Quem é o controlador?": "pt-b-908-ex1",
    "Desculpe, quem é o controlador?": "pt-b-908-ex2",
    "Estou procurando um par de jeans.": "pt-t-955-ex1",
    "Desculpe, estou procurando um par de jeans.": "pt-t-955-ex2",
    "Precisamos reservar uma mesa.": "pt-p-889-ex1",
    "Hoje precisamos reservar uma mesa.": "pt-p-889-ex2",
    "Quem é a recepcionista?": "pt-b-909-ex1",
    "Desculpe, quem é a recepcionista?": "pt-b-909-ex2",
    "Você tem uma camisa de tamanho diferente?": "pt-t-956-ex1",
    "Desculpe, você tem uma camisa de tamanho diferente?": "pt-t-956-ex2",
    "Quem é o balconista?": "pt-b-910-ex1",
    "Desculpe, quem é o balconista?": "pt-b-910-ex2",
    "Você tem uma camiseta de tamanho diferente?": "pt-t-957-ex1",
    "Desculpe, você tem uma camiseta de tamanho diferente?": "pt-t-957-ex2",
    "Precisamos modificar sua reserva.": "pt-p-890-ex1",
    "Hoje precisamos modificar sua reserva.": "pt-p-890-ex2",
    "Onde está minha mãe agora?": "pt-b-911-ex1",
    "Desculpe, onde está minha mãe agora?": "pt-b-911-ex2",
    "Você tem um suéter de tamanho diferente?": "pt-t-958-ex1",
    "Desculpe, você tem um suéter de tamanho diferente?": "pt-t-958-ex2",
    "Precisamos solicitar um reembolso.": "pt-p-891-ex1",
    "Hoje precisamos solicitar um reembolso.": "pt-p-891-ex2",
    "Onde está meu pai agora?": "pt-b-912-ex1",
    "Desculpe, onde está meu pai agora?": "pt-b-912-ex2",
    "Você tem uma jaqueta de tamanho diferente?": "pt-t-959-ex1",
    "Desculpe, você tem uma jaqueta de tamanho diferente?": "pt-t-959-ex2",
    "Precisamos enviar uma proposta.": "pt-p-892-ex1",
    "Hoje precisamos enviar uma proposta.": "pt-p-892-ex2",
    "Onde está meu irmão agora?": "pt-b-913-ex1",
    "Desculpe, onde está meu irmão agora?": "pt-b-913-ex2",
    "Você tem um casaco de tamanho diferente?": "pt-t-960-ex1",
    "Desculpe, você tem um casaco de tamanho diferente?": "pt-t-960-ex2",
    "Precisamos discutir o contrato.": "pt-p-893-ex1",
    "Hoje precisamos discutir o contrato.": "pt-p-893-ex2",
    "Onde está minha irmã agora?": "pt-b-914-ex1",
    "Desculpe, onde está minha irmã agora?": "pt-b-914-ex2",
    "Você tem um vestido de tamanho diferente?": "pt-t-961-ex1",
    "Desculpe, você tem um vestido de tamanho diferente?": "pt-t-961-ex2",
    "Precisamos confirmar entrega.": "pt-p-894-ex1",
    "Hoje precisamos confirmar entrega.": "pt-p-894-ex2",
    "Onde está meu marido agora?": "pt-b-915-ex1",
    "Desculpe, onde está meu marido agora?": "pt-b-915-ex2",
    "Você tem uma saia de tamanho diferente?": "pt-t-962-ex1",
    "Desculpe, você tem uma saia de tamanho diferente?": "pt-t-962-ex2",
    "Precisamos cancelar o pedido.": "pt-p-895-ex1",
    "Hoje precisamos cancelar o pedido.": "pt-p-895-ex2",
    "Onde está minha esposa agora?": "pt-b-916-ex1",
    "Desculpe, onde está minha esposa agora?": "pt-b-916-ex2",
    "Você tem um par de calças de tamanho diferente?": "pt-t-963-ex1",
    "Desculpe, você tem um par de calças de tamanho diferente?": "pt-t-963-ex2",
    "Precisamos mudar o prazo.": "pt-p-896-ex1",
    "Hoje precisamos mudar o prazo.": "pt-p-896-ex2",
    "Onde está meu namorado agora?": "pt-b-917-ex1",
    "Desculpe, onde está meu namorado agora?": "pt-b-917-ex2",
    "Você tem um par de sapatos de tamanho diferente?": "pt-t-964-ex1",
    "Desculpe, você tem um par de sapatos de tamanho diferente?": "pt-t-964-ex2",
    "Precisamos anexar os documentos.": "pt-p-897-ex1",
    "Hoje precisamos anexar os documentos.": "pt-p-897-ex2",
    "Onde está minha namorada agora?": "pt-b-918-ex1",
    "Desculpe, onde está minha namorada agora?": "pt-b-918-ex2",
    "Você tem um par de botas de tamanho diferente?": "pt-t-965-ex1",
    "Desculpe, você tem um par de botas de tamanho diferente?": "pt-t-965-ex2",
    "Precisamos marcar uma reunião.": "pt-p-898-ex1",
    "Hoje precisamos marcar uma reunião.": "pt-p-898-ex2",
    "Onde está meu amigo agora?": "pt-b-919-ex1",
    "Desculpe, onde está meu amigo agora?": "pt-b-919-ex2",
    "Você tem uma gravata de tamanho diferente?": "pt-t-966-ex1",
    "Desculpe, você tem uma gravata de tamanho diferente?": "pt-t-966-ex2",
    "Precisamos organizar a viagem.": "pt-p-899-ex1",
    "Hoje precisamos organizar a viagem.": "pt-p-899-ex2",
    "Onde está minha amiga agora?": "pt-b-920-ex1",
    "Desculpe, onde está minha amiga agora?": "pt-b-920-ex2",
    "Você tem um lenço de tamanho diferente?": "pt-t-967-ex1",
    "Desculpe, você tem um lenço de tamanho diferente?": "pt-t-967-ex2",
    "Precisamos verificar disponibilidade.": "pt-p-900-ex1",
    "Hoje precisamos verificar disponibilidade.": "pt-p-900-ex2",
    "Onde está meu filho agora?": "pt-b-921-ex1",
    "Desculpe, onde está meu filho agora?": "pt-b-921-ex2",
    "Você tem um chapéu de tamanho diferente?": "pt-t-968-ex1",
    "Desculpe, você tem um chapéu de tamanho diferente?": "pt-t-968-ex2",
    "Precisamos obter um reembolso.": "pt-p-901-ex1",
    "Hoje precisamos obter um reembolso.": "pt-p-901-ex2",
    "Onde está minha filha agora?": "pt-b-922-ex1",
    "Desculpe, onde está minha filha agora?": "pt-b-922-ex2",
    "Você tem algumas luvas de tamanho diferente?": "pt-t-969-ex1",
    "Desculpe, você tem algumas luvas de tamanho diferente?": "pt-t-969-ex2",
    "Precisamos ter um orçamento.": "pt-p-902-ex1",
    "Hoje precisamos ter um orçamento.": "pt-p-902-ex2",
    "Onde está meu avô agora?": "pt-b-923-ex1",
    "Desculpe, onde está meu avô agora?": "pt-b-923-ex2",
    "Você tem um par de meias de tamanho diferente?": "pt-t-970-ex1",
    "Desculpe, você tem um par de meias de tamanho diferente?": "pt-t-970-ex2",
    "Precisamos esclarecer um pedido.": "pt-p-903-ex1",
    "Hoje precisamos esclarecer um pedido.": "pt-p-903-ex2",
    "Onde está minha avó agora?": "pt-b-924-ex1",
    "Desculpe, onde está minha avó agora?": "pt-b-924-ex2",
    "Você tem um par de óculos de tamanho diferente?": "pt-t-971-ex1",
    "Desculpe, você tem um par de óculos de tamanho diferente?": "pt-t-971-ex2",
    "Precisamos confirmar o pedido.": "pt-p-904-ex1",
    "Hoje precisamos confirmar o pedido.": "pt-p-904-ex2",
    "Onde está meu tio agora?": "pt-b-925-ex1",
    "Desculpe, onde está meu tio agora?": "pt-b-925-ex2",
    "Você tem um relógio de tamanho diferente?": "pt-t-972-ex1",
    "Desculpe, você tem um relógio de tamanho diferente?": "pt-t-972-ex2",
    "Precisamos verificar o status do pedido.": "pt-p-905-ex1",
    "Hoje precisamos verificar o status do pedido.": "pt-p-905-ex2",
    "Onde está minha tia agora?": "pt-b-926-ex1",
    "Desculpe, onde está minha tia agora?": "pt-b-926-ex2",
    "Você tem uma bolsa de tamanho diferente?": "pt-t-973-ex1",
    "Desculpe, você tem uma bolsa de tamanho diferente?": "pt-t-973-ex2",
    "Precisamos deixar uma mensagem.": "pt-p-906-ex1",
    "Hoje precisamos deixar uma mensagem.": "pt-p-906-ex2",
    "Onde está meu primo agora?": "pt-b-927-ex1",
    "Desculpe, onde está meu primo agora?": "pt-b-927-ex2",
    "Você tem uma mochila de tamanho diferente?": "pt-t-974-ex1",
    "Desculpe, você tem uma mochila de tamanho diferente?": "pt-t-974-ex2",
    "Precisamos agendar uma entrevista.": "pt-p-907-ex1",
    "Hoje precisamos agendar uma entrevista.": "pt-p-907-ex2",
    "Onde está meu chefe agora?": "pt-b-928-ex1",
    "Desculpe, onde está meu chefe agora?": "pt-b-928-ex2",
    "Você tem um cinto de tamanho diferente?": "pt-t-975-ex1",
    "Desculpe, você tem um cinto de tamanho diferente?": "pt-t-975-ex2",
    "Precisamos mudar a data.": "pt-p-908-ex1",
    "Hoje precisamos mudar a data.": "pt-p-908-ex2",
    "Onde está meu colega agora?": "pt-b-929-ex1",
    "Desculpe, onde está meu colega agora?": "pt-b-929-ex2",
    "Você tem um anel de tamanho diferente?": "pt-t-976-ex1",
    "Desculpe, você tem um anel de tamanho diferente?": "pt-t-976-ex2",
    "Precisamos iniciar uma colaboração.": "pt-p-909-ex1",
    "Hoje precisamos iniciar uma colaboração.": "pt-p-909-ex2",
    "Onde está meu professor agora?": "pt-b-930-ex1",
    "Desculpe, onde está meu professor agora?": "pt-b-930-ex2",
    "Você tem um colar de tamanho diferente?": "pt-t-977-ex1",
    "Desculpe, você tem um colar de tamanho diferente?": "pt-t-977-ex2",
    "Precisamos marcar uma consulta.": "pt-p-910-ex1",
    "Hoje precisamos marcar uma consulta.": "pt-p-910-ex2",
    "Onde está meu vizinho agora?": "pt-b-931-ex1",
    "Desculpe, onde está meu vizinho agora?": "pt-b-931-ex2",
    "Você tem uma pulseira de tamanho diferente?": "pt-t-978-ex1",
    "Desculpe, você tem uma pulseira de tamanho diferente?": "pt-t-978-ex2",
    "Precisamos pagar o sinal.": "pt-p-911-ex1",
    "Hoje precisamos pagar o sinal.": "pt-p-911-ex2",
    "Onde está o garçom agora?": "pt-b-932-ex1",
    "Desculpe, onde está o garçom agora?": "pt-b-932-ex2",
    "Você tem um moletom de tamanho diferente?": "pt-t-979-ex1",
    "Desculpe, você tem um moletom de tamanho diferente?": "pt-t-979-ex2",
    "Precisamos receber uma cotação.": "pt-p-912-ex1",
    "Hoje precisamos receber uma cotação.": "pt-p-912-ex2",
    "Onde está a garçonete agora?": "pt-b-933-ex1",
    "Desculpe, onde está a garçonete agora?": "pt-b-933-ex2",
    "Você tem um maiô de tamanho diferente?": "pt-t-980-ex1",
    "Desculpe, você tem um maiô de tamanho diferente?": "pt-t-980-ex2",
    "Teremos todo o gosto em confirmar o compromisso.": "pt-p-913-ex1",
    "Com prazer, teremos todo o gosto em confirmar o compromisso.": "pt-p-913-ex2",
    "Onde está o médico agora?": "pt-b-934-ex1",
    "Desculpe, onde está o médico agora?": "pt-b-934-ex2",
    "Você tem um pijama de tamanho diferente?": "pt-t-981-ex1",
    "Desculpe, você tem um pijama de tamanho diferente?": "pt-t-981-ex2",
    "Teremos todo o gosto em pedir um orçamento.": "pt-p-914-ex1",
    "Com prazer, teremos todo o gosto em pedir um orçamento.": "pt-p-914-ex2",
    "Onde está o farmacêutico agora?": "pt-b-935-ex1",
    "Desculpe, onde está o farmacêutico agora?": "pt-b-935-ex2",
    "Você tem um terno de tamanho diferente?": "pt-t-982-ex1",
    "Desculpe, você tem um terno de tamanho diferente?": "pt-t-982-ex2",
    "Teremos todo o gosto em organizar uma reunião.": "pt-p-915-ex1",
    "Com prazer, teremos todo o gosto em organizar uma reunião.": "pt-p-915-ex2",
    "Onde está o policial agora?": "pt-b-936-ex1",
    "Desculpe, onde está o policial agora?": "pt-b-936-ex2",
    "Você tem um paletó de tamanho diferente?": "pt-t-983-ex1",
    "Desculpe, você tem um paletó de tamanho diferente?": "pt-t-983-ex2",
    "Teremos todo o gosto em agradecer pela disponibilidade.": "pt-p-916-ex1",
    "Com prazer, teremos todo o gosto em agradecer pela disponibilidade.": "pt-p-916-ex2",
    "Onde está o taxista agora?": "pt-b-937-ex1",
    "Desculpe, onde está o taxista agora?": "pt-b-937-ex2",
    "Você tem uma camisa pólo de tamanho diferente?": "pt-t-984-ex1",
    "Desculpe, você tem uma camisa pólo de tamanho diferente?": "pt-t-984-ex2",
    "Teremos todo o gosto em enviar a fatura.": "pt-p-917-ex1",
    "Com prazer, teremos todo o gosto em enviar a fatura.": "pt-p-917-ex2",
    "Onde está o controlador agora?": "pt-b-938-ex1",
    "Desculpe, onde está o controlador agora?": "pt-b-938-ex2",
    "Você tem um par de jeans de tamanho diferente?": "pt-t-985-ex1",
    "Desculpe, você tem um par de jeans de tamanho diferente?": "pt-t-985-ex2",
    "Teremos todo o gosto em verificar preços.": "pt-p-918-ex1",
    "Com prazer, teremos todo o gosto em verificar preços.": "pt-p-918-ex2",
    "Onde está a recepcionista agora?": "pt-b-939-ex1",
    "Desculpe, onde está a recepcionista agora?": "pt-b-939-ex2",
    "A que horas chega o avião?": "pt-t-990-ex1",
    "Desculpe, a que horas chega o avião?": "pt-t-990-ex2",
    "Teremos todo o gosto em reservar uma mesa.": "pt-p-919-ex1",
    "Com prazer, teremos todo o gosto em reservar uma mesa.": "pt-p-919-ex2",
    "Onde está o balconista agora?": "pt-b-940-ex1",
    "Desculpe, onde está o balconista agora?": "pt-b-940-ex2",
    "A que horas chega o ônibus regional?": "pt-t-993-ex1",
    "Desculpe, a que horas chega o ônibus regional?": "pt-t-993-ex2",
    "Teremos todo o gosto em modificar sua reserva.": "pt-p-920-ex1",
    "Com prazer, teremos todo o gosto em modificar sua reserva.": "pt-p-920-ex2",
    "Eu preciso do livro.": "pt-b-941-ex1",
    "Agora eu preciso do livro.": "pt-b-941-ex2",
    "A que horas chega o barco?": "pt-t-995-ex1",
    "Desculpe, a que horas chega o barco?": "pt-t-995-ex2",
    "Teremos todo o gosto em solicitar um reembolso.": "pt-p-921-ex1",
    "Com prazer, teremos todo o gosto em solicitar um reembolso.": "pt-p-921-ex2",
    "Eu preciso da chave.": "pt-b-942-ex1",
    "Agora eu preciso da chave.": "pt-b-942-ex2",
    "A que horas chega o ônibus rodoviário?": "pt-t-996-ex1",
    "Desculpe, a que horas chega o ônibus rodoviário?": "pt-t-996-ex2",
    "Teremos todo o gosto em enviar uma proposta.": "pt-p-922-ex1",
    "Com prazer, teremos todo o gosto em enviar uma proposta.": "pt-p-922-ex2",
    "Eu preciso do telefone.": "pt-b-943-ex1",
    "Agora eu preciso do telefone.": "pt-b-943-ex2",
    "A que horas chega o ônibus noturno?": "pt-t-997-ex1",
    "Desculpe, a que horas chega o ônibus noturno?": "pt-t-997-ex2",
    "Teremos todo o gosto em discutir o contrato.": "pt-p-923-ex1",
    "Com prazer, teremos todo o gosto em discutir o contrato.": "pt-p-923-ex2",
    "Eu preciso da bolsa.": "pt-b-944-ex1",
    "Agora eu preciso da bolsa.": "pt-b-944-ex2",
    "A que horas chega a linha de metrô?": "pt-t-998-ex1",
    "Desculpe, a que horas chega a linha de metrô?": "pt-t-998-ex2",
    "Teremos todo o gosto em confirmar entrega.": "pt-p-924-ex1",
    "Com prazer, teremos todo o gosto em confirmar entrega.": "pt-p-924-ex2",
    "Eu preciso da carteira.": "pt-b-945-ex1",
    "Agora eu preciso da carteira.": "pt-b-945-ex2",
    "A que horas chega o voo?": "pt-t-999-ex1",
    "Desculpe, a que horas chega o voo?": "pt-t-999-ex2",
    "Teremos todo o gosto em cancelar o pedido.": "pt-p-925-ex1",
    "Com prazer, teremos todo o gosto em cancelar o pedido.": "pt-p-925-ex2",
    "Eu preciso da garrafa.": "pt-b-946-ex1",
    "Agora eu preciso da garrafa.": "pt-b-946-ex2",
    "Eu gostaria de uma passagem para Fortaleza.": "pt-t-1006-ex1",
    "Desculpe, eu gostaria de uma passagem para Fortaleza.": "pt-t-1006-ex2",
    "Teremos todo o gosto em mudar o prazo.": "pt-p-926-ex1",
    "Com prazer, teremos todo o gosto em mudar o prazo.": "pt-p-926-ex2",
    "Eu preciso do copo.": "pt-b-947-ex1",
    "Agora eu preciso do copo.": "pt-b-947-ex2",
    "Eu gostaria de uma passagem para Porto Alegre.": "pt-t-1007-ex1",
    "Desculpe, eu gostaria de uma passagem para Porto Alegre.": "pt-t-1007-ex2",
    "Teremos todo o gosto em anexar os documentos.": "pt-p-927-ex1",
    "Com prazer, teremos todo o gosto em anexar os documentos.": "pt-p-927-ex2",
    "Eu preciso do prato.": "pt-b-948-ex1",
    "Agora eu preciso do prato.": "pt-b-948-ex2",
    "Eu gostaria de uma passagem para Belém.": "pt-t-1008-ex1",
    "Desculpe, eu gostaria de uma passagem para Belém.": "pt-t-1008-ex2",
    "Teremos todo o gosto em marcar uma reunião.": "pt-p-928-ex1",
    "Com prazer, teremos todo o gosto em marcar uma reunião.": "pt-p-928-ex2",
    "Eu preciso do garfo.": "pt-b-949-ex1",
    "Agora eu preciso do garfo.": "pt-b-949-ex2",
    "Eu gostaria de uma passagem para Manaus.": "pt-t-1009-ex1",
    "Desculpe, eu gostaria de uma passagem para Manaus.": "pt-t-1009-ex2",
    "Teremos todo o gosto em organizar a viagem.": "pt-p-929-ex1",
    "Com prazer, teremos todo o gosto em organizar a viagem.": "pt-p-929-ex2",
    "Eu preciso da faca.": "pt-b-950-ex1",
    "Agora eu preciso da faca.": "pt-b-950-ex2",
    "Eu gostaria de uma passagem para Brasília.": "pt-t-1010-ex1",
    "Desculpe, eu gostaria de uma passagem para Brasília.": "pt-t-1010-ex2",
    "Teremos todo o gosto em verificar disponibilidade.": "pt-p-930-ex1",
    "Com prazer, teremos todo o gosto em verificar disponibilidade.": "pt-p-930-ex2",
    "Eu preciso da colher.": "pt-b-951-ex1",
    "Agora eu preciso da colher.": "pt-b-951-ex2",
    "Eu gostaria de uma passagem para Goiânia.": "pt-t-1011-ex1",
    "Desculpe, eu gostaria de uma passagem para Goiânia.": "pt-t-1011-ex2",
    "Teremos todo o gosto em obter um reembolso.": "pt-p-931-ex1",
    "Com prazer, teremos todo o gosto em obter um reembolso.": "pt-p-931-ex2",
    "Eu preciso da xícara.": "pt-b-952-ex1",
    "Agora eu preciso da xícara.": "pt-b-952-ex2",
    "Eu gostaria de uma passagem para Natal.": "pt-t-1012-ex1",
    "Desculpe, eu gostaria de uma passagem para Natal.": "pt-t-1012-ex2",
    "Teremos todo o gosto em ter um orçamento.": "pt-p-932-ex1",
    "Com prazer, teremos todo o gosto em ter um orçamento.": "pt-p-932-ex2",
    "Eu preciso do bilhete.": "pt-b-953-ex1",
    "Agora eu preciso do bilhete.": "pt-b-953-ex2",
    "Eu gostaria de uma passagem para Maceió.": "pt-t-1013-ex1",
    "Desculpe, eu gostaria de uma passagem para Maceió.": "pt-t-1013-ex2",
    "Teremos todo o gosto em esclarecer um pedido.": "pt-p-933-ex1",
    "Com prazer, teremos todo o gosto em esclarecer um pedido.": "pt-p-933-ex2",
    "Eu preciso do mapa.": "pt-b-954-ex1",
    "Agora eu preciso do mapa.": "pt-b-954-ex2",
    "Eu gostaria de uma passagem para Vitória.": "pt-t-1014-ex1",
    "Desculpe, eu gostaria de uma passagem para Vitória.": "pt-t-1014-ex2",
    "Teremos todo o gosto em confirmar o pedido.": "pt-p-934-ex1",
    "Com prazer, teremos todo o gosto em confirmar o pedido.": "pt-p-934-ex2",
    "Eu preciso da jaqueta.": "pt-b-955-ex1",
    "Agora eu preciso da jaqueta.": "pt-b-955-ex2",
    "Eu gostaria de uma passagem para Campo Grande.": "pt-t-1015-ex1",
    "Desculpe, eu gostaria de uma passagem para Campo Grande.": "pt-t-1015-ex2",
    "Teremos todo o gosto em verificar o status do pedido.": "pt-p-935-ex1",
    "Com prazer, teremos todo o gosto em verificar o status do pedido.": "pt-p-935-ex2",
    "Eu preciso do guarda-chuva.": "pt-b-956-ex1",
    "Agora eu preciso do guarda-chuva.": "pt-b-956-ex2",
    "Eu gostaria de uma passagem para João Pessoa.": "pt-t-1016-ex1",
    "Desculpe, eu gostaria de uma passagem para João Pessoa.": "pt-t-1016-ex2",
    "Teremos todo o gosto em deixar uma mensagem.": "pt-p-936-ex1",
    "Com prazer, teremos todo o gosto em deixar uma mensagem.": "pt-p-936-ex2",
    "Eu preciso da caneta.": "pt-b-957-ex1",
    "Agora eu preciso da caneta.": "pt-b-957-ex2",
    "Eu gostaria de uma passagem para Teresina.": "pt-t-1017-ex1",
    "Desculpe, eu gostaria de uma passagem para Teresina.": "pt-t-1017-ex2",
    "Teremos todo o gosto em agendar uma entrevista.": "pt-p-937-ex1",
    "Com prazer, teremos todo o gosto em agendar uma entrevista.": "pt-p-937-ex2",
    "Eu preciso do caderno.": "pt-b-958-ex1",
    "Agora eu preciso do caderno.": "pt-b-958-ex2",
    "Eu gostaria de uma passagem para Cuiabá.": "pt-t-1018-ex1",
    "Desculpe, eu gostaria de uma passagem para Cuiabá.": "pt-t-1018-ex2",
    "Teremos todo o gosto em mudar a data.": "pt-p-938-ex1",
    "Com prazer, teremos todo o gosto em mudar a data.": "pt-p-938-ex2",
    "Eu preciso da cadeira.": "pt-b-959-ex1",
    "Agora eu preciso da cadeira.": "pt-b-959-ex2",
    "Eu gostaria de uma passagem para São Luís.": "pt-t-1019-ex1",
    "Desculpe, eu gostaria de uma passagem para São Luís.": "pt-t-1019-ex2",
    "Teremos todo o gosto em iniciar uma colaboração.": "pt-p-939-ex1",
    "Com prazer, teremos todo o gosto em iniciar uma colaboração.": "pt-p-939-ex2",
    "Eu preciso da mesa.": "pt-b-960-ex1",
    "Agora eu preciso da mesa.": "pt-b-960-ex2",
    "Eu gostaria de uma passagem para Aracaju.": "pt-t-1020-ex1",
    "Desculpe, eu gostaria de uma passagem para Aracaju.": "pt-t-1020-ex2",
    "Teremos todo o gosto em marcar uma consulta.": "pt-p-940-ex1",
    "Com prazer, teremos todo o gosto em marcar uma consulta.": "pt-p-940-ex2",
    "Eu preciso do espelho.": "pt-b-961-ex1",
    "Agora eu preciso do espelho.": "pt-b-961-ex2",
    "Eu gostaria de uma passagem para Campinas.": "pt-t-1021-ex1",
    "Desculpe, eu gostaria de uma passagem para Campinas.": "pt-t-1021-ex2",
    "Teremos todo o gosto em pagar o sinal.": "pt-p-941-ex1",
    "Com prazer, teremos todo o gosto em pagar o sinal.": "pt-p-941-ex2",
    "Eu preciso da toalha.": "pt-b-962-ex1",
    "Agora eu preciso da toalha.": "pt-b-962-ex2",
    "Eu gostaria de uma passagem para Santos.": "pt-t-1022-ex1",
    "Desculpe, eu gostaria de uma passagem para Santos.": "pt-t-1022-ex2",
    "Teremos todo o gosto em receber uma cotação.": "pt-p-942-ex1",
    "Com prazer, teremos todo o gosto em receber uma cotação.": "pt-p-942-ex2",
    "Eu preciso da escova de dentes.": "pt-b-963-ex1",
    "Agora eu preciso da escova de dentes.": "pt-b-963-ex2",
    "Eu gostaria de uma passagem para Olinda.": "pt-t-1023-ex1",
    "Desculpe, eu gostaria de uma passagem para Olinda.": "pt-t-1023-ex2",
    "Mal podemos esperar para confirmar o compromisso.": "pt-p-943-ex1",
    "Claro, mal podemos esperar para confirmar o compromisso.": "pt-p-943-ex2",
    "Eu preciso do creme.": "pt-b-964-ex1",
    "Agora eu preciso do creme.": "pt-b-964-ex2",
    "Eu gostaria de uma passagem para Paraty.": "pt-t-1024-ex1",
    "Desculpe, eu gostaria de uma passagem para Paraty.": "pt-t-1024-ex2",
    "Mal podemos esperar para pedir um orçamento.": "pt-p-944-ex1",
    "Claro, mal podemos esperar para pedir um orçamento.": "pt-p-944-ex2",
    "Eu preciso do carregador.": "pt-b-965-ex1",
    "Agora eu preciso do carregador.": "pt-b-965-ex2",
    "Eu gostaria de uma passagem para Búzios.": "pt-t-1025-ex1",
    "Desculpe, eu gostaria de uma passagem para Búzios.": "pt-t-1025-ex2",
    "Mal podemos esperar para organizar uma reunião.": "pt-p-945-ex1",
    "Claro, mal podemos esperar para organizar uma reunião.": "pt-p-945-ex2",
    "Eu preciso do fone de ouvido.": "pt-b-966-ex1",
    "Agora eu preciso do fone de ouvido.": "pt-b-966-ex2",
    "Eu gostaria de uma passagem para Gramado.": "pt-t-1026-ex1",
    "Desculpe, eu gostaria de uma passagem para Gramado.": "pt-t-1026-ex2",
    "Mal podemos esperar para agradecer pela disponibilidade.": "pt-p-946-ex1",
    "Claro, mal podemos esperar para agradecer pela disponibilidade.": "pt-p-946-ex2",
    "Eu preciso da pilha.": "pt-b-967-ex1",
    "Agora eu preciso da pilha.": "pt-b-967-ex2",
    "Eu gostaria de uma passagem para Fernando de Noronha.": "pt-t-1027-ex1",
    "Desculpe, eu gostaria de uma passagem para Fernando de Noronha.": "pt-t-1027-ex2",
    "Mal podemos esperar para enviar a fatura.": "pt-p-947-ex1",
    "Claro, mal podemos esperar para enviar a fatura.": "pt-p-947-ex2",
    "Eu preciso do passaporte.": "pt-b-968-ex1",
    "Agora eu preciso do passaporte.": "pt-b-968-ex2",
    "Eu gostaria de uma passagem para Ouro Preto.": "pt-t-1028-ex1",
    "Desculpe, eu gostaria de uma passagem para Ouro Preto.": "pt-t-1028-ex2",
    "Mal podemos esperar para verificar preços.": "pt-p-948-ex1",
    "Claro, mal podemos esperar para verificar preços.": "pt-p-948-ex2",
    "Eu preciso da mala.": "pt-b-969-ex1",
    "Agora eu preciso da mala.": "pt-b-969-ex2",
    "Eu gostaria de uma passagem para Petrópolis.": "pt-t-1029-ex1",
    "Desculpe, eu gostaria de uma passagem para Petrópolis.": "pt-t-1029-ex2",
    "Mal podemos esperar para reservar uma mesa.": "pt-p-949-ex1",
    "Claro, mal podemos esperar para reservar uma mesa.": "pt-p-949-ex2",
    "Eu preciso do cartão.": "pt-b-970-ex1",
    "Agora eu preciso do cartão.": "pt-b-970-ex2",
    "Quanto custa ir para Rio de Janeiro?": "pt-t-1030-ex1",
    "Desculpe, quanto custa ir para Rio de Janeiro?": "pt-t-1030-ex2",
    "Mal podemos esperar para modificar sua reserva.": "pt-p-950-ex1",
    "Claro, mal podemos esperar para modificar sua reserva.": "pt-p-950-ex2",
    "Estou procurando o livro.": "pt-b-971-ex1",
    "Desculpe, estou procurando o livro.": "pt-b-971-ex2",
    "Quanto custa ir para São Paulo?": "pt-t-1031-ex1",
    "Desculpe, quanto custa ir para São Paulo?": "pt-t-1031-ex2",
    "Mal podemos esperar para solicitar um reembolso.": "pt-p-951-ex1",
    "Claro, mal podemos esperar para solicitar um reembolso.": "pt-p-951-ex2",
    "Estou procurando a chave.": "pt-b-972-ex1",
    "Desculpe, estou procurando a chave.": "pt-b-972-ex2",
    "Quanto custa ir para Salvador?": "pt-t-1032-ex1",
    "Desculpe, quanto custa ir para Salvador?": "pt-t-1032-ex2",
    "Mal podemos esperar para enviar uma proposta.": "pt-p-952-ex1",
    "Claro, mal podemos esperar para enviar uma proposta.": "pt-p-952-ex2",
    "Estou procurando o telefone.": "pt-b-973-ex1",
    "Desculpe, estou procurando o telefone.": "pt-b-973-ex2",
    "Quanto custa ir para Belo Horizonte?": "pt-t-1033-ex1",
    "Desculpe, quanto custa ir para Belo Horizonte?": "pt-t-1033-ex2",
    "Mal podemos esperar para discutir o contrato.": "pt-p-953-ex1",
    "Claro, mal podemos esperar para discutir o contrato.": "pt-p-953-ex2",
    "Estou procurando a bolsa.": "pt-b-974-ex1",
    "Desculpe, estou procurando a bolsa.": "pt-b-974-ex2",
    "Quanto custa ir para Recife?": "pt-t-1034-ex1",
    "Desculpe, quanto custa ir para Recife?": "pt-t-1034-ex2",
    "Mal podemos esperar para confirmar entrega.": "pt-p-954-ex1",
    "Claro, mal podemos esperar para confirmar entrega.": "pt-p-954-ex2",
    "Estou procurando a carteira.": "pt-b-975-ex1",
    "Desculpe, estou procurando a carteira.": "pt-b-975-ex2",
    "Quanto custa ir para Curitiba?": "pt-t-1035-ex1",
    "Desculpe, quanto custa ir para Curitiba?": "pt-t-1035-ex2",
    "Mal podemos esperar para cancelar o pedido.": "pt-p-955-ex1",
    "Claro, mal podemos esperar para cancelar o pedido.": "pt-p-955-ex2",
    "Estou procurando a garrafa.": "pt-b-976-ex1",
    "Desculpe, estou procurando a garrafa.": "pt-b-976-ex2",
    "Quanto custa ir para Fortaleza?": "pt-t-1036-ex1",
    "Desculpe, quanto custa ir para Fortaleza?": "pt-t-1036-ex2",
    "Mal podemos esperar para mudar o prazo.": "pt-p-956-ex1",
    "Claro, mal podemos esperar para mudar o prazo.": "pt-p-956-ex2",
    "Estou procurando o copo.": "pt-b-977-ex1",
    "Desculpe, estou procurando o copo.": "pt-b-977-ex2",
    "Quanto custa ir para Porto Alegre?": "pt-t-1037-ex1",
    "Desculpe, quanto custa ir para Porto Alegre?": "pt-t-1037-ex2",
    "Mal podemos esperar para anexar os documentos.": "pt-p-957-ex1",
    "Claro, mal podemos esperar para anexar os documentos.": "pt-p-957-ex2",
    "Estou procurando o prato.": "pt-b-978-ex1",
    "Desculpe, estou procurando o prato.": "pt-b-978-ex2",
    "Quanto custa ir para Belém?": "pt-t-1038-ex1",
    "Desculpe, quanto custa ir para Belém?": "pt-t-1038-ex2",
    "Mal podemos esperar para marcar uma reunião.": "pt-p-958-ex1",
    "Claro, mal podemos esperar para marcar uma reunião.": "pt-p-958-ex2",
    "Estou procurando o garfo.": "pt-b-979-ex1",
    "Desculpe, estou procurando o garfo.": "pt-b-979-ex2",
    "Quanto custa ir para Manaus?": "pt-t-1039-ex1",
    "Desculpe, quanto custa ir para Manaus?": "pt-t-1039-ex2",
    "Mal podemos esperar para organizar a viagem.": "pt-p-959-ex1",
    "Claro, mal podemos esperar para organizar a viagem.": "pt-p-959-ex2",
    "Estou procurando a faca.": "pt-b-980-ex1",
    "Desculpe, estou procurando a faca.": "pt-b-980-ex2",
    "Quanto custa ir para Brasília?": "pt-t-1040-ex1",
    "Desculpe, quanto custa ir para Brasília?": "pt-t-1040-ex2",
    "Mal podemos esperar para verificar disponibilidade.": "pt-p-960-ex1",
    "Claro, mal podemos esperar para verificar disponibilidade.": "pt-p-960-ex2",
    "Estou procurando a colher.": "pt-b-981-ex1",
    "Desculpe, estou procurando a colher.": "pt-b-981-ex2",
    "Quanto custa ir para Goiânia?": "pt-t-1041-ex1",
    "Desculpe, quanto custa ir para Goiânia?": "pt-t-1041-ex2",
    "Mal podemos esperar para obter um reembolso.": "pt-p-961-ex1",
    "Claro, mal podemos esperar para obter um reembolso.": "pt-p-961-ex2",
    "Estou procurando a xícara.": "pt-b-982-ex1",
    "Desculpe, estou procurando a xícara.": "pt-b-982-ex2",
    "Quanto custa ir para Natal?": "pt-t-1042-ex1",
    "Desculpe, quanto custa ir para Natal?": "pt-t-1042-ex2",
    "Mal podemos esperar para ter um orçamento.": "pt-p-962-ex1",
    "Claro, mal podemos esperar para ter um orçamento.": "pt-p-962-ex2",
    "Estou procurando o bilhete.": "pt-b-983-ex1",
    "Desculpe, estou procurando o bilhete.": "pt-b-983-ex2",
    "Quanto custa ir para Maceió?": "pt-t-1043-ex1",
    "Desculpe, quanto custa ir para Maceió?": "pt-t-1043-ex2",
    "Mal podemos esperar para esclarecer um pedido.": "pt-p-963-ex1",
    "Claro, mal podemos esperar para esclarecer um pedido.": "pt-p-963-ex2",
    "Estou procurando o mapa.": "pt-b-984-ex1",
    "Desculpe, estou procurando o mapa.": "pt-b-984-ex2",
    "Quanto custa ir para Vitória?": "pt-t-1044-ex1",
    "Desculpe, quanto custa ir para Vitória?": "pt-t-1044-ex2",
    "Mal podemos esperar para confirmar o pedido.": "pt-p-964-ex1",
    "Claro, mal podemos esperar para confirmar o pedido.": "pt-p-964-ex2",
    "Estou procurando a jaqueta.": "pt-b-985-ex1",
    "Desculpe, estou procurando a jaqueta.": "pt-b-985-ex2",
    "Quanto custa ir para Campo Grande?": "pt-t-1045-ex1",
    "Desculpe, quanto custa ir para Campo Grande?": "pt-t-1045-ex2",
    "Mal podemos esperar para verificar o status do pedido.": "pt-p-965-ex1",
    "Claro, mal podemos esperar para verificar o status do pedido.": "pt-p-965-ex2",
    "Estou procurando o guarda-chuva.": "pt-b-986-ex1",
    "Desculpe, estou procurando o guarda-chuva.": "pt-b-986-ex2",
    "Quanto custa ir para João Pessoa?": "pt-t-1046-ex1",
    "Desculpe, quanto custa ir para João Pessoa?": "pt-t-1046-ex2",
    "Mal podemos esperar para deixar uma mensagem.": "pt-p-966-ex1",
    "Claro, mal podemos esperar para deixar uma mensagem.": "pt-p-966-ex2",
    "Estou procurando a caneta.": "pt-b-987-ex1",
    "Desculpe, estou procurando a caneta.": "pt-b-987-ex2",
    "Quanto custa ir para Teresina?": "pt-t-1047-ex1",
    "Desculpe, quanto custa ir para Teresina?": "pt-t-1047-ex2",
    "Mal podemos esperar para agendar uma entrevista.": "pt-p-967-ex1",
    "Claro, mal podemos esperar para agendar uma entrevista.": "pt-p-967-ex2",
    "Estou procurando o caderno.": "pt-b-988-ex1",
    "Desculpe, estou procurando o caderno.": "pt-b-988-ex2",
    "Quanto custa ir para Cuiabá?": "pt-t-1048-ex1",
    "Desculpe, quanto custa ir para Cuiabá?": "pt-t-1048-ex2",
    "Mal podemos esperar para mudar a data.": "pt-p-968-ex1",
    "Claro, mal podemos esperar para mudar a data.": "pt-p-968-ex2",
    "Estou procurando a cadeira.": "pt-b-989-ex1",
    "Desculpe, estou procurando a cadeira.": "pt-b-989-ex2",
    "Quanto custa ir para São Luís?": "pt-t-1049-ex1",
    "Desculpe, quanto custa ir para São Luís?": "pt-t-1049-ex2",
    "Mal podemos esperar para iniciar uma colaboração.": "pt-p-969-ex1",
    "Claro, mal podemos esperar para iniciar uma colaboração.": "pt-p-969-ex2",
    "Estou procurando a mesa.": "pt-b-990-ex1",
    "Desculpe, estou procurando a mesa.": "pt-b-990-ex2",
    "Quanto custa ir para Aracaju?": "pt-t-1050-ex1",
    "Desculpe, quanto custa ir para Aracaju?": "pt-t-1050-ex2",
    "Mal podemos esperar para marcar uma consulta.": "pt-p-970-ex1",
    "Claro, mal podemos esperar para marcar uma consulta.": "pt-p-970-ex2",
    "Estou procurando o espelho.": "pt-b-991-ex1",
    "Desculpe, estou procurando o espelho.": "pt-b-991-ex2",
    "Quanto custa ir para Campinas?": "pt-t-1051-ex1",
    "Desculpe, quanto custa ir para Campinas?": "pt-t-1051-ex2",
    "Mal podemos esperar para pagar o sinal.": "pt-p-971-ex1",
    "Claro, mal podemos esperar para pagar o sinal.": "pt-p-971-ex2",
    "Estou procurando a toalha.": "pt-b-992-ex1",
    "Desculpe, estou procurando a toalha.": "pt-b-992-ex2",
    "Quanto custa ir para Santos?": "pt-t-1052-ex1",
    "Desculpe, quanto custa ir para Santos?": "pt-t-1052-ex2",
    "Mal podemos esperar para receber uma cotação.": "pt-p-972-ex1",
    "Claro, mal podemos esperar para receber uma cotação.": "pt-p-972-ex2",
    "Estou procurando a escova de dentes.": "pt-b-993-ex1",
    "Desculpe, estou procurando a escova de dentes.": "pt-b-993-ex2",
    "Quanto custa ir para Olinda?": "pt-t-1053-ex1",
    "Desculpe, quanto custa ir para Olinda?": "pt-t-1053-ex2",
    "Estamos disponíveis para confirmar o compromisso.": "pt-p-973-ex1",
    "Certamente, estamos disponíveis para confirmar o compromisso.": "pt-p-973-ex2",
    "Estou procurando o creme.": "pt-b-994-ex1",
    "Desculpe, estou procurando o creme.": "pt-b-994-ex2",
    "Quanto custa ir para Paraty?": "pt-t-1054-ex1",
    "Desculpe, quanto custa ir para Paraty?": "pt-t-1054-ex2",
    "Estamos disponíveis para pedir um orçamento.": "pt-p-974-ex1",
    "Certamente, estamos disponíveis para pedir um orçamento.": "pt-p-974-ex2",
    "Estou procurando o carregador.": "pt-b-995-ex1",
    "Desculpe, estou procurando o carregador.": "pt-b-995-ex2",
    "Quanto custa ir para Búzios?": "pt-t-1055-ex1",
    "Desculpe, quanto custa ir para Búzios?": "pt-t-1055-ex2",
    "Estamos disponíveis para organizar uma reunião.": "pt-p-975-ex1",
    "Certamente, estamos disponíveis para organizar uma reunião.": "pt-p-975-ex2",
    "Estou procurando o fone de ouvido.": "pt-b-996-ex1",
    "Desculpe, estou procurando o fone de ouvido.": "pt-b-996-ex2",
    "Quanto custa ir para Gramado?": "pt-t-1056-ex1",
    "Desculpe, quanto custa ir para Gramado?": "pt-t-1056-ex2",
    "Estamos disponíveis para agradecer pela disponibilidade.": "pt-p-976-ex1",
    "Certamente, estamos disponíveis para agradecer pela disponibilidade.": "pt-p-976-ex2",
    "Estou procurando a pilha.": "pt-b-997-ex1",
    "Desculpe, estou procurando a pilha.": "pt-b-997-ex2",
    "Quanto custa ir para Fernando de Noronha?": "pt-t-1057-ex1",
    "Desculpe, quanto custa ir para Fernando de Noronha?": "pt-t-1057-ex2",
    "Estamos disponíveis para enviar a fatura.": "pt-p-977-ex1",
    "Certamente, estamos disponíveis para enviar a fatura.": "pt-p-977-ex2",
    "Estou procurando o passaporte.": "pt-b-998-ex1",
    "Desculpe, estou procurando o passaporte.": "pt-b-998-ex2",
    "Quanto custa ir para Ouro Preto?": "pt-t-1058-ex1",
    "Desculpe, quanto custa ir para Ouro Preto?": "pt-t-1058-ex2",
    "Estamos disponíveis para verificar preços.": "pt-p-978-ex1",
    "Certamente, estamos disponíveis para verificar preços.": "pt-p-978-ex2",
    "Estou procurando a mala.": "pt-b-999-ex1",
    "Desculpe, estou procurando a mala.": "pt-b-999-ex2",
    "Quanto custa ir para Petrópolis?": "pt-t-1059-ex1",
    "Desculpe, quanto custa ir para Petrópolis?": "pt-t-1059-ex2",
    "Estamos disponíveis para reservar uma mesa.": "pt-p-979-ex1",
    "Certamente, estamos disponíveis para reservar uma mesa.": "pt-p-979-ex2",
    "Estou procurando o cartão.": "pt-b-1000-ex1",
    "Desculpe, estou procurando o cartão.": "pt-b-1000-ex2",
    "Tem o banheiro perto daqui?": "pt-t-1060-ex1",
    "Oi, tem o banheiro perto daqui?": "pt-t-1060-ex2",
    "Estamos disponíveis para modificar sua reserva.": "pt-p-980-ex1",
    "Certamente, estamos disponíveis para modificar sua reserva.": "pt-p-980-ex2",
    "Eu quero um café, por favor.": "pt-b-1001-ex1",
    "Oi, eu quero um café, por favor.": "pt-b-1001-ex2",
    "Tem a estação perto daqui?": "pt-t-1061-ex1",
    "Oi, tem a estação perto daqui?": "pt-t-1061-ex2",
    "Estamos disponíveis para solicitar um reembolso.": "pt-p-981-ex1",
    "Certamente, estamos disponíveis para solicitar um reembolso.": "pt-p-981-ex2",
    "Eu quero um chá, por favor.": "pt-b-1002-ex1",
    "Oi, eu quero um chá, por favor.": "pt-b-1002-ex2",
    "Tem o museu perto daqui?": "pt-t-1062-ex1",
    "Oi, tem o museu perto daqui?": "pt-t-1062-ex2",
    "Estamos disponíveis para enviar uma proposta.": "pt-p-982-ex1",
    "Certamente, estamos disponíveis para enviar uma proposta.": "pt-p-982-ex2",
    "Eu quero um capuccino, por favor.": "pt-b-1003-ex1",
    "Oi, eu quero um capuccino, por favor.": "pt-b-1003-ex2",
    "Tem a farmácia perto daqui?": "pt-t-1063-ex1",
    "Oi, tem a farmácia perto daqui?": "pt-t-1063-ex2",
    "Estamos disponíveis para discutir o contrato.": "pt-p-983-ex1",
    "Certamente, estamos disponíveis para discutir o contrato.": "pt-p-983-ex2",
    "Eu quero um copo de água, por favor.": "pt-b-1004-ex1",
    "Oi, eu quero um copo de água, por favor.": "pt-b-1004-ex2",
    "Tem o supermercado perto daqui?": "pt-t-1064-ex1",
    "Oi, tem o supermercado perto daqui?": "pt-t-1064-ex2",
    "Estamos disponíveis para confirmar entrega.": "pt-p-984-ex1",
    "Certamente, estamos disponíveis para confirmar entrega.": "pt-p-984-ex2",
    "Eu quero uma cerveja, por favor.": "pt-b-1005-ex1",
    "Oi, eu quero uma cerveja, por favor.": "pt-b-1005-ex2",
    "Tem o banco perto daqui?": "pt-t-1065-ex1",
    "Oi, tem o banco perto daqui?": "pt-t-1065-ex2",
    "Estamos disponíveis para cancelar o pedido.": "pt-p-985-ex1",
    "Certamente, estamos disponíveis para cancelar o pedido.": "pt-p-985-ex2",
    "Eu quero um suco de laranja, por favor.": "pt-b-1006-ex1",
    "Oi, eu quero um suco de laranja, por favor.": "pt-b-1006-ex2",
    "Tem o correio perto daqui?": "pt-t-1066-ex1",
    "Oi, tem o correio perto daqui?": "pt-t-1066-ex2",
    "Estamos disponíveis para mudar o prazo.": "pt-p-986-ex1",
    "Certamente, estamos disponíveis para mudar o prazo.": "pt-p-986-ex2",
    "Eu quero um chocolate quente, por favor.": "pt-b-1007-ex1",
    "Oi, eu quero um chocolate quente, por favor.": "pt-b-1007-ex2",
    "Tem o bar perto daqui?": "pt-t-1067-ex1",
    "Oi, tem o bar perto daqui?": "pt-t-1067-ex2",
    "Estamos disponíveis para anexar os documentos.": "pt-p-987-ex1",
    "Certamente, estamos disponíveis para anexar os documentos.": "pt-p-987-ex2",
    "Eu quero um copo de vinho, por favor.": "pt-b-1008-ex1",
    "Oi, eu quero um copo de vinho, por favor.": "pt-b-1008-ex2",
    "Tem o restaurante perto daqui?": "pt-t-1068-ex1",
    "Oi, tem o restaurante perto daqui?": "pt-t-1068-ex2",
    "Estamos disponíveis para marcar uma reunião.": "pt-p-988-ex1",
    "Certamente, estamos disponíveis para marcar uma reunião.": "pt-p-988-ex2",
    "Eu quero uma limonada, por favor.": "pt-b-1009-ex1",
    "Oi, eu quero uma limonada, por favor.": "pt-b-1009-ex2",
    "Tem o hotel perto daqui?": "pt-t-1069-ex1",
    "Oi, tem o hotel perto daqui?": "pt-t-1069-ex2",
    "Estamos disponíveis para organizar a viagem.": "pt-p-989-ex1",
    "Certamente, estamos disponíveis para organizar a viagem.": "pt-p-989-ex2",
    "Eu quero uma laranjada, por favor.": "pt-b-1010-ex1",
    "Oi, eu quero uma laranjada, por favor.": "pt-b-1010-ex2",
    "Tem o ponto de ônibus perto daqui?": "pt-t-1070-ex1",
    "Oi, tem o ponto de ônibus perto daqui?": "pt-t-1070-ex2",
    "Estamos disponíveis para verificar disponibilidade.": "pt-p-990-ex1",
    "Certamente, estamos disponíveis para verificar disponibilidade.": "pt-p-990-ex2",
    "Eu quero uma água com gás, por favor.": "pt-b-1011-ex1",
    "Oi, eu quero uma água com gás, por favor.": "pt-b-1011-ex2",
    "Tem o estacionamento perto daqui?": "pt-t-1071-ex1",
    "Oi, tem o estacionamento perto daqui?": "pt-t-1071-ex2",
    "Estamos disponíveis para obter um reembolso.": "pt-p-991-ex1",
    "Certamente, estamos disponíveis para obter um reembolso.": "pt-p-991-ex2",
    "Eu quero um café com leite, por favor.": "pt-b-1012-ex1",
    "Oi, eu quero um café com leite, por favor.": "pt-b-1012-ex2",
    "Tem a praça perto daqui?": "pt-t-1072-ex1",
    "Oi, tem a praça perto daqui?": "pt-t-1072-ex2",
    "Estamos disponíveis para ter um orçamento.": "pt-p-992-ex1",
    "Certamente, estamos disponíveis para ter um orçamento.": "pt-p-992-ex2",
    "Eu quero um suco, por favor.": "pt-b-1013-ex1",
    "Oi, eu quero um suco, por favor.": "pt-b-1013-ex2",
    "Tem a catedral perto daqui?": "pt-t-1073-ex1",
    "Oi, tem a catedral perto daqui?": "pt-t-1073-ex2",
    "Estamos disponíveis para esclarecer um pedido.": "pt-p-993-ex1",
    "Certamente, estamos disponíveis para esclarecer um pedido.": "pt-p-993-ex2",
    "Eu quero um chá de limão, por favor.": "pt-b-1014-ex1",
    "Oi, eu quero um chá de limão, por favor.": "pt-b-1014-ex2",
    "Tem o mercado perto daqui?": "pt-t-1074-ex1",
    "Oi, tem o mercado perto daqui?": "pt-t-1074-ex2",
    "Estamos disponíveis para confirmar o pedido.": "pt-p-994-ex1",
    "Certamente, estamos disponíveis para confirmar o pedido.": "pt-p-994-ex2",
    "Eu quero um sorvete, por favor.": "pt-b-1015-ex1",
    "Oi, eu quero um sorvete, por favor.": "pt-b-1015-ex2",
    "Tem a praia perto daqui?": "pt-t-1075-ex1",
    "Oi, tem a praia perto daqui?": "pt-t-1075-ex2",
    "Estamos disponíveis para verificar o status do pedido.": "pt-p-995-ex1",
    "Certamente, estamos disponíveis para verificar o status do pedido.": "pt-p-995-ex2",
    "Eu quero um sanduíche, por favor.": "pt-b-1016-ex1",
    "Oi, eu quero um sanduíche, por favor.": "pt-b-1016-ex2",
    "Tem o centro comercial perto daqui?": "pt-t-1076-ex1",
    "Oi, tem o centro comercial perto daqui?": "pt-t-1076-ex2",
    "Estamos disponíveis para deixar uma mensagem.": "pt-p-996-ex1",
    "Certamente, estamos disponíveis para deixar uma mensagem.": "pt-p-996-ex2",
    "Eu quero uma pizza, por favor.": "pt-b-1017-ex1",
    "Oi, eu quero uma pizza, por favor.": "pt-b-1017-ex2",
    "Tem o hospital perto daqui?": "pt-t-1077-ex1",
    "Oi, tem o hospital perto daqui?": "pt-t-1077-ex2",
    "Estamos disponíveis para agendar uma entrevista.": "pt-p-997-ex1",
    "Certamente, estamos disponíveis para agendar uma entrevista.": "pt-p-997-ex2",
    "Eu quero um prato de macarrão, por favor.": "pt-b-1018-ex1",
    "Oi, eu quero um prato de macarrão, por favor.": "pt-b-1018-ex2",
    "Tem a biblioteca perto daqui?": "pt-t-1078-ex1",
    "Oi, tem a biblioteca perto daqui?": "pt-t-1078-ex2",
    "Estamos disponíveis para mudar a data.": "pt-p-998-ex1",
    "Certamente, estamos disponíveis para mudar a data.": "pt-p-998-ex2",
    "Eu quero uma sobremesa, por favor.": "pt-b-1019-ex1",
    "Oi, eu quero uma sobremesa, por favor.": "pt-b-1019-ex2",
    "Tem o cinema perto daqui?": "pt-t-1079-ex1",
    "Oi, tem o cinema perto daqui?": "pt-t-1079-ex2",
    "Estamos disponíveis para iniciar uma colaboração.": "pt-p-999-ex1",
    "Certamente, estamos disponíveis para iniciar uma colaboração.": "pt-p-999-ex2",
    "Eu quero a conta, por favor.": "pt-b-1020-ex1",
    "Oi, eu quero a conta, por favor.": "pt-b-1020-ex2",
    "Tem o teatro perto daqui?": "pt-t-1080-ex1",
    "Oi, tem o teatro perto daqui?": "pt-t-1080-ex2",
    "Estamos disponíveis para marcar uma consulta.": "pt-p-1000-ex1",
    "Certamente, estamos disponíveis para marcar uma consulta.": "pt-p-1000-ex2",
    "Eu quero um croissant, por favor.": "pt-b-1021-ex1",
    "Oi, eu quero um croissant, por favor.": "pt-b-1021-ex2",
    "Tem a estação de trem perto daqui?": "pt-t-1081-ex1",
    "Oi, tem a estação de trem perto daqui?": "pt-t-1081-ex2",
    "Estamos disponíveis para pagar o sinal.": "pt-p-1001-ex1",
    "Certamente, estamos disponíveis para pagar o sinal.": "pt-p-1001-ex2",
    "Eu quero um brioche, por favor.": "pt-b-1022-ex1",
    "Oi, eu quero um brioche, por favor.": "pt-b-1022-ex2",
    "Tem o aeroporto perto daqui?": "pt-t-1082-ex1",
    "Oi, tem o aeroporto perto daqui?": "pt-t-1082-ex2",
    "Estamos disponíveis para receber uma cotação.": "pt-p-1002-ex1",
    "Certamente, estamos disponíveis para receber uma cotação.": "pt-p-1002-ex2",
    "Eu quero um toast, por favor.": "pt-b-1023-ex1",
    "Oi, eu quero um toast, por favor.": "pt-b-1023-ex2",
    "Tem a igreja perto daqui?": "pt-t-1083-ex1",
    "Oi, tem a igreja perto daqui?": "pt-t-1083-ex2",
    "Eu vou confirmar o compromisso.": "pt-p-1003-ex1",
    "Certo, eu vou confirmar o compromisso.": "pt-p-1003-ex2",
    "Eu quero um primeiro prato, por favor.": "pt-b-1024-ex1",
    "Oi, eu quero um primeiro prato, por favor.": "pt-b-1024-ex2",
    "Tem o parque perto daqui?": "pt-t-1084-ex1",
    "Oi, tem o parque perto daqui?": "pt-t-1084-ex2",
    "Eu vou pedir um orçamento.": "pt-p-1004-ex1",
    "Certo, eu vou pedir um orçamento.": "pt-p-1004-ex2",
    "Eu quero um prato principal, por favor.": "pt-b-1025-ex1",
    "Oi, eu quero um prato principal, por favor.": "pt-b-1025-ex2",
    "Tem a ponte perto daqui?": "pt-t-1085-ex1",
    "Oi, tem a ponte perto daqui?": "pt-t-1085-ex2",
    "Eu vou organizar uma reunião.": "pt-p-1005-ex1",
    "Certo, eu vou organizar uma reunião.": "pt-p-1005-ex2",
    "Eu quero um acompanhamento, por favor.": "pt-b-1026-ex1",
    "Oi, eu quero um acompanhamento, por favor.": "pt-b-1026-ex2",
    "Tem o porto perto daqui?": "pt-t-1086-ex1",
    "Oi, tem o porto perto daqui?": "pt-t-1086-ex2",
    "Eu vou agradecer pela disponibilidade.": "pt-p-1006-ex1",
    "Certo, eu vou agradecer pela disponibilidade.": "pt-p-1006-ex2",
    "Eu quero uma salada, por favor.": "pt-b-1027-ex1",
    "Oi, eu quero uma salada, por favor.": "pt-b-1027-ex2",
    "Tem a padaria perto daqui?": "pt-t-1087-ex1",
    "Oi, tem a padaria perto daqui?": "pt-t-1087-ex2",
    "Eu vou enviar a fatura.": "pt-p-1007-ex1",
    "Certo, eu vou enviar a fatura.": "pt-p-1007-ex2",
    "Eu quero uma água sem gás, por favor.": "pt-b-1028-ex1",
    "Oi, eu quero uma água sem gás, por favor.": "pt-b-1028-ex2",
    "Tem a sorveteria perto daqui?": "pt-t-1088-ex1",
    "Oi, tem a sorveteria perto daqui?": "pt-t-1088-ex2",
    "Eu vou verificar preços.": "pt-p-1008-ex1",
    "Certo, eu vou verificar preços.": "pt-p-1008-ex2",
    "Eu quero um vinho tinto, por favor.": "pt-b-1029-ex1",
    "Oi, eu quero um vinho tinto, por favor.": "pt-b-1029-ex2",
    "Tem a banca de jornal perto daqui?": "pt-t-1089-ex1",
    "Oi, tem a banca de jornal perto daqui?": "pt-t-1089-ex2",
    "Eu vou reservar uma mesa.": "pt-p-1009-ex1",
    "Certo, eu vou reservar uma mesa.": "pt-p-1009-ex2",
    "Eu quero um prosecco, por favor.": "pt-b-1030-ex1",
    "Oi, eu quero um prosecco, por favor.": "pt-b-1030-ex2",
    "Onde fica o banheiro mesmo?": "pt-t-1090-ex1",
    "Oi, onde fica o banheiro mesmo?": "pt-t-1090-ex2",
    "Eu vou modificar sua reserva.": "pt-p-1010-ex1",
    "Certo, eu vou modificar sua reserva.": "pt-p-1010-ex2",
    "Você tem um café?": "pt-b-1031-ex1",
    "Oi, você tem um café?": "pt-b-1031-ex2",
    "Onde fica a estação mesmo?": "pt-t-1091-ex1",
    "Oi, onde fica a estação mesmo?": "pt-t-1091-ex2",
    "Eu vou solicitar um reembolso.": "pt-p-1011-ex1",
    "Certo, eu vou solicitar um reembolso.": "pt-p-1011-ex2",
    "Você tem um chá?": "pt-b-1032-ex1",
    "Oi, você tem um chá?": "pt-b-1032-ex2",
    "Onde fica o museu mesmo?": "pt-t-1092-ex1",
    "Oi, onde fica o museu mesmo?": "pt-t-1092-ex2",
    "Eu vou enviar uma proposta.": "pt-p-1012-ex1",
    "Certo, eu vou enviar uma proposta.": "pt-p-1012-ex2",
    "Você tem um capuccino?": "pt-b-1033-ex1",
    "Oi, você tem um capuccino?": "pt-b-1033-ex2",
    "Onde fica a farmácia mesmo?": "pt-t-1093-ex1",
    "Oi, onde fica a farmácia mesmo?": "pt-t-1093-ex2",
    "Eu vou discutir o contrato.": "pt-p-1013-ex1",
    "Certo, eu vou discutir o contrato.": "pt-p-1013-ex2",
    "Você tem um copo de água?": "pt-b-1034-ex1",
    "Oi, você tem um copo de água?": "pt-b-1034-ex2",
    "Onde fica o supermercado mesmo?": "pt-t-1094-ex1",
    "Oi, onde fica o supermercado mesmo?": "pt-t-1094-ex2",
    "Eu vou confirmar entrega.": "pt-p-1014-ex1",
    "Certo, eu vou confirmar entrega.": "pt-p-1014-ex2",
    "Você tem uma cerveja?": "pt-b-1035-ex1",
    "Oi, você tem uma cerveja?": "pt-b-1035-ex2",
    "Onde fica o banco mesmo?": "pt-t-1095-ex1",
    "Oi, onde fica o banco mesmo?": "pt-t-1095-ex2",
    "Eu vou cancelar o pedido.": "pt-p-1015-ex1",
    "Certo, eu vou cancelar o pedido.": "pt-p-1015-ex2",
    "Você tem um suco de laranja?": "pt-b-1036-ex1",
    "Oi, você tem um suco de laranja?": "pt-b-1036-ex2",
    "Onde fica o correio mesmo?": "pt-t-1096-ex1",
    "Oi, onde fica o correio mesmo?": "pt-t-1096-ex2",
    "Eu vou mudar o prazo.": "pt-p-1016-ex1",
    "Certo, eu vou mudar o prazo.": "pt-p-1016-ex2",
    "Você tem um chocolate quente?": "pt-b-1037-ex1",
    "Oi, você tem um chocolate quente?": "pt-b-1037-ex2",
    "Onde fica o bar mesmo?": "pt-t-1097-ex1",
    "Oi, onde fica o bar mesmo?": "pt-t-1097-ex2",
    "Eu vou anexar os documentos.": "pt-p-1017-ex1",
    "Certo, eu vou anexar os documentos.": "pt-p-1017-ex2",
    "Você tem um copo de vinho?": "pt-b-1038-ex1",
    "Oi, você tem um copo de vinho?": "pt-b-1038-ex2",
    "Onde fica o restaurante mesmo?": "pt-t-1098-ex1",
    "Oi, onde fica o restaurante mesmo?": "pt-t-1098-ex2",
    "Eu vou marcar uma reunião.": "pt-p-1018-ex1",
    "Certo, eu vou marcar uma reunião.": "pt-p-1018-ex2",
    "Você tem uma limonada?": "pt-b-1039-ex1",
    "Oi, você tem uma limonada?": "pt-b-1039-ex2",
    "Onde fica o hotel mesmo?": "pt-t-1099-ex1",
    "Oi, onde fica o hotel mesmo?": "pt-t-1099-ex2",
    "Eu vou organizar a viagem.": "pt-p-1019-ex1",
    "Certo, eu vou organizar a viagem.": "pt-p-1019-ex2",
    "Você tem uma laranjada?": "pt-b-1040-ex1",
    "Oi, você tem uma laranjada?": "pt-b-1040-ex2",
    "Onde fica o ponto de ônibus mesmo?": "pt-t-1100-ex1",
    "Oi, onde fica o ponto de ônibus mesmo?": "pt-t-1100-ex2",
    "Eu vou verificar disponibilidade.": "pt-p-1020-ex1",
    "Certo, eu vou verificar disponibilidade.": "pt-p-1020-ex2",
    "Você tem uma água com gás?": "pt-b-1041-ex1",
    "Oi, você tem uma água com gás?": "pt-b-1041-ex2",
    "Onde fica o estacionamento mesmo?": "pt-t-1101-ex1",
    "Oi, onde fica o estacionamento mesmo?": "pt-t-1101-ex2",
    "Eu vou obter um reembolso.": "pt-p-1021-ex1",
    "Certo, eu vou obter um reembolso.": "pt-p-1021-ex2",
    "Você tem um café com leite?": "pt-b-1042-ex1",
    "Oi, você tem um café com leite?": "pt-b-1042-ex2",
    "Com licença, este é o portão do voo 402?": "pt-t-1102-ex1",
    "Com licença, este é o portão do avião de Seul?": "pt-t-1102-ex2",
    "Eu vou ter um orçamento.": "pt-p-1022-ex1",
    "Certo, eu vou ter um orçamento.": "pt-p-1022-ex2",
    "Você tem um suco?": "pt-b-1043-ex1",
    "Oi, você tem um suco?": "pt-b-1043-ex2",
    "Quanto tempo o voo está atrasado?": "pt-t-1103-ex1",
    "Quanto tempo o trem está atrasado?": "pt-t-1103-ex2",
    "Eu vou esclarecer um pedido.": "pt-p-1023-ex1",
    "Certo, eu vou esclarecer um pedido.": "pt-p-1023-ex2",
    "Você tem um chá de limão?": "pt-b-1044-ex1",
    "Oi, você tem um chá de limão?": "pt-b-1044-ex2",
    "Existe um trem mais cedo?": "pt-t-1104-ex1",
    "Existe um voo mais cedo?": "pt-t-1104-ex2",
    "Eu vou confirmar o pedido.": "pt-p-1024-ex1",
    "Certo, eu vou confirmar o pedido.": "pt-p-1024-ex2",
    "Você tem um sorvete?": "pt-b-1045-ex1",
    "Oi, você tem um sorvete?": "pt-b-1045-ex2",
    "Posso mudar para o voo da manhã?": "pt-t-1105-ex1",
    "Posso mudar para o voo noturno?": "pt-t-1105-ex2",
    "Eu vou verificar o status do pedido.": "pt-p-1025-ex1",
    "Certo, eu vou verificar o status do pedido.": "pt-p-1025-ex2",
    "Você tem um sanduíche?": "pt-b-1046-ex1",
    "Oi, você tem um sanduíche?": "pt-b-1046-ex2",
    "Quanto é a taxa de bagagem extra?": "pt-t-1106-ex1",
    "Quanto é o valor da bagagem extra?": "pt-t-1106-ex2",
    "Eu vou deixar uma mensagem.": "pt-p-1026-ex1",
    "Certo, eu vou deixar uma mensagem.": "pt-p-1026-ex2",
    "Você tem uma pizza?": "pt-b-1047-ex1",
    "Oi, você tem uma pizza?": "pt-b-1047-ex2",
    "Minha mala está incluída na tarifa?": "pt-t-1107-ex1",
    "Minha refeição está incluída na tarifa?": "pt-t-1107-ex2",
    "Eu vou agendar uma entrevista.": "pt-p-1027-ex1",
    "Certo, eu vou agendar uma entrevista.": "pt-p-1027-ex2",
    "Você tem um prato de macarrão?": "pt-b-1048-ex1",
    "Oi, você tem um prato de macarrão?": "pt-b-1048-ex2",
    "Onde faço o check-in para o voo para Londres?": "pt-t-1108-ex1",
    "Onde faço o check-in para o voo 88?": "pt-t-1108-ex2",
    "Eu vou mudar a data.": "pt-p-1028-ex1",
    "Certo, eu vou mudar a data.": "pt-p-1028-ex2",
    "Você tem uma sobremesa?": "pt-b-1049-ex1",
    "Oi, você tem uma sobremesa?": "pt-b-1049-ex2",
    "Preciso mostrar meu passaporte no portão?": "pt-t-1109-ex1",
    "Preciso mostrar meu ingresso?": "pt-t-1109-ex2",
    "Eu vou iniciar uma colaboração.": "pt-p-1029-ex1",
    "Certo, eu vou iniciar uma colaboração.": "pt-p-1029-ex2",
    "Você tem a conta?": "pt-b-1050-ex1",
    "Oi, você tem a conta?": "pt-b-1050-ex2",
    "Posso ver seu passaporte?": "pt-t-1110-ex1",
    "Posso ver seu cartão de embarque?": "pt-t-1110-ex2",
    "Eu vou marcar uma consulta.": "pt-p-1030-ex1",
    "Certo, eu vou marcar uma consulta.": "pt-p-1030-ex2",
    "Você tem um brioche?": "pt-b-1052-ex1",
    "Oi, você tem um brioche?": "pt-b-1052-ex2",
    "Qual é o propósito da sua visita?": "pt-t-1111-ex1",
    "Qual é o propósito da sua viagem?": "pt-t-1111-ex2",
    "Eu vou pagar o sinal.": "pt-p-1031-ex1",
    "Certo, eu vou pagar o sinal.": "pt-p-1031-ex2",
    "Você tem um toast?": "pt-b-1053-ex1",
    "Oi, você tem um toast?": "pt-b-1053-ex2",
    "Estou aqui como turista.": "pt-t-1112-ex1",
    "Estou aqui como estudante.": "pt-t-1112-ex2",
    "Eu vou receber uma cotação.": "pt-p-1032-ex1",
    "Certo, eu vou receber uma cotação.": "pt-p-1032-ex2",
    "Você tem um primeiro prato?": "pt-b-1054-ex1",
    "Oi, você tem um primeiro prato?": "pt-b-1054-ex2",
    "Quanto tempo você vai ficar no Japão?": "pt-t-1113-ex1",
    "Quanto tempo você vai ficar aqui?": "pt-t-1113-ex2",
    "Podemos confirmar o compromisso amanhã?": "pt-p-1033-ex1",
    "Oi, podemos confirmar o compromisso amanhã?": "pt-p-1033-ex2",
    "Você tem um prato principal?": "pt-b-1055-ex1",
    "Oi, você tem um prato principal?": "pt-b-1055-ex2",
    "Por acaso você tem passagem de volta?": "pt-t-1114-ex1",
    "Por acaso você tem uma reserva de hotel?": "pt-t-1114-ex2",
    "Podemos pedir um orçamento amanhã?": "pt-p-1034-ex1",
    "Oi, podemos pedir um orçamento amanhã?": "pt-p-1034-ex2",
    "Você tem um acompanhamento?": "pt-b-1056-ex1",
    "Oi, você tem um acompanhamento?": "pt-b-1056-ex2",
    "É a primeira vez que você visita aqui?": "pt-t-1115-ex1",
    "É a primeira vez que você viaja sozinho?": "pt-t-1115-ex2",
    "Podemos organizar uma reunião amanhã?": "pt-p-1035-ex1",
    "Oi, podemos organizar uma reunião amanhã?": "pt-p-1035-ex2",
    "Você tem uma salada?": "pt-b-1057-ex1",
    "Oi, você tem uma salada?": "pt-b-1057-ex2",
    "O que traz você a esta cidade?": "pt-t-1116-ex1",
    "O que traz você à Coreia?": "pt-t-1116-ex2",
    "Podemos agradecer pela disponibilidade amanhã?": "pt-p-1036-ex1",
    "Oi, podemos agradecer pela disponibilidade amanhã?": "pt-p-1036-ex2",
    "Você tem uma água sem gás?": "pt-b-1058-ex1",
    "Oi, você tem uma água sem gás?": "pt-b-1058-ex2",
    "Você tem um quarto para esta noite?": "pt-t-1117-ex1",
    "Você tem uma cama para esta noite?": "pt-t-1117-ex2",
    "Podemos enviar a fatura amanhã?": "pt-p-1037-ex1",
    "Oi, podemos enviar a fatura amanhã?": "pt-p-1037-ex2",
    "Você tem um vinho tinto?": "pt-b-1059-ex1",
    "Oi, você tem um vinho tinto?": "pt-b-1059-ex2",
    "Tenho uma reserva no Park.": "pt-t-1118-ex1",
    "Tenho uma reserva na minha empresa.": "pt-t-1118-ex2",
    "Podemos verificar preços amanhã?": "pt-p-1038-ex1",
    "Oi, podemos verificar preços amanhã?": "pt-p-1038-ex2",
    "Você tem um prosecco?": "pt-b-1060-ex1",
    "Oi, você tem um prosecco?": "pt-b-1060-ex2",
    "Posso ver sua identidade, por favor?": "pt-t-1119-ex1",
    "Posso ver seu número de confirmação, por favor?": "pt-t-1119-ex2",
    "Podemos reservar uma mesa amanhã?": "pt-p-1039-ex1",
    "Oi, podemos reservar uma mesa amanhã?": "pt-p-1039-ex2",
    "Vamos para Rio de Janeiro amanhã?": "pt-b-1061-ex1",
    "Ei, vamos para Rio de Janeiro amanhã?": "pt-b-1061-ex2",
    "Qual é a senha do Wi-Fi do quarto?": "pt-t-1120-ex1",
    "Qual é o horário de check-out do quarto?": "pt-t-1120-ex2",
    "Podemos modificar sua reserva amanhã?": "pt-p-1040-ex1",
    "Oi, podemos modificar sua reserva amanhã?": "pt-p-1040-ex2",
    "Vamos para São Paulo amanhã?": "pt-b-1062-ex1",
    "Ei, vamos para São Paulo amanhã?": "pt-b-1062-ex2",
    "Poderíamos ter duas chaves?": "pt-t-1121-ex1",
    "Podemos ter uma toalha extra?": "pt-t-1121-ex2",
    "Podemos solicitar um reembolso amanhã?": "pt-p-1041-ex1",
    "Oi, podemos solicitar um reembolso amanhã?": "pt-p-1041-ex2",
    "Vamos para Salvador amanhã?": "pt-b-1063-ex1",
    "Ei, vamos para Salvador amanhã?": "pt-b-1063-ex2",
    "Há um cofre no quarto?": "pt-t-1122-ex1",
    "Há uma chaleira no quarto?": "pt-t-1122-ex2",
    "Podemos enviar uma proposta amanhã?": "pt-p-1042-ex1",
    "Oi, podemos enviar uma proposta amanhã?": "pt-p-1042-ex2",
    "Vamos para Belo Horizonte amanhã?": "pt-b-1064-ex1",
    "Ei, vamos para Belo Horizonte amanhã?": "pt-b-1064-ex2",
    "Algo não está funcionando no banheiro.": "pt-t-1123-ex1",
    "Algo não está funcionando no meu quarto.": "pt-t-1123-ex2",
    "Podemos discutir o contrato amanhã?": "pt-p-1043-ex1",
    "Oi, podemos discutir o contrato amanhã?": "pt-p-1043-ex2",
    "Vamos para Recife amanhã?": "pt-b-1065-ex1",
    "Ei, vamos para Recife amanhã?": "pt-b-1065-ex2",
    "Você poderia mandar alguém consertar o chuveiro?": "pt-t-1124-ex1",
    "Você poderia enviar alguém para verificar o ar condicionado?": "pt-t-1124-ex2",
    "Podemos confirmar entrega amanhã?": "pt-p-1044-ex1",
    "Oi, podemos confirmar entrega amanhã?": "pt-p-1044-ex2",
    "Vamos para Curitiba amanhã?": "pt-b-1066-ex1",
    "Ei, vamos para Curitiba amanhã?": "pt-b-1066-ex2",
    "O ar condicionado do meu quarto não está funcionando.": "pt-t-1125-ex1",
    "O chuveiro do meu quarto não está funcionando.": "pt-t-1125-ex2",
    "Podemos cancelar o pedido amanhã?": "pt-p-1045-ex1",
    "Oi, podemos cancelar o pedido amanhã?": "pt-p-1045-ex2",
    "Vamos para Fortaleza amanhã?": "pt-b-1067-ex1",
    "Ei, vamos para Fortaleza amanhã?": "pt-b-1067-ex2",
    "Posso deixar minha bagagem aqui?": "pt-t-1126-ex1",
    "Posso deixar minha bagagem até o check-in?": "pt-t-1126-ex2",
    "Podemos mudar o prazo amanhã?": "pt-p-1046-ex1",
    "Oi, podemos mudar o prazo amanhã?": "pt-p-1046-ex2",
    "Vamos para Porto Alegre amanhã?": "pt-b-1068-ex1",
    "Ei, vamos para Porto Alegre amanhã?": "pt-b-1068-ex2",
    "Você poderia chamar um táxi para as sete?": "pt-t-1127-ex1",
    "Você poderia chamar um táxi em dez minutos?": "pt-t-1127-ex2",
    "Podemos anexar os documentos amanhã?": "pt-p-1047-ex1",
    "Oi, podemos anexar os documentos amanhã?": "pt-p-1047-ex2",
    "Vamos para Belém amanhã?": "pt-b-1069-ex1",
    "Ei, vamos para Belém amanhã?": "pt-b-1069-ex2",
    "O café da manhã é servido no saguão?": "pt-t-1128-ex1",
    "O café da manhã é servido até as dez?": "pt-t-1128-ex2",
    "Podemos marcar uma reunião amanhã?": "pt-p-1048-ex1",
    "Oi, podemos marcar uma reunião amanhã?": "pt-p-1048-ex2",
    "Vamos para Manaus amanhã?": "pt-b-1070-ex1",
    "Ei, vamos para Manaus amanhã?": "pt-b-1070-ex2",
    "Você tem uma cadeira alta para crianças?": "pt-t-1129-ex1",
    "Você tem um berço para crianças?": "pt-t-1129-ex2",
    "Podemos organizar a viagem amanhã?": "pt-p-1049-ex1",
    "Oi, podemos organizar a viagem amanhã?": "pt-p-1049-ex2",
    "Vamos para Goiânia amanhã?": "pt-b-1071-ex1",
    "Ei, vamos para Goiânia amanhã?": "pt-b-1071-ex2",
    "Podemos guardar nossas malas após o checkout?": "pt-t-1130-ex1",
    "Podemos guardar nossas malas até as três?": "pt-t-1130-ex2",
    "Podemos verificar disponibilidade amanhã?": "pt-p-1050-ex1",
    "Oi, podemos verificar disponibilidade amanhã?": "pt-p-1050-ex2",
    "Vamos para Natal amanhã?": "pt-b-1072-ex1",
    "Ei, vamos para Natal amanhã?": "pt-b-1072-ex2",
    "Gostaria de prolongar a minha estadia por uma noite.": "pt-t-1131-ex1",
    "Gostaria de encurtar minha estadia.": "pt-t-1131-ex2",
    "Podemos obter um reembolso amanhã?": "pt-p-1051-ex1",
    "Oi, podemos obter um reembolso amanhã?": "pt-p-1051-ex2",
    "Vamos para Maceió amanhã?": "pt-b-1073-ex1",
    "Ei, vamos para Maceió amanhã?": "pt-b-1073-ex2",
    "O check-out tardio é possível amanhã?": "pt-t-1132-ex1",
    "O check-out tardio está disponível?": "pt-t-1132-ex2",
    "Podemos ter um orçamento amanhã?": "pt-p-1052-ex1",
    "Oi, podemos ter um orçamento amanhã?": "pt-p-1052-ex2",
    "Vamos para Vitória amanhã?": "pt-b-1074-ex1",
    "Ei, vamos para Vitória amanhã?": "pt-b-1074-ex2",
    "Posso conseguir travesseiros extras para o meu quarto?": "pt-t-1133-ex1",
    "Posso conseguir uma nova chave para o meu quarto?": "pt-t-1133-ex2",
    "Podemos esclarecer um pedido amanhã?": "pt-p-1053-ex1",
    "Oi, podemos esclarecer um pedido amanhã?": "pt-p-1053-ex2",
    "Vamos para Campo Grande amanhã?": "pt-b-1075-ex1",
    "Ei, vamos para Campo Grande amanhã?": "pt-b-1075-ex2",
    "Podemos mudar para outro quarto?": "pt-t-1135-ex1",
    "Poderíamos mudar para um andar mais silencioso?": "pt-t-1135-ex2",
    "Podemos confirmar o pedido amanhã?": "pt-p-1054-ex1",
    "Oi, podemos confirmar o pedido amanhã?": "pt-p-1054-ex2",
    "Vamos para João Pessoa amanhã?": "pt-b-1076-ex1",
    "Ei, vamos para João Pessoa amanhã?": "pt-b-1076-ex2",
    "Há uma lavanderia por perto?": "pt-t-1136-ex1",
    "Existe um supermercado por perto?": "pt-t-1136-ex2",
    "Podemos verificar o status do pedido amanhã?": "pt-p-1055-ex1",
    "Oi, podemos verificar o status do pedido amanhã?": "pt-p-1055-ex2",
    "Vamos para Teresina amanhã?": "pt-b-1077-ex1",
    "Ei, vamos para Teresina amanhã?": "pt-b-1077-ex2",
    "Como faço para usar o cofre?": "pt-t-1137-ex1",
    "Como faço para abrir a janela?": "pt-t-1137-ex2",
    "Vamos para Cuiabá amanhã?": "pt-b-1078-ex1",
    "Ei, vamos para Cuiabá amanhã?": "pt-b-1078-ex2",
    "Você tem uma mesa perto da janela?": "pt-t-1139-ex1",
    "Você tem uma mesa lá fora?": "pt-t-1139-ex2",
    "Podemos deixar uma mensagem amanhã?": "pt-p-1056-ex1",
    "Oi, podemos deixar uma mensagem amanhã?": "pt-p-1056-ex2",
    "Vamos para São Luís amanhã?": "pt-b-1079-ex1",
    "Ei, vamos para São Luís amanhã?": "pt-b-1079-ex2",
    "Com licença, este lugar está ocupado?": "pt-t-1140-ex1",
    "Este assento está aberto?": "pt-t-1140-ex2",
    "Podemos agendar uma entrevista amanhã?": "pt-p-1057-ex1",
    "Oi, podemos agendar uma entrevista amanhã?": "pt-p-1057-ex2",
    "Vamos para Aracaju amanhã?": "pt-b-1080-ex1",
    "Ei, vamos para Aracaju amanhã?": "pt-b-1080-ex2",
    "Podemos ver o menu?": "pt-t-1141-ex1",
    "Poderíamos ver a lista de vinhos?": "pt-t-1141-ex2",
    "Podemos mudar a data amanhã?": "pt-p-1058-ex1",
    "Oi, podemos mudar a data amanhã?": "pt-p-1058-ex2",
    "Vamos para Campinas amanhã?": "pt-b-1081-ex1",
    "Ei, vamos para Campinas amanhã?": "pt-b-1081-ex2",
    "Podemos ter alguns minutos?": "pt-t-1142-ex1",
    "Podemos ter cinco minutos?": "pt-t-1142-ex2",
    "Podemos iniciar uma colaboração amanhã?": "pt-p-1059-ex1",
    "Oi, podemos iniciar uma colaboração amanhã?": "pt-p-1059-ex2",
    "Vamos para Santos amanhã?": "pt-b-1082-ex1",
    "Ei, vamos para Santos amanhã?": "pt-b-1082-ex2",
    "Como é o bife?": "pt-t-1143-ex1",
    "Como é esta sopa?": "pt-t-1143-ex2",
    "Podemos marcar uma consulta amanhã?": "pt-p-1060-ex1",
    "Oi, podemos marcar uma consulta amanhã?": "pt-p-1060-ex2",
    "Vamos para Olinda amanhã?": "pt-b-1083-ex1",
    "Ei, vamos para Olinda amanhã?": "pt-b-1083-ex2",
    "Eu quero o macarrão sem queijo.": "pt-t-1144-ex1",
    "Quero a salada sem cebola.": "pt-t-1144-ex2",
    "Podemos pagar o sinal amanhã?": "pt-p-1061-ex1",
    "Oi, podemos pagar o sinal amanhã?": "pt-p-1061-ex2",
    "Vamos para Paraty amanhã?": "pt-b-1084-ex1",
    "Ei, vamos para Paraty amanhã?": "pt-b-1084-ex2",
    "Podemos ter um prato de batatas fritas para partilhar?": "pt-t-1145-ex1",
    "Podemos ter a salada para partilhar?": "pt-t-1145-ex2",
    "Podemos receber uma cotação amanhã?": "pt-p-1062-ex1",
    "Oi, podemos receber uma cotação amanhã?": "pt-p-1062-ex2",
    "Vamos para Búzios amanhã?": "pt-b-1085-ex1",
    "Ei, vamos para Búzios amanhã?": "pt-b-1085-ex2",
    "Posso separar o molho?": "pt-t-1146-ex1",
    "Posso separar o curativo?": "pt-t-1146-ex2",
    "Eu queria confirmar o compromisso, por favor.": "pt-p-1063-ex1",
    "Oi, eu queria confirmar o compromisso, por favor.": "pt-p-1063-ex2",
    "Vamos para Gramado amanhã?": "pt-b-1086-ex1",
    "Ei, vamos para Gramado amanhã?": "pt-b-1086-ex2",
    "Tem peixe fresco hoje?": "pt-t-1147-ex1",
    "Tem opção vegana hoje?": "pt-t-1147-ex2",
    "Eu queria pedir um orçamento, por favor.": "pt-p-1064-ex1",
    "Oi, eu queria pedir um orçamento, por favor.": "pt-p-1064-ex2",
    "Vamos para Fernando de Noronha amanhã?": "pt-b-1087-ex1",
    "Ei, vamos para Fernando de Noronha amanhã?": "pt-b-1087-ex2",
    "Podemos pegar outra colher?": "pt-t-1148-ex1",
    "Podemos pegar outro prato?": "pt-t-1148-ex2",
    "Eu queria organizar uma reunião, por favor.": "pt-p-1065-ex1",
    "Oi, eu queria organizar uma reunião, por favor.": "pt-p-1065-ex2",
    "Vamos para Ouro Preto amanhã?": "pt-b-1088-ex1",
    "Ei, vamos para Ouro Preto amanhã?": "pt-b-1088-ex2",
    "Desculpe, minha sopa está fria.": "pt-t-1149-ex1",
    "Com licença, o arroz está frio.": "pt-t-1149-ex2",
    "Eu queria agradecer pela disponibilidade, por favor.": "pt-p-1066-ex1",
    "Oi, eu queria agradecer pela disponibilidade, por favor.": "pt-p-1066-ex2",
    "Vamos para Petrópolis amanhã?": "pt-b-1089-ex1",
    "Ei, vamos para Petrópolis amanhã?": "pt-b-1089-ex2",
    "Posso levar isso para casa?": "pt-t-1150-ex1",
    "Poderia me dar esse calor?": "pt-t-1150-ex2",
    "Eu queria enviar a fatura, por favor.": "pt-p-1067-ex1",
    "Oi, eu queria enviar a fatura, por favor.": "pt-p-1067-ex2",
    "Me passa o livro, por favor.": "pt-b-1090-ex1",
    "Ei, me passa o livro, por favor.": "pt-b-1090-ex2",
    "Podemos pegar o cheque, por favor?": "pt-t-1151-ex1",
    "Podemos pegar um pouco de água, por favor?": "pt-t-1151-ex2",
    "Eu queria verificar preços, por favor.": "pt-p-1068-ex1",
    "Oi, eu queria verificar preços, por favor.": "pt-p-1068-ex2",
    "Me passa a chave, por favor.": "pt-b-1091-ex1",
    "Ei, me passa a chave, por favor.": "pt-b-1091-ex2",
    "Poderíamos dividir a conta?": "pt-t-1153-ex1",
    "Poderíamos dividir o custo?": "pt-t-1153-ex2",
    "Eu queria reservar uma mesa, por favor.": "pt-p-1069-ex1",
    "Oi, eu queria reservar uma mesa, por favor.": "pt-p-1069-ex2",
    "Me passa o telefone, por favor.": "pt-b-1092-ex1",
    "Ei, me passa o telefone, por favor.": "pt-b-1092-ex2",
    "Você pode ficar com o troco.": "pt-t-1154-ex1",
    "Você pode guardar o recibo.": "pt-t-1154-ex2",
    "Eu queria modificar sua reserva, por favor.": "pt-p-1070-ex1",
    "Oi, eu queria modificar sua reserva, por favor.": "pt-p-1070-ex2",
    "Me passa a bolsa, por favor.": "pt-b-1093-ex1",
    "Ei, me passa a bolsa, por favor.": "pt-b-1093-ex2",
    "A taxa de serviço é inclusa?": "pt-t-1156-ex1",
    "O imposto está incluído?": "pt-t-1156-ex2",
    "Eu queria solicitar um reembolso, por favor.": "pt-p-1071-ex1",
    "Oi, eu queria solicitar um reembolso, por favor.": "pt-p-1071-ex2",
    "Me passa a carteira, por favor.": "pt-b-1094-ex1",
    "Ei, me passa a carteira, por favor.": "pt-b-1094-ex2",
    "Você está aberto no domingo?": "pt-t-1157-ex1",
    "Você está aberto para almoço?": "pt-t-1157-ex2",
    "Eu queria enviar uma proposta, por favor.": "pt-p-1072-ex1",
    "Oi, eu queria enviar uma proposta, por favor.": "pt-p-1072-ex2",
    "Me passa a garrafa, por favor.": "pt-b-1095-ex1",
    "Ei, me passa a garrafa, por favor.": "pt-b-1095-ex2",
    "Podemos reservar uma mesa para oito?": "pt-t-1158-ex1",
    "Podemos reservar uma mesa para esta noite?": "pt-t-1158-ex2",
    "Eu queria discutir o contrato, por favor.": "pt-p-1073-ex1",
    "Oi, eu queria discutir o contrato, por favor.": "pt-p-1073-ex2",
    "Me passa o copo, por favor.": "pt-b-1096-ex1",
    "Ei, me passa o copo, por favor.": "pt-b-1096-ex2",
    "Você faz visitas?": "pt-t-1159-ex1",
    "Você aceita reservas?": "pt-t-1159-ex2",
    "Eu queria confirmar entrega, por favor.": "pt-p-1074-ex1",
    "Oi, eu queria confirmar entrega, por favor.": "pt-p-1074-ex2",
    "Me passa o prato, por favor.": "pt-b-1097-ex1",
    "Ei, me passa o prato, por favor.": "pt-b-1097-ex2",
    "Tenho alergia a marisco.": "pt-t-1160-ex1",
    "Tenho alergia a ovos.": "pt-t-1160-ex2",
    "Eu queria cancelar o pedido, por favor.": "pt-p-1075-ex1",
    "Oi, eu queria cancelar o pedido, por favor.": "pt-p-1075-ex2",
    "Me passa o garfo, por favor.": "pt-b-1098-ex1",
    "Ei, me passa o garfo, por favor.": "pt-b-1098-ex2",
    "Este prato tem carne de porco?": "pt-t-1161-ex1",
    "Este prato tem nozes?": "pt-t-1161-ex2",
    "Eu queria mudar o prazo, por favor.": "pt-p-1076-ex1",
    "Oi, eu queria mudar o prazo, por favor.": "pt-p-1076-ex2",
    "Me passa a faca, por favor.": "pt-b-1099-ex1",
    "Ei, me passa a faca, por favor.": "pt-b-1099-ex2",
    "Este prato é servido frio?": "pt-t-1162-ex1",
    "Este prato é servido com arroz?": "pt-t-1162-ex2",
    "Eu queria anexar os documentos, por favor.": "pt-p-1077-ex1",
    "Oi, eu queria anexar os documentos, por favor.": "pt-p-1077-ex2",
    "Me passa a colher, por favor.": "pt-b-1100-ex1",
    "Ei, me passa a colher, por favor.": "pt-b-1100-ex2",
    "Quão picante é o curry?": "pt-t-1163-ex1",
    "Quão picante é esta sopa?": "pt-t-1163-ex2",
    "Eu queria marcar uma reunião, por favor.": "pt-p-1078-ex1",
    "Oi, eu queria marcar uma reunião, por favor.": "pt-p-1078-ex2",
    "Me passa a xícara, por favor.": "pt-b-1101-ex1",
    "Ei, me passa a xícara, por favor.": "pt-b-1101-ex2",
    "Você poderia torná-lo leve?": "pt-t-1164-ex1",
    "Você poderia fazer isso sem alho?": "pt-t-1164-ex2",
    "Eu queria organizar a viagem, por favor.": "pt-p-1079-ex1",
    "Oi, eu queria organizar a viagem, por favor.": "pt-p-1079-ex2",
    "Me passa o bilhete, por favor.": "pt-b-1102-ex1",
    "Ei, me passa o bilhete, por favor.": "pt-b-1102-ex2",
    "Isso foi delicioso.": "pt-t-1165-ex1",
    "Essa foi uma refeição adorável.": "pt-t-1165-ex2",
    "Eu queria verificar disponibilidade, por favor.": "pt-p-1080-ex1",
    "Oi, eu queria verificar disponibilidade, por favor.": "pt-p-1080-ex2",
    "Me passa o mapa, por favor.": "pt-b-1103-ex1",
    "Ei, me passa o mapa, por favor.": "pt-b-1103-ex2",
    "Você poderia trazer a conta quando puder?": "pt-t-1166-ex1",
    "Você poderia trazer a conta agora?": "pt-t-1166-ex2",
    "Eu queria obter um reembolso, por favor.": "pt-p-1081-ex1",
    "Oi, eu queria obter um reembolso, por favor.": "pt-p-1081-ex2",
    "Me passa a jaqueta, por favor.": "pt-b-1104-ex1",
    "Ei, me passa a jaqueta, por favor.": "pt-b-1104-ex2",
    "Qual a distância a pé até a cidade velha?": "pt-t-1167-ex1",
    "A que distância da praia a pé?": "pt-t-1167-ex2",
    "Eu queria ter um orçamento, por favor.": "pt-p-1082-ex1",
    "Oi, eu queria ter um orçamento, por favor.": "pt-p-1082-ex2",
    "Sinto vontade de ficar em casa agora.": "pt-b-1105-ex1",
    "Estou com vontade de experimentar um novo café agora.": "pt-b-1105-ex2",
    "Você pode me mostrar no mapa?": "pt-t-1168-ex1",
    "Você pode me mostrar no seu telefone?": "pt-t-1168-ex2",
    "Eu queria esclarecer um pedido, por favor.": "pt-p-1083-ex1",
    "Oi, eu queria esclarecer um pedido, por favor.": "pt-p-1083-ex2",
    "Estou realmente com vontade de algo picante.": "pt-b-1106-ex1",
    "Estou com muita vontade de comer macarrão.": "pt-b-1106-ex2",
    "A estação fica a uma curta distância?": "pt-t-1169-ex1",
    "O museu fica a poucos passos?": "pt-t-1169-ex2",
    "Eu queria confirmar o pedido, por favor.": "pt-p-1084-ex1",
    "Oi, eu queria confirmar o pedido, por favor.": "pt-p-1084-ex2",
    "Você está com vontade de passear?": "pt-b-1107-ex1",
    "Você está com vontade de ver um filme?": "pt-b-1107-ex2",
    "Qual é o caminho para o rio?": "pt-t-1170-ex1",
    "Qual é o caminho para o mercado?": "pt-t-1170-ex2",
    "Eu queria verificar o status do pedido, por favor.": "pt-p-1085-ex1",
    "Oi, eu queria verificar o status do pedido, por favor.": "pt-p-1085-ex2",
    "Estou planejando limpar meu quarto no sábado.": "pt-b-1108-ex1",
    "Estou planejando visitar meus pais no sábado.": "pt-b-1108-ex2",
    "Siga em frente por dois quarteirões e vire à direita.": "pt-t-1172-ex1",
    "Passe direto pelo parque.": "pt-t-1172-ex2",
    "Eu queria deixar uma mensagem, por favor.": "pt-p-1086-ex1",
    "Oi, eu queria deixar uma mensagem, por favor.": "pt-p-1086-ex2",
    "Vou comprar mantimentos depois do trabalho.": "pt-b-1109-ex1",
    "Vou ligar para minha irmã depois do trabalho.": "pt-b-1109-ex2",
    "Fica ao lado da padaria.": "pt-t-1173-ex1",
    "Fica em frente à estação.": "pt-t-1173-ex2",
    "Eu queria agendar uma entrevista, por favor.": "pt-p-1087-ex1",
    "Oi, eu queria agendar uma entrevista, por favor.": "pt-p-1087-ex2",
    "Depois do café da manhã, tomo café.": "pt-b-1110-ex1",
    "Depois do jantar, faço uma pequena caminhada.": "pt-b-1110-ex2",
    "Posso comprar um ingresso aqui?": "pt-t-1174-ex1",
    "Posso retirar um ingresso aqui?": "pt-t-1174-ex2",
    "Eu queria mudar a data, por favor.": "pt-p-1088-ex1",
    "Oi, eu queria mudar a data, por favor.": "pt-p-1088-ex2",
    "Todas as manhãs, verifico minhas mensagens.": "pt-b-1111-ex1",
    "Todos os domingos rego as plantas.": "pt-b-1111-ex2",
    "Eu gostaria de uma passagem de volta.": "pt-t-1175-ex1",
    "Eu gostaria de uma passagem só de ida.": "pt-t-1175-ex2",
    "Eu queria iniciar uma colaboração, por favor.": "pt-p-1089-ex1",
    "Oi, eu queria iniciar uma colaboração, por favor.": "pt-p-1089-ex2",
    "Antes de dormir, sempre leio um pouco.": "pt-b-1112-ex1",
    "Antes de uma longa viagem, sempre faço as malas com cuidado.": "pt-b-1112-ex2",
    "Qual trem vai para o aeroporto?": "pt-t-1176-ex1",
    "Qual ônibus vai para o centro?": "pt-t-1176-ex2",
    "Eu queria marcar uma consulta, por favor.": "pt-p-1090-ex1",
    "Oi, eu queria marcar uma consulta, por favor.": "pt-p-1090-ex2",
    "Qual é a sua estação favorita?": "pt-b-1113-ex1",
    "Qual é a sua bebida favorita?": "pt-b-1113-ex2",
    "Para no museu?": "pt-t-1177-ex1",
    "Ele para no porto?": "pt-t-1177-ex2",
    "Eu queria pagar o sinal, por favor.": "pt-p-1091-ex1",
    "Oi, eu queria pagar o sinal, por favor.": "pt-p-1091-ex2",
    "Com que frequência você costuma cozinhar em casa?": "pt-b-1114-ex1",
    "Com que frequência você costuma ir à academia?": "pt-b-1114-ex2",
    "Quanto custa um passe diário?": "pt-t-1178-ex1",
    "Quanto custa um passe de três dias?": "pt-t-1178-ex2",
    "Eu queria receber uma cotação, por favor.": "pt-p-1092-ex1",
    "Oi, eu queria receber uma cotação, por favor.": "pt-p-1092-ex2",
    "Quanto tempo leva para chegar à estação?": "pt-b-1115-ex1",
    "Quanto tempo leva para ferver o arroz?": "pt-b-1115-ex2",
    "Onde posso validar o ticket?": "pt-t-1179-ex1",
    "Onde posso mostrar o ingresso?": "pt-t-1179-ex2",
    "Você pode confirmar o compromisso?": "pt-p-1093-ex1",
    "Oi, você pode confirmar o compromisso?": "pt-p-1093-ex2",
    "Demora cerca de dez minutos para caminhar até lá.": "pt-b-1116-ex1",
    "Demora cerca de uma hora para terminar os pratos.": "pt-b-1116-ex2",
    "Posso levar minha mala a bordo?": "pt-t-1180-ex1",
    "Posso levar uma bicicleta a bordo?": "pt-t-1180-ex2",
    "Você pode pedir um orçamento?": "pt-p-1094-ex1",
    "Oi, você pode pedir um orçamento?": "pt-p-1094-ex2",
    "Esse café é mais forte que o de casa.": "pt-b-1117-ex1",
    "Esta sopa está mais fria que a de ontem.": "pt-b-1117-ex2",
    "Existe banheiro no trem?": "pt-t-1181-ex1",
    "Existe um carrinho de comida no trem?": "pt-t-1181-ex2",
    "Você pode organizar uma reunião?": "pt-p-1095-ex1",
    "Oi, você pode organizar uma reunião?": "pt-p-1095-ex2",
    "Esta pizza é a melhor que já comi.": "pt-b-1118-ex1",
    "Este chá é o mais doce que já tomei.": "pt-b-1118-ex2",
    "De qual plataforma sai o trem do aeroporto?": "pt-t-1182-ex1",
    "De qual plataforma sai o trem urbano?": "pt-t-1182-ex2",
    "Você pode agradecer pela disponibilidade?": "pt-p-1096-ex1",
    "Oi, você pode agradecer pela disponibilidade?": "pt-p-1096-ex2",
    "Eu gostaria de experimentar isso hoje, por favor.": "pt-b-1119-ex1",
    "Gostaria de ver o cardápio de hoje, por favor.": "pt-b-1119-ex2",
    "Com que frequência os ônibus circulam?": "pt-t-1183-ex1",
    "Com que frequência os trens circulam?": "pt-t-1183-ex2",
    "Você pode enviar a fatura?": "pt-p-1097-ex1",
    "Oi, você pode enviar a fatura?": "pt-p-1097-ex2",
    "Poderia me dar um copo de água, por favor?": "pt-b-1120-ex1",
    "Posso ter a conta, por favor?": "pt-b-1120-ex2",
    "É mais barato comprar uma viagem de ida e volta?": "pt-t-1184-ex1",
    "É mais barato comprar um ingresso de grupo?": "pt-t-1184-ex2",
    "Você pode verificar preços?": "pt-p-1098-ex1",
    "Oi, você pode verificar preços?": "pt-p-1098-ex2",
    "Você poderia, por favor, abrir a janela para mim?": "pt-b-1121-ex1",
    "Você poderia verificar o horário para mim?": "pt-b-1121-ex2",
    "Posso obter um reembolso deste bilhete?": "pt-t-1185-ex1",
    "Posso obter um reembolso do passeio?": "pt-t-1185-ex2",
    "Você pode reservar uma mesa?": "pt-p-1099-ex1",
    "Oi, você pode reservar uma mesa?": "pt-p-1099-ex2",
    "Você poderia me passar o sal?": "pt-b-1122-ex1",
    "Você poderia me passar meu telefone?": "pt-b-1122-ex2",
    "A que horas é o último ônibus de volta?": "pt-t-1186-ex1",
    "A que horas é o último trem de volta?": "pt-t-1186-ex2",
    "Você pode modificar sua reserva?": "pt-p-1100-ex1",
    "Oi, você pode modificar sua reserva?": "pt-p-1100-ex2",
    "Posso sentar aqui por um minuto?": "pt-b-1123-ex1",
    "Posso estacionar meu carro aqui por um minuto?": "pt-b-1123-ex2",
    "Onde posso comprar lembranças?": "pt-t-1187-ex1",
    "Onde posso comprar lanches locais?": "pt-t-1187-ex2",
    "Estou escrevendo para perguntar sobre a fatura da semana passada.": "pt-p-1101-ex1",
    "Estou escrevendo para acompanhar a entrega.": "pt-p-1101-ex2",
    "Tudo bem se eu abrir a janela agora?": "pt-b-1124-ex1",
    "Tudo bem se eu trouxer meu cachorro agora?": "pt-b-1124-ex2",
    "O que é uma boa lembrança para comprar aqui?": "pt-t-1188-ex1",
    "O que é um bom presente para comprar aqui?": "pt-t-1188-ex2",
    "Obrigado por enviar o arquivo tão rápido.": "pt-p-1102-ex1",
    "Obrigado por responder meu e-mail tão rápido.": "pt-p-1102-ex2",
    "Você se importa se eu apagar a luz por um minuto?": "pt-b-1125-ex1",
    "Você se importa se eu sentar por um minuto?": "pt-b-1125-ex2",
    "Quanto custa esse lenço?": "pt-t-1189-ex1",
    "Quanto custa um bilhete?": "pt-t-1189-ex2",
    "Encontre o relatório anexado a este e-mail.": "pt-p-1103-ex1",
    "Confira a programação atualizada anexada a este e-mail.": "pt-p-1103-ex2",
    "Não me importo de esperar um pouco.": "pt-b-1126-ex1",
    "Não me importo de andar.": "pt-b-1126-ex2",
    "Esse preço é fixo?": "pt-t-1190-ex1",
    "Este preço é definitivo?": "pt-t-1190-ex2",
    "Por favor, deixe-me saber se você tiver alguma dúvida.": "pt-p-1104-ex1",
    "Por favor, deixe-me saber se isso funciona para você.": "pt-p-1104-ex2",
    "Ainda não tenho certeza se ele virá.": "pt-b-1127-ex1",
    "Ainda não tenho certeza de que horas começa.": "pt-b-1127-ex2",
    "Você consegue fazer um preço melhor?": "pt-t-1191-ex1",
    "Você pode fazer um negócio melhor?": "pt-t-1191-ex2",
    "Estamos ansiosos para ouvir de você.": "pt-p-1105-ex1",
    "Estamos ansiosos pelo nosso próximo encontro.": "pt-p-1105-ex2",
    "Talvez chova mais tarde.": "pt-b-1128-ex1",
    "Talvez possamos nos encontrar amanhã.": "pt-b-1128-ex2",
    "Vou levar dois destes, por favor.": "pt-t-1192-ex1",
    "Vou levar três.": "pt-t-1192-ex2",
    "Você poderia confirmar até sexta-feira?": "pt-p-1106-ex1",
    "Você poderia enviar o rascunho até o meio-dia?": "pt-p-1106-ex2",
    "Acho que talvez a loja esteja fechada.": "pt-b-1129-ex1",
    "Acho que talvez precisemos de mais leite.": "pt-b-1129-ex2",
    "Você tem esse tamanho em estoque?": "pt-t-1193-ex1",
    "Você tem o azul em estoque?": "pt-t-1193-ex2",
    "Você poderia participar da chamada para nós?": "pt-p-1107-ex1",
    "Você poderia revisar isso hoje para nós?": "pt-p-1107-ex2",
    "Na minha opinião honesta, este parece melhor.": "pt-b-1130-ex1",
    "Na minha opinião sincera, deveríamos esperar.": "pt-b-1130-ex2",
    "Você pode encomendar para amanhã?": "pt-t-1194-ex1",
    "Você pode encomendar para a próxima semana?": "pt-t-1194-ex2",
    "Eu apreciaria se você pudesse responder em breve.": "pt-p-1108-ex1",
    "Eu apreciaria se você pudesse verificar os números.": "pt-p-1108-ex2",
    "Para mim, os fins de semana são muito curtos.": "pt-b-1131-ex1",
    "Para mim, o café da manhã é a melhor parte.": "pt-b-1131-ex2",
    "Você poderia embrulhar isso como um presente?": "pt-t-1195-ex1",
    "Você poderia embrulhá-lo para viajar?": "pt-t-1195-ex2",
    "Seria correto adiar a reunião?": "pt-p-1109-ex1",
    "Seria bom começar um pouco mais tarde?": "pt-p-1109-ex2",
    "Eu gosto muito de filmes antigos.": "pt-b-1132-ex1",
    "Eu gosto muito de comida de rua.": "pt-b-1132-ex2",
    "Você pode enviar para a Coreia para mim?": "pt-t-1196-ex1",
    "Você pode enviar para o exterior para mim?": "pt-t-1196-ex2",
    "É possível terminar até amanhã?": "pt-p-1110-ex1",
    "É possível confirmar até o décimo?": "pt-p-1110-ex2",
    "Eu não gosto muito de música alta.": "pt-b-1133-ex1",
    "Não gosto muito de comida picante.": "pt-b-1133-ex2",
    "Existe algum desconto fiscal?": "pt-t-1197-ex1",
    "Existe algum desconto turístico?": "pt-t-1197-ex2",
    "Podemos agendar uma breve ligação para terça-feira?": "pt-p-1111-ex1",
    "Podemos agendar uma revisão para a próxima semana?": "pt-p-1111-ex2",
    "Adoro dormir até tarde nos fins de semana.": "pt-b-1134-ex1",
    "Adoro cozinhar nos finais de semana.": "pt-b-1134-ex2",
    "Posso obter uma restituição de imposto?": "pt-t-1198-ex1",
    "Posso obter um recibo fiscal?": "pt-t-1198-ex2",
    "Três horas ainda está bom para você?": "pt-p-1112-ex1",
    "Quinta de manhã ainda está bom para você?": "pt-p-1112-ex2",
    "É muito divertido aprender com os amigos.": "pt-b-1135-ex1",
    "É muito difícil acordar cedo.": "pt-b-1135-ex2",
    "Quanto tempo dura o passeio pela cidade?": "pt-t-1199-ex1",
    "Quanto tempo dura o passeio pelo museu?": "pt-t-1199-ex2",
    "Segunda-feira à tarde combina com você?": "pt-p-1113-ex1",
    "Dez da manhã combina com você?": "pt-p-1113-ex2",
    "É uma boa ideia reservar com antecedência.": "pt-b-1136-ex1",
    "É uma boa ideia trazer um casaco.": "pt-b-1136-ex2",
    "A que horas começa o próximo passeio?": "pt-t-1200-ex1",
    "A que horas começa a próxima viagem de barco?": "pt-t-1200-ex2",
    "Deixe-me saber qual horário funciona melhor para você.": "pt-p-1114-ex1",
    "Deixe-me saber qual dia funciona melhor para você.": "pt-p-1114-ex2",
    "Você definitivamente deveria ligar primeiro.": "pt-b-1137-ex1",
    "Você definitivamente deveria descansar um pouco.": "pt-b-1137-ex2",
    "O passeio inclui almoço?": "pt-t-1201-ex1",
    "O passeio inclui ingressos?": "pt-t-1201-ex2",
    "Receio não poder comparecer à reunião da manhã.": "pt-p-1115-ex1",
    "Receio não poder ir na terça.": "pt-p-1115-ex2",
    "Não se esqueça de trancar a porta.": "pt-b-1138-ex1",
    "Não se esqueça de regar as plantas.": "pt-b-1138-ex2",
    "Existe um guia em inglês?": "pt-t-1202-ex1",
    "Existe um tour de áudio em inglês?": "pt-t-1202-ex2",
    "Poderíamos movê-lo para o final do dia?": "pt-p-1116-ex1",
    "Podemos mudar para sexta-feira?": "pt-p-1116-ex2",
    "Lembre-se de trazer sua identidade.": "pt-b-1139-ex1",
    "Lembre-se de carregar seu telefone.": "pt-b-1139-ex2",
    "Onde começa o passeio?": "pt-t-1203-ex1",
    "Onde termina o passeio?": "pt-t-1203-ex2",
    "Enviarei os detalhes em breve.": "pt-p-1117-ex1",
    "Enviarei a você um convite de calendário em breve.": "pt-p-1117-ex2",
    "Vamos preparar o jantar juntos.": "pt-b-1140-ex1",
    "Vamos limpar o quarto juntos.": "pt-b-1140-ex2",
    "Devo reservar o passeio online?": "pt-t-1204-ex1",
    "Devo reservar o passeio com antecedência?": "pt-t-1204-ex2",
    "Por favor, confirme que você o recebeu.": "pt-p-1118-ex1",
    "Por favor, confirme que você pode participar.": "pt-p-1118-ex2",
    "Por que não fazemos uma pausa?": "pt-b-1141-ex1",
    "Por que não perguntamos a um local?": "pt-b-1141-ex2",
    "O castelo está aberto à visitação?": "pt-t-1205-ex1",
    "A igreja está aberta à visitação?": "pt-t-1205-ex2",
    "Vou mantê-lo atualizado.": "pt-p-1120-ex1",
    "Manterei você informado sobre quaisquer alterações.": "pt-p-1120-ex2",
    "Que tal assistir a um filme?": "pt-b-1142-ex1",
    "Que tal pedir pizza?": "pt-b-1142-ex2",
    "Quanto custa a entrada no palácio?": "pt-t-1206-ex1",
    "Quanto custa a entrada na galeria?": "pt-t-1206-ex2",
    "Esta é apenas uma nota rápida para confirmar a hora.": "pt-p-1121-ex1",
    "Esta é apenas uma nota rápida para agradecer.": "pt-p-1121-ex2",
    "Vamos partir logo?": "pt-b-1143-ex1",
    "Nos encontraremos em breve?": "pt-b-1143-ex2",
    "A fotografia é permitida no interior?": "pt-t-1207-ex1",
    "A fotografia é permitida no corredor?": "pt-t-1207-ex2",
    "Eu só queria fazer o check-in.": "pt-p-1122-ex1",
    "Eu só queria acompanhar.": "pt-p-1122-ex2",
    "Claro, isso parece ótimo.": "pt-b-1144-ex1",
    "Claro, isso parece bom.": "pt-b-1144-ex2",
    "Posso tirar uma foto desta estátua?": "pt-t-1208-ex1",
    "Posso tirar uma foto da vista?": "pt-t-1208-ex2",
    "Acompanhando meu último e-mail.": "pt-p-1123-ex1",
    "Seguindo nossa ligação.": "pt-p-1123-ex2",
    "Isso parece divertido para mim.": "pt-b-1145-ex1",
    "Isso parece um bom plano para mim.": "pt-b-1145-ex2",
    "Você se importaria de tirar nossa foto?": "pt-t-1209-ex1",
    "Você se importaria de tirar uma foto?": "pt-t-1209-ex2",
    "Conforme discutimos, o prazo é sexta-feira.": "pt-p-1124-ex1",
    "Conforme discutimos, começamos na segunda-feira.": "pt-p-1124-ex2",
    "Receio não poder ir esta noite.": "pt-b-1146-ex1",
    "Receio não poder ajudar com isso.": "pt-b-1146-ex2",
    "Onde está o melhor ponto de vista?": "pt-t-1210-ex1",
    "Qual é o melhor lugar para fotos?": "pt-t-1210-ex2",
    "Após a nossa reunião, veja as notas.": "pt-p-1125-ex1",
    "Seguindo seu e-mail, aqui está o plano.": "pt-p-1125-ex2",
    "Eu adoraria, mas trabalho até tarde.": "pt-b-1147-ex1",
    "Eu adoraria, mas tenho uma aula.": "pt-b-1147-ex2",
    "Quanto tempo leva para caminhar ao redor do lago?": "pt-t-1211-ex1",
    "Quanto tempo leva para subir o morro?": "pt-t-1211-ex2",
    "Anexei o contrato aqui.": "pt-p-1126-ex1",
    "Anexei a agenda aqui.": "pt-p-1126-ex2",
    "Obrigado pela sua ajuda hoje.": "pt-b-1148-ex1",
    "Obrigado por ter vindo hoje.": "pt-b-1148-ex2",
    "O caminho é íngreme?": "pt-t-1212-ex1",
    "O caminho está lamacento?": "pt-t-1212-ex2",
    "Anexei o orçamento para sua análise.": "pt-p-1127-ex1",
    "Anexei o rascunho para sua revisão.": "pt-p-1127-ex2",
    "Desculpe por estar atrasado.": "pt-b-1149-ex1",
    "Desculpe por esquecer seu nome.": "pt-b-1149-ex2",
    "Preciso de botas de caminhada para a trilha?": "pt-t-1213-ex1",
    "Preciso de capa de chuva para a trilha?": "pt-t-1213-ex2",
    "Você poderia dar uma olhada no rascunho quando tiver um momento?": "pt-p-1128-ex1",
    "Você poderia dar uma olhada nesta folha quando tiver um momento?": "pt-p-1128-ex2",
    "Lamento muito saber do seu resfriado.": "pt-b-1150-ex1",
    "Lamento muito saber que você o perdeu.": "pt-b-1150-ex2",
    "Como está o clima lá em cima?": "pt-t-1214-ex1",
    "Como estará o tempo amanhã?": "pt-t-1214-ex2",
    "Tenho uma dúvida sobre a fatura.": "pt-p-1129-ex1",
    "Tenho uma dúvida sobre o cronograma.": "pt-p-1129-ex2",
    "Que bela vista!": "pt-b-1151-ex1",
    "Que lindo dia!": "pt-b-1151-ex2",
    "É suposto chover mais tarde?": "pt-t-1215-ex1",
    "É suposto ventar mais tarde?": "pt-t-1215-ex2",
    "Você poderia esclarecer este ponto?": "pt-p-1130-ex1",
    "Você poderia esclarecer a última linha?": "pt-p-1130-ex2",
    "Boa sorte com seu exame!": "pt-b-1152-ex1",
    "Boa sorte com o novo emprego!": "pt-b-1152-ex2",
    "Devemos ir hoje?": "pt-t-1216-ex1",
    "Devemos ir amanhã de manhã?": "pt-t-1216-ex2",
    "Só para verificar, a reunião é às três.": "pt-p-1131-ex1",
    "Só para verificar, combinamos na sexta-feira.": "pt-p-1131-ex2",
    "Muitos parabéns pela sua nova casa!": "pt-b-1153-ex1",
    "Muitos parabéns pelo prémio!": "pt-b-1153-ex2",
    "Podemos contratar um guia local?": "pt-t-1217-ex1",
    "Podemos alugar um carro com motorista?": "pt-t-1217-ex2",
    "Se bem entendi, precisamos de duas cópias.": "pt-p-1132-ex1",
    "Se bem entendi, o preço inclui impostos.": "pt-p-1132-ex2",
    "Tenha um ótimo dia!": "pt-b-1154-ex1",
    "Tenha um ótimo fim de semana!": "pt-b-1154-ex2",
    "Onde é um bom lugar para alugar uma bicicleta?": "pt-t-1218-ex1",
    "Onde é um bom lugar para alugar um carro?": "pt-t-1218-ex2",
    "Desculpas pela demora em responder.": "pt-p-1133-ex1",
    "Desculpas pela demora em entrar em contato com você.": "pt-p-1133-ex2",
    "Vejo você novamente amanhã!": "pt-b-1155-ex1",
    "Vejo você novamente na próxima semana!": "pt-b-1155-ex2",
    "Quanto custa por dia?": "pt-t-1219-ex1",
    "Quanto custa por hora?": "pt-t-1219-ex2",
    "Desculpas pela confusão.": "pt-p-1134-ex1",
    "Desculpas pela resposta tardia novamente.": "pt-p-1134-ex2",
    "Te ligo mais tarde esta noite.": "pt-b-1156-ex1",
    "Te ligo depois do almoço.": "pt-b-1156-ex2",
    "Preciso de uma licença para alugá-lo?": "pt-t-1220-ex1",
    "Preciso de um depósito para alugá-lo?": "pt-t-1220-ex2",
    "Muito obrigado pela sua paciência.": "pt-p-1135-ex1",
    "Muito obrigado pela sua compreensão.": "pt-p-1135-ex2",
    "Te mando uma mensagem quando chegar.": "pt-b-1157-ex1",
    "Vou te mandar uma mensagem com o endereço.": "pt-b-1157-ex2",
    "Existe um serviço de transporte do hotel?": "pt-t-1222-ex1",
    "Existe um ônibus direto do hotel?": "pt-t-1222-ex2",
    "Eu realmente aprecio sua ajuda.": "pt-p-1136-ex1",
    "Eu realmente aprecio sua resposta rápida.": "pt-p-1136-ex2",
    "Dê-me um minuto, por favor.": "pt-b-1158-ex1",
    "Dê-me uma hora, por favor.": "pt-b-1158-ex2",
    "Quanto custa um táxi para o aeroporto?": "pt-t-1223-ex1",
    "Quanto custa um táxi até o porto?": "pt-t-1223-ex2",
    "É muita gentileza da sua parte.": "pt-p-1137-ex1",
    "Isso é muito gentil da sua equipe.": "pt-p-1137-ex2",
    "Espere por mim no portão.": "pt-b-1159-ex1",
    "Espere por mim um segundo.": "pt-b-1159-ex2",
    "Por favor, use o medidor.": "pt-t-1224-ex1",
    "Por favor, use a rodovia.": "pt-t-1224-ex2",
    "Posso pedir que você encaminhe o e-mail?": "pt-p-1138-ex1",
    "Posso pedir que você me adicione à lista?": "pt-p-1138-ex2",
    "Espere um segundo, por favor.": "pt-b-1160-ex1",
    "Espere um momento, por favor.": "pt-b-1160-ex2",
    "Você poderia esperar aqui?": "pt-t-1225-ex1",
    "Você poderia parar por aqui?": "pt-t-1225-ex2",
    "Você se importaria de compartilhar o arquivo para mim?": "pt-p-1139-ex1",
    "Você se importaria de verificar novamente para mim?": "pt-p-1139-ex2",
    "Só um segundo, por favor.": "pt-b-1161-ex1",
    "Só um minuto por favor.": "pt-b-1161-ex2",
    "Quanto tempo levará o passeio?": "pt-t-1226-ex1",
    "Quanto tempo levará a viagem?": "pt-t-1226-ex2",
    "Tem alguma chance de você enviar hoje?": "pt-p-1140-ex1",
    "Existe alguma chance de você ajudar com isso?": "pt-p-1140-ex2",
    "Eu preciso de um pouco de água.": "pt-b-1162-ex1",
    "Eu preciso de um carregador.": "pt-b-1162-ex2",
    "Existe uma parada para descanso no caminho?": "pt-t-1227-ex1",
    "Existe um mirante no caminho?": "pt-t-1227-ex2",
    "Eu só queria saber se você poderia me ajudar com uma pequena tarefa.": "pt-p-1141-ex1",
    "Eu só queria saber se você poderia dar uma olhada nisso.": "pt-p-1141-ex2",
    "Eu realmente preciso usar o banheiro.": "pt-b-1163-ex1",
    "Eu realmente preciso fazer uma ligação.": "pt-b-1163-ex2",
    "Qual é a taxa de câmbio?": "pt-t-1229-ex1",
    "Qual é a taxa de hoje?": "pt-t-1229-ex2",
    "Deixe-me verificar e entrarei em contato com você em breve.": "pt-p-1142-ex1",
    "Deixe-me verificar e confirmar.": "pt-p-1142-ex2",
    "Preciso de ajuda com minha mala.": "pt-b-1164-ex1",
    "Preciso de ajuda com este formulário.": "pt-b-1164-ex2",
    "Existe alguma taxa para usar o cartão?": "pt-t-1230-ex1",
    "Existe algum custo extra pela utilização do cartão?": "pt-t-1230-ex2",
    "Eu mesmo irei investigar.": "pt-p-1143-ex1",
    "Vou analisar o assunto esta manhã.": "pt-p-1143-ex2",
    "Você pode me ajudar a carregar esta bolsa?": "pt-b-1165-ex1",
    "Você pode me ajudar a ler o mapa?": "pt-b-1165-ex2",
    "Posso sacar dinheiro desta máquina?": "pt-t-1231-ex1",
    "Posso sacar dólares desta máquina?": "pt-t-1231-ex2",
    "Eu cuidarei disso hoje.": "pt-p-1144-ex1",
    "Eu cuidarei da reserva.": "pt-p-1144-ex2",
    "Você sabe onde fica o ponto de ônibus?": "pt-b-1166-ex1",
    "Você sabe onde fica um bom café?": "pt-b-1166-ex2",
    "A máquina guardou meu cartão.": "pt-t-1232-ex1",
    "A máquina devolveu meu cartão.": "pt-t-1232-ex2",
    "Por favor, vá em frente e envie.": "pt-p-1145-ex1",
    "Por favor, siga em frente com o plano.": "pt-p-1145-ex2",
    "Você sabe como usar esta máquina?": "pt-b-1167-ex1",
    "Você sabe como chegar lá?": "pt-b-1167-ex2",
    "Preciso encontrar um farmacêutico rapidamente.": "pt-t-1234-ex1",
    "Preciso encontrar um médico rapidamente.": "pt-t-1234-ex2",
    "Isso parece muito bom.": "pt-p-1146-ex1",
    "Isso parece bastante razoável.": "pt-p-1146-ex2",
    "Qual ônibus é mais rápido?": "pt-b-1168-ex1",
    "Qual caminho é mais próximo?": "pt-b-1168-ex2",
    "Existe alguma farmácia aberta agora nesta rua?": "pt-t-1235-ex1",
    "Existe uma clínica aberta agora?": "pt-t-1235-ex2",
    "Concordo plenamente com o seu ponto.": "pt-p-1147-ex1",
    "Concordo plenamente com as novas datas.": "pt-p-1147-ex2",
    "Você pode me dizer onde posso comprar ingressos?": "pt-b-1169-ex1",
    "Você pode me dizer onde posso pegar um táxi?": "pt-b-1169-ex2",
    "Você tem analgésicos sem receita?": "pt-t-1236-ex1",
    "Você tem xarope para tosse sem receita?": "pt-t-1236-ex2",
    "Entendo seu ponto, mas o custo é alto.": "pt-p-1148-ex1",
    "Entendo seu ponto de vista, mas temos pouco tempo.": "pt-p-1148-ex2",
    "Quando a loja abre?": "pt-b-1170-ex1",
    "Quando a piscina abre?": "pt-b-1170-ex2",
    "Devo tomar antes das refeições?": "pt-t-1238-ex1",
    "Devo tomar à noite?": "pt-t-1238-ex2",
    "Se possível, poderíamos ser breves?": "pt-p-1149-ex1",
    "Se possível, poderíamos evitar a sexta-feira?": "pt-p-1149-ex2",
    "A que horas você costuma acordar?": "pt-b-1171-ex1",
    "A que horas você costuma começar a trabalhar?": "pt-b-1171-ex2",
    "Preciso de ajuda, por favor.": "pt-t-1239-ex1",
    "Preciso de ajuda, rapidamente.": "pt-t-1239-ex2",
    "Eu sugeriria esperar mais um dia.": "pt-p-1150-ex1",
    "Eu sugeriria perguntar ao cliente.": "pt-p-1150-ex2",
    "Quanto é isso hoje?": "pt-b-1172-ex1",
    "Quanto custa um ingresso hoje?": "pt-b-1172-ex2",
    "Você poderia chamar uma ambulância?": "pt-t-1240-ex1",
    "Você poderia chamar a polícia?": "pt-t-1240-ex2",
    "Talvez pudéssemos tentar uma maneira diferente.": "pt-p-1151-ex1",
    "Talvez pudéssemos compartilhar o trabalho.": "pt-p-1151-ex2",
    "Que tipo de música você gosta?": "pt-b-1174-ex1",
    "Que tipo de comida você gosta?": "pt-b-1174-ex2",
    "Rápido, onde fica o hospital mais próximo?": "pt-t-1241-ex1",
    "Onde é a estação de polícia mais próxima?": "pt-t-1241-ex2",
    "O que você acha dessa ideia?": "pt-p-1152-ex1",
    "O que você acha do novo preço?": "pt-p-1152-ex2",
    "Para onde você está indo agora?": "pt-b-1175-ex1",
    "Onde você está hospedado agora?": "pt-b-1175-ex2",
    "Minha bolsa foi roubada no ônibus.": "pt-t-1242-ex1",
    "Meu telefone foi roubado.": "pt-t-1242-ex2",
    "O que você acha disso?": "pt-p-1153-ex1",
    "Como isso soa para sua equipe?": "pt-p-1153-ex2",
    "O que você está fazendo esses dias?": "pt-b-1176-ex1",
    "O que você está lendo hoje em dia?": "pt-b-1176-ex2",
    "Preciso denunciar um roubo.": "pt-t-1243-ex1",
    "Preciso relatar um passaporte perdido.": "pt-t-1243-ex2",
    "Isso lhe dá tempo suficiente?": "pt-p-1154-ex1",
    "Isso lhe dá o que você precisa?": "pt-p-1154-ex2",
    "Não há estacionamento aqui.": "pt-b-1178-ex1",
    "Não há sinal aqui.": "pt-b-1178-ex2",
    "Existe algum número que eu possa entrar em contato?": "pt-t-1244-ex1",
    "Existe uma embaixada que eu possa contatar?": "pt-t-1244-ex2",
    "Não tenho certeza sobre a data.": "pt-p-1155-ex1",
    "Não tenho certeza sobre essa parte.": "pt-p-1155-ex2",
    "Não tenho dinheiro comigo.": "pt-b-1179-ex1",
    "Eu não faço ideia.": "pt-b-1179-ex2",
    "Posso deixar uma mensagem para minha família?": "pt-t-1245-ex1",
    "Posso deixar um bilhete para minha família?": "pt-t-1245-ex2",
    "Você poderia me contar um pouco mais sobre o plano?": "pt-p-1156-ex1",
    "Você poderia me contar um pouco mais sobre a linha do tempo?": "pt-p-1156-ex2",
    "Você tem uma caneta?": "pt-b-1180-ex1",
    "Você tem tempo?": "pt-b-1180-ex2",
    "Você tem um carregador que eu possa usar?": "pt-t-1246-ex1",
    "Você tem um telefone que eu possa usar?": "pt-t-1246-ex2",
    "Você se importaria de explicar esta etapa?": "pt-p-1157-ex1",
    "Você se importaria de explicar a mudança?": "pt-p-1157-ex2",
    "Já comi, obrigado.": "pt-b-1181-ex1",
    "Já terminei a louça.": "pt-b-1181-ex2",
    "Há Wi-Fi aqui no lobby?": "pt-t-1247-ex1",
    "Existe um ponto de carregamento aqui?": "pt-t-1247-ex2",
    "Posso tirar um momento do seu tempo?": "pt-p-1158-ex1",
    "Posso tirar um momento do tempo de todos?": "pt-p-1158-ex2",
    "Ainda não almocei.": "pt-b-1182-ex1",
    "Ainda não liguei para ele.": "pt-b-1182-ex2",
    "Posso sentar e descansar aqui um pouco?": "pt-t-1248-ex1",
    "Posso esperar meu amigo aqui um pouco?": "pt-t-1248-ex2",
    "Posso acrescentar um ponto?": "pt-p-1159-ex1",
    "Posso adicionar uma nota rápida?": "pt-p-1159-ex2",
    "Eu costumava ir a pé para a escola quando era criança.": "pt-b-1183-ex1",
    "Eu costumava tocar piano quando era criança.": "pt-b-1183-ex2",
    "O aeroporto fica longe do hotel?": "pt-t-1249-ex1",
    "O porto fica longe do hotel?": "pt-t-1249-ex2",
    "Um grande obrigado a todos pela adesão.": "pt-p-1160-ex1",
    "Um grande obrigado a todos pelo seu tempo hoje.": "pt-p-1160-ex2",
    "Quando eu era jovem, morava à beira-mar.": "pt-b-1184-ex1",
    "Quando eu era jovem, adorava desenhos animados.": "pt-b-1184-ex2",
    "O que não devo fazer aqui?": "pt-t-1250-ex1",
    "O que não devo usar aqui?": "pt-t-1250-ex2",
    "Vamos começar com o primeiro item.": "pt-p-1161-ex1",
    "Vamos começar com uma atualização rápida.": "pt-p-1161-ex2",
    "Eu ia ligar para você, mas adormeci.": "pt-b-1185-ex1",
    "Eu ia sair, mas choveu.": "pt-b-1185-ex2",
    "É educado dar gorjeta aqui?": "pt-t-1251-ex1",
    "É educado tirar os sapatos aqui?": "pt-t-1251-ex2",
    "O próximo item da agenda é o orçamento.": "pt-p-1162-ex1",
    "O próximo item da agenda é o plano de lançamento.": "pt-p-1162-ex2",
    "Ontem encontrei um velho amigo.": "pt-b-1186-ex1",
    "Ontem limpei a cozinha.": "pt-b-1186-ex2",
    "As pessoas costumam dar gorjeta aqui?": "pt-t-1252-ex1",
    "As pessoas costumam negociar aqui?": "pt-t-1252-ex2",
    "Poderíamos voltar a esse ponto mais tarde?": "pt-p-1163-ex1",
    "Poderíamos voltar a esta questão mais tarde?": "pt-p-1163-ex2",
    "Na semana passada, fui caminhar.": "pt-b-1187-ex1",
    "No verão passado, vi uma peça.": "pt-b-1187-ex2",
    "Como os habitantes locais se cumprimentam?": "pt-t-1253-ex1",
    "Como os moradores locais pedem café?": "pt-t-1253-ex2",
    "Vamos combinar os próximos passos.": "pt-p-1164-ex1",
    "Vamos combinar uma data.": "pt-p-1164-ex2",
    "Prefiro caminhar do que esperar o ônibus qualquer dia.": "pt-b-1188-ex1",
    "Prefiro ficar em casa do que sair qualquer dia.": "pt-b-1188-ex2",
    "Vale a pena visitar este museu?": "pt-t-1254-ex1",
    "Vale a pena visitar este templo?": "pt-t-1254-ex2",
    "Quem cuidará dos slides?": "pt-p-1165-ex1",
    "Quem cuidará do email do cliente?": "pt-p-1165-ex2",
    "Prefiro chá quente ao café.": "pt-b-1189-ex1",
    "Prefiro trens a aviões.": "pt-b-1189-ex2",
    "Qual é o melhor dia para visitar?": "pt-t-1255-ex1",
    "Qual é o melhor dia para ir ao mercado?": "pt-t-1255-ex2",
    "Eu posso lidar com essa parte.": "pt-p-1166-ex1",
    "Eu posso cuidar do acompanhamento.": "pt-p-1166-ex2",
    "Você poderia falar um pouco mais devagar?": "pt-b-1190-ex1",
    "Você poderia falar um pouco mais alto?": "pt-b-1190-ex2",
    "Tem festival essa semana?": "pt-t-1256-ex1",
    "Existe um festival em junho?": "pt-t-1256-ex2",
    "Você precisa de alguma coisa minha?": "pt-p-1167-ex1",
    "Você precisa de ajuda com isso?": "pt-p-1167-ex2",
    "O que essa palavra significa em inglês?": "pt-b-1191-ex1",
    "O que esse sinal significa em inglês?": "pt-b-1191-ex2",
    "Você poderia me dizer onde posso encontrar um café tranquilo?": "pt-t-1257-ex1",
    "Você poderia me dizer onde posso encontrar um caixa eletrônico?": "pt-t-1257-ex2",
    "Eu lhe enviei o arquivo.": "pt-p-1168-ex1",
    "Eu lhe enviei o convite.": "pt-p-1168-ex2",
    "Qual é a palavra em inglês para isso?": "pt-b-1192-ex1",
    "Qual é a palavra em inglês para esse sinal?": "pt-b-1192-ex2",
    "Você conhece um bom passeio local?": "pt-t-1258-ex1",
    "Você conhece um bom restaurante?": "pt-t-1258-ex2",
    "Você deveria ter recebido o e-mail.": "pt-p-1169-ex1",
    "Você deveria ter recebido o link.": "pt-p-1169-ex2",
    "Como você soletra seu nome?": "pt-b-1193-ex1",
    "Como se escreve isso?": "pt-b-1193-ex2",
    "Está lotado hoje?": "pt-t-1260-ex1",
    "Vale a pena esperar hoje?": "pt-t-1260-ex2",
    "Parece que o arquivo não abriu.": "pt-p-1170-ex1",
    "Parece que as datas mudaram.": "pt-p-1170-ex2",
    "Você poderia escrever para mim?": "pt-b-1194-ex1",
    "Você poderia escrever neste papel?": "pt-b-1194-ex2",
    "Quanto tempo normalmente dura a fila?": "pt-t-1261-ex1",
    "Quanto tempo normalmente é a espera?": "pt-t-1261-ex2",
    "Acho que pode haver um pequeno erro.": "pt-p-1171-ex1",
    "Acho que pode haver uma confusão.": "pt-p-1171-ex2",
    "Você poderia dizer isso de novo, por favor?": "pt-b-1195-ex1",
    "Você poderia dizer isso de novo, mais devagar?": "pt-b-1195-ex2",
    "Existe ingresso sem fila?": "pt-t-1262-ex1",
    "Existe ingresso combinado?": "pt-t-1262-ex2",
    "Você poderia verificar os números novamente?": "pt-p-1172-ex1",
    "Você poderia verificar o anexo novamente?": "pt-p-1172-ex2",
    "Ainda não entendo essa palavra.": "pt-b-1196-ex1",
    "Ainda não entendi a pergunta.": "pt-b-1196-ex2",
    "Posso usar meu ingresso amanhã?": "pt-t-1263-ex1",
    "Posso atualizar meu ingresso?": "pt-t-1263-ex2",
    "Caso você tenha perdido, a reunião é às duas.": "pt-p-1173-ex1",
    "Caso você tenha perdido, o formulário vence hoje.": "pt-p-1173-ex2",
    "Não entendi seu nome.": "pt-b-1197-ex1",
    "Não entendi a última parte.": "pt-b-1197-ex2",
    "Você poderia me aconselhar?": "pt-t-1264-ex1",
    "Você poderia me ajudar?": "pt-t-1264-ex2",
    "Lembrando que o prazo final é sexta-feira.": "pt-p-1174-ex1",
    "Como lembrete, traga um documento de identidade.": "pt-p-1174-ex2",
    "Desculpe, ainda estou aprendendo inglês.": "pt-b-1198-ex1",
    "Desculpe, ainda estou aprendendo gramática.": "pt-b-1198-ex2",
    "O que você sugere para um dia chuvoso?": "pt-t-1265-ex1",
    "O que você sugere por duas horas?": "pt-t-1265-ex2",
    "Por favor, note que o escritório encerra às 17h.": "pt-p-1175-ex1",
    "Observe que o pagamento vence hoje.": "pt-p-1175-ex2",
    "Meu inglês não é muito bom.": "pt-b-1199-ex1",
    "Meu inglês não é perfeito.": "pt-b-1199-ex2",
    "Estou feliz por ter vindo aqui.": "pt-t-1266-ex1",
    "Estou feliz por ter reservado esse passeio.": "pt-t-1266-ex2",
    "Informamos que o horário mudou.": "pt-p-1176-ex1",
    "Informamos que o sistema está fora do ar.": "pt-p-1176-ex2",
    "O que é esse prato na sua língua?": "pt-b-1200-ex1",
    "Qual é essa palavra na sua língua?": "pt-b-1200-ex2",
    "Existe algum formulário que preciso preencher?": "pt-t-1267-ex1",
    "Existe um cartão alfandegário que preciso preencher?": "pt-t-1267-ex2",
    "Lamentamos informar que devemos cancelar.": "pt-p-1177-ex1",
    "Lamentamos informar que o item está atrasado.": "pt-p-1177-ex2",
    "Isso contém nozes?": "pt-b-1202-ex1",
    "Isso contém carne de porco?": "pt-b-1202-ex2",
    "Quanto tempo dura a espera pela segurança?": "pt-t-1269-ex1",
    "Quanto tempo dura a espera pelo controle de passaporte?": "pt-t-1269-ex2",
    "Obrigado por me avisar sobre a mudança.": "pt-p-1178-ex1",
    "Obrigado por me avisar sobre o atraso.": "pt-p-1178-ex2",
    "Não consigo comer comida picante de jeito nenhum.": "pt-b-1203-ex1",
    "Não posso comer nozes.": "pt-b-1203-ex2",
    "Preciso tirar meu laptop?": "pt-t-1270-ex1",
    "Preciso tirar meu cinto?": "pt-t-1270-ex2",
    "Espero que esteja tudo bem para você.": "pt-p-1179-ex1",
    "Espero que esteja tudo bem para todos.": "pt-p-1179-ex2",
    "Posso conseguir isso sem cebola?": "pt-b-1205-ex1",
    "Posso conseguir isso sem queijo?": "pt-b-1205-ex2",
    "Posso passar esse líquido pela segurança?": "pt-t-1271-ex1",
    "Posso passar essas baterias pela segurança?": "pt-t-1271-ex2",
    "Isso funciona perfeitamente para mim.": "pt-p-1180-ex1",
    "Isso funciona para nossa equipe.": "pt-p-1180-ex2",
    "O que você recomenda aqui para jantar?": "pt-b-1206-ex1",
    "O que você recomenda para um almoço rápido?": "pt-b-1206-ex2",
    "Essa bolsa é muito grande?": "pt-t-1272-ex1",
    "Esta bolsa serve como bagagem de mão?": "pt-t-1272-ex2",
    "Fico feliz em ajudar.": "pt-p-1181-ex1",
    "Estou feliz em dar uma olhada.": "pt-p-1181-ex2",
    "Qual é o especial de hoje?": "pt-b-1207-ex1",
    "Qual é a sopa de hoje?": "pt-b-1207-ex2",
    "Quanto tempo até o embarque?": "pt-t-1274-ex1",
    "Quanto tempo até a partida?": "pt-t-1274-ex2",
    "Sinta-se à vontade para fazer perguntas.": "pt-p-1182-ex1",
    "Por favor, sinta-se à vontade para me ligar.": "pt-p-1182-ex2",
    "Este peixe é fresco?": "pt-b-1208-ex1",
    "Este suco é fresco?": "pt-b-1208-ex2",
    "Posso sentar no corredor?": "pt-t-1275-ex1",
    "Posso sentar na janela?": "pt-t-1275-ex2",
    "Nunca hesite em entrar em contato.": "pt-p-1183-ex1",
    "Nunca hesite em compartilhá-lo.": "pt-p-1183-ex2",
    "Podemos pegar a conta, por favor?": "pt-b-1209-ex1",
    "Podemos acertar a conta juntos?": "pt-b-1209-ex2",
    "Há refeição neste voo?": "pt-t-1276-ex1",
    "Há Wi-Fi neste voo?": "pt-t-1276-ex2",
    "Estou muito ansioso para trabalhar com você.": "pt-p-1184-ex1",
    "Estou muito ansioso pela sua resposta.": "pt-p-1184-ex2",
    "Posso pagar com cartão neste balcão?": "pt-b-1210-ex1",
    "Posso pagar em dinheiro neste balcão?": "pt-b-1210-ex2",
    "Quanto tempo dura o vôo para Busan?": "pt-t-1277-ex1",
    "Quanto tempo dura o vôo para Tóquio?": "pt-t-1277-ex2",
    "Muitas felicidades para o novo projeto.": "pt-p-1185-ex1",
    "Muitas felicidades para a entrevista.": "pt-p-1185-ex2",
    "Você aceita cartões aqui?": "pt-b-1211-ex1",
    "Você aceita dinheiro aqui?": "pt-b-1211-ex2",
    "Terei que mudar de avião?": "pt-t-1278-ex1",
    "Preciso trocar de trem?": "pt-t-1278-ex2",
    "Por favor, deixe-nos saber sua decisão.": "pt-p-1186-ex1",
    "Por favor, deixe-nos saber sua opinião até sexta-feira.": "pt-p-1186-ex2",
    "Fique com o troco, por favor.": "pt-b-1212-ex1",
    "Guarde o recibo, por favor.": "pt-b-1212-ex2",
    "Onde está meu portão de conexão?": "pt-t-1279-ex1",
    "Onde está o meu lugar?": "pt-t-1279-ex2",
    "Ficaríamos gratos pela sua resposta rápida.": "pt-p-1187-ex1",
    "Ficaríamos gratos por qualquer feedback.": "pt-p-1187-ex2",
    "Existe um menor?": "pt-b-1213-ex1",
    "Existe algum mais barato?": "pt-b-1213-ex2",
    "Você poderia me trazer um cobertor?": "pt-t-1280-ex1",
    "Você poderia me trazer um pouco de água?": "pt-t-1280-ex2",
    "Obrigado pelo seu interesse em nosso serviço.": "pt-p-1188-ex1",
    "Obrigado pelo seu interesse no cargo.": "pt-p-1188-ex2",
    "Você tem em tamanho maior?": "pt-b-1214-ex1",
    "Você tem na cor azul?": "pt-b-1214-ex2",
    "A que horas pousamos?": "pt-t-1281-ex1",
    "A que horas chegamos?": "pt-t-1281-ex2",
    "Você poderia nos enviar um orçamento?": "pt-p-1189-ex1",
    "Você poderia nos enviar a cópia assinada?": "pt-p-1189-ex2",
    "Posso experimentar isso, por favor?": "pt-b-1215-ex1",
    "Posso experimentar a jaqueta, por favor?": "pt-b-1215-ex2",
    "O voo atrasou novamente?": "pt-t-1282-ex1",
    "A conexão está atrasada novamente?": "pt-t-1282-ex2",
    "Temos o prazer de confirmar a sua reserva.": "pt-p-1190-ex1",
    "Temos o prazer de confirmar a nova data.": "pt-p-1190-ex2",
    "Como fica essa jaqueta?": "pt-b-1216-ex1",
    "Como fica esse vestido?": "pt-b-1216-ex2",
    "Gostaríamos de fazer um pedido.": "pt-p-1191-ex1",
    "Gostaríamos de solicitar uma reunião.": "pt-p-1191-ex2",
    "Isso é muito grande para mim.": "pt-b-1217-ex1",
    "Isso é muito caro para mim.": "pt-b-1217-ex2",
    "Você poderia nos atualizar sobre o pedido?": "pt-p-1192-ex1",
    "Você poderia nos atualizar sobre a data de entrega?": "pt-p-1192-ex2",
    "Eu vou levar este.": "pt-b-1218-ex1",
    "Vou levar dois desses.": "pt-b-1218-ex2",
    "Por favor, informe-nos sobre qualquer alteração.": "pt-p-1193-ex1",
    "Por favor, informe-nos do novo preço.": "pt-p-1193-ex2",
    "Onde fica o provador aqui?": "pt-b-1219-ex1",
    "Onde fica a saída aqui?": "pt-b-1219-ex2",
    "Pedimos desculpas pelo inconveniente.": "pt-p-1194-ex1",
    "Pedimos desculpas pelo erro.": "pt-p-1194-ex2",
    "Você poderia me dizer como chegar à estação?": "pt-b-1221-ex1",
    "Você poderia me dizer como chegar à cidade velha?": "pt-b-1221-ex2",
    "Faremos o nosso melhor para consertar isso.": "pt-p-1195-ex1",
    "Faremos o possível para agilizar a entrega.": "pt-p-1195-ex2",
    "Existe um ônibus que eu possa pegar?": "pt-b-1222-ex1",
    "Existe um trem que eu possa pegar?": "pt-b-1222-ex2",
    "Por favor, indique o número do pedido.": "pt-p-1196-ex1",
    "Por favor, cite a referência.": "pt-p-1196-ex2",
    "Quanto tempo dura a viagem de ônibus?": "pt-b-1223-ex1",
    "Quanto tempo dura a viagem de táxi?": "pt-b-1223-ex2",
    "Conforme solicitado, enviamos a fatura.": "pt-p-1197-ex1",
    "Conforme solicitado, anexo o formulário.": "pt-p-1197-ex2",
    "Por favor, pare aqui, por favor.": "pt-b-1225-ex1",
    "Por favor, pare na esquina, por favor.": "pt-b-1225-ex2",
    "Conforme combinado, entregaremos na sexta-feira.": "pt-p-1198-ex1",
    "Conforme combinado, o total é 200.": "pt-p-1198-ex2",
    "Você pode me deixar no hotel?": "pt-b-1226-ex1",
    "Você pode me deixar no portão?": "pt-b-1226-ex2",
    "Em resposta à sua pergunta, aqui está a resposta.": "pt-p-1199-ex1",
    "Em resposta à sua última mensagem, veja abaixo.": "pt-p-1199-ex2",
    "Qual é a maneira mais rápida de chegar ao aeroporto?": "pt-b-1227-ex1",
    "Qual é a maneira mais rápida de conhecer a cidade?": "pt-b-1227-ex2",
    "Com referência à sua carta, concordamos.": "pt-p-1200-ex1",
    "Com referência ao contrato, aplica-se a cláusula quatro.": "pt-p-1200-ex2",
    "A que distância fica a praia de ônibus da cidade?": "pt-b-1228-ex1",
    "Qual a distância da estação de táxi?": "pt-b-1228-ex2",
    "Observe também que o preço inclui entrega.": "pt-p-1201-ex1",
    "Observe também que as devoluções levam sete dias.": "pt-p-1201-ex2",
    "O museu abre na segunda-feira?": "pt-b-1229-ex1",
    "O mercado está aberto no domingo?": "pt-b-1229-ex2",
    "Você poderia nos informar se o plano mudar?": "pt-p-1202-ex1",
    "Você poderia nos informar se precisar de mais tempo?": "pt-p-1202-ex2",
    "Existe desconto para estudantes?": "pt-b-1230-ex1",
    "Existe desconto para crianças?": "pt-b-1230-ex2",
    "Esperamos ouvir de você em breve.": "pt-p-1203-ex1",
    "Estamos ansiosos para trabalhar juntos.": "pt-p-1203-ex2",
    "Quanto custa dois ingressos no total?": "pt-b-1231-ex1",
    "Quanto custa um passe diário no total?": "pt-b-1231-ex2",
    "Se você tiver alguma dúvida, entre em contato conosco.": "pt-p-1204-ex1",
    "Se você tiver alguma dúvida, ligue para nosso escritório.": "pt-p-1204-ex2",
    "Podemos conseguir um quarto para dois?": "pt-b-1232-ex1",
    "Podemos conseguir um ingresso para dois?": "pt-b-1232-ex2",
    "Seu pedido estará pronto na sexta-feira.": "pt-p-1205-ex1",
    "Sua reserva estará pronta em uma hora.": "pt-p-1205-ex2",
    "A que horas é o café da manhã hoje?": "pt-b-1233-ex1",
    "A que horas é a finalização da compra hoje?": "pt-b-1233-ex2",
    "Por favor, traga este e-mail com você.": "pt-p-1206-ex1",
    "Por favor, leve este e-mail ao balcão.": "pt-p-1206-ex2",
    "Com licença, onde posso carregar meu telefone?": "pt-b-1234-ex1",
    "Onde posso deixar minhas malas?": "pt-b-1234-ex2",
    "Por favor, chegue dez minutos mais cedo.": "pt-p-1207-ex1",
    "Por favor, chegue antes das três.": "pt-p-1207-ex2",
    "Como faço para usar esse chuveiro?": "pt-b-1235-ex1",
    "Como utilizo a máquina de café?": "pt-b-1235-ex2",
    "Por favor assine e devolva o formulário.": "pt-p-1208-ex1",
    "Por favor assine e devolva ambas as cópias.": "pt-p-1208-ex2",
    "Não funciona.": "pt-b-1236-ex1",
    "Não abre.": "pt-b-1236-ex2",
    "Exigimos um depósito antes de prosseguirmos.": "pt-p-1209-ex1",
    "Exigimos sua confirmação antes de prosseguirmos.": "pt-p-1209-ex2",
    "Você poderia me ajudar a consertar isso?": "pt-b-1237-ex1",
    "Você poderia me ajudar a consertar a fechadura?": "pt-b-1237-ex2",
    "Você poderia confirmar o valor para nós?": "pt-p-1210-ex1",
    "Você poderia confirmar o endereço para nós?": "pt-p-1210-ex2",
    "Há um problema com a chave.": "pt-b-1238-ex1",
    "Há um problema com a água quente.": "pt-b-1238-ex2",
    "Estou ligando para falar sobre minha reserva.": "pt-p-1211-ex1",
    "Estou ligando sobre um pedido que fiz.": "pt-p-1211-ex2",
    "Posso trocar esta camisa?": "pt-b-1239-ex1",
    "Posso mudar de quarto?": "pt-b-1239-ex2",
    "Gostaria de falar com o gerente.": "pt-p-1212-ex1",
    "Gostaria de falar com alguém sobre faturamento.": "pt-p-1212-ex2",
    "Posso ter outro quarto em vez disso?": "pt-b-1240-ex1",
    "Poderia ter um tamanho diferente?": "pt-b-1240-ex2",
    "Você poderia me passar para vendas?": "pt-p-1213-ex1",
    "Você poderia me passar para o atendimento ao cliente?": "pt-p-1213-ex2",
    "Minha carteira está faltando.": "pt-b-1241-ex1",
    "Minha toalha está faltando.": "pt-b-1241-ex2",
    "Posso levar uma mensagem para ela?": "pt-p-1214-ex1",
    "Posso deixar uma mensagem para o gerente?": "pt-p-1214-ex2",
    "Deixei minha bolsa no quarto.": "pt-b-1242-ex1",
    "Deixei meus óculos no quarto.": "pt-b-1242-ex2",
    "Você poderia pedir a ele para me ligar de volta?": "pt-p-1215-ex1",
    "Você poderia pedir ao seu colega para me ligar de volta?": "pt-p-1215-ex2",
    "Alguém encontrou uma bolsa azul?": "pt-b-1243-ex1",
    "Alguém encontrou um telefone?": "pt-b-1243-ex2",
    "Vou esperar até que ela esteja disponível.": "pt-p-1216-ex1",
    "Vou esperar até que o médico esteja disponível.": "pt-p-1216-ex2",
    "Você poderia verificar a mesa para mim?": "pt-b-1244-ex1",
    "Você poderia verificar o carro para mim?": "pt-b-1244-ex2",
    "Desculpe por mantê-lo esperando tanto tempo.": "pt-p-1217-ex1",
    "Desculpe mantê-lo em espera.": "pt-p-1217-ex2",
    "Onde posso fazer o check-in?": "pt-b-1245-ex1",
    "Onde eu espero?": "pt-b-1245-ex2",
    "Obrigado por esperar tanto tempo.": "pt-p-1218-ex1",
    "Obrigado por esperar tão pacientemente.": "pt-p-1218-ex2",
    "O que preciso mostrar?": "pt-b-1246-ex1",
    "O que preciso levar?": "pt-b-1246-ex2",
    "Deixe-me repetir isso para você.": "pt-p-1219-ex1",
    "Deixe-me repetir isso para maior clareza.": "pt-p-1219-ex2",
    "Preciso de reserva para isso?": "pt-b-1247-ex1",
    "Preciso de uma identificação para isso?": "pt-b-1247-ex2",
    "Você poderia soletrar seu sobrenome para mim?": "pt-p-1220-ex1",
    "Você poderia soletrar o código para mim?": "pt-p-1220-ex2",
    "O café da manhã está incluído no preço para dois?": "pt-b-1248-ex1",
    "O passeio está incluído no preço?": "pt-b-1248-ex2",
    "Acho que temos um problema de conexão.": "pt-p-1221-ex1",
    "Acho que temos uma linha ruim.": "pt-p-1221-ex2",
    "Qual é o código do Wi-Fi?": "pt-b-1249-ex1",
    "Qual é o código da porta?": "pt-b-1249-ex2",
    "Podemos mudar para uma videochamada?": "pt-p-1222-ex1",
    "Poderíamos mudar para e-mail?": "pt-p-1222-ex2",
    "Posso deixar minha bolsa aqui?": "pt-b-1250-ex1",
    "Posso deixar meu carro aqui?": "pt-b-1250-ex2",
    "Obrigado pelo seu tempo hoje, pessoal.": "pt-p-1223-ex1",
    "Obrigado pela ligação.": "pt-p-1223-ex2",
    "Estarei de volta aqui em uma hora.": "pt-b-1251-ex1",
    "Estarei de volta aqui amanhã.": "pt-b-1251-ex2",
    "Vamos repassar os números.": "pt-p-1224-ex1",
    "Vamos repassar o plano mais uma vez.": "pt-p-1224-ex2",
    "Esta é a plataforma certa?": "pt-b-1252-ex1",
    "Este é o ônibus certo?": "pt-b-1252-ex2",
    "Vamos dar um passo de cada vez.": "pt-p-1225-ex1",
    "Vamos levar isso devagar.": "pt-p-1225-ex2",
    "Esse ônibus vai para o centro?": "pt-b-1253-ex1",
    "Esse trem vai para o aeroporto?": "pt-b-1253-ex2",
    "Você poderia nos orientar no processo?": "pt-p-1226-ex1",
    "Você poderia nos guiar pelo slide?": "pt-p-1226-ex2",
    "Quantas paradas até o museu?": "pt-b-1254-ex1",
    "Quantas paradas até a sua parada?": "pt-b-1254-ex2",
    "Deixe-me compartilhar minha tela com você.": "pt-p-1227-ex1",
    "Deixe-me compartilhar um exemplo rápido com você.": "pt-p-1227-ex2",
    "Você poderia me dizer quando chegarmos lá?": "pt-b-1255-ex1",
    "Você poderia me dizer quando será a próxima parada?": "pt-b-1255-ex2",
    "Como você pode ver neste gráfico, as vendas aumentaram.": "pt-p-1228-ex1",
    "Como você pode ver pelos números, melhoramos.": "pt-p-1228-ex2",
    "Acho que perdi minha parada.": "pt-b-1256-ex1",
    "Acho que perdi o bilhete.": "pt-b-1256-ex2",
    "Resumindo, precisamos de mais duas semanas.": "pt-p-1229-ex1",
    "Resumindo, o plano está no caminho certo.": "pt-p-1229-ex2",
    "O que devo fazer?": "pt-b-1257-ex1",
    "O que devo vestir?": "pt-b-1257-ex2",
    "Em outras palavras, é mais barato esperar.": "pt-p-1230-ex1",
    "Em outras palavras, estamos à frente.": "pt-p-1230-ex2",
    "É melhor caminhar?": "pt-b-1258-ex1",
    "É melhor pegar um táxi?": "pt-b-1258-ex2",
    "Isso nos leva ao último ponto.": "pt-p-1231-ex1",
    "Isso nos leva à minha conclusão.": "pt-p-1231-ex2",
    "Onde é um bom lugar para comer?": "pt-b-1259-ex1",
    "Onde é um bom lugar para tirar fotos?": "pt-b-1259-ex2",
    "Deixe-me dar uma atualização rápida.": "pt-p-1232-ex1",
    "Deixe-me dar a versão resumida.": "pt-p-1232-ex2",
    "O que as pessoas costumam comer aqui?": "pt-b-1260-ex1",
    "O que as pessoas costumam fazer no inverno?": "pt-b-1260-ex2",
    "Você tem um minuto para perguntas?": "pt-p-1233-ex1",
    "Você tem cinco minutos para perguntas?": "pt-p-1233-ex2",
    "Posso tirar fotos aqui?": "pt-b-1261-ex1",
    "Posso fumar aqui?": "pt-b-1261-ex2",
    "Precisamos verificar o custo.": "pt-p-1234-ex1",
    "Precisamos perguntar ao cliente.": "pt-p-1234-ex2",
    "Cães são permitidos aqui?": "pt-b-1262-ex1",
    "Bicicletas são permitidas aqui?": "pt-b-1262-ex2",
    "Isso deve levar cerca de uma semana.": "pt-p-1235-ex1",
    "Isso deve levar alguns dias.": "pt-p-1235-ex2",
    "Eu gostaria de praticar inglês com um local.": "pt-b-1263-ex1",
    "Eu gostaria de praticar inglês com um professor.": "pt-b-1263-ex2",
    "Nosso objetivo é o quinto.": "pt-p-1236-ex1",
    "Nosso objetivo é o final de junho.": "pt-p-1236-ex2",
    "Posso ficar mais uma noite?": "pt-b-1264-ex1",
    "Posso esperar dez minutos?": "pt-b-1264-ex2",
    "Poderíamos adiar o prazo em dois dias?": "pt-p-1237-ex1",
    "Poderíamos adiar a reunião por uma hora?": "pt-p-1237-ex2",
    "Você poderia tirar uma foto nossa aqui?": "pt-b-1265-ex1",
    "Você poderia anotar uma mensagem?": "pt-b-1265-ex2",
    "Estamos atrasados.": "pt-p-1238-ex1",
    "Estamos um pouco atrasados.": "pt-p-1238-ex2",
    "Por favor, me ligue às sete.": "pt-b-1266-ex1",
    "Por favor, me ligue quando chegar.": "pt-b-1266-ex2",
    "Há algo que você precisa de nós?": "pt-p-1239-ex1",
    "Precisa de alguma coisa antes de sexta-feira?": "pt-p-1239-ex2"
  };
  function b2AudioFor(text) {
    var k = String(text == null ? '' : text).replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    return B2_AUDIO_MAP[k] ? B2_AUDIO_BASE + B2_AUDIO_DIR + B2_AUDIO_MAP[k] + '.mp3' : null;
  }
  function sampleAudioFile(text) {
    var s = String(text == null ? '' : text);
    if (SAMPLE_AUDIO_MAP[s]) return SAMPLE_AUDIO_MAP[s];
    var k = s.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    if (SAMPLE_AUDIO_MAP[k]) return SAMPLE_AUDIO_MAP[k];
    return b2AudioFor(s) || b2AudioFor(k);
  }
  function stopSampleAudio() {
    sampleAudio.token++;
    sampleAudio.playing = null;
    if (sampleAudio.el) {
      try { sampleAudio.el.onended = null; sampleAudio.el.onerror = null; sampleAudio.el.pause(); } catch (e) {}
      try { sampleAudio.el.currentTime = 0; } catch (e) {}
    }
  }
  function sampleAudioPlay(text, rate, onEnd, onFail, keepLoop) {
    var file = sampleAudioFile(text);
    if (!file) return false;
    rate = rate || 1;
    try {
      if (loop.active && !keepLoop) stopLoop(true);
      try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
      if (!sampleAudio.el) {
        var a = new window.Audio();
        a.preload = 'auto';
        sampleAudio.el = a;
      }
      var el = sampleAudio.el;
      var tok = ++sampleAudio.token;
      var done = false;
      el.onended = function () { if (done || tok !== sampleAudio.token) return; done = true; sampleAudio.playing = null; if (onEnd) onEnd('done'); };
      el.onerror = function () { if (done || tok !== sampleAudio.token) return; done = true; sampleAudio.playing = null; if (onFail) onFail('error'); };
      try { el.pause(); } catch (e) {}
      el.src = file;
      try {
        el.playbackRate = rate; el.defaultPlaybackRate = rate;
        el.preservesPitch = true; el.mozPreservesPitch = true; el.webkitPreservesPitch = true;
      } catch (e) {}
      el.onloadedmetadata = function () { try { el.playbackRate = rate; } catch (e) {} };
      sampleAudio.playing = { text: String(text), file: file, rate: rate };
      sampleAudio.last = { text: String(text), file: file, rate: rate, t: Date.now() };
      var p = el.play();
      if (p && typeof p.then === 'function') {
        p.catch(function () {
          if (done || tok !== sampleAudio.token) return;
          done = true; sampleAudio.playing = null;
          if (onFail) onFail('error');
        });
      }
      return true;
    } catch (e) { return false; }
  }
  function speakTTS(text, rate, lang) {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      showToast(t('ttsUnsupported'));
      return false;
    }
    try {
      if (loop.active) stopLoop(true);
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang;
      u.rate = rate;
      u.pitch = 1;
      applyVoice(u, lang);
      u.onerror = function () {};
      window.speechSynthesis.speak(u);
      questStep('listen');
      return true;
    } catch (e) { return false; }
  }
  function speakOnce(text, rate, lang, onEnd) {
    if (sampleAudioFile(text)) {
      if (sampleAudioPlay(text, rate, onEnd, function () { speakRaw(text, rate, lang, onEnd); }, true)) return true;
    }
    speakRaw(text, rate, lang, onEnd);
    return false;
  }
  function speak(text, rate, lang) {
    rate = rate || 1;
    lang = lang || 'pt-BR';
    if (sampleAudioFile(text) && sampleAudioPlay(text, rate, null, function () { speakTTS(text, rate, lang); })) {
      questStep('listen');
      return true;
    }
    return speakTTS(text, rate, lang);
  }
  /* ── /Native sample MP3 ── */
  function pulse(btn) {
    if (!btn) return;
    btn.classList.add('is-playing');
    window.setTimeout(function () { btn.classList.remove('is-playing'); }, 650);
  }

  /* ═══════════════ 🔁 3x loop (1.0x → 0.8x → 1.0x) ═══════════════ */
  var loop = { active: false, btn: null, timers: [], token: 0, lang: 'pt-BR' };
  function loopSupported() {
    return ('speechSynthesis' in window) && typeof window.SpeechSynthesisUtterance === 'function';
  }
  function clearLoopTimers() {
    for (var i = 0; i < loop.timers.length; i++) window.clearTimeout(loop.timers[i]);
    loop.timers = [];
  }
  function resetLoopBtn() {
    if (!loop.btn) return;
    loop.btn.classList.remove('is-looping');
    loop.btn.classList.remove('is-playing');
    loop.btn.setAttribute('aria-label', t('loop3Aria'));
    loop.btn = null;
  }
  function stopLoop(silent) {
    loop.token++;
    loop.active = false;
    clearLoopTimers();
    resetLoopBtn();
    stopSampleAudio();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function speakRaw(text, rate, lang, onEnd) {
    var u = new window.SpeechSynthesisUtterance(String(text));
    u.lang = lang || 'pt-BR'; u.rate = rate; u.pitch = 1;
    applyVoice(u, u.lang);
    var done = false;
    function fin() { if (done) return; done = true; if (onEnd) onEnd(); }
    u.onend = fin;
    u.onerror = fin;
    try { window.speechSynthesis.speak(u); } catch (e) { window.setTimeout(fin, 60); }
  }
  function speakLoop3(text, btn) {
    if (loop.active && loop.btn === btn) { stopLoop(); return; }
    stopLoop(true);
    if (!loopSupported() && !sampleAudioFile(text)) { showToast(t('ttsUnsupported')); return; }
    var my = ++loop.token;
    loop.active = true; loop.btn = btn;
    btn.classList.add('is-looping');
    btn.setAttribute('aria-label', t('loopStopAria'));
    questStep('listen');
    var rates = [1, 0.8, 1], i = 0;
    function step() {
      if (loop.token !== my) return;
      if (i >= rates.length) {
        loop.active = false;
        btn.classList.remove('is-looping');
        btn.classList.remove('is-playing');
        btn.setAttribute('aria-label', t('loop3Aria'));
        if (loop.btn === btn) loop.btn = null;
        return;
      }
      var rate = rates[i++];
      btn.classList.add('is-playing');
      var adv = false, fb = null;
      function next() {
        if (adv || loop.token !== my) return;
        adv = true;
        if (fb) window.clearTimeout(fb);
        btn.classList.remove('is-playing');
        var wait = window.setTimeout(function () { if (loop.token === my) step(); }, 280);
        loop.timers.push(wait);
      }
      speakOnce(text, rate, 'pt-BR', next);
      var est = Math.min(12000, 900 + String(text).length * 230 / rate);
      fb = window.setTimeout(next, est);
      loop.timers.push(fb);
    }
    try { window.speechSynthesis.cancel(); } catch (e) {}
    step();
  }

  /* ═══════════════ dates ═══════════════ */
  function dayStr(d) {
    var y = d.getFullYear(), m = ('0' + (d.getMonth() + 1)).slice(-2), dd = ('0' + d.getDate()).slice(-2);
    return y + '-' + m + '-' + dd;
  }
  function todayStr() { return dayStr(new Date()); }

  /* ═══════════════ Streak ═══════════════ */
  function updateStreakBadge() {
    var q = questState || questLoad();
    var badge = $('#streakBadge');
    if (badge) badge.textContent = q.streak > 0 ? fmt('streakMany', { n: q.streak }) : t('streakOne');
  }
  function updateStreak() { updateStreakBadge(); }

  /* ═══════════════ Pro entitlement ═══════════════ */
  function isPro() {
    try { var p = JSON.parse(store.get(LS.pro) || 'null'); return !!(p && p.pro); } catch (e) { return false; }
  }
  function updateProPill() {
    var on = isPro();
    var pill = $('#proTopBtn');
    if (pill) { pill.classList.toggle('is-on', on); pill.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    var qa = $('#qaToggleBtn');
    if (qa) qa.textContent = on ? t('qaLock') : t('qaUnlock');
  }
  function setPro(on) {
    if (on) store.set(LS.pro, JSON.stringify({ pro: true, plan: 'qa', checkedAt: Date.now() }));
    else store.remove(LS.pro);
    updateProPill();
    renderPron();
    renderPatterns();
    renderSurv();
    renderRegional();
    renderTextbook();
    renderVocab();
    renderVibe();
    if (!$('#proModal').hidden) updateProView();
    refreshSrsButtons();
    updateMicUI();
  }

  /* ═══════════════ Static i18n ═══════════════ */
  function applyStaticI18n() {
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-title]').forEach(function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
    $$('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'))); });
  }
  function setLang(l) {
    if (LANGS.indexOf(l) === -1) l = 'en';
    state.lang = l;
    store.set(LS.lang, l);
    document.documentElement.lang = l;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === l;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    updateStreakBadge();
    updateMicUI();
    if (hf.active) hfUpdateBar();
    if (state.quiz.view !== 'levels') { state.quiz.view = 'levels'; state.quiz.level = null; }
    renderTab(state.tab);
    renderQuiz();
    renderQuest();
    if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
    if ($('#srsModal') && !$('#srsModal').hidden && srsSession) renderSrs();
    if ($('#vibeLabModal') && !$('#vibeLabModal').hidden && tqState) renderTq();
  }

  /* ═══════════════ Tabs ═══════════════ */
  var TAB_IDS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'connectors', 'quiz'];
  function renderTab(tab) {
    if (tab === 'pron') renderPron();
    else if (tab === 'vocab') renderVocab();
    else if (tab === 'vibe') renderVibe();
    else if (tab === 'patterns') { ensureData('patx', function () { if (state.tab === 'patterns') renderPatterns(); }); ensureData('patx2', function () { if (state.tab === 'patterns') renderPatterns(); }); renderPatterns(); }
    else if (tab === 'survival') { ensureData('survx', function () { if (state.tab === 'survival') renderSurv(); }); ensureData('survx2', function () { if (state.tab === 'survival') renderSurv(); }); renderSurv(); }
    else if (tab === 'regional') renderRegional();
    else if (tab === 'textbook') renderTextbook();
    else if (tab === 'connectors') { ensureData('con', function () { if (state.tab === 'connectors') renderConnectors(); }); renderConnectors(); }
    else if (tab === 'quiz') renderQuiz();
  }
  function selectTab(tab) {
    if (TAB_IDS.indexOf(tab) === -1) tab = 'pron';
    state.tab = tab;
    $$('.mode-tab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    TAB_IDS.forEach(function (id) {
      var p = document.getElementById('panel-' + id);
      if (p) p.hidden = (id !== tab);
    });
    renderTab(tab);
  }

  /* ═══════════════ PRONUNCIATION CHEAT SHEET (45) ═══════════════ */
  function prFiltered() {
    var items = pronData().items;
    if (state.prFilter === 'all') return items;
    return items.filter(function (x) { return x.g === state.prFilter; });
  }
  function renderPron() {
    if (!$('#panel-pron')) return;
    var pills = $('#prPills');
    if (pills) {
      var items = pronData().items;
      var html = '<button class="pill' + (state.prFilter === 'all' ? ' is-active' : '') + '" type="button" data-pr-filter="all">' + esc(fmt('pronAll', { n: items.length })) + '</button>';
      pronData().groups.forEach(function (g) {
        var n = items.filter(function (x) { return x.g === g.id; }).length;
        html += '<button class="pill pr-g-' + esc(g.id) + (state.prFilter === g.id ? ' is-active' : '') + '" type="button" data-pr-filter="' + esc(g.id) + '">' + esc(g.icon + ' ' + pickL(g, 'name')) + ' · ' + n + '</button>';
      });
      pills.innerHTML = html;
    }
    var list = prFiltered();
    if (!list.some(function (x) { return x.id === state.prSel; })) state.prSel = list.length ? list[0].id : null;
    renderPrDetail();
    var grid = $('#prGrid');
    if (grid) {
      grid.innerHTML = list.map(function (it) {
        var on = state.prSel === it.id;
        var g = pronGroup(it.g);
        return '<button class="py-tile pr-tile' + (on ? ' is-sel' : '') + '" type="button" data-pr="' + esc(it.id) + '" aria-pressed="' + on + '">' +
          '<span class="pt-char pr-tile-head notranslate" lang="pt-BR" translate="no">' + esc(it.head.split(' · ')[0]) + '</span>' +
          '<span class="pt-rom notranslate" translate="no">' + esc(g ? g.icon : '') + ' ' + esc(it.say.split(' · ')[0]) + '</span></button>';
      }).join('');
    }
    var count = $('#prCount');
    if (count) count.textContent = list.length === 1 ? t('pronCountOne') : fmt('pronCount', { n: list.length });
  }
  function renderPrDetail() {
    var box = $('#prDetail');
    if (!box) return;
    var it = pronById(state.prSel);
    if (!it) { box.innerHTML = ''; return; }
    var g = pronGroup(it.g);
    var ex = it.ex || [];
    box.innerHTML =
      '<div class="kd-main">' +
        '<div class="kd-char kd-pr-ico" aria-hidden="true">' + esc(g ? g.icon : '🔤') + '</div>' +
        '<div class="kd-info">' +
          '<span class="kd-script">' + esc(g ? pickL(g, 'name') : '') + '</span>' +
          '<div class="kd-rom notranslate" lang="pt-BR" translate="no">' + esc(it.head) + '</div>' +
          '<div class="kd-pr-ipa notranslate" translate="no"><span class="kd-word-lbl">' + esc(t('pronIpa')) + '</span> ' + esc(it.ipa) + '</div>' +
          '<div class="kd-word"><span class="kd-word-lbl">' + esc(t('pronSay')) + '</span> <b class="notranslate" translate="no">' + esc(it.say) + '</b></div>' +
          '<div class="kd-acts">' +
            '<button class="act act-primary" type="button" data-speak="' + esc(it.head.split(' · ')[0]) + '" data-lang="pt-BR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
            '<button class="act act-soft" type="button" data-speak="' + esc(it.head.split(' · ')[0]) + '" data-lang="pt-BR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
            '<button class="act act-loop" type="button" data-loop3="' + esc(it.head.split(' · ')[0]) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('pronTip')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="pr-ex-wrap"><div class="voc-ex-lbl">' + esc(t('pronEx')) + '</div>' +
        ex.map(function (s) {
          return '<div class="pr-ex-row">' +
            '<span class="pr-ex-t notranslate" lang="pt-BR" translate="no">' + esc(s) + '</span>' +
            '<button class="act act-primary pr-ex-act" type="button" data-speak="' + esc(s) + '" data-lang="pt-BR" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
            '<button class="act act-soft pr-ex-act" type="button" data-speak="' + esc(s) + '" data-lang="pt-BR" data-rate="0.8" data-pulse="1" aria-label="' + esc(t('slow')) + '">🐢</button>' +
          '</div>';
        }).join('') +
      '</div>';
  }

  /* ═══════════════ Text normalization for search ═══════════════ */
  function norm(s) {
    s = String(s || '').toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (/[\s、。・，,.!?！？「」『』（）()\-—–~〜:：;；"'“”‘’…·]/.test(ch)) continue;
      out += ch;
    }
    return out;
  }

  /* ═══════════════ SURVIVAL (240) ═══════════════ */
  function loadSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.saved) || '[]') || []; } catch (e) {}
    state.saved = {};
    arr.forEach(function (id) { state.saved[id] = true; });
  }
  function saveSaved() {
    var arr = [];
    for (var k in state.saved) if (state.saved[k]) arr.push(k);
    store.set(LS.saved, JSON.stringify(arr));
  }
  function savedCount() { var n = 0; for (var k in state.saved) if (state.saved[k]) n++; return n; }

  function survFiltered() {
    var items = survival().items;
    var q = norm(state.survQuery);
    return items.filter(function (it) {
      if (state.survCat === 'saved') { if (!state.saved[it.id]) return false; }
      else if (state.survCat !== 'all' && it.cat !== state.survCat) return false;
      if (!q) return true;
      var c = survCat(it.cat);
      var hay = [it.en, it.tip, c ? pickL(c, 'name') : ''].join(' ');
      return norm(hay).indexOf(q) !== -1 || norm(it.en).indexOf(q) !== -1;
    });
  }
  function renderSurvPills() {
    var box = $('#survPills');
    if (!box) return;
    var items = survival().items;
    var html = '<button class="pill' + (state.survCat === 'all' ? ' is-active' : '') + '" type="button" data-surv-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    survival().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.survCat === c.id ? ' is-active' : '') + '" type="button" data-surv-cat="' + esc(c.id) + '">' + esc(c.icon) + ' ' + esc(pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.survCat === 'saved' ? ' is-active' : '') + '" type="button" data-surv-cat="saved">' + esc(fmt('survSaved', { n: savedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderSurvBanner() {
    var el = $('#survBanner');
    if (!el) return;
    if (state.survCat === 'all' || state.survCat === 'saved') {
      var txt = state.survCat === 'all' ? t('catAllDesc') : t('catSavedDesc');
      el.hidden = false;
      el.innerHTML = '<span class="cat-ico tint-sky">' + (state.survCat === 'all' ? '🧳' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.survCat === 'all' ? t('survTitle') : fmt('survSaved', { n: savedCount() })) + '</b><small>' + esc(txt) + '</small></div>';
      el.className = 'cat-banner';
      return;
    }
    var c = survCat(state.survCat);
    if (!c) { el.hidden = true; return; }
    var rows = survival().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false;
    el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function survCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = survCat(it.cat);
    var on = !!state.saved[it.id];
    return '<article class="card surv-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big notranslate" lang="pt-BR" translate="no">' + esc(it.en) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.en) + '" data-lang="pt-BR" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="pt-BR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="pt-BR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('s:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="survival">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderSurv() {
    if (!$('#survList')) return;
    renderSurvPills();
    renderSurvBanner();
    var list = survFiltered();
    var box = $('#survList');
    var empty = $('#survEmpty');
    var more = $('#survMore');
    var count = $('#survCount');
    var hint = $('#survHint');
    var all = survival().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var inp = $('#survSearch');
    if (inp && inp.value !== state.survQuery) inp.value = state.survQuery;
    var clr = $('#survSearchClear');
    if (clr) clr.hidden = !state.survQuery;
    var show = list.slice(0, state.survPage * PAGE);
    box.innerHTML = show.map(survCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.survCat === 'saved' && !state.survQuery.trim() ? t('survEmptySaved') : (state.survQuery.trim() ? t('survEmptySearch') : t('survEmptyCat'));
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ BRAZIL (BR) vs PORTUGAL (PT) (100) ═══════════════ */
  function dialFiltered() {
    var items = regionalData().items;
    if (state.dialRegion === 'all') return items;
    return items.filter(function (it) { return it.region === state.dialRegion; });
  }
  function regionShort(id) {
    var r = regionalRegion(id);
    if (!r) return id;
    return pickL(r, 'name');
  }
  function renderDialPills() {
    var box = $('#dialPills');
    if (!box) return;
    var items = regionalData().items;
    var html = '<button class="pill' + (state.dialRegion === 'all' ? ' is-active' : '') + '" type="button" data-dial-region="all">' + esc(fmt('dialAll', { n: items.length })) + '</button>';
    regionalData().regions.forEach(function (r) {
      var n = items.filter(function (it) { return it.region === r.id; }).length;
      html += '<button class="pill reg r-' + esc(r.id) + (state.dialRegion === r.id ? ' is-active' : '') + '" type="button" data-dial-region="' + esc(r.id) + '">' + esc(r.flag) + ' ' + esc(regionShort(r.id)) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderDialBanner() {
    var el = $('#dialBanner');
    if (!el) return;
    if (state.dialRegion === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🌍</span><div class="cat-txt"><b>' + esc(t('dialTitle')) + '</b><small>' + esc(t('dialSub')) + '</small></div>';
      return;
    }
    var r = regionalRegion(state.dialRegion);
    if (!r) { el.hidden = true; return; }
    var n = regionalData().items.filter(function (it) { return it.region === r.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(r.tint || 'coral') + '">' + esc(r.flag) + '</span><div class="cat-txt"><b>' + esc(pickL(r, 'name')) + '</b><small>' + esc(r.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function dialCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var open = state.dialOpen === it.id;
    var reg = regionalRegion(it.region);
    var rname = reg ? regionShort(it.region) : it.region;
    var flag = reg ? reg.flag : '';
    var la = it.region === 'br' ? ('🇵🇹 ' + t('dialPt')) : ('🇧🇷 ' + t('dialBr'));
    var langA = it.region === 'br' ? 'pt-PT' : 'pt-BR';
    var lb = flag + ' ' + (reg ? pickL(reg, 'name') : rname);
    var num = it.id.split('-').pop();
    var lang = regionLang(it.region);
    return '<article class="cmp-card dl-' + esc(it.region) + (open ? ' is-open' : '') + (locked ? ' is-locked' : '') + '" data-dial="' + esc(it.id) + '">' +
      '<button class="cmp-head" type="button" data-dial-toggle="' + esc(it.id) + '" aria-expanded="' + open + '">' +
        '<span class="cmp-head-main">' +
          '<span class="cmp-tags"><span class="chip region-chip">' + esc(flag + ' ' + rname) + '</span><span class="cmp-num">#' + esc(num) + '</span>' +
          (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') + '</span>' +
          '<span class="cmp-title">' + esc(it.scene) + '</span>' +
          '<span class="cmp-preview notranslate" lang="pt-BR" translate="no">' + esc(it.other) + '</span>' +
        '</span>' +
        '<span class="cmp-chev" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="cmp-body"' + (open ? '' : ' hidden') + '>' +
        '<div class="cmp-row cmpr-a">' +
          '<span class="cmp-region">' + esc(la) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp notranslate" lang="pt-BR" translate="no">' + esc(it.us) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.us) + '" data-lang="' + esc(langA) + '" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-row cmpr-dial">' +
          '<span class="cmp-region">' + esc(lb) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp notranslate" lang="pt-BR" translate="no">' + esc(it.other) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.other) + '" data-lang="' + esc(lang) + '" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-meaning"><span class="cmp-mean-lbl">' + esc(t('dialMeaning')) + '</span> <span class="notranslate" lang="pt-BR" translate="no">' + esc(it.note) + '</span></div>' +
        '<div class="actions cmp-acts">' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.us) + '" data-lang="' + esc(langA) + '" data-rate="0.8" data-pulse="1">🐢 ' + (it.region === 'br' ? '🇵🇹' : '🇧🇷') + ' 0.8x</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.other) + '" data-lang="' + esc(lang) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(flag) + ' 0.8x</button>' +
          srsBtnHTML('rg:' + it.id) +
        '</div>' +
        (locked ? '<button class="lock-row cmp-lock" type="button" data-pro="regional">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
      '</div>' +
    '</article>';
  }
  function renderRegional() {
    if (!$('#dialList')) return;
    renderDialPills();
    renderDialBanner();
    var list = dialFiltered();
    if (!state.dialOpen || !list.some(function (x) { return x.id === state.dialOpen; })) {
      state.dialOpen = list.length ? list[0].id : null;
    }
    $('#dialList').innerHTML = list.map(dialCard).join('');
    var empty = $('#dialEmpty');
    if (empty) empty.hidden = list.length > 0;
    var all = regionalData().items;
    var s = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#dialCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
    var hint = $('#dialHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: all.length - s });
  }

  /* ═══════════════ TEXTBOOK VS REAL (60) ═══════════════ */
  function tbCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    return '<article class="card tb-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip tb-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        '<span class="chip tb-scene">' + esc(it.scene) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="tb-row tb-textbook">' +
        '<span class="tb-tag">📖 ' + esc(t('textbookTextbook')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp notranslate" lang="pt-BR" translate="no">' + esc(it.textbook) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.textbook) + '" data-lang="pt-BR" data-rate="1" data-pulse="1" aria-label="Listen textbook line">🔊</button>' +
      '</div>' +
      '<div class="tb-row tb-real">' +
        '<span class="tb-tag">🧑 ' + esc(t('textbookReal')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp notranslate" lang="pt-BR" translate="no">' + esc(it.real) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.real) + '" data-lang="pt-BR" data-rate="1" data-pulse="1" aria-label="Listen real line">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('noteTag')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(it.note) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.real) + '" data-lang="pt-BR" data-rate="0.8" data-pulse="1">🐢 0.8x</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.real) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('tb:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="textbook">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderTextbook() {
    if (!$('#textbookList')) return;
    var list = textbookData().items;
    $('#textbookList').innerHTML = list.map(tbCard).join('');
    var s = list.filter(function (x) { return x.tier === 'sample'; }).length;
    var hint = $('#textbookHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: list.length - s });
    var count = $('#textbookCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
  }

  /* ═══════════════ CORE PATTERNS (300) ═══════════════ */
  function formulaHtml(f) {
    return esc(f).replace(/\[([^\]]+)\]/g, '<span class="slot">[$1]</span>');
  }
  function patFiltered() {
    var items = patternsData().items;
    var q = norm(state.patQuery);
    return items.filter(function (it) {
      if (state.patLevel !== 'all' && it.level !== state.patLevel) return false;
      if (!q) return true;
      var lv = patLevel(it.level);
      var parts = [it.formula, locText(it.slot), locText(it.nuance), lv ? pickL(lv, 'name') : ''];
      (it.ex || []).forEach(function (e) { parts.push(e.h, e.n); });
      return norm(parts.join(' ')).indexOf(q) !== -1;
    });
  }
  function renderPatPills() {
    var box = $('#patPills');
    if (!box) return;
    var items = patternsData().items;
    var html = '<button class="pill' + (state.patLevel === 'all' ? ' is-active' : '') + '" type="button" data-pat-level="all">' + esc(fmt('patPillAll', { n: items.length })) + '</button>';
    patternsData().levels.forEach(function (lv) {
      var n = items.filter(function (it) { return it.level === lv.id; }).length;
      html += '<button class="pill' + (state.patLevel === lv.id ? ' is-active' : '') + '" type="button" data-pat-level="' + esc(lv.id) + '">' + esc(lv.icon) + ' ' + esc(pickL(lv, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderPatBanner() {
    var el = $('#patBanner');
    if (!el) return;
    if (state.patLevel === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🧩</span><div class="cat-txt"><b>' + esc(t('patTitle')) + '</b><small>' + esc(t('patAllDesc')) + '</small></div>';
      return;
    }
    var lv = patLevel(state.patLevel);
    if (!lv) { el.hidden = true; return; }
    var rows = patternsData().items.filter(function (it) { return it.level === lv.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(lv.tint || 'sand') + '">' + esc(lv.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pickL(lv, 'name')) + '</b><small>' + esc(lv.desc_en || '') + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function patExHtml(ex, idx, pid) {
    return '<div class="pat-ex">' +
      '<div class="pat-ex-h notranslate" lang="pt-BR" translate="no">' + esc(ex.h) + '</div>' +
      '<div class="pat-ex-t"><span class="notranslate" lang="pt-BR" translate="no">' + esc(ex.n) + '</span></div>' +
      '<div class="pat-ex-acts">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(ex.h) + '" data-lang="pt-BR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(ex.h) + '" data-lang="pt-BR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(ex.h) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('p:' + pid + ':' + idx) +
      '</div>' +
    '</div>';
  }
  function patCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var lv = patLevel(it.level);
    var num = it.id.split('-').pop();
    return '<article class="card pat-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="pat-top">' +
        '<span class="chip pat-lv">' + esc(lv ? lv.icon + ' ' + pickL(lv, 'name') : it.level) + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="pat-formula notranslate" lang="pt-BR" translate="no">' + formulaHtml(it.formula) + '</div>' +
      '<div class="pat-slot"><span class="pat-slot-lbl">' + esc(t('patSlotTag')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(locText(it.slot)) + '</p></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('patNuanceTag')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(locText(it.nuance)) + '</p></div>' +
      '<div class="pat-exs">' + (it.ex || []).map(function (e, i) { return patExHtml(e, i, it.id); }).join('') + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="patterns">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderPatterns() {
    if (!$('#patList')) return;
    renderPatPills();
    renderPatBanner();
    var list = patFiltered();
    var all = patternsData().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#patCount');
    if (count) count.textContent = list.length === 1 ? t('patCountOne') : fmt('patCount', { n: list.length });
    var hint = $('#patHint');
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    var inp = $('#patSearch');
    if (inp && inp.value !== state.patQuery) inp.value = state.patQuery;
    var clr = $('#patSearchClear');
    if (clr) clr.hidden = !state.patQuery;
    var show = list.slice(0, state.patPage * PAT_PAGE);
    $('#patList').innerHTML = show.map(patCard).join('');
    var pm = $('#patMore');
    if (pm) {
      var left = list.length - show.length;
      if (left > 0) { pm.hidden = false; pm.textContent = fmt('survMore', { n: left }); }
      else pm.hidden = true;
    }
    var empty = $('#patEmpty');
    if (empty) { empty.hidden = list.length > 0; empty.textContent = t('patEmptySearch'); }
  }

  /* ═══════════════ v2.0 — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal vs Natural 200 · 🔗 Glue Words 100 ═══════════════ */
  function packBadge(it) {
    return it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>';
  }
  function packMore(list, show, btn, page) {
    if (!btn) return;
    var left = list.length - show.length;
    if (left > 0) { btn.hidden = false; btn.textContent = fmt('survMore', { n: left }); }
    else btn.hidden = true;
  }
  /* ── 💼 Business Portuguese ── */
  function bizFiltered() {
    var items = businessData().items;
    if (state.bzCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.bzCat; });
  }
  function renderBizPills() {
    var box = $('#bizPills'); if (!box) return;
    var items = businessData().items;
    var html = '<button class="pill' + (state.bzCat === 'all' ? ' is-active' : '') + '" type="button" data-bz-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    businessData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.bzCat === c.id ? ' is-active' : '') + '" type="button" data-bz-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderBizBanner() {
    var el = $('#bizBanner'); if (!el) return;
    if (state.bzCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">💼</span><div class="cat-txt"><b>' + esc(t('bizTitle')) + '</b><small>' + esc(t('bizSub')) + '</small></div>';
      return;
    }
    var c = bizCat(state.bzCat);
    if (!c) { el.hidden = true; return; }
    var n = businessData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sky') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function bizCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = bizCat(it.cat);
    return '<article class="card bz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip bz-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip bz-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="bz-en notranslate" lang="pt-BR" translate="no">' + esc(it.en) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('bizTipTag')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="pt-BR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="pt-BR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('bz:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="business">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderBusiness() {
    if (!$('#bizList')) return;
    renderBizPills(); renderBizBanner();
    var list = bizFiltered(), all = businessData().items;
    var c = $('#bizCount'); if (c) c.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var h = $('#bizHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.bzPage * BZ_PAGE);
    $('#bizList').innerHTML = show.map(bizCard).join('');
    packMore(list, show, $('#bizMore'));
    var e = $('#bizEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 😂 Humor & Hidden Meaning ── */
  function humFiltered() {
    var items = humorData().items;
    if (state.hmCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.hmCat; });
  }
  function renderHumPills() {
    var box = $('#humPills'); if (!box) return;
    var items = humorData().items;
    var html = '<button class="pill' + (state.hmCat === 'all' ? ' is-active' : '') + '" type="button" data-hm-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    humorData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.hmCat === c.id ? ' is-active' : '') + '" type="button" data-hm-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderHumBanner() {
    var el = $('#humBanner'); if (!el) return;
    if (state.hmCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-violet">😂</span><div class="cat-txt"><b>' + esc(t('humTitle')) + '</b><small>' + esc(t('humSub')) + '</small></div>';
      return;
    }
    var c = humCat(state.hmCat);
    if (!c) { el.hidden = true; return; }
    var n = humorData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'violet') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function humCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = humCat(it.cat);
    return '<article class="card hm-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip hm-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip hm-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="hm-said-row">' +
        '<div class="hm-said notranslate" lang="pt-BR" translate="no">' + esc(it.en) + '</div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.en) + '" data-lang="pt-BR" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="hm-rows">' +
        '<div class="hm-row hm-literal"><span class="hm-lbl">' + esc(t('humLiteral')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(it.literal) + '</p></div>' +
        '<div class="hm-row hm-real"><span class="hm-lbl">' + esc(t('humReal')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(it.real) + '</p></div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('humNunchi')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(it.nunchi) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="pt-BR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="pt-BR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('hm:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="humor">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderHumor() {
    if (!$('#humList')) return;
    renderHumPills(); renderHumBanner();
    var list = humFiltered(), all = humorData().items;
    var c = $('#humCount'); if (c) c.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var h = $('#humHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.hmPage * HM_PAGE);
    $('#humList').innerHTML = show.map(humCard).join('');
    packMore(list, show, $('#humMore'));
    var e = $('#humEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 🔄 Literal vs Natural ── */
  function litFiltered() {
    var items = literalData().items;
    if (state.ltCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.ltCat; });
  }
  function renderLitPills() {
    var box = $('#litPills'); if (!box) return;
    var items = literalData().items;
    var html = '<button class="pill' + (state.ltCat === 'all' ? ' is-active' : '') + '" type="button" data-lt-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    literalData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.ltCat === c.id ? ' is-active' : '') + '" type="button" data-lt-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderLitBanner() {
    var el = $('#litBanner'); if (!el) return;
    if (state.ltCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-sky">🔄</span><div class="cat-txt"><b>' + esc(t('litTitle')) + '</b><small>' + esc(t('litSub')) + '</small></div>';
      return;
    }
    var c = litCat(state.ltCat);
    if (!c) { el.hidden = true; return; }
    var n = literalData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sky') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function litCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = litCat(it.cat);
    return '<article class="card lt-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip lt-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip lt-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="lt-row lt-wrong"><span class="lt-lbl">❌ ' + esc(t('litWrong')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(it.wrong) + '</p></div>' +
      '<div class="lt-row lt-right"><span class="lt-lbl">✅ ' + esc(t('litRight')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(it.right) + '</p>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.right) + '" data-lang="pt-BR" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('litWhy')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(it.why) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.right) + '" data-lang="pt-BR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.right) + '" data-lang="pt-BR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.right) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('lt:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="literal">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderLiteral() {
    if (!$('#litList')) return;
    renderLitPills(); renderLitBanner();
    var list = litFiltered(), all = literalData().items;
    var c = $('#litCount'); if (c) c.textContent = list.length === 1 ? t('litCountOne') : fmt('litCount', { n: list.length });
    var h = $('#litHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.ltPage * LT_PAGE);
    $('#litList').innerHTML = show.map(litCard).join('');
    packMore(list, show, $('#litMore'));
    var e = $('#litEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 🔗 Glue Words 100 ── */
  function connFiltered() {
    var items = connectorsData().items;
    if (state.gwCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.gwCat; });
  }
  function renderConnPills() {
    var box = $('#connPills'); if (!box) return;
    var items = connectorsData().items;
    var html = '<button class="pill' + (state.gwCat === 'all' ? ' is-active' : '') + '" type="button" data-gw-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    connectorsData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.gwCat === c.id ? ' is-active' : '') + '" type="button" data-gw-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderConnGuide() {
    var el = $('#connGuide'); if (!el) return;
    var cats = connectorsData().categories;
    if (!cats.length) { el.hidden = true; return; }
    el.hidden = false;
    var html = '<div class="conn-guide-head"><b>' + esc(t('connGuideTitle')) + '</b><small>' + esc(t('connGuideBody')) + '</small></div><ul class="conn-guide-list">';
    cats.forEach(function (c) {
      html += '<li><span class="conn-guide-ico">' + esc(c.icon) + '</span><span class="conn-guide-txt"><b>' + esc(pickL(c, 'name')) + '</b><small class="notranslate" lang="pt-BR" translate="no">' + esc(c.guide_en || '') + '</small></span></li>';
    });
    el.innerHTML = html + '</ul>';
  }
  function renderConnBanner() {
    var el = $('#connBanner'); if (!el) return;
    if (state.gwCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🔗</span><div class="cat-txt"><b>' + esc(t('connTitle')) + '</b><small>' + esc(t('connSub')) + '</small></div>';
      return;
    }
    var c = connCat(state.gwCat);
    if (!c) { el.hidden = true; return; }
    var n = connectorsData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small class="notranslate" lang="pt-BR" translate="no">' + esc(c.guide_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function connCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = connCat(it.cat);
    var isKo = state.lang === 'ko';
    return '<article class="card gw-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip gw-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip gw-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="gw-word-row">' +
        '<div class="gw-word notranslate" lang="pt-BR" translate="no">' + esc(it.en) + '</div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.en) + '" data-lang="pt-BR" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="gw-easy"><span class="gw-lbl">' + esc(t('connEasy')) + '</span><p' + (isKo ? '' : ' class="notranslate" lang="pt-BR" translate="no"') + '>' + esc(connEasyText(it)) + '</p></div>' +
      '<div class="gw-ex"><span class="gw-lbl">' + esc(t('connExample')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(it.ex) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.ex) + '" data-lang="pt-BR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.ex) + '" data-lang="pt-BR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('gw:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="connectors">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderConnectors() {
    if (!$('#connList')) return;
    renderConnGuide(); renderConnPills(); renderConnBanner();
    var list = connFiltered(), all = connectorsData().items;
    var c = $('#connCount'); if (c) c.textContent = list.length === 1 ? t('gwCountOne') : fmt('gwCount', { n: list.length });
    var h = $('#connHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.gwPage * GW_PAGE);
    $('#connList').innerHTML = show.map(connCard).join('');
    packMore(list, show, $('#connMore'));
    var e = $('#connEmpty'); if (e) e.hidden = list.length > 0;
  }

  /* ═══════════════ VOCAB (500) ═══════════════ */
  function loadVocSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vocSaved) || '[]') || []; } catch (e) {}
    state.vocSaved = {};
    arr.forEach(function (id) { state.vocSaved[id] = true; });
  }
  function saveVocSaved() {
    var arr = [];
    for (var k in state.vocSaved) if (state.vocSaved[k]) arr.push(k);
    store.set(LS.vocSaved, JSON.stringify(arr));
  }
  function vocSavedCount() { var n = 0; for (var k in state.vocSaved) if (state.vocSaved[k]) n++; return n; }
  function loadVbSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vibeSaved) || '[]') || []; } catch (e) {}
    state.vbSaved = {};
    arr.forEach(function (id) { state.vbSaved[id] = true; });
  }
  function saveVbSaved() {
    var arr = [];
    for (var k in state.vbSaved) if (state.vbSaved[k]) arr.push(k);
    store.set(LS.vibeSaved, JSON.stringify(arr));
  }
  function vbSavedCount() { var n = 0; for (var k in state.vbSaved) if (state.vbSaved[k]) n++; return n; }

  function vocMeaning(it) { return pickL(it, 'm'); }
  function vocFiltered() {
    var items = vocabData().items, q = norm(state.vocQuery);
    return items.filter(function (it) {
      if (state.vocCat === 'saved') { if (!state.vocSaved[it.id]) return false; }
      else if (state.vocCat !== 'all' && it.cat !== state.vocCat) return false;
      if (!q) return true;
      var c = vocCat(it.cat);
      var hay = [it.w, it.say, it.tip, it.ex, vocMeaning(it), c ? pickL(c, 'name') : ''].join(' ');
      return norm(hay).indexOf(q) !== -1;
    });
  }
  function renderVocPills() {
    var box = $('#vocPills');
    if (!box) return;
    var items = vocabData().items;
    var html = '<button class="pill' + (state.vocCat === 'all' ? ' is-active' : '') + '" type="button" data-voc-cat="all">' + esc(fmt('vocAll', { n: items.length })) + '</button>';
    vocabData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vocCat === c.id ? ' is-active' : '') + '" type="button" data-voc-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vocCat === 'saved' ? ' is-active' : '') + '" type="button" data-voc-cat="saved">' + esc(fmt('vocSaved', { n: vocSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVocBanner() {
    var el = $('#vocBanner');
    if (!el) return;
    if (state.vocCat === 'all' || state.vocCat === 'saved') {
      var txt = state.vocCat === 'all' ? t('vocSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vocCat === 'all' ? '📚' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vocCat === 'all' ? t('vocTitle') : t('vocSaved').replace('{n}', vocSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vocCat(state.vocCat);
    if (!c) { el.hidden = true; return; }
    var rows = vocabData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vocCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vocCat(it.cat);
    var on = !!state.vocSaved[it.id];
    return '<article class="card voc-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-voc-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big notranslate" lang="pt-BR" translate="no">' + esc(it.w) + ' <span class="voc-pos">' + esc(it.pos) + '</span></div>' +
          '<div class="phonetic notranslate" translate="no">' + esc(it.say) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.w) + '" data-lang="pt-BR" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="meaning notranslate" translate="no">' + esc(vocMeaning(it)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="voc-ex">' +
        '<div class="voc-ex-lbl">' + esc(t('vocExLabel')) + '</div>' +
        '<div class="pat-ex-h notranslate" lang="pt-BR" translate="no">' + esc(it.ex) + '</div>' +
        '<div class="actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(it.ex) + '" data-lang="pt-BR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.ex) + '" data-lang="pt-BR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
          '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="actions">' + srsBtnHTML('v:' + it.id) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vocab">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderVocab() {
    if (!$('#vocList')) return;
    if (!vocabReady()) loadVocabChunks(function () { if (state.tab === 'vocab') renderVocab(); });
    renderVocPills();
    renderVocBanner();
    if (!vocabReady()) {
      var lbox = $('#vocList'), lcount = $('#vocCount'), lhint = $('#vocHint'), lmore = $('#vocMore'), lempty = $('#vocEmpty');
      lbox.innerHTML = '<p class="empty voc-loading">' + esc(t('vocLoading')) + '</p>';
      if (lmore) lmore.hidden = true;
      if (lempty) lempty.hidden = true;
      if (lcount) lcount.textContent = t('vocLoading');
      if (lhint) lhint.textContent = '';
      return;
    }
    var list = vocFiltered();
    var box = $('#vocList'), empty = $('#vocEmpty'), more = $('#vocMore'), count = $('#vocCount'), hint = $('#vocHint');
    var all = vocabData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vocCountOne') : fmt('vocCount', { n: list.length });
    var clr = $('#vocSearchClear');
    if (state.vocQuery.trim()) {
      var inp = $('#vocSearch');
      if (inp && inp.value !== state.vocQuery) inp.value = state.vocQuery;
      if (clr) clr.hidden = false;
    } else if (clr && document.activeElement !== $('#vocSearch')) { clr.hidden = true; }
    var show = list.slice(0, state.vocPage * VOC_PAGE);
    box.innerHTML = show.map(vocCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.vocCat === 'saved' && !state.vocQuery.trim() ? t('vocEmptySaved') : state.vocQuery.trim() ? t('vocEmptySearch') : t('vocEmptyCat');
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ VIBE SLIDER (100) + RIZZ (200) ═══════════════ */
  function vbFiltered() {
    var items = vibeData().items;
    if (state.vibeCat === 'all') return items;
    if (state.vibeCat === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.cat === state.vibeCat; });
  }
  function renderVibe() {
    if (!$('#panel-vibe')) return;
    var isRizz = state.vibeMode === 'rizz';
    $$('#vibeSeg .seg-btn').forEach(function (b) {
      var on = b.getAttribute('data-vibe-mode') === state.vibeMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var titleEl = $('#vibeTitleEl'), subEl = $('#vibeSubEl');
    if (titleEl) titleEl.textContent = isRizz ? t('rizzTitle') : t('vibeTitle');
    if (subEl) subEl.textContent = isRizz ? t('rizzSub') : t('vibeSub');
    var sw = $('#vibeSliderWrap'), rw = $('#rizzWrap');
    if (sw) sw.hidden = isRizz;
    if (rw) rw.hidden = !isRizz;
    if (isRizz) renderRizz(); else renderVibeSlider();
  }
  function renderVibePills() {
    var box = $('#vibePills');
    if (!box) return;
    var items = vibeData().items;
    var html = '<button class="pill' + (state.vibeCat === 'all' ? ' is-active' : '') + '" type="button" data-vb-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    vibeData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vibeCat === c.id ? ' is-active' : '') + '" type="button" data-vb-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vibeCat === 'saved' ? ' is-active' : '') + '" type="button" data-vb-cat="saved">' + esc(fmt('survSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVibeBanner() {
    var el = $('#vibeBanner');
    if (!el) return;
    if (state.vibeCat === 'all' || state.vibeCat === 'saved') {
      var txt = state.vibeCat === 'all' ? t('vibeSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vibeCat === 'all' ? '🌡️' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vibeCat === 'all' ? t('vibeTitle') : t('survSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vibeCat(state.vibeCat);
    if (!c) { el.hidden = true; return; }
    var rows = vibeData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(t('vibeSub')) + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vbLvKey(lv) { return lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvFormal'; }
  function vbStage(it, lv) {
    var L = it.levels[lv] || it.levels[1];
    return '<div class="vb-lv-tag">' + esc(t(vbLvKey(lv))) + '</div>' +
      '<div class="vb-jp notranslate" lang="pt-BR" translate="no">' + esc(L.t) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('vibeTag')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(L.note) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(L.t) + '" data-lang="pt-BR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(L.t) + '" data-lang="pt-BR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(L.t) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
      '</div>';
  }
  function vibeCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vibeCat(it.cat);
    var lv = state.vibeSel[it.id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    var stops = [0, 1, 2].map(function (i) {
      var onLv = i === lv;
      return '<button class="vb-stop vb-s' + i + (onLv ? ' is-active' : '') + '" type="button" data-vb-set="' + esc(it.id) + '" data-vb-lv="' + i + '" aria-pressed="' + onLv + '">' +
        '<span class="vbs-name">' + esc(t(vbLvKey(i))) + '</span>' +
        '<span class="vbs-sub">' + esc(t(i === 0 ? 'vibeLvCasualSub' : i === 1 ? 'vibeLvPoliteSub' : 'vibeLvFormalSub')) + '</span></button>';
    }).join('');
    return '<article class="card vb-card vb-lv' + lv + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="vb-scene notranslate" lang="pt-BR" translate="no">' + esc(it.scene) + '</div>' +
      '<div class="vb-slider-row"><input class="vb-range" type="range" min="0" max="2" step="1" value="' + lv + '" data-vb-range="' + esc(it.id) + '" aria-label="' + esc(t('vibeSliderAria')) + '" aria-valuetext="' + esc(t(vbLvKey(lv))) + '"></div>' +
      '<div class="vb-stops">' + stops + '</div>' +
      '<div class="vb-stage">' + vbStage(it, lv) + '</div>' +
      '<div class="actions">' + srsBtnHTML('vb:' + it.id) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vibe">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function updateVibeCard(id) {
    var card = document.querySelector('.vb-card[data-id="' + id + '"]');
    if (!card) return;
    var it = vbById(id);
    if (!it) return;
    var lv = state.vibeSel[id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    card.classList.remove('vb-lv0', 'vb-lv1', 'vb-lv2');
    card.classList.add('vb-lv' + lv);
    $$('.vb-stop', card).forEach(function (b) {
      var on = parseInt(b.getAttribute('data-vb-lv'), 10) === lv;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var rng = $('.vb-range', card);
    if (rng) { rng.value = lv; rng.setAttribute('aria-valuetext', t(vbLvKey(lv))); }
    var stage = $('.vb-stage', card);
    if (stage) stage.innerHTML = vbStage(it, lv);
  }
  function renderVibeSlider() {
    if (!$('#vibeList')) return;
    renderVibePills();
    renderVibeBanner();
    var list = vbFiltered();
    var box = $('#vibeList'), empty = $('#vibeEmpty'), more = $('#vibeMore'), count = $('#vibeCount'), hint = $('#vibeHint');
    var all = vibeData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vibeCountOne') : fmt('vibeCount', { n: list.length });
    var show = list.slice(0, state.vibePage * VB_PAGE);
    box.innerHTML = show.map(vibeCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.vibeCat === 'saved' ? t('survEmptySaved') : t('vibeEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }
  function rizzFiltered() {
    var items = rizzData().items;
    if (state.rizzGroup === 'all') return items;
    if (state.rizzGroup === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.group === state.rizzGroup; });
  }
  function renderRizzPills() {
    var box = $('#rizzPills');
    if (!box) return;
    var items = rizzData().items;
    var html = '<button class="pill' + (state.rizzGroup === 'all' ? ' is-active' : '') + '" type="button" data-rizz-group="all">' + esc(fmt('rizzAll', { n: items.length })) + '</button>';
    rizzData().groups.forEach(function (g) {
      var n = items.filter(function (it) { return it.group === g.id; }).length;
      html += '<button class="pill' + (state.rizzGroup === g.id ? ' is-active' : '') + '" type="button" data-rizz-group="' + esc(g.id) + '">' + esc(g.icon + ' ' + pickL(g, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.rizzGroup === 'saved' ? ' is-active' : '') + '" type="button" data-rizz-group="saved">' + esc(fmt('rizzSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderRizzBanner() {
    var el = $('#rizzBanner');
    if (!el) return;
    if (state.rizzGroup === 'all' || state.rizzGroup === 'saved') {
      var txt = state.rizzGroup === 'all' ? t('rizzSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-pink">' + (state.rizzGroup === 'all' ? '💘' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.rizzGroup === 'all' ? t('rizzTitle') : t('rizzSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var g = rizzGroup(state.rizzGroup);
    if (!g) { el.hidden = true; return; }
    var rows = rizzData().items.filter(function (it) { return it.group === g.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(g.tint || 'pink') + '">' + esc(g.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(g, 'name')) + '</b><small>' + esc(g.desc_en || '') + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function rizzCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var g = rizzGroup(it.group);
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    return '<article class="card rz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip rz-group-chip">' + esc(g ? g.icon + ' ' + pickL(g, 'name') : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big rz-jp notranslate" lang="pt-BR" translate="no">' + esc(it.line) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.line) + '" data-lang="pt-BR" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('rizzTip')) + '</span><p class="notranslate" lang="pt-BR" translate="no">' + esc(it.use) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.line) + '" data-lang="pt-BR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.line) + '" data-lang="pt-BR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.line) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('rz:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="rizz">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderRizz() {
    if (!$('#rizzList')) return;
    renderRizzPills();
    renderRizzBanner();
    var list = rizzFiltered();
    var box = $('#rizzList'), empty = $('#rizzEmpty'), more = $('#rizzMore'), count = $('#rizzCount'), hint = $('#rizzHint');
    var all = rizzData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('rizzCountOne') : fmt('rizzCount', { n: list.length });
    var show = list.slice(0, state.rizzPage * RZ_PAGE);
    box.innerHTML = show.map(rizzCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.rizzGroup === 'saved' ? t('survEmptySaved') : t('rizzEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═════════════ 🔥 Daily 3-Min Quest + Flame Calendar · 🔁 Review Notebook (SRS 1·3·7·14) · 🌡️ Vibe Lab Quiz — 100% original MalPop UI ═════════════
     · Quest: localStorage malpop_pt_quest_v2 {date, listen, save, quiz, done[], streak, best, calendar:{YYYY-MM-DD:1|2}, freezes, freezeWeek}
       Missions: listen 3× · bookmark/review 1 · finish 1 quiz. Missing ONE day is bridged automatically by the weekly
       "flame freeze" (1 per week, refilled every Monday); otherwise the streak simply starts again — no punishment, no energy.
     · Review Notebook: localStorage malpop_pt_srs_v1 {items:{id:{box,due,wrong,right,seen,ko,rom,meaning,src}}, day:{date,count}}
       Spacing 1 → 3 → 7 → 14 days. Correct → next stage; wrong → back to 1 day. Free 10 reviews a day, unlimited with Pro.
     · Vibe Lab Quiz: 🌡️ active quiz built from the 100 Vibe sets (data-vibe.js).
       5 questions a day → 3 choices (temperature or sentence) → wrong answer explains why, 1.0x / 0.8x listen,
       3-temperature comparison, ⭐ save this set, and the missed sentence lands in the Review Notebook.
       Pro unlocks unlimited rounds across all 50 situations. */
  var LS_QUEST = LS.quest;
  var LS_SRS = LS.srs;
  var LS_TQ = LS.tq;
  var SRS_DAYS = [1, 3, 7, 14];
  var SRS_FREE_PER_DAY = 10;
  var TQ_DAILY = 5;
  var TONE_LEVELS = ['casual', 'polite', 'formal'];
  var TONE_ICONS = ['😎', '🙂', '🎩'];
  var TONE_KO = ['casual', 'polite', 'formal'];
  var questState = null;
  var srsState = null;
  var srsSession = null;
  var tqState = null;

  /* ── date helpers (local calendar days, YYYY-MM-DD) ── */
  function ymdShift(s, n) {
    var p = String(s).split('-');
    var d = new Date(+p[0], (+p[1]) - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return dayStr(d);
  }
  function weekStartStr(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); /* Monday = 0 */
    return dayStr(x);
  }

  /* ───────── 🔥 Daily 3-Min Quest + Flame Calendar ───────── */
  function readQuest() {
    var q = null;
    try { q = JSON.parse(store.get(LS_QUEST) || 'null'); } catch (e) { q = null; }
    if (!q || typeof q !== 'object') q = {};
    q.date = typeof q.date === 'string' ? q.date : todayStr();
    q.listen = Math.max(0, Number(q.listen) || 0);
    q.save = Number(q.save) ? 1 : 0;
    q.quiz = Number(q.quiz) ? 1 : 0;
    q.calendar = (q.calendar && typeof q.calendar === 'object') ? q.calendar : {};
    q.freezes = (q.freezes === 0) ? 0 : 1;
    q.freezeWeek = typeof q.freezeWeek === 'string' ? q.freezeWeek : '';
    q.streak = Math.max(0, Number(q.streak) || 0);
    q.best = Math.max(0, Number(q.best) || 0);
    return q;
  }
  function questDoneList(q) {
    var a = [];
    if (q.listen >= 3) a.push('listen');
    if (q.save >= 1) a.push('save');
    if (q.quiz >= 1) a.push('quiz');
    return a;
  }
  function questCalcStreak(cal, today) {
    var count = 0, cur = today, guard = 0;
    if (cal[today] !== 1) cur = ymdShift(today, -1); /* today not finished yet → count the chain ending yesterday */
    while (guard++ < 400) {
      var v = cal[cur];
      if (v === 1) count += 1;
      else if (v === 2) { /* frozen day — bridges the chain without adding a day */ }
      else break;
      cur = ymdShift(cur, -1);
    }
    return count;
  }
  function questSettle(q) {
    var now = new Date(), today = todayStr(), wk = weekStartStr(now);
    if (q.freezeWeek !== wk) { q.freezes = 1; q.freezeWeek = wk; } /* weekly automatic refill (every Monday) */
    if (q.date !== today) { q.date = today; q.listen = 0; q.save = 0; q.quiz = 0; }
    /* one missed day (yesterday) is protected automatically when a freeze is available and a streak is alive */
    var yest = ymdShift(today, -1);
    if (q.calendar[today] !== 1 && q.calendar[yest] !== 1 && q.calendar[yest] !== 2) {
      var before = q.calendar[ymdShift(today, -2)];
      if ((before === 1 || before === 2) && q.freezes > 0) { q.calendar[yest] = 2; q.freezes = 0; }
    }
    q.streak = questCalcStreak(q.calendar, today);
    q.best = Math.max(q.best || 0, q.streak);
    return q;
  }
  function questLoad() { questState = questSettle(readQuest()); return questState; }
  function questPersist() { store.set(LS_QUEST, JSON.stringify(questState)); }
  function questStep(kind) {
    if (kind !== 'listen' && kind !== 'save' && kind !== 'quiz') return;
    var q = questLoad();
    var changed = false;
    if (kind === 'listen') { if (q.listen < 3) { q.listen += 1; changed = true; } }
    else if (kind === 'save') { if (q.save < 1) { q.save = 1; changed = true; } }
    else if (kind === 'quiz') { if (q.quiz < 1) { q.quiz = 1; changed = true; } }
    if (!changed) return;
    var today = todayStr();
    var justDone = false;
    if (questDoneList(q).length >= 3 && q.calendar[today] !== 1) {
      q.calendar[today] = 1;
      q.streak = questCalcStreak(q.calendar, today);
      q.best = Math.max(q.best || 0, q.streak);
      justDone = true;
    } else if (q.calendar[today] !== 1) {
      q.streak = questCalcStreak(q.calendar, today);
    }
    questState = q;
    questPersist();
    renderQuest();
    updateStreakBadge();
    if (justDone) { showToast(t('questDoneMsg')); launchConfetti(); }
  }
  function questStepHTML(ico, label, num, ok, goTab) {
    /* NBSP-bind the trailing "word + number" unit so it never splits mid-unit ("복습 1회" → never "복습 1" / "회") */
    var kept = String(label).replace(/ (\S+)$/, '\u00a0$1');
    return '<button class="quest-step' + (ok ? ' is-done' : '') + '" type="button" data-quest-go="' + esc(goTab) + '" aria-pressed="' + (ok ? 'true' : 'false') + '">' +
      '<span class="qs-ico" aria-hidden="true">' + (ok ? '✅' : ico) + '</span>' +
      '<span class="qs-txt">' + esc(kept) + '</span>' +
      '<span class="qs-num">' + esc(num) + '</span>' +
    '</button>';
  }
  function renderQuest() {
    var box = $('#questBar');
    if (!box) return;
    var q = questLoad();
    questPersist();
    box.setAttribute('aria-label', t('questAria'));
    var done = questDoneList(q).length;
    var complete = done >= 3;
    var pct = Math.round((done / 3) * 100);
    var today = todayStr();
    var streakTxt = q.streak > 0 ? fmt(t('questStreak'), { n: q.streak }) : t('questStreakZero');
    var dueN = srsDueList().length;
    var dueTxt = dueN > 0 ? fmt(t('questSrsDue'), { n: dueN }) : t('questNoDue');
    var week = t('questDays').split(',');
    var mon = weekStartStr(new Date());
    var daysHTML = '';
    for (var i = 0; i < 7; i++) {
      var ds = ymdShift(mon, i);
      var v = q.calendar[ds];
      var isToday = ds === today;
      var future = ds > today;
      var cls = 'quest-day' + (isToday ? ' is-today' : '') + (v === 1 ? ' is-done' : '') + (v === 2 ? ' is-frozen' : '') + (future ? ' is-future' : '');
      var ico = v === 1 ? '🔥' : v === 2 ? '🧊' : isToday ? '✨' : '·';
      daysHTML += '<div class="' + cls + '" data-date="' + ds + '">' +
        '<span class="qd-w">' + esc(week[i] || '') + '</span>' +
        '<span class="qd-n">' + esc(String(Number(ds.slice(8)))) + '</span>' +
        '<span class="qd-ico" aria-hidden="true">' + ico + '</span>' +
      '</div>';
    }
    box.classList.toggle('is-complete', complete);
    box.innerHTML =
      '<div class="quest-top">' +
        '<span class="quest-title">' + esc(t('questTitle')) + '</span>' +
        '<span class="quest-badges">' +
          '<span class="quest-streak" id="questStreak">' + esc(streakTxt) + '</span>' +
          '<span class="quest-freeze" id="questFreeze" title="' + esc(t('questFreezeTitle')) + '" aria-label="' + esc(t('questFreezeTitle')) + '">🧊 ' + q.freezes + '</span>' +
          '<span class="quest-prog' + (complete ? ' is-done' : '') + '" id="questProgress">' + esc(fmt(t('questProgress'), { n: done })) + '</span>' +
        '</span>' +
      '</div>' +
      '<div class="quest-bar" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="' + done + '" aria-label="' + esc(t('questTitle')) + '"><span style="width:' + pct + '%"></span></div>' +
      '<div class="quest-steps">' +
        questStepHTML('🔊', t('questListen'), Math.min(q.listen, 3) + '/3', q.listen >= 3, 'pron') +
        questStepHTML('🔖', t('questSave'), q.save >= 1 ? '1/1' : '0/1', q.save >= 1, 'vocab') +
        questStepHTML('🎮', t('questQuiz'), q.quiz >= 1 ? '1/1' : '0/1', q.quiz >= 1, 'quiz') +
      '</div>' +
      '<div class="quest-actions">' +
        '<button class="quest-act quest-act-tone" type="button" data-open-vibelab="1">' + esc(t('questToneBtn')) + '</button>' +
        '<button class="quest-act quest-act-srs" type="button" data-open-srs="1">' + esc(t('questSrsBtn')) +
          '<span class="quest-srs-badge' + (dueN ? ' is-on' : '') + '" id="questSrsBadge">' + esc(dueTxt) + '</span></button>' +
      '</div>' +
      '<div class="quest-week" id="questWeek" role="group" aria-label="' + esc(t('questWeekAria')) + '">' + daysHTML + '</div>' +
      (complete ? '<p class="quest-done" id="questDoneMsg">🎉 ' + esc(t('questDoneMsg').replace(/^🎉\s*/, '')) + '</p>' : '');
  }

  /* ───────── 🔁 Review Notebook — spaced repetition (1 · 3 · 7 · 14 days) ───────── */
  function readSrs() {
    var raw = null;
    try { raw = JSON.parse(store.get(LS_SRS) || 'null'); } catch (e) { raw = null; }
    var out = { items: {}, day: { date: todayStr(), count: 0 } };
    if (raw && raw.items && typeof raw.items === 'object') out.items = raw.items;
    if (raw && raw.day && raw.day.date === todayStr()) out.day = { date: raw.day.date, count: Math.max(0, Number(raw.day.count) || 0) };
    return out;
  }
  function srsLoad() { srsState = readSrs(); return srsState; }
  function srsPersist() { store.set(LS_SRS, JSON.stringify(srsState)); }
  function srsHas(id) {
    if (!srsState) srsLoad();
    return !!(srsState.items && srsState.items[id]);
  }
  function srsDueList() {
    if (!srsState) srsLoad();
    var today = todayStr();
    var out = [];
    Object.keys(srsState.items).forEach(function (id) {
      var it = srsState.items[id];
      if (it && it.due && it.due <= today) {
        var o = {};
        for (var k in it) o[k] = it[k];
        o.id = id;
        out.push(o);
      }
    });
    out.sort(function (a, b) {
      if (a.due !== b.due) return a.due < b.due ? -1 : 1;
      return (Number(a.added) || 0) - (Number(b.added) || 0);
    });
    return out;
  }
  function srsSrcLabel(src) {
    var map = { pron: 'srcPron', vocab: 'srcVocab', survival: 'srcSurvival', patterns: 'srcPatterns', vibe: 'srcVibe', rizz: 'srcRizz', regional: 'srcRegional', textbook: 'srcTextbook', quiz: 'srcQuiz', business: 'srcBusiness', humor: 'srcHumor', literal: 'srcLiteral', connectors: 'srcConnectors' };
    return t(map[src] || 'srcQuiz');
  }
  /* resolve a card / example / vibe set into a Review Notebook snapshot ({id, ko: front, rom, meaning, src}) */
  function srsSnapshot(key) {
    var p = String(key || '').split(':');
    var kind = p[0];
    if (kind === 's') {
      var sit = null; survival().items.forEach(function (x) { if (x.id === p[1]) sit = x; });
      if (!sit) return null;
      return { id: key, ko: sit.en, rom: '', meaning: sit.tip, src: 'survival' };
    }
    if (kind === 'p') {
      var pit = patById(p[1]);
      var pex = pit && pit.ex ? (pit.ex[Number(p[2]) || 0] || pit.ex[0]) : null;
      if (!pex) return null;
      return { id: key, ko: pex.h, rom: '', meaning: pex.n, src: 'patterns' };
    }
    if (kind === 'v') {
      var vit = vocById(p[1]);
      if (!vit) return null;
      return { id: key, ko: vit.w, rom: vit.say, meaning: vocMeaning(vit), src: 'vocab' };
    }
    if (kind === 'vb') {
      var vbit = vbById(p[1]);
      if (!vbit) return null;
      var lv = vbit.levels[1] || vbit.levels[0];
      return { id: key, ko: lv.t, rom: '', meaning: lv.note, src: 'vibe' };
    }
    if (kind === 'rg') {
      var rit = null; regionalData().items.forEach(function (x) { if (x.id === p[1]) rit = x; });
      if (!rit) return null;
      return { id: key, ko: rit.other, rom: '', meaning: rit.us + ' — ' + rit.note, src: 'regional' };
    }
    if (kind === 'tb') {
      var tit = null; textbookData().items.forEach(function (x) { if (x.id === p[1]) tit = x; });
      if (!tit) return null;
      return { id: key, ko: tit.real, rom: '', meaning: tit.textbook + ' (textbook) — ' + tit.note, src: 'textbook' };
    }
    if (kind === 'rz') {
      var zit = rzById(p[1]);
      if (!zit) return null;
      return { id: key, ko: zit.line, rom: '', meaning: zit.use, src: 'rizz' };
    }
    if (kind === 'pr') {
      var prit = pronById(p[1]);
      if (!prit) return null;
      return { id: key, ko: prit.head, rom: prit.say, meaning: prit.tip + ' (' + prit.ipa + ')', src: 'pron' };
    }
    if (kind === 'bz') {
      var bit = null; businessData().items.forEach(function (x) { if (x.id === p[1]) bit = x; });
      if (!bit) return null;
      return { id: key, ko: bit.en, rom: '', meaning: bit.tip, src: 'business' };
    }
    if (kind === 'hm') {
      var hit = null; humorData().items.forEach(function (x) { if (x.id === p[1]) hit = x; });
      if (!hit) return null;
      return { id: key, ko: hit.en, rom: '', meaning: hit.real + ' (' + hit.literal + ')', src: 'humor' };
    }
    if (kind === 'lt') {
      var lit = null; literalData().items.forEach(function (x) { if (x.id === p[1]) lit = x; });
      if (!lit) return null;
      return { id: key, ko: lit.right, rom: '', meaning: '❌ ' + lit.wrong + ' — ' + lit.why, src: 'literal' };
    }
    if (kind === 'gw') {
      var gwen = null; connectorsData().items.forEach(function (x) { if (x.id === p[1]) gwen = x; });
      if (!gwen) return null;
      return { id: key, ko: gwen.ex, rom: '', meaning: gwen.en + ' — ' + connEasyText(gwen), src: 'connectors' };
    }
    return null;
  }
  function srsDisplay(item) {
    if (!item) return item;
    var fresh = srsSnapshot(item.id);
    if (fresh && fresh.ko) return fresh;
    return item;
  }
  function refreshSrsButtons() {
    $$('[data-srs-add]').forEach(function (b) {
      var on = srsHas(b.getAttribute('data-srs-add'));
      b.classList.toggle('is-added', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? t('srsAdded') : t('srsAdd');
    });
  }
  function srsAdd(snap, opts) {
    opts = opts || {};
    if (!snap || !snap.id || !snap.ko) return false;
    var s = srsLoad();
    var today = todayStr();
    var cur = s.items[snap.id];
    if (cur) {
      if (opts.wrong) {
        cur.box = 0;
        cur.due = ymdShift(today, SRS_DAYS[0]);
        cur.wrong = (Number(cur.wrong) || 0) + 1;
        cur.ko = snap.ko; cur.rom = snap.rom || ''; cur.meaning = snap.meaning || ''; cur.src = snap.src || cur.src;
        srsPersist();
        refreshSrsButtons();
        renderQuest();
        if (opts.toast !== false) showToast(opts.toast || t('srsToast'));
        questStep('save');
        return true;
      }
      if (opts.toast !== false) showToast(t('srsAlready'));
      return false;
    }
    s.items[snap.id] = {
      ko: snap.ko, rom: snap.rom || '', meaning: snap.meaning || '', src: snap.src || 'quiz',
      box: 0, due: ymdShift(today, SRS_DAYS[0]),
      wrong: opts.wrong ? 1 : 0, right: 0, seen: 0, added: Date.now()
    };
    srsPersist();
    refreshSrsButtons();
    renderQuest();
    if (opts.toast !== false) showToast(opts.toast || t('srsToast'));
    questStep('save');
    return true;
  }
  function srsAddFromKey(key) {
    var snap = srsSnapshot(key);
    if (!snap) return;
    srsAdd(snap, {});
  }
  function openSrs() {
    if (!$('#proModal').hidden) closeModal('proModal');
    if (!$('#vibeLabModal').hidden) closeModal('vibeLabModal');
    stopLoop(true);
    var s = srsLoad();
    var due = srsDueList();
    var pro = isPro();
    var left = pro ? due.length : Math.max(0, SRS_FREE_PER_DAY - (s.day.count || 0));
    srsSession = {
      queue: due.slice(0, left), idx: 0, revealed: false, rated: null, nextDays: 0,
      reviewed: 0, correct: 0, totalDue: due.length, limited: !pro && due.length > left,
      limitHit: due.length > 0 && left === 0, done: false
    };
    $('#srsModal').hidden = false;
    document.body.classList.add('modal-open');
    renderSrs();
    if (!vocabReady()) loadVocabChunks(function () { if (!$('#srsModal').hidden) renderSrs(); });
    var c = $('#srsModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function srsRate(ok) {
    if (!srsSession || srsSession.rated !== null) return;
    var cur = srsSession.queue[srsSession.idx];
    if (!cur) return;
    var s = srsLoad();
    var it = s.items[cur.id];
    if (!it) return;
    var today = todayStr();
    it.seen = (Number(it.seen) || 0) + 1;
    if (ok) {
      it.right = (Number(it.right) || 0) + 1;
      it.box = Math.min((Number(it.box) || 0) + 1, SRS_DAYS.length - 1);
      it.due = ymdShift(today, SRS_DAYS[it.box]);
    } else {
      it.wrong = (Number(it.wrong) || 0) + 1;
      it.box = 0;
      it.due = ymdShift(today, SRS_DAYS[0]);
    }
    s.day = { date: today, count: (s.day.count || 0) + 1 };
    srsPersist();
    srsSession.rated = ok ? 'good' : 'bad';
    srsSession.nextDays = SRS_DAYS[it.box];
    srsSession.reviewed += 1;
    if (ok) srsSession.correct += 1;
    renderSrs();
    refreshSrsButtons();
    renderQuest();
    questStep('save');
  }
  function srsNext() {
    if (!srsSession || srsSession.rated === null) return;
    if (srsSession.idx + 1 < srsSession.queue.length) {
      srsSession.idx += 1; srsSession.revealed = false; srsSession.rated = null;
      renderSrs();
      return;
    }
    srsSession.done = true;
    renderSrs();
  }
  function renderSrs() {
    var host = $('#srsStage');
    if (!host || !srsSession) return;
    var ss = srsSession;
    if (ss.queue.length === 0 && !ss.done) {
      if (ss.limitHit) {
        host.innerHTML = '<div class="srs-empty">' +
          '<div class="srs-empty-ico" aria-hidden="true">🧊</div>' +
          '<h3>' + esc(fmt(t('srsDue'), { n: ss.totalDue })) + '</h3>' +
          '<p>' + esc(fmt(t('srsLimit'), { n: SRS_FREE_PER_DAY })) + '</p>' +
          '<button class="btn-primary" type="button" data-pro-open="srs"><span aria-hidden="true">👑</span> MalPop Pro</button>' +
          '<button class="btn-secondary" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
        '</div>';
      } else {
        host.innerHTML = '<div class="srs-empty">' +
          '<div class="srs-empty-ico" aria-hidden="true">🔁</div>' +
          '<h3>' + esc(t('srsEmptyTitle')) + '</h3>' +
          '<p>' + esc(t('srsEmptyBody')) + '</p>' +
          '<button class="btn-secondary" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
        '</div>';
      }
      return;
    }
    if (ss.done) {
      var extra = ss.totalDue > ss.queue.length && !isPro()
        ? '<p class="srs-limit-note">' + esc(fmt(t('srsLimit'), { n: ss.reviewed })) + '</p>' +
          '<button class="btn-primary" type="button" data-pro-open="srs"><span aria-hidden="true">👑</span> MalPop Pro</button>'
        : '<button class="btn-secondary" type="button" data-srs-reopen="1">' + esc(t('srsMore')) + '</button>';
      host.innerHTML = '<div class="srs-done">' +
        '<div class="srs-done-emoji" aria-hidden="true">🎉</div>' +
        '<h3>' + esc(t('srsDoneTitle')) + '</h3>' +
        '<p>' + esc(fmt(t('srsDoneBody'), { n: ss.reviewed })) + '</p>' +
        '<div class="srs-done-actions">' + extra + '</div>' +
        '<button class="btn-ink" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
      '</div>';
      return;
    }
    var cur = ss.queue[ss.idx];
    var d = srsDisplay(cur);
    var front = esc(d.ko || '');
    var totalNote = fmt(t('srsTotal'), { n: Object.keys(srsState.items).length });
    var top = '<div class="srs-top">' +
        '<span class="srs-prog" id="srsProgress">' + esc(fmt(t('srsProgress'), { i: ss.idx + 1, n: ss.queue.length })) + '</span>' +
        '<span class="srs-total">' + esc(totalNote) + '</span>' +
      '</div>' +
      '<div class="srs-card">' +
        '<div class="srs-card-top">' +
          '<span class="chip srs-src">' + esc(srsSrcLabel(d.src)) + '</span>' +
          '<span class="chip pat-num">' + esc(fmt(t('srsStep'), { b: Math.min((Number(cur.box) || 0) + 1, SRS_DAYS.length), d: SRS_DAYS[Math.min((Number(cur.box) || 0) + 1, SRS_DAYS.length - 1)] })) + '</span>' +
        '</div>' +
        '<h3 class="srs-ko notranslate" lang="pt-BR" translate="no">' + front + '</h3>' +
        '<div class="srs-listen">' +
          '<button class="act act-primary" type="button" data-speak="' + front + '" data-rate="1">' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + front + '" data-rate="0.8">' + esc(t('slow')) + '</button>' +
        '</div>';
    if (!ss.revealed) {
      top += '<p class="srs-hint">' + esc(t('srsFront')) + '</p>' +
        '<button class="btn-primary big" type="button" data-srs-show="1">' + esc(t('srsShow')) + '</button>';
    } else {
      top += (d.rom ? '<p class="srs-rom phonetic notranslate" translate="no">' + esc(d.rom) + '</p>' : '') +
        '<p class="srs-mean notranslate" translate="no">' + esc(d.meaning || '') + '</p>';
      if (ss.rated === null) {
        top += '<div class="srs-rate">' +
          '<button class="btn-primary" type="button" data-srs-good="1">' + esc(t('srsGood')) + '</button>' +
          '<button class="btn-secondary" type="button" data-srs-bad="1">' + esc(t('srsForgot')) + '</button>' +
        '</div>';
      } else {
        top += '<p class="srs-fb ' + (ss.rated === 'good' ? 'is-good' : 'is-bad') + '" id="srsFb">' +
          esc(ss.rated === 'good' ? fmt(t('srsNext'), { n: ss.nextDays }) : t('srsWrongNote')) + '</p>' +
          '<button class="btn-primary big" type="button" data-srs-next="1">' + esc(t('tqNext')) + '</button>';
      }
    }
    top += '</div>';
    host.innerHTML = top;
  }

  /* ───────── 🌡️ Vibe Lab Quiz — active quiz on the 100 Vibe sets ───────── */
  function toneSets() { return vibeData().items; }
  function toneById(id) { return vbById(id); }
  function ensureTone(cb) { if (cb) cb(); }
  function toneLvName(lv) { return t(lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvFormal'); }
  function toneLvSub(lv) { return t(lv === 0 ? 'vibeLvCasualSub' : lv === 1 ? 'vibeLvPoliteSub' : 'vibeLvFormalSub'); }
  function toneCatLabel(cid) { var c = vibeCat(cid); return (c ? c.icon : '🌡️') + ' ' + (c ? pickL(c, 'name') : cid); }
  function tqHash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function tqRng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function tqShuffle(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  function readTqDay() {
    var d = null;
    try { d = JSON.parse(store.get(LS_TQ) || 'null'); } catch (e) { d = null; }
    if (d && d.date === todayStr()) {
      return { date: d.date, count: Math.max(0, Number(d.count) || 0), correct: Math.max(0, Number(d.correct) || 0), best: Math.max(0, Number(d.best) || 0) };
    }
    return { date: todayStr(), count: 0, correct: 0, best: 0 };
  }
  function writeTqDay(d) { store.set(LS_TQ, JSON.stringify(d)); }
  function tqBuildQueue(practice) {
    var sets = toneSets();
    if (!sets.length) return [];
    var seedStr = todayStr() + (practice ? ':p' + Date.now() + Math.floor(Math.random() * 1e6) : '');
    var rng = tqRng(tqHash(seedStr));
    var idxs = [];
    for (var i = 0; i < sets.length; i++) idxs.push(i);
    idxs = tqShuffle(idxs, rng);
    var out = [];
    for (var k = 0; k < TQ_DAILY; k++) {
      var set = sets[idxs[k % idxs.length]];
      var mode = (k % 2 === 0) ? 'temp' : 'say';
      var target = Math.floor(rng() * 3) % 3;
      var opts = mode === 'say' ? tqShuffle([0, 1, 2], rng) : [0, 1, 2];
      out.push({ set: set, mode: mode, target: target, opts: opts, key: set.id + ':' + target });
    }
    return out;
  }
  function tqOptionLevel(q, i) { return q.mode === 'say' ? q.opts[i] : i; }
  function tqIsCorrect(q, i) { return tqOptionLevel(q, i) === q.target; }
  function tqSnapshot(q) {
    var part = (q.set.levels || [])[q.target] || {};
    return { id: 'vb:' + q.set.id + ':' + TONE_LEVELS[q.target], ko: part.t || '', rom: '', meaning: part.note || '', src: 'vibe' };
  }
  function openVibeLab() {
    ensureTone(function () { tqStart(false); });
  }
  function tqStart(practice) {
    if (!$('#srsModal').hidden) closeModal('srsModal');
    if (!$('#proModal').hidden) closeModal('proModal');
    stopLoop(true);
    var day = readTqDay();
    var pro = isPro();
    if (!pro && !practice && day.count >= TQ_DAILY) {
      tqState = { gated: true, practice: false, day: day };
    } else {
      var isPractice = !!practice || (pro && day.count >= TQ_DAILY);
      var queue = tqBuildQueue(isPractice);
      var startIdx = (!isPractice && day.count < TQ_DAILY) ? Math.min(day.count, Math.max(0, queue.length - 1)) : 0;
      tqState = {
        gated: false, practice: isPractice, queue: queue, idx: startIdx, picked: -1, answered: false,
        correct: (!isPractice ? day.correct : 0), saved: {}, done: false, day: day
      };
    }
    $('#vibeLabModal').hidden = false;
    document.body.classList.add('modal-open');
    renderTq();
    var c = $('#vibeLabModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function tqPick(i) {
    if (!tqState || tqState.gated || tqState.done || tqState.answered) return;
    var q = tqState.queue[tqState.idx];
    if (!q || i < 0 || i > 2) return;
    var ok = tqIsCorrect(q, i);
    tqState.picked = i;
    tqState.answered = true;
    if (ok) tqState.correct += 1;
    if (!tqState.practice) {
      var day = readTqDay();
      day.count += 1;
      if (ok) day.correct += 1;
      writeTqDay(day);
      tqState.day = day;
    }
    if (!ok) srsAdd(tqSnapshot(q), { wrong: true, toast: t('tqWrongAdded') });
    renderTq();
  }
  function tqSaveSet() {
    if (!tqState || tqState.gated || tqState.done) return;
    var q = tqState.queue[tqState.idx];
    if (!q) return;
    srsAdd(tqSnapshot(q), { toast: t('tqSaveToast') });
    tqState.saved[q.key] = true;
    renderTq();
  }
  function tqNext() {
    if (!tqState || tqState.gated || tqState.done || !tqState.answered) return;
    if (tqState.idx + 1 < tqState.queue.length) {
      tqState.idx += 1; tqState.picked = -1; tqState.answered = false;
      renderTq();
      return;
    }
    tqState.done = true;
    if (!tqState.practice) {
      var day = readTqDay();
      day.best = Math.max(day.best, tqState.correct);
      writeTqDay(day);
      tqState.day = day;
    }
    if (tqState.correct >= tqState.queue.length) launchConfetti();
    questStep('quiz');
    renderTq();
  }
  function tqPracticeMore() {
    if (!isPro()) { openPro('tonequiz'); return; }
    tqStart(true);
  }
  function tqLevelBadge(lv) {
    return '<span class="tq-lv lv' + lv + '"><span aria-hidden="true">' + TONE_ICONS[lv] + '</span> ' + esc(toneLvName(lv)) +
      ' · <span class="notranslate" lang="pt-BR" translate="no">' + TONE_KO[lv] + '</span></span>';
  }
  function tqCompareRow(q, lv) {
    var cur = (q.set.levels || [])[lv] || {};
    var sent = esc(cur.t || '');
    var on = lv === q.target;
    return '<div class="tq-cmp-row lv' + lv + (on ? ' is-target' : '') + '">' +
      '<div class="tq-cmp-head">' + tqLevelBadge(lv) +
        '<span class="tq-mini-acts">' +
          '<button class="tone-mini-play" type="button" data-speak="' + sent + '" data-rate="1" aria-label="' + esc(t('listen') + ': ' + sent) + '">▶ 1.0x</button>' +
          '<button class="tone-mini-play" type="button" data-speak="' + sent + '" data-rate="0.8" aria-label="' + esc(t('slow') + ': ' + sent) + '">🐢 0.8x</button>' +
        '</span>' +
      '</div>' +
      '<p class="tq-cmp-ko notranslate" lang="pt-BR" translate="no">' + sent + '</p>' +
      '<p class="tq-cmp-en notranslate" lang="pt-BR" translate="no">' + esc(cur.note || '') + '</p>' +
    '</div>';
  }
  function renderTq() {
    var host = $('#tqStage');
    if (!host || !tqState) return;
    var st = tqState;
    if (st.gated) {
      host.innerHTML = '<div class="tq-gate">' +
        '<div class="tq-done-emoji" aria-hidden="true">🌡️</div>' +
        '<h3>' + esc(t('tqLimitTitle')) + '</h3>' +
        '<p>' + esc(t('tqLimitBody')) + '</p>' +
        '<button class="btn-primary" type="button" data-pro-open="tonequiz"><span aria-hidden="true">👑</span> MalPop Pro</button>' +
        '<button class="btn-secondary" type="button" data-close="vibeLabModal">' + esc(t('tqClose')) + '</button>' +
      '</div>';
      return;
    }
    if (st.done) {
      var total = st.queue.length;
      var pracLabel = t('tqPractice').replace(/\s*[（(]Pro[)）]\s*/, '');
      host.innerHTML = '<div class="tq-done">' +
        '<div class="tq-done-emoji" aria-hidden="true">🎉</div>' +
        '<h3>' + esc(t('tqDoneTitle')) + '</h3>' +
        '<p class="tq-score">' + esc(fmt(t('tqDoneScore'), { s: st.correct, n: total })) + '</p>' +
        '<p class="tq-best">' + esc(fmt(t('tqDoneBest'), { n: st.practice ? st.correct : (st.day.best || st.correct) })) + '</p>' +
        '<div class="tq-done-actions">' +
          '<button class="btn-primary" type="button" data-tq-practice="1">' + esc(pracLabel) + '</button>' +
          '<button class="btn-secondary" type="button" data-close="vibeLabModal">' + esc(t('tqClose')) + '</button>' +
        '</div>' +
      '</div>';
      return;
    }
    var q = st.queue[st.idx];
    if (!q) return;
    var set = q.set;
    var num = '#' + String(parseInt(String(set.id).split('-')[1], 10) || 0).padStart(3, '0');
    var sitEn = esc(set.scene || '');
    var html = '<div class="tq-top">' +
        '<span class="tq-prog" id="tqProgress">' + esc(fmt(t('tqProgress'), { i: st.idx + 1, n: st.queue.length })) + '</span>' +
        '<span class="tq-daily">' + esc(st.practice ? '👑 Pro' : fmt(t('tqDaily'), { n: st.day.count })) + '</span>' +
      '</div>' +
      '<div class="tq-sit">' +
        '<div class="tq-chips"><span class="chip pat-num">' + esc(num) + '</span><span class="chip sit-chip">' + esc(toneCatLabel(set.cat)) + '</span></div>' +
        '<p class="tq-sit-en tq-sit-main notranslate" lang="pt-BR" translate="no">' + sitEn + '</p>' +
      '</div>';
    var optsHTML = '';
    if (q.mode === 'temp') {
      var sent = (set.levels || [])[q.target] || {};
      var sentT = esc(sent.t || '');
      html += '<div class="tq-q">' +
        '<p class="tq-q-ask">' + esc(t('tqQTemp')) + '</p>' +
        '<p class="tq-q-ko notranslate" lang="pt-BR" translate="no">' + sentT + '</p>' +
        '<div class="tq-q-listen">' +
          '<button class="act act-primary" type="button" data-speak="' + sentT + '" data-rate="1">' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + sentT + '" data-rate="0.8" aria-label="' + esc(t('slow')) + '">🐢 0.8x</button>' +
        '</div>' +
      '</div>';
      for (var i = 0; i < 3; i++) {
        var cls = 'tq-opt lv' + i;
        var mark = '';
        if (st.answered) {
          if (i === q.target) { cls += ' is-correct'; mark = '✓'; }
          else if (i === st.picked) { cls += ' is-wrong'; mark = '✕'; }
          else cls += ' is-dim';
        }
        optsHTML += '<button class="' + cls + '" type="button" data-tq-pick="' + i + '"' + (st.answered ? ' disabled' : '') + '>' +
          '<span class="tq-opt-ico" aria-hidden="true">' + TONE_ICONS[i] + '</span>' +
          '<span class="tq-opt-txt"><b>' + esc(toneLvName(i)) + '</b><small>' + esc(toneLvSub(i)) + '</small></span>' +
          '<span class="tq-opt-mark" aria-hidden="true">' + mark + '</span>' +
        '</button>';
      }
    } else {
      html += '<div class="tq-q">' +
        '<p class="tq-q-ask">' + esc(t('tqQPick')) + '</p>' +
        '<p class="tq-q-target">' + tqLevelBadge(q.target) + '</p>' +
      '</div>';
      for (var j = 0; j < 3; j++) {
        var lv = q.opts[j];
        var part = (set.levels || [])[lv] || {};
        var ocls = 'tq-opt tq-opt-say lv' + lv;
        var omark = '';
        if (st.answered) {
          if (lv === q.target) { ocls += ' is-correct'; omark = '✓'; }
          else if (j === st.picked) { ocls += ' is-wrong'; omark = '✕'; }
          else ocls += ' is-dim';
        }
        optsHTML += '<button class="' + ocls + '" type="button" data-tq-pick="' + j + '"' + (st.answered ? ' disabled' : '') + '>' +
          '<span class="tq-opt-ko notranslate" lang="pt-BR" translate="no">' + esc(part.t || '') + '</span>' +
          '<span class="tq-opt-mark" aria-hidden="true">' + omark + '</span>' +
        '</button>';
      }
    }
    html += '<div class="tq-opts" role="group" aria-label="' + esc(t('tqTitle')) + '">' + optsHTML + '</div>';
    if (st.answered) {
      var wasOk = st.picked >= 0 && tqIsCorrect(q, st.picked);
      var targetPart = (set.levels || [])[q.target] || {};
      var savedOn = !!st.saved[q.key] || srsHas(tqSnapshot(q).id);
      html += '<div class="tq-fb ' + (wasOk ? 'is-good' : 'is-bad') + '" id="tqFb" aria-live="polite">' +
        '<p class="tq-fb-head">' + esc(wasOk ? ('✅ ' + t('tqCorrect')) : ('💡 ' + t('tqWrong'))) + '</p>' +
        (wasOk ? '' : '<p class="tq-fb-answer"><b>' + esc(toneLvName(q.target)) + ' · ' + esc(TONE_KO[q.target]) + '</b> — <span class="notranslate" lang="pt-BR" translate="no">' + esc(targetPart.t || '') + '</span></p>') +
        '<div class="tq-why">' +
          '<span class="tq-why-tag">' + esc(t('tqWhy')) + '</span>' +
          '<p class="tq-why-line">' + esc(toneLvName(q.target)) + ' (' + esc(TONE_KO[q.target]) + ') — ' + esc(toneLvSub(q.target)) + '</p>' +
          '<p class="tq-why-note notranslate" lang="pt-BR" translate="no">' + esc(targetPart.note || '') + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="tq-cmp">' + [0, 1, 2].map(function (lv) { return tqCompareRow(q, lv); }).join('') + '</div>' +
      '<div class="tq-actions">' +
        '<button class="act act-srs tq-save' + (savedOn ? ' is-added' : '') + '" type="button" data-tq-save="1" aria-pressed="' + (savedOn ? 'true' : 'false') + '">' + esc(savedOn ? t('tqSavedSet') : t('tqSaveSet')) + '</button>' +
        '<button class="btn-primary tq-next" type="button" data-tq-next="1">' + esc(st.idx + 1 >= st.queue.length ? t('tqSeeResult') : t('tqNext')) + '</button>' +
      '</div>';
    }
    host.innerHTML = html;
  }

  /* ── "+ Review" button markup reused on cards ── */
  function srsBtnHTML(id, cls) {
    var on = srsHas(id);
    return '<button class="' + (cls || 'act act-srs') + ' srs-add' + (on ? ' is-added' : '') + '" type="button" data-srs-add="' + esc(id) + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + esc(t('srsAddAria')) + '">' + esc(on ? t('srsAdded') : t('srsAdd')) + '</button>';
  }

  /* ═══════════════ QUIZ ═══════════════ */
  var LEVELS = [
    { id: 'lv1', n: 1, icon: '📚', tint: 'sky', nameKey: 'quizLv1Name', descKey: 'quizLv1Desc', kind: 'vocab' },
    { id: 'lv2', n: 2, icon: '☕', tint: 'coral', nameKey: 'quizLv2Name', descKey: 'quizLv2Desc', kind: 'cafe' },
    { id: 'lv3', n: 3, icon: '🧳', tint: 'sand', nameKey: 'quizLv3Name', descKey: 'quizLv3Desc', kind: 'travel' },
    { id: 'lv4', n: 4, icon: '🌍', tint: 'pink', nameKey: 'quizLv4Name', descKey: 'quizLv4Desc', kind: 'regional' },
    { id: 'lv5', n: 5, icon: '📖', tint: 'violet', nameKey: 'quizLv5Name', descKey: 'quizLv5Desc', kind: 'textbook' }
  ];
  var QN = 8;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function sample(arr, n) { return shuffle(arr).slice(0, n); }
  function loadQuizBest() {
    try { return JSON.parse(store.get(LS.quiz) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveQuizBest(id, score, total) {
    var b = loadQuizBest();
    if (!b[id] || score > b[id].s) b[id] = { s: score, n: total };
    store.set(LS.quiz, JSON.stringify(b));
  }

  function phraseQuiz(pool) {
    var qs = [];
    var picks = sample(pool, QN);
    picks.forEach(function (it) {
      var cat = survCat(it.cat);
      var others = sample(pool.filter(function (x) { return x.id !== it.id && x.en !== it.en; }), 3);
      var opts = shuffle([it.en].concat(others.map(function (x) { return x.en; })));
      qs.push({
        big: '', bigSub: '', bigLang: '',
        prompt: t('quizPromptPhrase'),
        promptSub: (cat ? cat.icon + ' ' + pickL(cat, 'name') : '') + ' · ' + it.tip,
        options: opts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
        correct: opts.indexOf(it.en),
        explain: it.en + ' — ' + it.tip,
        snap: { id: 's:' + it.id, ko: it.en, rom: '', meaning: it.tip, src: 'survival' }
      });
    });
    return qs;
  }

  function buildQuiz(level) {
    var kind = level.kind;
    var qs = [];
    if (kind === 'vocab') {
      var all = vocabData().items;
      var picks = sample(all, QN);
      picks.forEach(function (it, i) {
        if (i % 2 === 0) {
          var others = sample(all.filter(function (x) { return x.id !== it.id && vocMeaning(x) !== vocMeaning(it); }), 3);
          var mOpts = shuffle([vocMeaning(it)].concat(others.map(vocMeaning)));
          qs.push({
            big: it.w, bigSub: it.say, bigLang: 'en',
            prompt: t('quizPromptMeaning'), promptSub: it.tip,
            options: mOpts.map(function (o) { return { main: o, sub: '' }; }),
            correct: mOpts.indexOf(vocMeaning(it)),
            explain: it.w + ' (' + it.say + ') = ' + vocMeaning(it),
            snap: { id: 'v:' + it.id, ko: it.w, rom: it.say, meaning: vocMeaning(it), src: 'vocab' }
          });
        } else {
          var wOthers = sample(all.filter(function (x) { return x.id !== it.id && x.w !== it.w; }), 3);
          var wOpts = shuffle([it.w].concat(wOthers.map(function (x) { return x.w; })));
          qs.push({
            big: '', bigSub: '', bigLang: '',
            prompt: fmt('quizPromptWord', { m: vocMeaning(it) }), promptSub: '',
            options: wOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
            correct: wOpts.indexOf(it.w),
            explain: it.w + ' (' + it.say + ') = ' + vocMeaning(it),
            snap: { id: 'v:' + it.id, ko: it.w, rom: it.say, meaning: vocMeaning(it), src: 'vocab' }
          });
        }
      });
      return qs;
    }
    if (kind === 'cafe' || kind === 'travel') {
      var catIds = kind === 'cafe' ? ['cafe', 'restaurant', 'shopping'] : ['airport', 'immigration', 'hotel', 'transport', 'emergency'];
      var pool = survival().items.filter(function (x) { return catIds.indexOf(x.cat) !== -1; });
      return phraseQuiz(pool);
    }
    if (kind === 'regional') {
      var rItems = regionalData().items;
      var rPicks = sample(rItems, QN);
      rPicks.forEach(function (it) {
        var reg = regionalRegion(it.region);
        var same = rItems.filter(function (x) { return x.region === it.region && x.id !== it.id && x.other !== it.other; });
        var others = sample(same, 3);
        var rOpts = shuffle([it.other].concat(others.map(function (x) { return x.other; })));
        qs.push({
          big: it.us, bigSub: it.scene, bigLang: 'en',
          prompt: fmt('quizPromptRegional', { r: reg ? pickL(reg, 'name') : it.region }), promptSub: '',
          options: rOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
          correct: rOpts.indexOf(it.other),
          explain: it.other + ' — ' + it.note,
          snap: { id: 'rg:' + it.id, ko: it.other, rom: '', meaning: it.us + ' — ' + it.note, src: 'regional' }
        });
      });
      return qs;
    }
    if (kind === 'textbook') {
      var aItems = textbookData().items;
      var aPicks = sample(aItems, QN);
      aPicks.forEach(function (it) {
        var others = sample(aItems.filter(function (x) { return x.id !== it.id && x.real !== it.real; }), 3);
        var tOpts = shuffle([it.real].concat(others.map(function (x) { return x.real; })));
        qs.push({
          big: it.textbook, bigSub: it.scene, bigLang: 'en',
          prompt: t('quizPromptTextbook'), promptSub: '',
          options: tOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
          correct: tOpts.indexOf(it.real),
          explain: it.real + ' — ' + it.note,
          snap: { id: 'tb:' + it.id, ko: it.real, rom: '', meaning: it.textbook + ' (textbook) — ' + it.note, src: 'textbook' }
        });
      });
      return qs;
    }
    return qs;
  }

  function renderQuiz() {
    if (!$('#panel-quiz')) return;
    var view = state.quiz.view;
    var lvBox = $('#quizLevels'), playBox = $('#quizPlay'), resBox = $('#quizResult');
    if (lvBox) lvBox.hidden = view !== 'levels';
    if (playBox) playBox.hidden = view !== 'play';
    if (resBox) resBox.hidden = view !== 'result';
    if (view === 'levels') renderQuizLevels();
    else if (view === 'play') renderQuizQuestion();
    else renderQuizResult();
  }
  function renderQuizLevels() {
    var box = $('#quizLevels');
    if (!box) return;
    var best = loadQuizBest();
    var html = '<div class="panel-head"><h2>' + esc(t('quizTitle')) + '</h2><p>' + esc(t('quizSub')) + '</p></div><div class="quiz-levels">';
    LEVELS.forEach(function (lv) {
      var b = best[lv.id];
      html += '<button class="quiz-lv ql-' + lv.tint + '" type="button" data-quiz-start="' + lv.id + '">' +
        '<span class="ql-ico">' + lv.icon + '</span>' +
        '<span class="ql-main">' +
          '<span class="ql-top"><span class="ql-badge">' + esc(fmt('quizLvBadge', { n: lv.n })) + '</span>' +
          '<span class="ql-best' + (b ? ' is-done' : '') + '">' + (b ? esc(fmt('quizBest', { s: b.s, n: b.n })) : esc(t('quizNoBest'))) + '</span></span>' +
          '<b class="ql-name">' + esc(t(lv.nameKey)) + '</b>' +
          '<small class="ql-desc">' + esc(t(lv.descKey)) + '</small>' +
        '</span>' +
        '<span class="ql-go" aria-hidden="true">›</span>' +
      '</button>';
    });
    html += '</div>';
    box.innerHTML = html;
  }

  function startQuiz(levelId) {
    if (!vocabReady()) { loadVocabChunks(function () { startQuiz(levelId); }); return; }
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === levelId) lv = x; });
    if (!lv) return;
    state.quiz.view = 'play';
    state.quiz.level = lv.id;
    state.quiz.qs = buildQuiz(lv);
    state.quiz.idx = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;
    state.quiz.chosen = -1;
    renderQuiz();
  }

  function renderQuizQuestion() {
    var box = $('#quizPlay');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    var q = state.quiz.qs[state.quiz.idx];
    if (!lv || !q) { state.quiz.view = 'levels'; renderQuiz(); return; }
    var total = state.quiz.qs.length;
    var pct = Math.round((state.quiz.idx / total) * 100);
    var keys = ['A', 'B', 'C', 'D'];
    var html = '<div class="qz-top">' +
      '<button class="qz-back" type="button" data-quiz-back aria-label="Back">←</button>' +
      '<span class="qz-badge ql-' + lv.tint + '">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</span>' +
      '<span class="qz-score">' + esc(fmt('quizScore', { s: state.quiz.score })) + '</span>' +
    '</div>' +
    '<div class="qz-progress"><span style="width:' + pct + '%"></span></div>' +
    '<div class="qz-meta"><span>' + esc(fmt('quizQof', { i: state.quiz.idx + 1, n: total })) + '</span></div>' +
    '<section class="qz-card">' +
      (q.big ? '<div class="qz-big notranslate" lang="pt-BR" translate="no">' + esc(q.big) + '</div>' : '') +
      (q.bigSub ? (q.bigLang === 'en'
          ? '<div class="qz-bigsub notranslate" lang="pt-BR" translate="no">' + esc(q.bigSub) + '</div>'
          : '<div class="qz-bigsub" lang="' + esc(state.lang) + '">' + esc(q.bigSub) + '</div>') : '') +
      '<p class="qz-prompt">' + esc(q.prompt) + '</p>' +
      (q.promptSub ? '<p class="qz-promptsub">' + esc(q.promptSub) + '</p>' : '') +
      '<div class="qz-opts">' +
        q.options.map(function (o, i) {
          var cls = 'qz-opt';
          if (state.quiz.answered) {
            if (i === q.correct) cls += ' is-correct';
            else if (i === state.quiz.chosen) cls += ' is-wrong';
            else cls += ' is-dim';
          }
          return '<button class="' + cls + '" type="button" data-qz-opt="' + i + '"' + (state.quiz.answered ? ' disabled' : '') + '>' +
            '<span class="qz-key">' + keys[i] + '</span>' +
            '<span class="qz-opt-main' + (o.lang ? ' notranslate" lang="pt-BR" translate="no' : '') + '">' + esc(o.main) + '</span>' +
            (o.sub ? '<span class="qz-opt-sub">' + esc(o.sub) + '</span>' : '') +
          '</button>';
        }).join('') +
      '</div>' +
    '</section>';
    if (state.quiz.answered) {
      var ok = state.quiz.chosen === q.correct;
      html += '<div class="qz-feedback ' + (ok ? 'is-ok' : 'is-no') + '">' +
        '<b>' + esc(ok ? t('quizCorrect') : t('quizWrong')) + '</b>' +
        '<p class="notranslate" lang="pt-BR" translate="no">' + esc(q.explain) + '</p>' +
        '<button class="btn-primary qz-next" type="button" data-quiz-next>' + esc(state.quiz.idx + 1 >= total ? t('quizSeeResult') : t('quizNext')) + '</button>' +
      '</div>';
    } else {
      html += '<div class="qz-feedback qz-feedback-empty" aria-hidden="true"></div>';
    }
    box.innerHTML = html;
  }

  function quizRank(ratio) {
    if (ratio >= 1) return { emoji: '🏆', text: t('quizRankPerfect') };
    if (ratio >= 0.75) return { emoji: '🌟', text: t('quizRankGreat') };
    if (ratio >= 0.5) return { emoji: '🧳', text: t('quizRankGood') };
    return { emoji: '🌱', text: t('quizRankLow') };
  }
  function quizMsg(ratio) {
    if (ratio >= 1) return t('quizResultPerfect');
    if (ratio >= 0.75) return t('quizResultGreat');
    if (ratio >= 0.5) return t('quizResultGood');
    return t('quizResultTry');
  }

  function renderQuizResult() {
    var box = $('#quizResult');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var idx = LEVELS.indexOf(lv);
    var next = idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
    var dots = '';
    for (var i = 0; i < total; i++) dots += '<span class="qz-dot' + (i < score ? ' is-on' : '') + '"></span>';
    box.innerHTML = '<div class="panel-head"><h2>' + esc(t('quizResultTitle')) + '</h2></div>' +
      '<section class="qz-rescard ql-' + lv.tint + '">' +
        '<div class="qz-res-emoji">' + rank.emoji + '</div>' +
        '<div class="qz-res-rank">' + esc(rank.text) + '</div>' +
        '<div class="qz-res-level">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</div>' +
        '<div class="qz-res-score">' + esc(fmt('quizResultScore', { s: score, n: total })) + '</div>' +
        '<div class="qz-dots">' + dots + '</div>' +
        '<p class="qz-res-msg">' + esc(quizMsg(ratio)) + '</p>' +
      '</section>' +
      '<div class="qz-res-acts">' +
        '<button class="btn-primary big" type="button" data-quiz-share>📤 ' + esc(t('quizShare')) + '</button>' +
        '<button class="btn-ghost big" type="button" data-quiz-start="' + lv.id + '">🔄 ' + esc(t('quizPlayAgain')) + '</button>' +
        (next ? '<button class="btn-ghost big" type="button" data-quiz-start="' + next.id + '">' + esc(t('quizNextLevel')) + '</button>' : '') +
        '<button class="btn-ghost big" type="button" data-quiz-back>' + esc(t('quizAllLevels')) + '</button>' +
      '</div>';
  }

  function shareResult() {
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var text = '🇧🇷 ' + t('quizShareTitle') + '\n' +
      fmt('quizShareLine', { lv: fmt('quizLvBadge', { n: lv.n }), name: t(lv.nameKey), s: score, n: total }) + '\n' +
      rank.emoji + ' ' + rank.text;
    function copied() { showToast(t('quizShareCopied')); }
    try {
      if (navigator.share) {
        navigator.share({ title: t('quizShareTitle'), text: text }).catch(function () {});
        return;
      }
    } catch (e) {}
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(copied, function () { fallbackCopy(text); });
        return;
      }
    } catch (e) {}
    fallbackCopy(text);
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(t('quizShareCopied'));
    } catch (e) {}
  }

  /* ═══════════════ 🔍 GLOBAL INSTANT SEARCH (all tabs at once) ═══════════════ */
  var GS_ORDER = ['pron', 'vocab', 'vibe', 'rizz', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors'];
  var GS_BADGE = { pron: 'gsPron', vocab: 'gsVocab', vibe: 'gsVibe', rizz: 'gsRizz', patterns: 'gsPatterns', survival: 'gsSurvival', regional: 'gsRegional', textbook: 'gsTextbook', business: 'gsBusiness', humor: 'gsHumor', literal: 'gsLiteral', connectors: 'gsConnectors' };
  var GS_TAB = { pron: 'pron', vocab: 'vocab', vibe: 'vibe', rizz: 'vibe', patterns: 'patterns', survival: 'survival', regional: 'regional', textbook: 'textbook', business: 'business', humor: 'humor', literal: 'literal', connectors: 'connectors' };
  var gsCache = null, gsFp = '';
  function gsFingerprint() {
    function n(fn) { try { var d = fn(); return d && d.items ? d.items.length : 0; } catch (e) { return 0; } }
    var V = window.MALPOP_PT_VOCAB || {};
    return [n(pronData), n(vocabData), (V.counts && V.counts.total) || 0, n(vibeData), n(rizzData), n(patternsData), n(survival), n(regionalData), n(textbookData), n(businessData), n(humorData), n(literalData), n(connectorsData)].join('|');
  }
  function gsRefresh() { gsCache = null; gsFp = ''; return gsIndex(); }
  function gsL(obj, base) {
    if (!obj) return '';
    var out = [];
    for (var i = 0; i < LANGS.length; i++) { var v = obj[base + '_' + LANGS[i]]; if (v) out.push(v); }
    return out.join(' ');
  }
  function gsIndex() {
    var fp = gsFingerprint();
    if (gsCache && gsFp === fp) return gsCache;
    var idx = [];
    function add(key, id, main, py, meaning, speak, lang, extra) {
      idx.push({ key: key, id: id, main: main || '', pinyin: py || '', meaning: meaning || '', speak: speak || main || '', lang: lang || 'pt-BR',
                 hay: norm([main || '', py || '', meaning || '', extra || ''].join(' ')) });
    }
    pronData().items.forEach(function (it) {
      var g = pronGroup(it.g);
      add('pron', it.id, it.head, it.say, it.tip, it.head.split(' · ')[0], 'pt-BR', it.ipa + ' ' + it.tip + ' ' + it.ex.join(' ') + ' ' + (g ? gsL(g, 'name') : ''));
    });
    vocabData().items.forEach(function (it) {
      var c = vocCat(it.cat);
      add('vocab', it.id, it.w, it.say, vocMeaning(it), it.w, 'pt-BR',
          gsL(it, 'm') + ' ' + it.ex + ' ' + it.tip + ' ' + it.pos + ' ' + (c ? gsL(c, 'name') : ''));
    });
    vibeData().items.forEach(function (it) {
      var c = vibeCat(it.cat), L = it.levels[1] || it.levels[0];
      var extra = it.scene + ' ' + (c ? gsL(c, 'name') : '') + ' ' + it.levels.map(function (x) { return x.t + ' ' + x.note; }).join(' ');
      add('vibe', it.id, L.t, '', L.note, L.t, 'pt-BR', extra);
    });
    rizzData().items.forEach(function (it) {
      var g = rizzGroup(it.group);
      add('rizz', it.id, it.line, '', it.use, it.line, 'pt-BR', it.use + ' ' + (g ? gsL(g, 'name') : ''));
    });
    patternsData().items.forEach(function (it) {
      var lv = patLevel(it.level), e0 = (it.ex && it.ex[0]) || { h: it.formula, n: locText(it.nuance) };
      var extra = it.formula + ' ' + locText(it.slot) + ' ' + locText(it.nuance) + ' ' + (lv ? gsL(lv, 'name') : '') + ' ' +
        (it.ex || []).map(function (e) { return e.h + ' ' + e.n; }).join(' ');
      add('patterns', it.id, e0.h, '', e0.n, e0.h, 'pt-BR', extra);
    });
    survival().items.forEach(function (it) {
      var c = survCat(it.cat);
      add('survival', it.id, it.en, '', it.tip, it.en, 'pt-BR', it.tip + ' ' + (c ? gsL(c, 'name') : ''));
    });
    regionalData().items.forEach(function (it) {
      var r = regionalRegion(it.region);
      add('regional', it.id, it.us, '', it.other, it.us, 'pt-BR',
          it.other + ' ' + it.scene + ' ' + it.note + ' ' + (r ? gsL(r, 'name') : ''));
    });
    textbookData().items.forEach(function (it) {
      add('textbook', it.id, it.real, '', it.textbook, it.real, 'pt-BR', it.textbook + ' ' + it.scene + ' ' + it.note);
    });
    businessData().items.forEach(function (it) {
      var c = bizCat(it.cat);
      add('business', it.id, it.en, '', it.tip, it.en, 'pt-BR', it.tip + ' ' + (c ? gsL(c, 'name') : ''));
    });
    humorData().items.forEach(function (it) {
      var c = humCat(it.cat);
      add('humor', it.id, it.en, '', it.real, it.en, 'pt-BR', it.literal + ' ' + it.real + ' ' + it.nunchi + ' ' + (c ? gsL(c, 'name') : ''));
    });
    literalData().items.forEach(function (it) {
      var c = litCat(it.cat);
      add('literal', it.id, it.right, '', it.wrong + ' → ' + it.why, it.right, 'pt-BR', it.wrong + ' ' + it.meaning + ' ' + it.why + ' ' + (c ? gsL(c, 'name') : ''));
    });
    connectorsData().items.forEach(function (it) {
      var c = connCat(it.cat);
      add('connectors', it.id, it.en, '', connEasyText(it), it.ex, 'pt-BR', it.ex + ' ' + it.easy + ' ' + (it.ko || '') + ' ' + (c ? gsL(c, 'name') : ''));
    });
    gsCache = idx; gsFp = fp;
    return idx;
  }
  function gsRender() {
    var box = $('#gsResults'), meta = $('#gsMeta');
    if (!box) return;
    var q = norm(state.gsQuery);
    if (!q) {
      var all = gsIndex().length;
      box.innerHTML = '<p class="gs-total" id="gsTotal"><b>' + all.toLocaleString('en-US') + ' items</b> · ' + esc(fmt('gsearchStart', { all: all })) + '</p>';
      if (meta) meta.textContent = '';
      return;
    }
    var idx = gsIndex(), hits = [];
    for (var i = 0; i < idx.length; i++) if (idx[i].hay.indexOf(q) !== -1) hits.push(idx[i]);
    if (meta) meta.textContent = hits.length ? fmt('gsearchHint', { n: hits.length }) : '';
    if (!hits.length) { box.innerHTML = '<p class="gs-empty">' + esc(t('gsearchEmpty')) + '</p>'; return; }
    box.innerHTML = GS_ORDER.map(function (key) {
      var items = hits.filter(function (h) { return h.key === key; });
      if (!items.length) return '';
      var show = items.slice(0, 10);
      return '<section class="gs-group" data-gs-group="' + esc(key) + '">' +
        '<div class="gs-ghead"><span class="gs-badge gs-' + esc(key) + '">' + esc(t(GS_BADGE[key])) + '</span><span class="gs-gcount">' + items.length + '</span></div>' +
        show.map(function (h) {
          return '<div class="gs-item" data-id="' + esc(h.id) + '" data-gs-key="' + esc(h.key) + '">' +
            '<div class="gs-main">' +
              '<div class="gs-zh notranslate" lang="pt-BR" translate="no">' + esc(h.main) + '</div>' +
              (h.pinyin ? '<div class="gs-py notranslate" translate="no">' + esc(h.pinyin) + '</div>' : '') +
              '<div class="gs-mean notranslate" translate="no">' + esc(h.meaning) + '</div>' +
            '</div>' +
            '<div class="gs-acts">' +
              '<button class="gs-act" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
              '<button class="gs-act gs-slow" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="0.8" data-pulse="1" aria-label="' + esc(t('slow')) + '">🐢</button>' +
              '<button class="gs-go" type="button" data-gsearch-go="' + esc(h.key) + '">' + esc(t('gsearchGo')) + ' ›</button>' +
            '</div>' +
          '</div>';
        }).join('') +
        (items.length > show.length ? '<p class="gs-more">+' + (items.length - show.length) + ' …</p>' : '') +
      '</section>';
    }).join('');
  }
  function openGSearch() {
    var m = $('#gSearchModal');
    if (!m) return;
    m.hidden = false;
    document.body.classList.add('modal-open');
    updateMicUI();
    gsRender();
    loadVocabChunks(function () { gsRender(); });
    ['patx', 'con', 'survx', 'patx2', 'survx2'].forEach(function (k) {
      ensureData(k, function () { if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender(); });
    });
    var inp = $('#gSearchInput');
    if (inp) { try { inp.focus(); } catch (e) {} }
  }
  function closeGSearch() {
    var m = $('#gSearchModal');
    if (!m || m.hidden) return;
    m.hidden = true;
    if ($('#proModal').hidden && ($('#srsModal') ? $('#srsModal').hidden : true) && ($('#vibeLabModal') ? $('#vibeLabModal').hidden : true)) document.body.classList.remove('modal-open');
  }
  function gsJump(key) {
    closeGSearch();
    if (key === 'rizz') state.vibeMode = 'rizz';
    if (key === 'vocab') { state.vocCat = 'all'; state.vocQuery = ''; state.vocPage = 1; }
    else if (key === 'survival') { state.survCat = 'all'; state.survQuery = ''; state.survPage = 1; }
    else if (key === 'patterns') { state.patLevel = 'all'; state.patQuery = ''; state.patPage = 1; }
    else if (key === 'regional') { state.dialRegion = 'all'; state.dialOpen = null; }
    else if (key === 'pron') { state.prFilter = 'all'; }
    else if (key === 'vibe' || key === 'rizz') { state.vibeCat = 'all'; state.vibePage = 1; state.rizzGroup = 'all'; state.rizzPage = 1; }
    else if (key === 'business') { state.bzCat = 'all'; state.bzPage = 1; }
    else if (key === 'humor') { state.hmCat = 'all'; state.hmPage = 1; }
    else if (key === 'literal') { state.ltCat = 'all'; state.ltPage = 1; }
    else if (key === 'connectors') { state.gwCat = 'all'; state.gwPage = 1; }
    selectTab(GS_TAB[key] || key);
    window.scrollTo(0, 0);
  }


  /* ═══════════════ v1.1 · 🎙️ Pro mic voice search + 🎧 Hands-free audio loop ═══════════════ */
  var MIC_LOCALES = { en: 'en-US', ko: 'ko-KR', ja: 'ja-JP', zh: 'zh-CN', es: 'es-ES', th: 'th-TH', fr: 'fr-FR', de: 'de-DE', id: 'id-ID', pt: 'pt-BR' };
  var micState = { rec: null, active: false };
  function micLocale() { return MIC_LOCALES[state.lang] || 'en-US'; }
  function micSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
  function updateMicUI() {
    var b = $('#micBtn');
    if (!b) return;
    var pro = isPro();
    b.classList.toggle('is-on', micState.active);
    b.classList.toggle('is-pro', pro);
    b.setAttribute('aria-pressed', micState.active ? 'true' : 'false');
    b.setAttribute('aria-label', micState.active ? t('micStopAria') : t('micAria'));
    var lock = $('#micLock');
    if (lock) lock.hidden = pro;
    var st = $('#micStatus');
    if (st) {
      st.textContent = micState.active ? t('micListening') : t('micHint');
      st.classList.toggle('is-live', micState.active);
    }
  }
  function stopMic() {
    try { if (micState.rec) micState.rec.stop(); } catch (e) {}
    micState.active = false; micState.rec = null; updateMicUI();
  }
  function toggleMic() {
    if (!isPro()) { openPro('mic'); return; }
    if (micState.active) { stopMic(); return; }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { showToast(t('micUnsupported')); return; }
    var rec;
    try { rec = new SR(); } catch (e) { showToast(t('micUnsupported')); return; }
    rec.lang = micLocale();
    rec.interimResults = false;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onresult = function (ev) {
      var txt = '';
      try { txt = String(ev.results[0][0].transcript || '').trim(); } catch (e) {}
      if (!txt) { showToast(t('micNoSpeech')); return; }
      var inp = $('#gSearchInput');
      if (inp) inp.value = txt;
      state.gsQuery = txt;
      gsRender();
      showToast(fmt('micResultToast', { q: txt }));
    };
    rec.onerror = function (ev) {
      var err = ev && ev.error;
      if (err === 'not-allowed' || err === 'service-not-allowed') showToast(t('micDenied'));
      else if (err === 'no-speech') showToast(t('micNoSpeech'));
      else if (err === 'aborted') {}
      else showToast(t('micError'));
      micState.active = false; micState.rec = null; updateMicUI();
    };
    rec.onend = function () { micState.active = false; micState.rec = null; updateMicUI(); };
    micState.rec = rec; micState.active = true; updateMicUI();
    try { rec.start(); } catch (e) { showToast(t('micError')); micState.active = false; micState.rec = null; updateMicUI(); }
  }

  /* 🎧 Hands-free audio loop — EN 1.0x → 0.8s → meaning → 0.8s → EN 0.8x → next …
     Free: 3-item taste, then the Pro sheet opens. Pro: unlimited. Bottom mini player bar. */
  var HF_GAP = 800;
  var HF_TRIAL = 3;
  var hf = { active: false, token: 0, timer: 0, list: [], idx: 0, kind: '', trial: false };
  function hfList(kind) {
    if (kind === 'vocab') {
      return vocFiltered().map(function (it) { return { main: it.w, en: it.ex, mean: vocMeaning(it), meaningLang: micLocale() }; });
    }
    if (kind === 'survival') {
      return survFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.tip, meaningLang: 'en-US' }; });
    }
    if (kind === 'patterns') {
      return patFiltered().map(function (it) {
        var e = (it.ex && it.ex[0]) ? it.ex[0].h : it.formula;
        return { main: e, en: e, mean: locText(it.nuance), meaningLang: 'en-US' };
      });
    }
    if (kind === 'business') {
      return bizFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.tip, meaningLang: 'en-US' }; });
    }
    if (kind === 'humor') {
      return humFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.literal + ' → ' + it.real, meaningLang: 'en-US' }; });
    }
    if (kind === 'literal') {
      return litFiltered().map(function (it) { return { main: it.right, en: it.right, mean: it.why, meaningLang: 'en-US' }; });
    }
    if (kind === 'connectors') {
      return connFiltered().map(function (it) { return { main: it.ex, en: it.ex, mean: it.en + '. ' + it.easy, meaningLang: 'en-US' }; });
    }
    return [];
  }
  function hfUpdateBar() {
    var bar = $('#hfBar');
    if (!bar) return;
    if (!hf.active) { bar.hidden = true; return; }
    bar.hidden = false;
    var cur = hf.list[hf.idx];
    var now = $('#hfNow'), meta = $('#hfMeta');
    if (now) now.textContent = cur ? cur.en : '';
    if (meta) meta.textContent = fmt('handsfreeNow', { i: Math.min(hf.idx + 1, hf.list.length), n: hf.list.length }) + (hf.trial ? ' · ' + HF_TRIAL + ' ' + t('sample') : '');
    var nb = $('#hfNextBtn'), sb2 = $('#hfStopBtn');
    if (nb) nb.setAttribute('aria-label', t('handsfreeNextAria'));
    if (sb2) sb2.setAttribute('aria-label', t('handsfreeCloseAria'));
  }
  function stopHandsfree(silent) {
    hf.token++;
    hf.active = false;
    if (hf.timer) { window.clearTimeout(hf.timer); hf.timer = 0; }
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    hfUpdateBar();
    $$('[data-handsfree]').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
  }
  function hfSpeak(text, rate, lang, token) {
    if (hf.token !== token || !text) return;
    if (!loopSupported()) return;
    try {
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang || 'pt-BR'; u.rate = rate; u.pitch = 1;
      applyVoice(u, u.lang);
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function hfStep(token) {
    if (hf.token !== token || !hf.active) return;
    var cur = hf.list[hf.idx];
    if (!cur) { hfFinish(); return; }
    hfUpdateBar();
    var wait = function (ms, fn) { hf.timer = window.setTimeout(function () { if (hf.token === token && hf.active) fn(); }, ms); };
    var dur = function (text, rate) { return Math.max(900, Math.min(9000, String(text).length * 55 / rate)); };
    hfSpeak(cur.en, 1, 'pt-BR', token);
    wait(dur(cur.en, 1) + HF_GAP, function () {
      hfSpeak(cur.mean, 1, cur.meaningLang || 'en-US', token);
      wait(dur(cur.mean, 1) + HF_GAP, function () {
        hfSpeak(cur.en, 0.8, 'pt-BR', token);
        wait(dur(cur.en, 0.8) + 250, function () {
          hf.idx++;
          hfNext(token);
        });
      });
    });
  }
  function hfNext(token) {
    if (hf.token !== token || !hf.active) return;
    if (hf.idx >= hf.list.length) { hfFinish(); return; }
    if (hf.trial && hf.idx >= HF_TRIAL) { hfTrialEnd(); return; }
    hfStep(token);
  }
  function hfFinish() {
    stopHandsfree(true);
    showToast(t('handsfreeDone'));
  }
  function hfTrialEnd() {
    stopHandsfree(true);
    showToast(t('handsfreeTrialToast'));
    openPro('handsfree');
  }
  function startHandsfree(kind) {
    if (hf.active && hf.kind === kind) { stopHandsfree(); return; }
    if (kind === 'vocab' && !vocabReady()) {
      loadVocabChunks(function () { startHandsfree(kind); });
      return;
    }
    var hfNeed = { patterns: 'patx2', business: 'biz', humor: 'hum', literal: 'lit', connectors: 'con', survival: 'survx2' }[kind];
    if (hfNeed && !lazyReady(hfNeed)) { ensureData(hfNeed, function () { startHandsfree(kind); }); return; }
    stopLoop(true);
    stopHandsfree(true);
    var list = hfList(kind);
    if (!list.length) { showToast(t('handsfreeEmpty')); return; }
    if (!loopSupported()) { showToast(t('ttsUnsupported')); return; }
    var token = ++hf.token;
    hf.active = true; hf.kind = kind; hf.list = list; hf.idx = 0; hf.trial = !isPro();
    $$('[data-handsfree]').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
    var btn = $('[data-handsfree="' + kind + '"]');
    if (btn) { btn.classList.add('is-on'); btn.setAttribute('aria-pressed', 'true'); }
    questStep('listen');
    hfStep(token);
  }
  function hfSkip() {
    if (!hf.active) return;
    var token = hf.token;
    if (hf.timer) { window.clearTimeout(hf.timer); hf.timer = 0; }
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    hf.idx++;
    hfNext(token);
  }
  function handsfreeState() { return { active: hf.active, kind: hf.kind, idx: hf.idx, total: hf.list.length, trial: hf.trial }; }

  /* ═══════════════ Modals, Pro & toast ═══════════════ */
  var proReason = null;
  var REASON_KEY = { survival: 'proNoteSurvival', regional: 'proNoteRegional', textbook: 'proNoteTextbook', patterns: 'proNotePatterns', vocab: 'proNoteVocab', vibe: 'proNoteVibe', rizz: 'proNoteRizz', generic: 'proNoteGeneric', srs: 'proNoteSrs', tonequiz: 'proNoteToneQuiz', mic: 'proNoteMic', handsfree: 'proNoteHandsfree', business: 'proNoteBusiness', humor: 'proNoteHumor', literal: 'proNoteLiteral', connectors: 'proNoteConnectors' };
  function syncModalOpen() {
    var any = false;
    ['#proModal', '#gSearchModal', '#srsModal', '#vibeLabModal'].forEach(function (sel) {
      var m = $(sel);
      if (m && !m.hidden) any = true;
    });
    document.body.classList.toggle('modal-open', any);
  }
  function closeModal(id) {
    var m = document.getElementById(id);
    if (!m || m.hidden) return;
    m.hidden = true;
    syncModalOpen();
  }
  function updateProView() {
    var note = $('#proNote');
    if (note) note.textContent = t(REASON_KEY[proReason] || 'proNoteGeneric');
    updateProPill();
  }
  function openPro(reason) {
    proReason = reason || null;
    $('#proModal').hidden = false;
    document.body.classList.add('modal-open');
    updateProView();
    var c = $('#proModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function closePro() { closeModal('proModal'); }

  var toastTimer = null;
  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('show'); }, 2400);
  }
  function launchConfetti() {
    try {
      var layer = document.createElement('div');
      layer.className = 'confetti-layer';
      layer.setAttribute('aria-hidden', 'true');
      var em = ['🎉', '✨', '🔥', '⭐', '🎊'];
      var h = '';
      for (var i = 0; i < 18; i++) {
        h += '<span style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-delay:' + (Math.random() * 0.35).toFixed(2) + 's">' + em[i % em.length] + '</span>';
      }
      layer.innerHTML = h;
      document.body.appendChild(layer);
      window.setTimeout(function () { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 1700);
    } catch (e) {}
  }

  /* ═══════════════ 🖼️ 9:16 TRAVEL EMERGENCY WALLPAPER (client-side canvas 1080×1920) ═══════════════ */
  var EW_PHRASES = {
    peanut: 'Tenho alergia grave a amendoim.',
    pork: 'Eu não como carne de porco.',
    shellfish: 'Tenho alergia a frutos do mar.',
    mild: 'Por favor, pouco apimentado.',
    veg: 'Sou vegetariano.'
  };
  var EW_FONT = '"Pretendard", "Noto Sans CJK KR", "Noto Sans", "Helvetica Neue", Arial, sans-serif';
  var ewCanvasEl = null, ewLogoImg = null;
  function ewLoadLogo(cb) {
    if (ewLogoImg && ewLogoImg.complete && ewLogoImg.naturalWidth) { cb(); return; }
    var img = new Image();
    img.onload = function () { ewLogoImg = img; cb(); };
    img.onerror = function () { ewLogoImg = null; cb(); };
    img.src = 'assets/malpop-3d-handflag-portuguese-256.webp';
  }
  function ewRR(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  function ewFit(g, text, weight, size, maxW) {
    var s = size;
    while (s > 22) { g.font = weight + ' ' + s + 'px ' + EW_FONT; if (g.measureText(text).width <= maxW) break; s -= 2; }
    return s;
  }
  function ewDraw() {
    var c = ewCanvasEl || (ewCanvasEl = document.createElement('canvas'));
    c.width = 1080; c.height = 1920; c.style.display = 'none';
    if (!c.parentNode) document.body.appendChild(c);
    var g = c.getContext('2d');
    var W = 1080, H = 1920, PAD = 64, TOP = Math.round(H * 0.28); /* top 28% left empty for the lock-screen clock */
    g.fillStyle = '#FBF5EA'; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,94,26,0.10)';
    g.beginPath(); g.arc(W - 20, 0, 230, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(10, H, 260, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#FF5E1A'; g.fillRect(0, TOP, 14, H - TOP);
    g.textBaseline = 'top'; g.textAlign = 'left';
    var y = TOP + 22;
    g.fillStyle = '#A6380B'; g.font = '800 32px ' + EW_FONT; g.fillText('EMERGÊNCIA DE VIAGEM', PAD, y); y += 44;
    g.fillStyle = '#15243F'; g.font = '800 68px ' + EW_FONT; g.fillText('Números de emergência', PAD, y); y += 86;
    var nums = [['190', 'Polícia · Police'], ['192', 'SAMU · Ambulance'], ['193', 'Bombeiros · Fire'], ['112', 'Portugal · Europa']];
    nums.forEach(function (n) {
      ewRR(g, PAD, y, W - 2 * PAD, 104, 26); g.fillStyle = '#FFFFFF'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#EFE5D3'; g.stroke();
      g.fillStyle = '#FF5E1A'; g.font = '800 78px ' + EW_FONT; g.fillText(n[0], PAD + 26, y + 9);
      var lx = PAD + 272, maxW = W - PAD - 24 - lx;
      g.fillStyle = '#15243F'; g.font = '800 34px ' + EW_FONT;
      var words = n[1].split(' '), line1 = '', line2 = '';
      words.forEach(function (w) {
        var cand = line1 ? line1 + ' ' + w : w;
        if (g.measureText(cand).width <= maxW || !line1) line1 = cand; else line2 = line2 ? line2 + ' ' + w : w;
      });
      if (line2) { g.fillText(line1, lx, y + 12); g.fillText(line2, lx, y + 54); }
      else g.fillText(line1, lx, y + 32);
      y += 116;
    });
    /* selected food / allergy phrases — big Portuguese text the learner can simply show */
    var picks = [];
    $$('[data-ew]').forEach(function (b) { if (b.checked && EW_PHRASES[b.getAttribute('data-ew')]) picks.push(EW_PHRASES[b.getAttribute('data-ew')]); });
    if (picks.length) {
      y += 12;
      g.fillStyle = '#A6380B'; g.font = '800 32px ' + EW_FONT; g.fillText('PRECISO EVITAR', PAD, y); y += 46;
      picks.forEach(function (ph) {
        ewRR(g, PAD, y, W - 2 * PAD, 84, 22); g.fillStyle = '#FFFFFF'; g.fill();
        g.lineWidth = 3; g.strokeStyle = '#FFCBB4'; g.stroke();
        g.fillStyle = '#FF5E1A'; g.beginPath(); g.arc(PAD + 40, y + 42, 10, 0, Math.PI * 2); g.fill();
        var fs = ewFit(g, ph, '800', 44, W - 2 * PAD - 96);
        g.fillStyle = '#15243F'; g.font = '800 ' + fs + 'px ' + EW_FONT; g.fillText(ph, PAD + 70, y + (84 - fs) / 2 - 1);
        y += 96;
      });
    }
    var placeEl = document.getElementById('ewPlace');
    var place = placeEl ? String(placeEl.value || '').trim().slice(0, 60) : '';
    if (place) {
      y += 8;
      ewRR(g, PAD, y, W - 2 * PAD, 112, 24); g.fillStyle = '#FFE9DE'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#FFCBB4'; g.stroke();
      g.fillStyle = '#A6380B'; g.font = '800 30px ' + EW_FONT; g.fillText('Por favor, me leve a:', PAD + 28, y + 14);
      var ps = ewFit(g, place, '800', 46, W - 2 * PAD - 56);
      g.fillStyle = '#15243F'; g.font = '800 ' + ps + 'px ' + EW_FONT; g.fillText(place, PAD + 28, y + 54);
      y += 122;
    }
    /* bottom watermark: 3D Brazilian-flag Malpopi + MalPop Portuguese + pt.malpop.com + share line */
    var by = H - 206;
    if (ewLogoImg) {
      try {
        g.save(); ewRR(g, PAD, by, 136, 136, 30); g.clip();
        g.drawImage(ewLogoImg, PAD, by, 136, 136); g.restore();
      } catch (e) {}
    }
    var tx = PAD + 156;
    g.font = '800 44px ' + EW_FONT;
    var ww = g.measureText('Mal').width;
    g.fillStyle = '#15243F'; g.fillText('Mal', tx, by + 8);
    g.fillStyle = '#FF5E1A'; g.fillText('Pop', tx + ww, by + 8);
    g.fillStyle = '#15243F'; g.font = '800 34px ' + EW_FONT; g.fillText('pt.malpop.com', tx, by + 64);
    g.fillStyle = '#5C6577'; g.font = '600 26px ' + EW_FONT; g.fillText('Compartilhe com seu companheiro de viagem · pt.malpop.com', PAD, by + 152);
  }
  function ewShowPreview() {
    var c = ewCanvasEl;
    if (!c) return '';
    var url = c.toDataURL('image/png');
    var img = $('#ewImg'); if (img) img.src = url;
    var pv = $('#ewPreview'); if (pv) pv.hidden = false;
    var dl = $('#ewDownload'); if (dl) dl.href = url;
    return url;
  }
  function ewDownload(url) {
    try {
      var a = document.createElement('a');
      a.href = url; a.download = 'malpop-portuguese-emergency-wallpaper.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (e) {}
  }
  function ewGenerate(autoDownload) {
    ewLoadLogo(function () {
      ewDraw();
      var url = ewShowPreview();
      if (autoDownload) { ewDownload(url); showToast(t('ewSavedToast')); }
    });
  }
  function ewShare() {
    ewLoadLogo(function () {
      ewDraw();
      var c = ewCanvasEl;
      function fallback() { var url = ewShowPreview(); ewDownload(url); showToast(t('ewSavedToast')); }
      try {
        if (c.toBlob) {
          c.toBlob(function (blob) {
            if (!blob) { fallback(); return; }
            try {
              var file = new File([blob], 'malpop-portuguese-emergency-wallpaper.png', { type: 'image/png' });
              if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
                navigator.share({ files: [file], title: t('ewShareTitle'), text: 'MalPop Portuguese · ' + t('ewShareTitle') + ' · pt.malpop.com' }).catch(function () {});
              } else fallback();
            } catch (e) { fallback(); }
          }, 'image/png');
        } else fallback();
      } catch (e) { fallback(); }
    });
  }

  /* ═══════════════ Events ═══════════════ */
  function prSelect(id) {
    state.prSel = id;
    renderPron();
    var it = pronById(id);
    if (it) speak(it.head.split(' · ')[0], 1, 'pt-BR');
  }

  function onDocClick(e) {
    var tgt = e.target;
    if (!tgt || !tgt.closest) return;

    // language switch
    var lb = tgt.closest('#langSwitch .lang-btn');
    if (lb) { setLang(lb.getAttribute('data-lang')); return; }

    // tabs
    var tb = tgt.closest('.mode-tab');
    if (tb) { selectTab(tb.getAttribute('data-tab')); return; }

    // 💘 Rizz quick-jump chip (home → Vibe tab · Rizz mode)
    if (tgt.closest('#rizzChip')) { gsJump('rizz'); return; }

    // global search button + sheet
    if (tgt.closest('#gSearchBtn')) { openGSearch(); return; }
    if (tgt.closest('#micBtn')) { toggleMic(); return; }
    var hfb = tgt.closest('[data-handsfree]');
    if (hfb) { startHandsfree(hfb.getAttribute('data-handsfree')); return; }
    if (tgt.closest('[data-hf-stop]')) { stopHandsfree(); return; }
    if (tgt.closest('[data-hf-next]')) { hfSkip(); return; }
    if (tgt.closest('#gSearchClose') || tgt.closest('#gSearchBackdrop')) { closeGSearch(); return; }
    var ggo = tgt.closest('[data-gsearch-go]');
    if (ggo) { gsJump(ggo.getAttribute('data-gsearch-go')); return; }

    // modal generic close ([data-close="id"])
    var dc = tgt.closest('[data-close]');
    if (dc) { closeModal(dc.getAttribute('data-close')); return; }

    // pro modal
    if (tgt.closest('#proTopBtn')) { openPro('generic'); return; }
    if (tgt.closest('#proCloseBtn') || tgt.closest('#proBackdrop')) { closePro(); return; }
    if (tgt.closest('#proCtaBtn')) { showToast(t('soonToast')); return; }
    if (tgt.closest('#qaToggleBtn')) {
      var on = !isPro();
      setPro(on);
      showToast(on ? t('proUnlockedToast') : t('proLockedToast'));
      return;
    }
    var po = tgt.closest('[data-pro-open]');
    if (po) { openPro(po.getAttribute('data-pro-open')); return; }

    // 🖼️ 9:16 emergency wallpaper
    if (tgt.closest('#ewGenerate')) { ewGenerate(true); return; }
    if (tgt.closest('#ewShare')) { ewShare(); return; }
    if (tgt.closest('#ewDownload')) { if (!ewCanvasEl || $('#ewDownload').getAttribute('href') === '#') { ewGenerate(false); return false; } return; }

    // 🔥 quest actions
    var qg = tgt.closest('[data-quest-go]');
    if (qg) { selectTab(qg.getAttribute('data-quest-go')); window.scrollTo(0, 0); return; }
    if (tgt.closest('[data-open-srs]')) { openSrs(); return; }
    if (tgt.closest('[data-open-vibelab]')) { openVibeLab(); return; }

    // 🔁 SRS controls
    if (tgt.closest('[data-srs-show]')) { if (srsSession) { srsSession.revealed = true; renderSrs(); } return; }
    if (tgt.closest('[data-srs-good]')) { srsRate(true); return; }
    if (tgt.closest('[data-srs-bad]')) { srsRate(false); return; }
    if (tgt.closest('[data-srs-next]')) { srsNext(); return; }
    if (tgt.closest('[data-srs-reopen]')) { openSrs(); return; }
    var srsb = tgt.closest('[data-srs-add]');
    if (srsb) { srsAddFromKey(srsb.getAttribute('data-srs-add')); return; }

    // 🌡️ Vibe Lab controls
    var tqp = tgt.closest('[data-tq-pick]');
    if (tqp) { tqPick(parseInt(tqp.getAttribute('data-tq-pick'), 10)); return; }
    if (tgt.closest('[data-tq-next]')) { tqNext(); return; }
    if (tgt.closest('[data-tq-save]')) { tqSaveSet(); return; }
    if (tgt.closest('[data-tq-practice]')) { tqPracticeMore(); return; }

    // 🔁 3x loop buttons
    var lb3 = tgt.closest('[data-loop3]');
    if (lb3) { speakLoop3(lb3.getAttribute('data-loop3'), lb3); return; }

    // static speak buttons (data-speak)
    var sb = tgt.closest('[data-speak]');
    if (sb) {
      var text = sb.getAttribute('data-speak');
      var rate = parseFloat(sb.getAttribute('data-rate') || '1');
      var slang = sb.getAttribute('data-lang') || 'pt-BR';
      speak(text, rate, slang);
      if (sb.getAttribute('data-pulse')) pulse(sb);
      return;
    }

    // Pron filter pills & tiles
    var pp = tgt.closest('[data-pr-filter]');
    if (pp) { state.prFilter = pp.getAttribute('data-pr-filter'); renderPron(); return; }
    var pt = tgt.closest('[data-pr]');
    if (pt) { prSelect(pt.getAttribute('data-pr')); pulse($('.pr-tile.is-sel')); return; }

    // Survival category pills
    var sp = tgt.closest('[data-surv-cat]');
    if (sp) { state.survCat = sp.getAttribute('data-surv-cat'); state.survPage = 1; renderSurv(); return; }
    if (tgt.closest('#survMore')) { state.survPage++; renderSurv(); return; }
    if (tgt.closest('#survSearchClear')) {
      state.survQuery = ''; state.survPage = 1;
      var inp = $('#survSearch'); if (inp) { inp.value = ''; inp.focus(); }
      renderSurv();
      return;
    }
    var star = tgt.closest('[data-star]');
    if (star) {
      var sid = star.getAttribute('data-star');
      if (state.saved[sid]) { delete state.saved[sid]; showToast(t('survSavedOff')); }
      else { state.saved[sid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveSaved();
      renderSurv();
      return;
    }
    var lcard = tgt.closest('.surv-card.is-locked');
    if (lcard && !tgt.closest('button')) { openPro('survival'); return; }

    // Vocab pills / search clear / show more / bookmark / locked card
    var vcp = tgt.closest('[data-voc-cat]');
    if (vcp) { state.vocCat = vcp.getAttribute('data-voc-cat'); state.vocPage = 1; renderVocab(); return; }
    if (tgt.closest('#vocMore')) { state.vocPage++; renderVocab(); return; }
    if (tgt.closest('#vocSearchClear')) {
      state.vocQuery = ''; state.vocPage = 1;
      var vinp = $('#vocSearch'); if (vinp) { vinp.value = ''; vinp.focus(); }
      renderVocab();
      var vclr = $('#vocSearchClear'); if (vclr) vclr.hidden = true;
      return;
    }
    var vsb = tgt.closest('[data-voc-star]');
    if (vsb) {
      var vsid = vsb.getAttribute('data-voc-star');
      if (state.vocSaved[vsid]) { delete state.vocSaved[vsid]; showToast(t('survSavedOff')); }
      else { state.vocSaved[vsid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVocSaved();
      renderVocab();
      return;
    }
    var vlock = tgt.closest('.voc-card.is-locked');
    if (vlock && !tgt.closest('button')) { openPro('vocab'); return; }

    // Vibe / Rizz mode switch and filters
    var vmode = tgt.closest('[data-vibe-mode]');
    if (vmode) { state.vibeMode = vmode.getAttribute('data-vibe-mode'); renderVibe(); return; }
    var vbc = tgt.closest('[data-vb-cat]');
    if (vbc) { state.vibeCat = vbc.getAttribute('data-vb-cat'); state.vibePage = 1; renderVibeSlider(); return; }
    if (tgt.closest('#vibeMore')) { state.vibePage++; renderVibeSlider(); return; }
    var rgr = tgt.closest('[data-rizz-group]');
    if (rgr) { state.rizzGroup = rgr.getAttribute('data-rizz-group'); state.rizzPage = 1; renderRizz(); return; }
    if (tgt.closest('#rizzMore')) { state.rizzPage++; renderRizz(); return; }
    var vset = tgt.closest('[data-vb-set]');
    if (vset) {
      var vsetId = vset.getAttribute('data-vb-set');
      var vsetLv = parseInt(vset.getAttribute('data-vb-lv'), 10);
      if (vsetLv === 0 || vsetLv === 1 || vsetLv === 2) { state.vibeSel[vsetId] = vsetLv; updateVibeCard(vsetId); }
      return;
    }
    var vbs = tgt.closest('[data-vb-star]');
    if (vbs) {
      var vbid = vbs.getAttribute('data-vb-star');
      if (state.vbSaved[vbid]) { delete state.vbSaved[vbid]; showToast(t('survSavedOff')); }
      else { state.vbSaved[vbid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVbSaved();
      renderVibe();
      return;
    }
    var vbl = tgt.closest('.vb-card.is-locked');
    if (vbl && !tgt.closest('button') && !tgt.closest('input')) { openPro('vibe'); return; }
    var rzl = tgt.closest('.rz-card.is-locked');
    if (rzl && !tgt.closest('button')) { openPro('rizz'); return; }

    // Patterns level pills
    var pl = tgt.closest('[data-pat-level]');
    if (pl) { state.patLevel = pl.getAttribute('data-pat-level'); state.patPage = 1; renderPatterns(); return; }
    if (tgt.closest('#patMore')) { state.patPage++; renderPatterns(); return; }
    if (tgt.closest('#patSearchClear')) {
      state.patQuery = '';
      var pinp = $('#patSearch'); if (pinp) { pinp.value = ''; pinp.focus(); }
      renderPatterns();
      return;
    }
    var lpcard = tgt.closest('.pat-card.is-locked');
    if (lpcard && !tgt.closest('button')) { openPro('patterns'); return; }

    // v2.0 packs — category pills, show more, locked cards
    var bzp = tgt.closest('[data-bz-cat]');
    if (bzp) { state.bzCat = bzp.getAttribute('data-bz-cat'); state.bzPage = 1; renderBusiness(); return; }
    if (tgt.closest('#bizMore')) { state.bzPage++; renderBusiness(); return; }
    var bzl = tgt.closest('.bz-card.is-locked');
    if (bzl && !tgt.closest('button')) { openPro('business'); return; }
    var hmp = tgt.closest('[data-hm-cat]');
    if (hmp) { state.hmCat = hmp.getAttribute('data-hm-cat'); state.hmPage = 1; renderHumor(); return; }
    if (tgt.closest('#humMore')) { state.hmPage++; renderHumor(); return; }
    var hml = tgt.closest('.hm-card.is-locked');
    if (hml && !tgt.closest('button')) { openPro('humor'); return; }
    var ltp = tgt.closest('[data-lt-cat]');
    if (ltp) { state.ltCat = ltp.getAttribute('data-lt-cat'); state.ltPage = 1; renderLiteral(); return; }
    if (tgt.closest('#litMore')) { state.ltPage++; renderLiteral(); return; }
    var ltl = tgt.closest('.lt-card.is-locked');
    if (ltl && !tgt.closest('button')) { openPro('literal'); return; }
    var gwp = tgt.closest('[data-gw-cat]');
    if (gwp) { state.gwCat = gwp.getAttribute('data-gw-cat'); state.gwPage = 1; renderConnectors(); return; }
    if (tgt.closest('#connMore')) { state.gwPage++; renderConnectors(); return; }
    var gwl = tgt.closest('.gw-card.is-locked');
    if (gwl && !tgt.closest('button')) { openPro('connectors'); return; }

    // Pro lock rows
    var lr = tgt.closest('[data-pro]');
    if (lr) { openPro(lr.getAttribute('data-pro')); return; }

    // Regional pills & accordion
    var dp = tgt.closest('[data-dial-region]');
    if (dp) { state.dialRegion = dp.getAttribute('data-dial-region'); state.dialOpen = null; renderRegional(); return; }
    var dt = tgt.closest('[data-dial-toggle]');
    if (dt) {
      var did = dt.getAttribute('data-dial-toggle');
      state.dialOpen = (state.dialOpen === did) ? null : did;
      renderRegional();
      return;
    }

    // Quiz
    if (tgt.closest('[data-quiz-back]')) { state.quiz.view = 'levels'; state.quiz.level = null; renderQuiz(); return; }
    var qs = tgt.closest('[data-quiz-start]');
    if (qs) { startQuiz(qs.getAttribute('data-quiz-start')); return; }
    var qo = tgt.closest('[data-qz-opt]');
    if (qo) {
      if (state.quiz.answered) return;
      var i = parseInt(qo.getAttribute('data-qz-opt'), 10);
      state.quiz.chosen = i;
      state.quiz.answered = true;
      var curq = state.quiz.qs[state.quiz.idx];
      if (i === curq.correct) state.quiz.score++;
      else if (curq.snap) srsAdd(curq.snap, { wrong: true, toast: t('tqWrongAdded') });
      renderQuizQuestion();
      return;
    }
    if (tgt.closest('[data-quiz-next]')) {
      state.quiz.idx++;
      state.quiz.answered = false;
      state.quiz.chosen = -1;
      if (state.quiz.idx >= state.quiz.qs.length) {
        var lv = null;
        LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
        if (lv) saveQuizBest(lv.id, state.quiz.score, state.quiz.qs.length);
        state.quiz.view = 'result';
        questStep('quiz');
      }
      renderQuiz();
      return;
    }
    if (tgt.closest('[data-quiz-share]')) { shareResult(); return; }
  }

  function onDocInput(e) {
    var tgt = e.target;
    if (!tgt) return;
    if (tgt.id === 'survSearch') { state.survQuery = tgt.value || ''; state.survPage = 1; renderSurv(); }
    else if (tgt.id === 'patSearch') { state.patQuery = tgt.value || ''; state.patPage = 1; renderPatterns(); }
    else if (tgt.id === 'vocSearch') { state.vocQuery = tgt.value || ''; state.vocPage = 1; renderVocab(); }
    else if (tgt.id === 'gSearchInput') { state.gsQuery = tgt.value || ''; gsRender(); }
    if (tgt.getAttribute && tgt.getAttribute('data-vb-range')) {
      var rid = tgt.getAttribute('data-vb-range');
      var lv = parseInt(tgt.value, 10);
      if (lv === 0 || lv === 1 || lv === 2) { state.vibeSel[rid] = lv; updateVibeCard(rid); }
    }
  }
  function onDocKey(e) {
    if (e.key === 'Escape') {
      if (loop.active) stopLoop();
      if (hf.active) stopHandsfree();
      if (micState.active) stopMic();
      closeGSearch(); closePro();
      if ($('#srsModal') && !$('#srsModal').hidden) closeModal('srsModal');
      if ($('#vibeLabModal') && !$('#vibeLabModal').hidden) closeModal('vibeLabModal');
    }
  }
  function onPhon() {
    var cb = $('#phonToggle');
    state.phon = cb ? !!cb.checked : true;
    store.set(LS.phon, state.phon ? '1' : '0');
    document.body.classList.toggle('phon-off', !state.phon);
  }

  /* ═══════════════ Init ═══════════════ */
  function detectLang() {
    var saved = store.get(LS.lang);
    if (saved && LANGS.indexOf(saved) !== -1) return saved;
    try {
      var nav = String(navigator.language || navigator.userLanguage || '').toLowerCase();
      var code = nav.split('-')[0];
      if (code === 'zh') return 'zh';
      if (LANGS.indexOf(code) !== -1) return code;
    } catch (e) {}
    return 'en';
  }
  function init() {
    state.lang = detectLang();
    var ph = store.get(LS.phon);
    state.phon = ph !== '0';
    var cb = $('#phonToggle');
    if (cb) { cb.checked = state.phon; }
    document.body.classList.toggle('phon-off', !state.phon);
    loadSaved();
    loadVocSaved();
    loadVbSaved();
    srsLoad();

    document.documentElement.lang = state.lang;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    questLoad();
    renderQuest();
    updateStreakBadge();
    updateProPill();
    updateMicUI();
    window.addEventListener('load', function () { if (!vocabReady()) loadVocabChunks(); });

    document.addEventListener('click', onDocClick);
    document.addEventListener('input', onDocInput);
    document.addEventListener('keydown', onDocKey);
    if (cb) cb.addEventListener('change', onPhon);

    selectTab(state.tab);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* QA hook (used by the verification script) */
  window.MalPopPT = {
    state: state,
    t: t,
    setLang: setLang,
    selectTab: selectTab,
    isPro: isPro,
    _setPro: setPro,
    speak: speak,
    speakLoop3: speakLoop3,
    sampleAudioMap: SAMPLE_AUDIO_MAP,
    sampleAudioFile: sampleAudioFile,
    sampleAudioPlay: sampleAudioPlay,
    stopSampleAudio: stopSampleAudio,
    b2AudioFor: b2AudioFor,
    b2AudioMap: B2_AUDIO_MAP,
    b2AudioBase: B2_AUDIO_BASE,
    b2AudioDir: B2_AUDIO_DIR,
    sampleAudioState: function () { return { last: sampleAudio.last, playing: sampleAudio.playing }; },
    stopLoop: stopLoop,
    openPro: openPro,
    startQuiz: startQuiz,
    vocabData: vocabData,
    vibeData: vibeData,
    rizzData: rizzData,
    pronData: pronData,
    survival: survival,
    regionalData: regionalData,
    textbookData: textbookData,
    patternsData: patternsData,
    businessData: businessData,
    humorData: humorData,
    literalData: literalData,
    connectorsData: connectorsData,
    ensureData: ensureData,
    lazyReady: lazyReady,
    renderBusiness: renderBusiness,
    renderHumor: renderHumor,
    renderLiteral: renderLiteral,
    renderConnectors: renderConnectors,
    afterDataLoaded: afterDataLoaded,
    questStep: questStep,
    renderQuest: renderQuest,
    openGSearch: openGSearch,
    closeGSearch: closeGSearch,
    gsIndex: gsIndex,
    gsRefresh: gsRefresh,
    vocabReady: vocabReady,
    loadVocabChunks: loadVocabChunks,
    micLocales: MIC_LOCALES,
    micSupported: micSupported,
    toggleMic: toggleMic,
    stopMic: stopMic,
    micState: function () { return { active: micState.active }; },
    startHandsfree: startHandsfree,
    stopHandsfree: stopHandsfree,
    handsfreeSkip: hfSkip,
    handsfreeState: handsfreeState,
    openSrs: openSrs,
    openVibeLab: openVibeLab,
    srsDueList: srsDueList,
    srsAdd: srsAdd,
    srsLoad: srsLoad,
    tqState: function () { return tqState; },
    srsSession: function () { return srsSession; },
    questState: function () { return questState; },
    ewGenerate: ewGenerate,
    ewDraw: ewDraw,
    ewCanvas: function () { return ewCanvasEl; }
  };
})();
