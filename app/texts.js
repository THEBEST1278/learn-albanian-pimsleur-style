// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Albanian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["hapur", null, "Open"],
    ["sot mbyllur", null, "Closed today"],
    ["dalja", null, "Exit"],
    ["banjo", null, "Toilet"],
    ["farmaci", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Elira introduces herself", kind: "An introduction", lines: [
    ["përshëndetje! më quajnë Elira.", null, "Hello! My name is Elira."],
    ["jetoj në Tiranë.", null, "I live in Tirana."],
    ["jam tridhjetë vjeç dhe jam mësuese.", null, "I'm thirty, and I'm a teacher."],
    ["jam e martuar dhe kam dy fëmijë.", null, "I'm married and I have two children."],
    ["më pëlqen muzika.", null, "I like music."],
  ], questions: [
    ["How old is Elira?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["përshëndetje! më vjen keq, jam vonë.", null, "Hi! Sorry, I'm late."],
    ["po bie shumë shi.", null, "It's raining a lot."],
    ["jam në autobus.", null, "I'm on the bus."],
    ["pas dhjetë minutash jam në kafene.", null, "I'll be at the café in ten minutes."],
    ["kam shumë uri! shihemi!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["shko në pazar, të lutem.", null, "Please go to the market."],
    ["na duhen bukë, qumësht dhe vezë.", null, "We need bread, milk and eggs."],
    ["dhe një kilogram domate.", null, "And a kilo of tomatoes."],
    ["mos bli peshk: është shumë shtrenjtë.", null, "Don't buy fish: it's too expensive."],
    ["faleminderit! shihemi në mbrëmje.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Durrës", kind: "A message", lines: [
    ["përshëndetje! tani jam në Durrës.", null, "Hi! I'm in Durrës now."],
    ["jam këtu për herë të parë dhe është shumë bukur.", null, "This is my first time here, and it's very beautiful."],
    ["dje shkova në muze.", null, "Yesterday I went to the museum."],
    ["ushqimi është shumë i mirë dhe është lirë.", null, "The food is very good, and it's cheap."],
    ["nesër do të bjerë shi, prandaj po rri në hotel.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["më ka marrë malli për ty!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["përshëndetje, zemra ime! si je sot?", null, "Hello, my dear! How are you today?"],
    ["mami thotë se ke temperaturë.", null, "Your mum says you have a fever."],
    ["pi çaj dhe fli shumë.", null, "Drink tea and sleep a lot."],
    ["mos shko në punë nesër.", null, "Don't go to work tomorrow."],
    ["po lutem për ty.", null, "I'm praying for you."],
    ["shërim të shpejtë! Zoti të bekoftë!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["një ditë Drita shkoi në pazar.", null, "One day Drita went to the market."],
    ["papritur ajo tha: \"ku është portofoli im?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["ajo ishte shumë e shqetësuar.", null, "She was very worried."],
    ["një burrë tha: \"a është ky portofoli juaj?\"", null, "A man said: “Is this your wallet?”"],
    ["\"po! faleminderit!\" tha Drita.", null, "“Yes! Thank you!” said Drita."],
    ["në fund ajo ishte e lumtur. \"falë Zotit!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Drita go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
