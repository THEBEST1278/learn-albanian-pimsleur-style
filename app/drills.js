// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Albanian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["Më quajnë Drita.", "My name is Drita."], ["Jam mirë, faleminderit.", "I'm fine, thank you."], ["Përshëndetje, si jeni?", "Hello, how are you?"], ["Natën e mirë, shihemi!", "Good night, see you!"]),
  S("getting-by", ["Më falni, nuk kuptoj.", "Excuse me, I don't understand."], ["A flisni pak anglisht?", "Do you speak a little English?"], ["Edhe një herë, më ngadalë, ju lutem.", "Once more and slowly, please."], ["E di çfarë do të thotë.", "I know what it means."]),
  S("numbers", ["Njëzet e pesë.", "Twenty-five."], ["Tridhjetë e tetë.", "Thirty-eight."], ["Jam pesëdhjetë vjeç.", "I'm fifty years old."], ["Dy mijë e treqind.", "Two thousand three hundred."]),
  S("money", ["Sa kushton kafeja?", "How much is the coffee?"], ["Është shumë shtrenjtë këtu.", "It's very expensive here."], ["Nuk kam kartë.", "I don't have a card."], ["A ka bankomat këtu?", "Is there a cash machine here?"]),
  S("want-have-can", ["Dua çaj.", "I want tea."], ["S'kam kohë për kafe.", "I don't have time for coffee."], ["A ka ujë të ftohtë?", "Is there cold water?"], ["Duhet të ikësh?", "Do you have to go?"]),
  S("question-words", ["Kush është atje?", "Who is there?"], ["Kur shkon në shtëpi?", "When are you going home?"], ["Pse nuk e di?", "Why don't you know?"], ["Nga është Drita?", "Where is Drita from?"]),
  S("cafe", ["Dy kafe, ju lutem.", "Two coffees, please."], ["Çaj me qumësht, pa sheqer.", "Tea with milk, without sugar."], ["Edhe një birrë.", "One more beer."], ["Një tavolinë për tre, ju lutem.", "A table for three, please."]),
  S("food", ["Nuk ha peshk.", "I don't eat fish."], ["Më pëlqen supa.", "I like soup."], ["A keni perime?", "Do you have vegetables?"], ["Bukë me djathë, ju lutem.", "Bread and cheese, please."]),
  S("market", ["Sa kushton ajo?", "How much is that one?"], ["A keni një numër më të vogël?", "Do you have a smaller size?"], ["Një kilogram qepë, ju lutem.", "A kilo of onions, please."], ["Dyqani është mbyllur.", "The shop is closed."]),
  S("directions", ["Banka është në të djathtë.", "The bank is on the right."], ["A është larg hoteli?", "Is the hotel far?"], ["Ecni drejt, pastaj kthehuni djathtas.", "Go straight on and then right."], ["Kisha është përballë stacionit.", "The church is opposite the station."]),
  S("transport", ["Kur niset autobusi për në Tiranë?", "When does the bus to Tirana leave?"], ["Tri bileta, ju lutem.", "Three tickets, please."], ["Avioni ka vonesë.", "The plane is delayed."], ["Ku është stacioni i taksive?", "Where is the taxi rank?"]),
  S("airport", ["Ku është valixhja ime?", "Where is my suitcase?"], ["Do të rri një javë.", "I'm staying one week."], ["Jam këtu me familjen.", "I'm here with my family."], ["Më duhet një taksi për në hotel.", "I need a taxi to the hotel."]),
  S("hotel", ["Një dhomë për dy net.", "A room for two nights."], ["Ku është çelësi im?", "Where is my key?"], ["Ashensori nuk punon.", "The lift isn't working."], ["Në çfarë ore është mëngjesi?", "What time is breakfast?"]),
  S("about-you", ["Jetoj në Tiranë.", "I live in Tirana."], ["Burri im është mësues.", "My husband is a teacher."], ["A po mëson shqip?", "Are you learning Albanian?"], ["Motra ime jeton në Londër.", "My sister lives in London."]),
  S("family", ["Vëllai im ka dy fëmijë.", "My brother has two children."], ["Ky është gjyshi im.", "This is my grandpa."], ["A ke motër?", "Do you have a sister?"], ["Mami është nga Durrësi.", "My mum is from Durrës."]),
  S("free-time", ["A di të gatuash?", "Can you cook?"], ["Në fundjavë luaj futboll.", "I play football at the weekend."], ["Më pëlqen të notoj.", "I like swimming."], ["Shkojmë në det!", "Let's go to the sea!"]),
  S("days", ["Nesër është e shtunë.", "Tomorrow is Saturday."], ["Të hënën punoj.", "On Monday I work."], ["Dje ishte e diel.", "Yesterday was Sunday."], ["Shihemi të premten në mbrëmje.", "See you on Friday evening."]),
  S("telling-time", ["Ora është pesë.", "It's five o'clock."], ["Filmi është në tetë.", "The film is at eight."], ["Do të vij pas njëzet minutash.", "I'll come in twenty minutes."], ["Një e gjysmë.", "It's half past one."]),
  S("weather", ["Nesër do të jetë kohë e bukur.", "Tomorrow it will be nice."], ["Sot nuk bie borë.", "It isn't snowing today."], ["Këtu në dimër është shumë ftohtë.", "In winter it's very cold here."], ["Ku është çadra ime?", "Where is my umbrella?"]),
  S("feelings", ["Pse je {>i|e} trishtuar?", "Why are you sad?"], ["Sot jam shumë {i|e} lodhur.", "I'm very tired today."], ["A ke frikë?", "Are you scared?"], ["Më ka marrë malli për ju.", "I miss you."]),
  S("health", ["A të dhemb koka?", "Do you have a headache?"], ["Më dhemb dora.", "My hand hurts."], ["Më duhet një ilaç.", "I need medicine."], ["Sot jam më mirë.", "I'm better today."]),
  S("phone", ["Më telefono nesër.", "Call me tomorrow."], ["Më dërgo një mesazh.", "Send me a message."], ["Ku është telefoni im?", "Where is my phone?"], ["Drita nuk është në shtëpi.", "Drita is not at home."]),
  S("city", ["A ka spital këtu?", "Is there a hospital here?"], ["Tirana është një qytet i bukur.", "Tirana is a beautiful city."], ["Një biletë për në muze, ju lutem.", "One ticket to the museum, please."], ["Ura është afër.", "The bridge is near."]),
  S("faith", ["Lexoj Biblën çdo ditë.", "I read the Bible every day."], ["Zoti është dashuri.", "God is love."], ["Lutemi së bashku.", "We pray together."], ["Gëzuar Krishtlindjet, gjithë familjes!", "Merry Christmas to the whole family!"]),
  S("reactions", ["Nuk besoj.", "I don't think so."], ["Është ide e shkëlqyer!", "That's a great idea!"], ["Ndoshta ke të drejtë.", "Maybe you're right."], ["Vërtet nuk e di?", "You really don't know?"]),
  S("home", ["Mami është në kuzhinë.", "Mum is in the kitchen."], ["A do edhe pak çaj?", "Do you want more tea?"], ["Buka ishte shumë e mirë.", "Lunch was delicious."], ["Ku është drita?", "Where is the light?"]),
  S("problems", ["Telefoni nuk punon.", "The phone isn't working."], ["Kam humbur çelësat.", "I've lost my keys."], ["Më ndihmoni, ju lutem.", "Help me, please."], ["Thirrni policinë!", "Call the police!"]),
  S("opinions", ["Nuk është shumë e rëndësishme.", "It isn't very important."], ["Shqipja nuk është e lehtë.", "Albanian isn't easy."], ["Mendoj se është e vërtetë.", "I think it's true."], ["Çfarë mendon ti?", "What do you think?"]),
  S("work", ["Shefi im është nga Amerika.", "My boss is from America."], ["Nesër nuk punoj.", "I'm not working tomorrow."], ["Takimi është në dhjetë.", "The meeting is at ten."], ["Më duhet një kompjuter i ri.", "I need a new computer."]),
  S("describing", ["Ke makinë të re?", "Do you have a new car?"], ["Uji është i ftohtë.", "The water is cold."], ["Ajo kala është shumë e vjetër.", "That castle is very old."], ["Më pëlqen bluja.", "I like the colour blue."]),
  S("past", ["Dje ra shi.", "It rained yesterday."], ["Ku ishe?", "Where were you?"], ["E pashë kalanë.", "I saw the castle."], ["Vitin e kaluar punova në Tiranë.", "Last year I worked in Tirana."]),
  S("future", ["Nesër do të punoj.", "I'll be working tomorrow."], ["Vitin tjetër do të shkoj në Shqipëri.", "Next year I'll go to Albania."], ["A do të vish të dielën?", "Will you come on Sunday?"], ["Do të rrimë këtu.", "We'll stay here."]),
  S("doing-now", ["Po pi kafe.", "I'm drinking coffee."], ["Fëmijët po flenë.", "The children are sleeping."], ["Çfarë po lexon?", "What are you reading?"], ["Tani nuk mund të flas.", "I can't talk now."]),
  S("comparing", ["Kjo kafe është më e mirë.", "This coffee is better."], ["Vëllai im është më i gjatë se babi.", "My brother is taller than dad."], ["Treni është më i shpejtë se autobusi.", "The train is faster than the bus."], ["Ku është birra më e mirë?", "Where is the best beer?"]),
  S("connectors", ["Dua të vij, por s'kam kohë.", "I want to come, but I have no time."], ["Dua diçka për të ngrënë dhe për të pirë.", "I want something to eat and to drink."], ["Nëse ke kohë, më telefono.", "If you have time, call me."], ["Nuk vij, sepse po bie shi.", "I won't come, because it's raining."]),
  S("story", ["Një ditë do të shkoj në Tiranë.", "One day I'll go to Tirana."], ["Në fund koha ishte e bukur.", "In the end the weather was nice."], ["Pas kësaj shkuam në shtëpi.", "After that we went home."], ["Është histori e gjatë.", "It's a long story."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
