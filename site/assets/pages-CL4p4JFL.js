import{_ as N,h as C,p as q,i as z,j as H,k as K,m as j,n as G,o as V,q as U,t as _,s as $,v as Q,w as Z,x as X}from"./index-JH-9rewv.js";function ee(e){const t=typeof e=="string"?e.normalize("NFC").trim().replace(/\s+/g," "):"";if(!t||t.length>60||!/[\p{L}\p{N}]/u.test(t))throw new Error("Nhập tên có chữ hoặc số, tối đa 60 ký tự.");return t}function te(e,t){const o=(a,n)=>{const i=new Set(a.map(s=>s.id));return n.filter(s=>!i.has(s.id))};e.saved=[...new Set([...e.saved,...t.saved])],e.tasks.push(...o(e.tasks,t.tasks)),e.attempts.push(...o(e.attempts,t.attempts)),e.attempts.sort((a,n)=>n.started-a.started),e.importedPrevious=!0}function f(e,t,o){return new Promise((a,n)=>{const i=e.transaction(t).objectStore(t).get(o);i.onsuccess=()=>a(i.result),i.onerror=()=>n(i.error)})}let A;function O(){return location.origin!=="https://thanh990522.github.io"||!/^\/ket-builder\/(index\.html)?$/.test(location.pathname)?null:(A||(A=new Promise((e,t)=>{const o=indexedDB.open("keyup:/gia-huy/");o.onupgradeneeded=()=>{o.transaction.abort(),e(null)},o.onsuccess=()=>e(o.result),o.onerror=()=>t(o.error)})),A)}const oe=e=>e===1?"learning":"learning:"+e;function D(e){return e||{active:1,people:[{id:1,name:""}]}}function ae(e,t,{action:o,name:a,id:n},i){if(o==="switch"){if(!e.people.some(r=>r.id===n))throw new Error("Không tìm thấy hồ sơ.");return{...e,active:n}}if(!["rename","add"].includes(o))throw new Error("Thao tác không hợp lệ.");const s=ee(a),h=o==="add";if(e.people.some(r=>(h||r.id!==t)&&r.name.toLocaleLowerCase("vi")===s.toLocaleLowerCase("vi")))throw new Error("Tên này đã có trên trình duyệt. Hãy chọn hồ sơ đó hoặc nhập tên khác.");const l=h?i():t,d={id:l,name:s},u=h?[...e.people,d]:e.people.map(r=>r.id===l?d:r);return{active:l,people:u}}const ne={12:[{keys:[["2"],["1"],["3"],["5"],["4"]]},{keys:[["My brother plays tennis once a week.","Once a week my brother plays tennis."],["Do you always have breakfast?"],["I drive to work every day.","Every day I drive to work."],["I often visit my sister at the weekend.","Often I visit my sister at the weekend."],["I never go to bed before midnight."],["My family usually eats dinner at 6 p.m.","Usually my family eats dinner at 6 p.m.","My family usually eat dinner at 6 p.m.","Usually my family eat dinner at 6 p.m."]]},{keys:[["What time do you usually get up?"],["Do you get up at a different time at the weekend?"],["What do you eat for breakfast?"],["Where do you have lunch?"]]},{keys:[null,null,null,null]}],14:[{keys:[["airport"],["stadium"],["garage"],["office"],["playground"],["hospital"],["college"],["factory"]]},{keys:[["help"],["would","’d"],["near","by","beside","opposite"],["turn","go"],["Is"],["Does"],["sells","has","offers"],["welcome"]]}],16:[{keys:[["post office"],["bank"],["dentist"],["library"],["hotel"],["chemist"],["tourist information"],["café"]]},{keys:[["Library"],["Tourist information centre"],["Tourist information centre"],["Bank"],["Library"],["Library"],["Bank"],["Tourist information centre"]]},{keys:[["The weather is very beautiful and I often stay on the beach."]]}],18:[{keys:[["lake"],["forest"],["island"],["plants"],["desert"],["river"],["field"],["mountains"]]},{keys:[["Really? I don’t understand that."],["Yes, but that’s a good thing."],["No, you don’t."],["That’s what I like!"],["No, it isn’t."],["Well, I don’t."]]}],20:[{keys:[["languages"],["biology"],["chemistry"],["physics"],["history"],["geography"],["mathematics"],["medicine"]]},{keys:[["broke"],["know"],["rode"],["lay"],["took"],["gave"],["see"],["go"]]}],22:[{keys:[["passport"],["luggage"],["airport"],["miss"],["seat"],["delay"],["passengers"],["pilot"]],initial:!0},{keys:[["True"],["False"],["False"],["True"],["False"],["False"],["True"],["True"]]},{keys:[["I saw my brother yesterday."]]}],24:[{keys:[["Who"],["How often"],["Whose"],["Which"],["How long"],["What"],["Where"],["When"]]},{keys:[["Thanks, that’s a lovely idea. + I’m afraid I’m busy then."]]}],26:[{keys:[["I have never been to Japan."],["She has worked here for three years."],["Have you ever climbed a mountain?"],["I have just seen your mum."],["Has the film started yet?"],["I have already finished my dinner."],["We have lived here for two months."],["I have always wanted to meet him!"]]},{keys:[["Saturday","on Saturday"],["no"],["yes"],["8","eight","8 o’clock","8:00","eight o’clock","8.00","at 8","at eight","at 8 o’clock","at eight o’clock","at 8:00","8 oclock","eight oclock"],["no"],["burgers","some burgers"],["jeans","his jeans"],["the woman’s laptop","woman’s laptop","the woman’s","woman’s","hers","the woman","the woman’s one","her laptop"]]}],28:[{keys:[["films"],["play"],["camera"],["cooking"],["meal"],["museum"],["video"],["instrument"]],initial:!0},{keys:[["Put books back in the correct place."],["We help people who want to stay in a hotel."],["Find out when to catch a bus or train here."],["Use coins or notes to buy a map here."],["The computer course begins on Monday."],["Phone this number if you can’t find your credit card."]]},{keys:[["There are lots of things to see here, and I’ve already seen the Statue of Liberty and the American Museum of Natural History."]]}],30:[{keys:[["play"],["do"],["go"],["play"],["play"],["do"],["go"],["go"],["play"]]},{keys:[null,null,null,null],sample:`1b Go is used for sports which have a name ending in -ing. Play is used for sports or games where you play against someone or against another team. Do is used for all other sports and games.
go + cycling, climbing, horse riding, sailing, skating, skateboarding, snowboarding, surfing, walking, windsurfing
play + badminton, baseball, basketball, cricket, hockey, rugby, table tennis, volleyball
do + jazz dance, gymnastics`},{keys:[["was cycling"],["saw"],["was playing"],["called"],["were you doing"],["were already playing"],["were playing"],["stopped"],["Did you go"],["forgot"],["lent"],["met"],["was fishing"]]},{keys:[null]}],32:[{keys:[["drum"],["band"],["musician"],["album"],["practice"],["keyboard"],["opera"],["record"]]},{keys:[["I’d prefer to go to a concert. + OK, that sounds good."],["I’m busy then, but maybe another day? + I’m sorry, I’m busy then."],["No, let’s do something else. + No, not just at the moment."],["Yes, I’d love to. + Yes, that’s a great idea."],["I don’t think she likes opera. + I might do that!"],["Maybe later? + Yeah, lovely!"],["No, don’t worry. + No, I’ll do it."],["Sure, why not? + That’s not a bad idea!"]]}],34:[{keys:[["bigger"],["biggest"],["worse"],["worst"],["faster"],["fastest"],["dirtier"],["dirtiest"],["more modern"],["most modern"],["healthier"],["healthiest"],["more popular"],["most popular"],["more crowded"],["most crowded"]]},{keys:[["worse"],["dirtier"],["most crowded"],["healthier"],["bigger"],["popular"],["fastest"],["modern"]]},{keys:[["3"],["4"],["1"],["5"],["2"]]},{keys:[null,null,null,null,null]},{keys:[["The thing I like most about it is the camera."]]}],36:[{keys:[["take"],["walk"],["work"],["is"],["have"],["closes"],["needs"],["want"]]},{keys:[["what"],["because"],["at"],["When"],["for"],["there"],["them"],["but"]]},{keys:[null]}],38:[{keys:[["may"],["Can"],["should"],["might"],["Would"],["couldn’t"],["Shall"],["mustn’t"]]},{keys:[["haven’t seen","have not seen"],["are you doing"],["am visiting","’m visiting"],["has lived","’s lived","has been living","’s been living"],["are you still studying","do you still study"],["am doing","’m doing"],["am working","’m working"],["want"]]},{keys:[null]}],40:[{keys:[["went"],["drove"],["was"],["saw"],["had"],["got"],["spent"],["ate"]]},{keys:[["Where are you going on holiday this year?"],["We need to be at the airport by ten."],["Next year I would like to go to Germany.","I would like to go to Germany next year."],["How are you getting to the airport?"],["I am going to China with my family.","I am going with my family to China."],["How long will you stay there?"],["We are going to stay in a small hotel."],["Are you going travelling by yourself?"]]},{keys:[["Now I’m writing a postcard to you and then I’m going to have lunch at the new restaurant on the beach."]]}],42:[{keys:[["is"],["take"],["but"],["used"],["are"],["I’m going"],["don’t you come"]]},{keys:[["Dear"],["Hi"],["name"],["best"],["soon"]]},{keys:[null]}],44:[{keys:[["uncle"],["cousin"],["grandmother"],["granddaughter"],["nephew"],["father"]]},{keys:[["Elsa Merton. That’s M-E-R-T-O-N."],["116, Greenwood Road."],["The fifth of October, 2000."],["0648 546824."]]}],46:[{keys:[["channel"],["fan"],["video games"],["exhibition"],["actor"],["screen"],["stage"],["movie"]]},{keys:[["I’d like to go to that concert."],["Are you going to the party tonight?"],["My friend Sara is going to be in a show."],["This isn’t Carla’s guitar."],["I’ve never been to the opera."],["I don’t like that artist."],["I think we’ll need to buy a ticket."],["Do you know where I live?"]],strict:!0},{keys:[["I’m having a day off next week and I would like to come to visit you.","I’m having a day off next week, and I would like to come to visit you.","I’m having a day off next week, so I would like to come to visit you.","I’m having a day off next week so I would like to come to visit you.","I’m having a day off next week. I would like to come to visit you."]]}],48:[{keys:[["order"],["explain"],["prepare"],["serves"],["bill"]]},{keys:[["C · Customer"],["W · Waiter"],["C · Customer"],["C · Customer"],["W · Waiter"],["C · Customer"],["W · Waiter"],["C · Customer"]]},{keys:[["C"],["A"],["B"]]}],50:[{keys:[["gloves"],["scarf"],["T-shirt","T shirt"],["jeans"],["trainers"],["cap"],["jacket"]],initial:!0},{keys:[["yours"],["Who"],["herself"],["someone"],["one"],["many"]]},{keys:[["End of the story"],["Beginning of the story"],["Middle of the story"],["Beginning of the story"],["Middle of the story"],["End of the story"],["Middle of the story"],["Beginning of the story"]]}],52:[{keys:[["clouds"],["ice"],["storm"],["dry"],["sunny"],["fog"],["rain"]]},{keys:[["Really? Oh, I’ll change my clothes then."],["But it’s so different today!"],["Yes, take your umbrella."],["It’s warm and sunny here, as usual."],["Me too. It’s fun to play in."],["No. I was asleep."]]},{keys:[null]},{keys:[["It was a beautiful sunny day."]]}],54:[{keys:[["At 6:15 p.m., outside the cinema."],["At twenty to eight, on platform three."],["On the 22nd of September."],["At 8:30 a.m. every day."],["Next Wednesday at 1:15 p.m."],["Since 2014."],["On Tuesdays, in the sports centre."],["It’s ten o’clock."],["In 2009. We were in the same class at school."],["Saturday. I love the weekend!"]]},{keys:[["museum"],["theatre"],["train station"],["hotel"],["restaurant"],["tourist information centre"],["dentist"],["sports centre"],["cinema"],["library"]]}],56:[{keys:[["seven"],["twelve"],["thousand"],["eight"],["sixty"],["fifteen"],["twenty-six"],["two hundred"]]},{keys:[["credit card"],["receipt"],["department store"],["customers"],["pound"],["supermarket"],["try on","try them on"],["bookshop"],["dollars"],["assistant"]],initial:!0,initials:[0,2]}],58:[{keys:[["did"],["gets up"],["Does"],["is going to buy"],["sent"],["Are you going to"],["meet"],["Was"],["I’ll go"],["ride"]]},{keys:[["school"],["toast"],["the news"],["bike"],["nine o’clock"],["swims"],["eating"],["living room"],["on the beach"],["magazines"]]},{keys:[["Next week, I’m going to an interesting place near your town."]]}],60:[{keys:[["yesterday"],["clock"],["weekly"],["century"],["diary"],["autumn"],["birthday"],["evening"]]},{keys:[["no preposition"],["on"],["at"],["in"],["no preposition"],["on"],["in"],["at"],["at"],["no preposition"],["in"],["on"]]},{keys:[["going"],["’m"],["will"],["are"],["won’t"],["’re"],["to have"],["will"],["won’t"],["Will"]]}],62:[{keys:[["tooth"],["eyes"],["hair"],["feet"],["brain"],["neck"],["fingers"],["heart"],["stomach"],["hand"]],initial:!0},{keys:[["should"],["might"],["shouldn’t"],["should"],["should"],["should"],["shouldn’t"],["might"],["should"],["shouldn’t"]]}],64:[{keys:[["first"],["second"],["third"],["fourth"],["fifth"],["ninth"],["twelfth"],["thirteenth"],["fourteenth"],["twentieth"],["twenty-fifth"],["thirty-first"]]},{keys:[["second"],["third"],["fifth"],["twelfth"],["thirty-first"],["thirteenth"],["twenty-fifth"],["ninth"],["fourteenth"],["fourth"],["twentieth"],["first"]]},{keys:[["At half past seven."],["It’s on the 3rd of May."],["On Wednesday evenings."],["Yes, from seven to eight in the evening."],["On the 13th of October."],["At a quarter past seven on weekdays."],["In the spring, I think."],["Yes, it opens at 9 a.m."]]},{keys:[["It is very important to me because I am going to New Zealand tomorrow."]]}],66:[{keys:[["The full price is £15, but my brother works in the computer shop and he gets a discount, so I only paid £12!"],["No, it wasn’t. It was cloudy, but it didn’t rain!"],["Every Friday. Do you want to come next week?"],["At about 12.00, but I’m meeting Felix at the station at 11:30 and we’re going together."],["They are playing for three nights, but my ticket’s for the 25th of September."],["She lived in London for two years when she was twenty."]]},{keys:[["the 25th of September","25th of September","25th September"],["£12","12"],["At about 12.00","about 12.00","12.00","12:00"],["No, it wasn’t.","No","it wasn’t"],["Every Friday.","Friday","Fridays","on Fridays"],["London","in London"]]},{keys:[["Places to go"],["Favourite things"],["Favourite things"],["Places to go"],["Hobbies"],["Favourite things"],["Things to do at the weekend"],["Things to do at the weekend"],["Things to do at the weekend"],["Things to do at the weekend"],["Favourite things"],["Places to go"],["Hobbies"],["Places to go"],["Hobbies"],["Hobbies"]]},{keys:[null,null,null,null,null,null,null,null],sample:"1 I go running and I play computer games. 2 Yes, I can. I can play the piano. 3 My favourite thing is my mobile phone because I can listen to music, take photos and talk to my friends. 4 We usually meet in the café or at the sports centre. 5 I go to the cinema about once a year. 6 I watched a film on TV and played golf with my brother. 7 I’m going to have a barbecue with my friends. 8 Yes, I have. I went to a music festival in July."}],68:[{keys:[["download"],["mobile phone"],["internet"],["video games"],["web page"],["digital camera"],["online"],["keyboards"],["mouse"],["emails"]]},{keys:[["The first mobile phone was invented in 1973 by Martin Cooper.","The first mobile phone was invented in 1973.","The first mobile phone was invented by Martin Cooper in 1973."],["Videos are watched on the internet by lots of people","Videos are watched on the internet","Videos are watched by lots of people on the internet"],["That email wasn’t written by my brother.","That email was not written by my brother."],["News articles are often read online by people.","News articles are often read online.","News articles are often read by people online."],["The first website was created in 1991 by Tim Berners-Lee.","The first website was created in 1991.","The first website was created by Tim Berners-Lee in 1991."],["Video games are usually played at home by young people.","Video games are usually played at home.","Video games are usually played by young people at home."],["The students were shown some useful websites by the teacher.","The students were shown some useful websites.","Some useful websites were shown to the students by the teacher.","Some useful websites were shown to the students."]]}],70:[{keys:[["comics"],["textbook"],["menu"],["magazines"],["newspaper"],["diary"],["passport"],["postcard"],["ticket"],["article"]]},{keys:[["going to take a photo of the beach now."],["are travelling around the USA this summer."],["to go swimming tomorrow."],["on a campsite this year."],["’s going to take us to the lake after lunch."],["coming to visit us in July."],["’m flying to Mallorca tomorrow."],["to France in August – he’s flying."],["lunch at half past one."],["they’re going to visit the Old Town tomorrow."]]},{keys:[null]},{keys:[["This present was given to me by my old German friend."]]}],72:[{keys:[["address"],["carpet"],["garage"],["shower"],["blanket"],["keys"],["floor"],["fridge"],["armchair"],["towel"]]},{keys:[["Do you live in a flat or a house?","Do you live in a house or a flat?"],["How many bedrooms has it got?"],["What colour is your front door?"],["Have you got a garden?"],["Where do you usually watch TV?"],["Have you got an armchair in your bedroom?"],["Is there a clock in your living room?"],["Do you live in a city?"]]},{keys:[null,null,null,null,null,null,null,null]}],74:[{keys:[["boring"],["funny"],["noisy"],["strange"],["exciting"]],outerLetters:!0},{keys:[["journalist"],["musician"],["tour guide"],["actor"],["photographer"]]},{keys:[["Call"],["Phone","phone Peter"],["Look"],["Don’t talk"],["show","show me"],["Send","send me"],["fill in","please fill in","fill"],["-","none","no imperative","–"],["go","go to bed"],["Meet"]]},{keys:[["a hairdresser"],["a football club"],["a travel agent’s"],["a student in a library"],["a teacher"],["your friend"],["a hotel receptionist"],["a Cambridge English Speaking examiner"],["a parent"],["a tourist information office"]]}],76:[{keys:[["must"],["mustn’t"],["must"],["not"],["have"],["don’t"],["have"],["to"]]},{keys:[["You have to eat lots of fruit and vegetables.","You have to eat lots of vegetables and fruit."],["You mustn’t run in the corridors!"],["You need to take this medicine for ten days."],["You don’t have to help me."],["You must turn off your mobile phone in an exam.","You must turn your mobile phone off in an exam."],["You needn’t shout, I can hear you!","I can hear you, you needn’t shout!"]]},{keys:[["has"],["mustn’t"],["must"],["needn’t"],["doesn’t have"],["need"]]},{keys:[["You have to bring a book and a pencil case."]]}],78:[{keys:[["this"],["that"],["these"],["those"],["What are these?"],["What’s that?","What is that?"],["What are those?"],["What’s this?","What is this?"]]},{keys:[["C"],["UC"],["C"],["UC"],["C"],["C"],["C"],["UC"],["UC"],["C"],["UC"],["UC"],["C"],["C"],["UC"],["UC"]]},{keys:[["cheese"],["oranges"],["biscuits"],["pasta"],["apples"],["bread"],["is"],["much"],["few"],["Are"],["many"],["little"]]}],80:[{keys:[["False"],["True"],["False"],["False"],["False"],["True"],["True"],["False"],["True"],["True"]]},{keys:[["Yes, please."],["Yes, of course."],["No, thanks."],["No, it’s OK. I’ll do it."],["Yes. Two hamburgers, please."],["Yes, of course."],["When do you want to travel?"],["Yes, can you buy some chicken?"],["Yes, are you cold?"],["No, thanks."]]},{keys:[null,null,null,null]}],82:[{keys:[["Australia"],["Brazilian"],["English"],["China"],["French"],["Mexico"],["Italian"],["Turkish"]]},{keys:[["Why don’t we go shopping on Thursday?"],["Would you like to go skiing at the weekend?"],["Let’s go running on the beach tomorrow morning.","Let’s go running tomorrow morning on the beach."],["Do you want to play tennis after school?"],["Shall we watch a movie later?"],["What about going for a walk in the park this afternoon?"]]},{keys:[["I like listening to music and watching films."],["Did you get many presents?"]]}],84:[{keys:[["Pleased to meet you. I’m Oliver."],["Yes, near the sports centre."],["Not very often. I prefer watching football on TV."],["I usually meet my friends, and we go skateboarding."],["I don’t really know. I do my shopping online."],["This park because it’s very beautiful."]]},{keys:[["What’s your name?","What is your name?"],["How old are you?"],["Do you work or are you a student?"],["Where are you from?"],["Who is your English teacher?"],["When did you start learning English?"],["How many English lessons do you have every week?"],["How much English homework do you get?"],["Please tell me something about an English lesson you enjoyed."],["What kinds of TV programmes do you like watching?"],["Where do you watch TV?"],["How often do you watch TV?"],["Who do you like watching TV with?"],["Please tell me something about your favourite TV programme."]]},{keys:[["surname"],["wife"],["brothers"],["aunt"],["grandfather"],["daughter"],["teenagers"],["cousins"],["neighbours"],["parents"]],initial:!0}],86:[{keys:[["evening"],["o’clock"],["tomorrow"],["Tuesday"],["meeting"],["quarter"],["afternoon"],["past"],["week"],["morning"]]},{keys:[["What’s your name?","What is your name?"],["Do you work or are you a student?"],["How old are you?"],["Where do you live?"],["What time do you get up?"],["Where do you usually eat lunch?","Where do you usually have lunch?"],["When do you go to bed?"],["Who do you eat dinner with?"],["Please tell me something about what you did yesterday.","tell me something about what you did yesterday."],["Which sports do you enjoy playing?"],["Where do you play sport in your town?","Where can you play sport in your town?"],["Which sports do you enjoy watching?"],["Who do you play sport with?","Who do you do sport with?","Who do you watch sport with?"],["Please tell me something about a sport you would like to learn.","tell me something about a sport you would like to learn."]]},{keys:[["I never get up early at the weekend.","At the weekend I never get up early."],["My brother always reads comics."],["We often eat pizza on Saturdays.","On Saturdays we often eat pizza.","We eat pizza often on Saturdays."],["It is usually sunny in the summer.","In the summer it is usually sunny.","Usually it is sunny in the summer."],["I always have English classes on Mondays.","On Mondays I always have English classes."],["I am sometimes tired in the evening.","Sometimes I am tired in the evening.","In the evening I am sometimes tired.","I am tired in the evening sometimes."],["I usually leave the house at half past eight.","Usually I leave the house at half past eight.","At half past eight I usually leave the house."],["My dad sometimes rides a motorbike to work.","Sometimes my dad rides a motorbike to work.","My dad rides a motorbike to work sometimes."],["I never do the cooking at home.","At home I never do the cooking."],["I often meet my friends in the evening.","In the evening I often meet my friends."]]}],88:[{keys:[["bus station"],["disco"],["shopping centre"],["post office"],["beach"],["supermarket"],["theatre"],["park"],["library"],["hospital"]]},{keys:[["your"],["How"],["Do / are","do are","do, are"],["do"],["Where"],["there"],["many"],["go"],["about"],["How"],["do"],["is"],["What"],["tell"]]},{keys:[["Yes, I do. I love watching plays."],["Never, because it’s very expensive. I like watching films on my computer."],["Every day! I swim one kilometre every morning."],["We love cooking, so we usually go to the supermarket to get the food and then we make dinner together."],["I went to the art gallery. There were a lot of tourists, but I loved the paintings. Dali’s were my favourite."],["I sometimes go there to study, but I never borrow books."],["Every Saturday! I usually go with my sister and she always buys some new clothes."],["Never! I always go to the stadium to watch my favourite team."]]},{keys:[["What time can you come?"]]}],90:[{keys:[["Usually around half past eight."],["Yes, I do, because I’m a waitress."],["In the evening, after dinner."],["Some toast and a glass of orange juice."],["No, I don’t. I prefer listening to my MP3 player."],["At home, with my family."],["Every day, because I work in an office."],["My friends – we usually go to the gym or the swimming pool."]]},{keys:[["August"],["autumn"],["December"],["February"],["January"],["July"],["September"],["spring"],["summer"],["winter"]]}],92:[{keys:[["throw"],["ride"],["hit"],["practise"],["swim"],["watch"],["cycle"],["kick"],["win"],["go"]]},{keys:[["Yes, really hard. And also I’m a bit scared of horses. What about skiing?"],["And then you could hurt yourself. But it looks exciting, doesn’t it?"],["Not really. You have to walk too far. What about you?"],["I agree. In my opinion, tennis is easier to learn than golf."],["You’re right, especially if you want to become really good at both those sports."]]}],94:[{keys:[["A way to travel"],["A thing"],["A thing"],["A way to travel"],["A verb"],["A verb"],["A person"],["A way to travel"],["A person"],["A thing"],["A way to travel"],["A person"],["A thing"],["A verb"],["A verb"],["A person"]]},{keys:[["boat"],["helicopter"],["travel"],["bus stop"],["traffic light"],["drive"]]},{keys:[["met"],["saw"],["visited"],["went"],["returned"],["was stolen"],["am going"],["are going to ride"],["’ll have"]]},{keys:[["Write me a letter to tell me what you are going to do."]]}],200:[{keys:[["True"],["True"],["False"],["False"],["True"],["True"],["True"],["False"]]}],201:[{keys:[["not always"],["a few"],["but you won’t"],["seven"],["sometimes"],["carefully"],["it was expensive"]]}],202:[{keys:[["one","1"],["four or five","4 or 5","four / five","4 / 5"],["250"],["five","5"],["three","3"],["one","1"],["one or two","1 or 2","one / two","1 / 2"],["one","1"]]}],203:[{keys:[["vocabulary"],["encyclopedia"],["gap"],["three"],["six"],["topic"],["sentence"],["all"]]}],204:[{keys:[["read"],["fill"],["answer"],["show"],["choose"],["think"],["write"],["spell"]]}],205:[{keys:[["It is a writing task."],["You need to write an email to a friend."],["You will see three short questions or instructions. You need to answer all of them in your email."],["You must write 25 words or more."],["Yes, but you only need to answer the three questions/instructions to get full marks. Don’t spend too long on Part 6 because you need time for Part 7."]]}],206:[{keys:[["False"],["True"],["False"],["True"],["False"],["False"],["True"],["True"]],sample:"1 False. You have to write a short story. 2 True 3 False. There are three pictures. 4 True 5 False. It doesn’t matter if you make mistakes as long as the examiner can understand your written English. 6 False. You will get full marks by writing about the three pictures using clear English. 7 True 8 True"}],207:[{keys:[["five questions."],["three answer options, based on pictures."],["choose one answer for each question, A, B or C."],["between two people."],["or a shop assistant and a customer, for example."],["times, prices, days of the week or numbers."],["each conversation twice."],["while you are listening to the conversations."]]}],208:[{keys:[["False"],["False"],["True"],["False"],["False"],["True"],["True"],["True"]],sample:"1 False 2 False. The speakers may have Irish, Australian or American accents too. 3 True 4 False. You need to write a word, number, date or time 5 False. It might be one word, a number, a time or a date. 6 True. But you need to spell simple words correctly. 7 True 8 True. If the speaker gives the name of a person or a place."}],209:[{keys:[["choosing A, B or C"],["one long conversation"],["two"],["five"],["know"],["something they are interested in"],["one answer"],["one point"]]}],210:[{keys:[["five","5"],["one or two","1 or 2","1 or two","one or 2","one / two","1 / 2"],null,null,["No","No, it isn’t","No, not all of it"],["on the question paper","the question paper","question paper","on the paper"]],sample:"1 five 2 one or two 3 friends, family, people who don’t know each other 4 main idea or topic 5 No. A few words may not be in the A2 Key wordlist, but you don’t need to understand these. 6 on the question paper"}],211:[{keys:[["simple"],["two"],["activities"],["daily"],["twice"],["five"],["eight"],["question"],["end"],["answer"]]}],212:[{keys:[["listens"],["the examiner"],["name"],["age"],["two"],["longer"]]}],213:[{keys:[["The other student."],["Between one and two minutes."],["The examiner will ask you a question about one of the pictures."],["Which (picture) you like best."],["Only two."],["The same topic as Part 2 Phase 1."]]}]},se={3012:[{keys:[["alarm"],["teeth"],["lunch break"],["chores"],["nap"],["washing-up"],["breakfast"],["laundry"]]},{keys:[["What time do you usually get up?"],["What are you doing at the moment?"],["Does your brother share a room with you?"],["Why is she wearing a coat today?"],["How often do your parents cook dinner?"],["Who are you talking to right now?"]]},{keys:[["In the canteen with my friends."],["No, she’s having a shower."],["Because my train leaves at six."],["About twenty minutes by bus."],["My dad. He goes every Saturday."],["Once a week, if I have time."]]},{keys:[["usually have"],["do you have"],["doesn’t go"],["is crying"],["work"]]}],3014:[{keys:[["on"],["up"],["out"],["up"],["after"],["into"],["down"],["out"]]},{keys:[["Would you like"],["I’m afraid"],["Are you free"],["shall we"],["How about"],["let me know"],["can’t make it"],["looking forward"]]},{keys:[["Don’t worry. We’ve only just started."],["Not at all. Go ahead."],["No problem. That’s what friends are for."],["Congratulations!"],["Good idea. I’m starving!"]]},{keys:[["seeing"],["meet"],["me to bring"],["to meet"],["well"]]}],3016:[{keys:[["photography"],["knitting"],["gardening"],["instrument"],["collecting"],["gym"],["drawing"],["book"]]},{keys:[["playing"],["to learn"],["climbing"],["going"],["to join"],["making"],["singing"]]},{keys:[["To be honest"],["What about"],["Me neither"],["sounds great"],["It depends"],["I’d rather"]]},{keys:[["going","to go"],["in"],["playing"],["agree"],["reading"]]}],3018:[{keys:[["pills"],["bandage"],["ache"],["cough"],["fever"],["prescription"],["injury"],["rest"]]},{keys:[["should"],["mustn’t"],["don’t have to"],["better"],["had to"],["Should I"],["ought to"],["shouldn’t"]]},{keys:[["I don’t have much money to spend."],["I’m a complete beginner."],["I can’t come during the day."],["I want to make new friends."],["I’m getting better after an injury."],["I prefer doing things in a group."]]},{keys:[["have had","’ve had"],["eat"],["to ask"],["his"],["to stay"]]}],3020:[{keys:[["exhibition"],["audience"],["fireworks"],["stadium"],["quiz"],["magazine"],["gallery"],["theme park"]]},{keys:[["Have, been"],["went"],["Have, visited"],["have seen","’ve seen"],["did, start"],["have, been"],["finished"],["has gone","’s gone"]]},{keys:[["Both children and adults will enjoy it."],["Reserve your place before you come."],["You can get in without paying."],["You don’t need transport from the station."],["You can buy something to eat and drink."],["You can visit in any season."]]},{keys:[["went"],["seen"],["have been","have gone"],["visited"],["for"]]}],3022:[{keys:[["passport"],["visa"],["luggage"],["accommodation"],["currency"],["guidebook"],["sightseeing"],["abroad"]]},{keys:[["arrived"],["have already done","’ve already done"],["took"],["visited"],["haven’t been"],["has been","’s been"],["have eaten","’ve eaten"],["tried"]]},{keys:[["trip"],["journey"],["flight"],["view"],["off"],["included"]]},{keys:[["have been","’ve been"],["journey","trip","flight"],["visit","see","discover","explore"],["at"],["long"]]}],3024:[{keys:[["skyscraper"],["factory"],["palace"],["lighthouse"],["cathedral"],["bridge"],["fountain"],["monument"]]},{keys:[["get"],["on"],["on"],["end"],["miss"],["minute"],["at"],["past"]]},{keys:[["narrow"],["crowded"],["spacious"],["peaceful"],["historic"],["modern"]]},{keys:[["are"],["in front of"],["next to"],["fifth"],["which","that"]]}],3026:[{keys:[["pollution"],["rubbish"],["energy"],["public transport"],["climate"],["fuel"],["species"],["recycle"]]},{keys:[["’ll take","will take"],["is going to fall","’s going to fall"],["are going to put","’re going to put"],["will use","are going to use"],["is going to study","’s going to study"],["’ll open","will open"],["won’t leave","will not leave"],["are going to drop","’re going to drop"]]},{keys:[["while you’re brushing your teeth."],["when you go shopping."],["instead of buying a new one."],["rather than going by car."],["so that it doesn’t travel far."],["before you turn up the heating."]]},{keys:[["many"],["protect"],["cleaner"],["using"],["Everyone","Everybody","Every person","All people"]]}],3028:[{keys:[["at"],["of"],["of"],["for"],["in"],["for"],["to"],["for"]]},{keys:[["referee"],["coach"],["captain"],["draw"],["pitch"],["court"],["opponent"],["score"]]},{keys:[["shouted happily"],["practised"],["very bad"],["was able to"],["very tired"],["won against"]]},{keys:[["beat"],["do"],["fastest"],["at"],["playing","to play"]]}],3030:[{keys:[["She is never late for school."],["Our teacher gives us a lot of homework every day.","Every day our teacher gives us a lot of homework."],["What was your best subject at primary school?"],["I haven’t finished my project yet."],["He failed the exam because he didn’t revise.","Because he didn’t revise, he failed the exam."],["She wants to go to a university near her home."]]},{keys:[["take"],["fail"],["pay"],["got"],["hand"],["revise"],["do"],["make"]]},{keys:[["a room"],["students"],["borrowing the notes"],["volcanoes"],["on the farm"],["study there"]]},{keys:[["taught me"],["made"],["a uniform"],["university"],["take","do","sit"]]}],3032:[{keys:[["receipt"],["refund"],["queue"],["discount"],["bargain"],["cash"],["customer"],["delivery"]]},{keys:[["post office"],["garage"],["library"],["chemist’s"],["bank"],["dry cleaner’s"],["hairdresser’s"],["baker’s"]]},{keys:[["That’s why I go there on Thursdays."],["But the one that arrived was green."],["She offered to order it for me."],["I took it back, and they gave me another one."],["The shop will deliver it for free."]]},{keys:[["does this bag cost"],["try on","try"],["paid for"],["are"],["bought"]]}],3034:[{keys:[["kangaroo"],["bee"],["bat"],["camel"],["penguin"],["dolphin"],["eagle"],["snake"]]},{keys:[["beautiful small yellow"],["enormous old"],["lovely tiny white"],["friendly big black"],["strange little pink"],["lovely old wooden"],["large grey African"]]},{keys:[["island"],["desert"],["volcano"],["waterfall"],["valley"],["jungle"],["coast"],["stream"]]},{keys:[["sheep"],["big brown"],["are"],["a walk"],["its"]]}],3036:[{keys:[["plot"],["cast"],["acting"],["scene"],["soundtrack"],["ending"],["audience"],["channel"]]},{keys:[["plays"],["stand"],["out"],["for"],["takes"],["reviews"],["broadcast"],["on"]]},{keys:[["was"],["gave"],["started"],["studied"],["left"],["has made","’s made"],["won"],["is working","’s working"]]},{keys:[["saw"],["best"],["good"],["to"],["written"]]}],3038:[{keys:[["ferry"],["helicopter"],["taxi"],["tram"],["coach"],["underground"],["motorbike"],["bicycle"]]},{keys:[["’ll drive"],["leaves"],["’re flying"],["’re going to miss"],["will become"],["does"],["’m going to buy"],["get"]]},{keys:[["missed"],["give"],["delayed"],["jam"],["ticket"],["fasten"]]},{keys:[["by"],["journey","trip"],["arrive"],["on foot"],["traffic"]]}],3040:[{keys:[["fog"],["clear up"],["showers"],["lightning"],["heatwave"],["degrees"],["breeze"],["sunscreen"]]},{keys:[["snows"],["’d go","would go"],["heat"],["’ll build","will build"],["’d wear","would wear"],["was","were"],["gets"],["had"]]},{keys:[["pouring"],["icy"],["shining"],["strong"],["below"],["soaked"]]},{keys:[["is"],["sunny"],["was"],["was","were"],["rained","was raining"]]}],3042:[{keys:[["generous"],["patient"],["honest"],["shy"],["cheerful"],["reliable"],["lazy"],["confident"]]},{keys:[["to"],["at"],["to"],["to"],["with"],["since"],["of"],["with","at"]]},{keys:[["that","who","whom"],["on"],["either"],["than"],["be","become"],["will","’ll"]]},{keys:[["taller"],["looks"],["is"],["black hair"],["know"]]}],3044:[{keys:[["Do"],["did"],["have","’ve"],["Is"],["do"],["have"],["was"],["Shall","Can","Should","Could"]]},{keys:[["cut down"],["warm up"],["diet"],["fresh"],["avoid"],["sleep"],["stress"],["relax"]]},{keys:[["had","have","’d","’ve"],["than"],["a","each","every","per"],["not"],["without"],["why"]]},{keys:[["a headache"],["rest"],["broke"],["better","much better"],["eat"]]}],3046:[{keys:[["fit"],["suits"],["matches"],["off"],["tie"],["Put on"],["changing room"],["pockets"]]},{keys:[["for"],["of","from"],["in"],["in"],["too"],["so"],["whose"],["as"]]},{keys:[["because"],["although"],["so"],["but"],["as soon as"],["while"]]},{keys:[["new trousers","some new trousers","a new pair of trousers"],["a beautiful red"],["warm enough"],["wear"],["These"]]}],3048:[{keys:[["wallet"],["sleeves"],["scarf"],["jewellery"],["sandals"],["umbrella"],["pocket"],["handbag"]]},{keys:[["It was great to hear from you"],["I’d love to"],["Why don’t we"],["What about"],["By the way"],["Let me know"],["All the best"]]},{keys:[["saying thank you"],["inviting"],["apologising"],["making a suggestion"],["asking for information"],["giving advice"]]},{keys:[["to see"],["easier"],["to buy"],["hearing"],["the market is"]]}],3050:[{keys:[["argument"],["apologise"],["lonely"],["shy"],["trust"],["myself"],["borrows"],["complain"]]},{keys:[["Why don’t you"],["tell"],["were"],["to talk"],["writing"],["not read"]]},{keys:[["at the beginning"],["at the end"],["at the beginning"],["at the end"],["at the beginning"],["at the end"]]},{keys:[["hear"],["with"],["have been","’ve been"],["told me","said to me"],["can","will be able to"]]}],3052:[{keys:[["freezing"],["boiling"],["exhausted"],["awful"],["tiny"],["enormous"],["delicious"],["ancient"]]},{keys:[["Because"],["but"],["so"],["Although"],["so"],["and"]]},{keys:[["That’s fantastic! I’m so pleased for you."],["I’m afraid I can’t come in June because I’ve got exams."],["Why don’t we go skating if it’s cold?"],["I’d rather visit you in summer than in winter."],["What’s the weather like there in October?"],["Shall I bring some warm clothes for you?"]]},{keys:[["rainy"],["freezing","absolutely freezing","really freezing"],["because","as","since"],["There"],["so"]]}],3054:[{keys:[["peel"],["chop"],["fry"],["add"],["boil"],["bowl"],["mix"],["serve"]]},{keys:[["some"],["much"],["many"],["a little"],["many"],["chocolate"],["an"],["the"]]},{keys:[["Can you imagine a smell that makes you run home?"],["I love it because my grandmother taught me to make it."],["For instance, you can add prawns or chicken."],["It’s sweet and a little bit spicy."],["Why don’t you try it this weekend?"]]},{keys:[["bread","some bread"],["are"],["good"],["like ice cream very much"],["delicious food","some delicious food"]]}],3056:[{keys:[["nervous"],["It was too dark to start the play."],["She told a story."],["at first, then, later"],["past continuous"],["Ella felt more confident."]]},{keys:[["were watching"],["saw"],["had missed"],["was raining"],["had never sung"],["was waiting"],["stood"],["had started"]]},{keys:[["At first"],["until"],["While"],["Suddenly"],["After"],["Finally"]]},{keys:[["saw"],["were"],["found"],["boring"],["began","started"]]}],3058:[{keys:[["One day"],["in"],["for"],["Suddenly"],["While"],["In the end"],["before"]]},{keys:[["check in"],["set off"],["pick up"],["take off"],["get back"],["see off"],["get on"],["turn up"]]},{keys:[["breathtaking"],["tiring"],["welcoming"],["amazed"],["delicious"],["never"]]},{keys:[["travelled","went"],["been"],["trip","journey","holiday"],["in","at"],["meeting"]]}],3060:[{keys:[["does"],["go"],["played"],["been","gone"],["do"],["went"],["play"],["does"]]},{keys:[["more dangerous"],["best"],["longer"],["busiest"],["more comfortable"],["worse"],["most modern"],["fit"]]},{keys:[["cycling"],["sailing"],["golf"],["ice skating"],["boxing"],["climbing"]]},{keys:[["do"],["faster"],["easiest"],["as"],["go swimming"]]}],3062:[{keys:[["boarding pass"],["gate"],["check-in desk"],["customs"],["hand luggage"],["suitcase"],["departure"],["passport"]]},{keys:[["much"],["cheap"],["most"],["less"],["hotter"],["by far"],["than"],["even"]]},{keys:[["8.45"],["6.30"],["3.35"],["11.10"],["£15.50"],["30 May"]]},{keys:[["later"],["arrived at","got to","reached"],["near","near to","close to"],["there"],["luggage"]]}],3064:[{keys:[["cave"],["cliff"],["field"],["lake"],["leaves"],["path"],["sunset"],["wildlife"]]},{keys:[["beautifully"],["dangerous"],["quietly"],["heavily"],["carefully"],["wonderful"],["happily"],["suddenly"]]},{keys:[["sat by the lake"],["rabbits"],["in a hotel"],["along the river"],["wet"],["a camera"]]},{keys:[["happily"],["well"],["hard","heavily"],["beautiful","lovely","nice","wonderful","good"],["bright stars"]]}],3066:[{keys:[["absent"],["timetable"],["subject"],["laboratory"],["headteacher"],["notice board"],["mark"],["certificate"]]},{keys:[["because"],["Although"],["because of"],["so"],["In spite of"],["However"],["so that"],["until"]]},{keys:[["surprised"],["disappointed"],["nervous"],["proud"],["embarrassed"],["grateful"]]},{keys:[["subject"],["Although","Though","Even though"],["explained the exercise to me"],["an English lesson"],["make"]]}],3068:[{keys:[["lend"],["watched"],["told"],["got to know"],["bring"],["playing"],["taking"],["had"]]},{keys:[["unless"],["although"],["in case"],["while"],["so that"],["because of"],["however"],["since"]]},{keys:[["recommending something"],["agreeing"],["complaining"],["refusing"],["apologising"],["inviting"]]},{keys:[["free time","spare time"],["bored"],["to"],["enjoyed the party very much"],["to stay","staying"]]}],3070:[{keys:[["athlete"],["record"],["fans"],["gym"],["prize"],["competition"],["trainer"],["champion"]]},{keys:[["who","that"],["where"],["whose"],["which","that"],["when","that"],["which","that"],["who","that"],["whose"]]},{keys:[["I prefer playing to watching."],["I hate boxing."],["We left because the match was boring."],["I’ve stopped doing karate."],["I’m not able to run so far."],["It isn’t necessary to bring a racket."]]},{keys:[["who","that"],["which","that"],["where","in which"],["whose"],["which","that"]]}],3072:[{keys:[["joined"],["plays"],["have"],["collects"],["interested"],["exhibition"],["going"],["playing"]]},{keys:[["have","’ve"],["were"],["do"],["Have"],["did"],["much"],["does"],["are"]]},{keys:[["a date"],["a time"],["a place"],["a thing"],["a price"],["a person’s name"]]},{keys:[["have you known"],["did you do"],["were you"],["Can you"],["on"]]}],3074:[{keys:[["exchange"],["save"],["hire"],["order"],["reserve"],["return"],["complain"],["reduce"]]},{keys:[["cut"],["painted"],["had","got"],["repaired"],["tested"],["had","got"],["cleaned"],["have","get"]]},{keys:[["No, thanks. I’m just looking."],["By card, please."],["Only in black, I’m afraid."],["Yes, please. That’s very kind."],["Will you be getting any more?"],["Sure. The changing rooms are over there."]]},{keys:[["had my hair cut","got my hair cut"],["had her laptop repaired","got her laptop repaired"],["cheaper"],["do these gloves cost","did these gloves cost"],["on"]]}],3076:[{keys:[["ankle"],["elbow"],["knee"],["brain"],["heart"],["throat"],["skin"],["stomach"]]},{keys:[["eating"],["to join"],["opening"],["to finish"],["drinking"],["to take"],["Getting"],["to cycle"]]},{keys:[["You’d better see a dentist."],["Put it under cold water at once."],["Don’t pick up anything heavy."],["Drink some water and get out of the sun."],["Stop looking at that screen."],["Wash it and put a plaster on it."]]},{keys:[["to lose"],["going"],["feet"],["interested in learning"],["in"]]}],3078:[{keys:[["delighted"],["guilty"],["jealous"],["grateful"],["confused"],["impressed"],["embarrassed"],["curious"]]},{keys:[["boring"],["frightened"],["annoying"],["surprised"],["confusing"],["interested"],["exciting"],["relaxed"]]},{keys:[["She wants to return."],["His sister’s help was important."],["It was less frightening than she’d thought."],["He’s sorry that he started late."],["She always enjoys singing."],["He almost stopped."]]},{keys:[["excited"],["of"],["agree"],["sad"],["seeing"]]}],3080:[{keys:[["wake up"],["take out"],["run out of"],["put away"],["clear up"],["hang out"],["go out"],["get up"]]},{keys:[["used to live"],["used to have"],["didn’t use to like","did not use to like","never used to like"],["used to be"],["used to walk"],["Did, use to work"],["didn’t use to have","did not use to have","never used to have"],["used to argue"]]},{keys:[["always get"],["hardly ever go"],["twice a week"],["didn’t sleep"],["’s making"],["getting"]]},{keys:[["used to"],["usually get"],["makes"],["usually have"],["didn’t use to","never used to","did not use to"]]}],3082:[{keys:[["car park"],["department store"],["traffic lights"],["playground"],["crossroads"],["petrol station"],["pavement"],["town hall"]]},{keys:[["collection"],["illegal"],["unsafe"],["kindness"],["entertainment"],["unreliable"],["discussion"],["impossible"]]},{keys:[["traffic"],["neighbourhood"],["of"],["plenty of"],["their"],["much"]]},{keys:[["full"],["the centre of the city","the city centre","the center of the city"],["traffic lights"],["crowded","busy"],["isn’t anything","is nothing","’s nothing"]]}],3084:[{keys:[["aunt"],["cousin"],["niece"],["nephew"],["grandfather"],["twins"],["husband"],["uncle"]]},{keys:[["I’m from a small town near Hue."],["About twice a month."],["I usually meet my friends."],["For about five years."],["She’s kind and very funny."],["Yes, especially speaking."],["My parents and my sister."],["It’s a small flat on the third floor."]]},{keys:[["because the whole family has lunch together."],["so I always set two alarms."],["For example, I do the washing-up and feed the dog."],["One’s older than me, and the other is still a baby."],["but I go to school in the city."],["before I have dinner."]]},{keys:[["am","’m"],["a teacher"],["two children"],["live","’m living","am living"],["doesn’t"]]}],3086:[{keys:[["architect"],["journalist"],["nurse"],["dentist"],["chef"],["mechanic"],["receptionist"],["firefighter"]]},{keys:[["can"],["could"],["be able to"],["hasn’t been able to"],["was able to"],["won’t be able to"],["Could"],["don’t have to"]]},{keys:[["apply"],["qualifications"],["colleagues"],["salary"],["part-time"],["experience"]]},{keys:[["work as"],["studying"],["a"],["can"],["work","a job","some work"]]}],3088:[{keys:[["into"],["on"],["stand"],["is"],["read"],["waiting"],["of"],["is"]]},{keys:[["especially"],["as well"],["because"],["but"],["instead"],["so"],["although"],["before"]]},{keys:[["Yes, I do. I listen to pop songs every day on my way to school."],["I play football twice a week with my friends from school."],["Not very often, to be honest, but I love comics."],["Sorry, could you repeat that, please?"],["Let me think for a moment."],["Sorry, I mean last year, not next year."]]},{keys:[["listening","to listen"],["go"],["in"],["to music"],["like painting very much"]]}],3090:[{keys:[["In"],["next to"],["On"],["background"],["behind"],["in front of"],["above"],["between"]]},{keys:[["is pushing","’s pushing"],["are waiting"],["is wearing","’s wearing"],["is raining","’s raining","must be raining"],["is looking","’s looking"],["is talking","’s talking"],["are moving"],["are"]]},{keys:[["platform"],["rush hour"],["ticket machine"],["passengers"],["motorway"],["timetable"]]},{keys:[["sitting"],["is waiting","’s waiting"],["are"],["On the left","On the left-hand side"],["riding"]]}],3092:[{keys:[["tent"],["map"],["backpack"],["souvenirs"],["landscape"],["guidebook"],["camping"],["sightseeing"]]},{keys:[["might be"],["looks"],["looks like"],["must"],["can’t"],["Maybe"],["could be"],["but"]]},{keys:[["the clothes"],["the place"],["the weather"],["the feelings"],["the activity"],["the people"]]},{keys:[["happy"],["like"],["are"],["it is","it’s","this is","it was"],["taking","who is taking","who’s taking"]]}],3094:[{keys:[["pillow"],["curtains"],["cupboard"],["mirror"],["carpet"],["shelves"],["dishwasher"],["cushion"]]},{keys:[["kettle"],["blanket"],["iron"],["torch"],["freezer"],["tap"],["ladder"],["candle"]]},{keys:[["kind"],["made"],["for"],["that"],["like"],["of"]]},{keys:[["are"],["on"],["on"],["are painted"],["in the middle of the room"]]}],3096:[{keys:[["let"],["made"],["for"],["so that"],["because"],["to thank"],["because of"],["always makes"]]},{keys:[["afford"],["spend"],["cost"],["worth"],["borrow"],["pay"],["choose"],["give"]]},{keys:[["asking for an opinion"],["making a suggestion"],["disagreeing politely"],["agreeing"],["giving a reason"],["making a decision"]]},{keys:[["lets me","let me"],["cry"],["to buy"],["her"],["on"]]}],3098:[{keys:[["spicy"],["sour"],["bitter"],["fresh"],["vegetarian"],["raw"],["frozen"],["sweet"]]},{keys:[["Why don’t"],["making"],["bring"],["we"],["cook"],["a chocolate cake"],["getting"],["to have"]]},{keys:[["Yes, I’ll have the fish, please."],["Just water, please."],["Well done, please."],["Yes, it’s delicious, thanks."],["No, thanks. I’m full."],["Of course. I’ll bring it in a minute."]]},{keys:[["buy"],["have"],["to eat"],["any"],["better"]]}],3100:[{keys:[["such"],["too"],["so"],["enough"],["such"],["enough"],["too"],["so"]]},{keys:[["opinion"],["agree"],["depends"],["As far as"],["point"],["mean"],["Personally"],["think"]]},{keys:[["good idea"],["bad idea"],["good idea"],["good idea"],["bad idea"],["good idea"]]},{keys:[["such"],["big enough"],["too","much too","far too"],["I don’t agree","I do not agree","I disagree"],["many"]]}]},re={12:{keys:{R1:["A"],R2:["C"],R3:["B"],R4:["B"],R5:["A"],R6:["C"]}},14:{keys:{R1:["B"],R2:["C"],R3:["A"],R4:["C"],R5:["C"],R6:["B"]}},16:{keys:{R1:["C"],R2:["B"],R3:["B"],R4:["A"],R5:["C"],R6:["A"]}},18:{keys:{R1:["C"],R2:["B"],R3:["A"],R4:["B"],R5:["A"],R6:["C"],R7:["B"]}},20:{keys:{R1:["C"],R2:["A"],R3:["B"],R4:["A"],R5:["B"],R6:["C"],R7:["A"]}},22:{keys:{R1:["C"],R2:["A"],R3:["C"],R4:["A"],R5:["B"],R6:["A"],R7:["B"],L1:["A"],L2:["B"],L3:["B"],L4:["A"],L5:["B"],L6:["B"],L7:["A"],L8:["A"]},script:{text:`Narrator: 1
Woman: Which way do I need to drive to get to the airport from here? Is it north or south?
Man: It’s north of here – about thirty minutes on the motorway.

Narrator: 2
Man: Which road do I need to take off the roundabout?
Woman: The first turning – go left.
Man: Not straight on?
Woman: No – I’ve already told you!

Narrator: 3
Woman: Excuse me, are there any restaurants near this hotel?
Man: Yes, madam. There’s one just across the road.

Narrator: 4
Woman: If I keep going down here, will I come to the beach?
Man: Well, yes, but it’s quicker to turn left here and then first right.

Narrator: 5
Man: Which way do we need to turn?
Woman: Well, at the moment we’re going south, and we need to go west, so turn right.

Narrator: 6
Woman: The map shows the market down here on the left, but I can’t see it!
Man: That’s because you’re looking at the map wrong! It’s actually the other way – behind us!

Narrator: 7
Man: Excuse me – where’s the George Hotel?
Woman: Just go along this road to the end and you’ll see it there in front of you.

Narrator: 8
Woman: Is your road the second on the right?
Man: Actually, it’s the first. Quick – it’s just here!`,hints:["It’s north of here","The first turning – go left.","There’s one just across the road.","it’s quicker to turn left here and then first right.","we need to go west","It’s actually the other way – behind us!","Just go along this road to the end and you’ll see it there in front of you.","it’s the first. Quick – it’s just here!"]}},24:{keys:{R1:["B"],R2:["A"],R3:["B"],R4:["C"],R5:["C"]}},26:{keys:{R1:["B"],R2:["A"],R3:["C"],R4:["B"],R5:["C"],L1:["Saturday","on Saturday"],L2:["no"],L3:["yes"],L4:["8","eight","8 o’clock","8:00","eight o’clock","8.00","at 8","at eight","at 8 o’clock","at eight o’clock","at 8:00","8 oclock","eight oclock"],L5:["no"],L6:["burgers","some burgers"],L7:["jeans","his jeans"],L8:["the woman’s laptop","woman’s laptop","the woman’s","woman’s","hers","the woman","the woman’s one","her laptop"]},script:{text:`Narrator: 1
Man: Shall we go shopping on Friday or Saturday?
Woman: Saturday’s better. I’m meeting a friend on Friday.

Narrator: 2
Woman: I really like travelling by train.
Man: Train? Oh no, I prefer driving!

Narrator: 3
Woman: Are you pleased with your new phone?
Man: Sure. It’s much better than the old one!

Narrator: 4
Man: We need to leave at 8 o’clock.
Woman: Maybe we should go earlier – at 7.30.
Man: I’m sure eight is fine.
Woman: Oh, OK then.

Narrator: 5
Woman: That film was terrible!
Man: Oh. I really enjoyed it!

Narrator: 6
Man: Shall we get some pizza?
Woman: I prefer burgers to pizza.
Man: OK then. I’ll have the same.

Narrator: 7
Man: I don’t know if I should wear a suit for the party.
Woman: I don’t think anyone else will wear a suit. Just go in jeans!
Man: Yeah, you’re probably right.

Narrator: 8
Woman: Is that a new laptop?
Man: Yes. But it’s not as good as yours!`,hints:["Saturday’s better.","Oh no, I prefer driving!","Sure. It’s much better than the old one!","I’m sure eight is fine.","That film was terrible!","I prefer burgers to pizza.","Just go in jeans!","it’s not as good as yours!"]}},28:{keys:{R1:["B"],R2:["A"],R3:["C"],R4:["A"],R5:["B"]}},30:{keys:{R1:["B"],R2:["C"],R3:["C"],R4:["A"],R5:["B"],R6:["A"]}},32:{keys:{R1:["C"],R2:["A"],R3:["B"],R4:["B"],R5:["C"],R6:["C"]}},34:{keys:{R1:["A"],R2:["B"],R3:["C"],R4:["B"],R5:["C"],R6:["A"]}},36:{keys:{R1:["what"],R2:["do"],R3:["because","as","since"],R4:["to"],R5:["will","’ll","can"],R6:["this","the"]}},38:{keys:{R1:["to"],R2:["me","us"],R3:["a"],R4:["for"],R5:["is"],R6:["what"]}},40:{keys:{R1:["to"],R2:["lots","plenty","loads"],R3:["which","that"],R4:["one","a"],R5:["the"],R6:["if","whether"]}},42:{keys:{},sample:"Dear Jo, I want to go running with you tomorrow. Is that OK? What time do you go running? I know a nice park where we can go. I can show you. Best wishes, (student’s name)"},44:{keys:{},sample:"Dear Maxi, Why don’t you stay with me? Men usually wear suits to weddings, and women wear dresses. They’re buying a new house, so anything for the house is fine for a present. Best wishes, (student’s name)"},46:{keys:{},sample:"Dear Charlie, I’m sorry, but I can’t go to the cinema with you tomorrow because I have to study. I can go on Saturday. Are you free then? See you soon, (student’s name)"},48:{keys:{},sample:"Maria and her friend Tamsin were walking along the street. It was a hot day and they were feeling very tired. Suddenly they saw a new café. ‘Shall we go in?’ said Maria to her friend. ‘Yes, please,’ said Tamsin. They both ordered ice creams. When the waitress brought their ice creams, the girls were so happy."},50:{keys:{},sample:"One day Katie and her mum went shopping in town. Katie was looking for a new T-shirt but couldn’t find anything she liked. Then her mum showed her another T-shirt, which she loved. That evening, Katie wore her new T-shirt to a party with her friends."},52:{keys:{},sample:"One Sunday Jamie and his family went to the beach. It was a lovely sunny day and they were enjoying a picnic. Suddenly it started raining, so they picked up all their things and ran to the car. In the end, they had to eat their picnic in the car. They were very wet, but they were laughing."},54:{keys:{L1:["B"],L2:["A"],L3:["C"],L4:["B"],L5:["A"]},script:{text:`Narrator: 1 Where is the post office?
Man: Excuse me, is there a post office near here?
Woman: Yes. There’s a big post office on School Street. There’s a fantastic little café next to it. You can take bus number 12 from outside the bank.
Man: Can I walk to the post office?
Woman: Yes. You have to walk through the park and turn left after the museum.

Narrator: 2 What does the man order?
Waitress: Good evening. Welcome to The Little Italy Restaurant. Here’s the menu. Would you like some garlic bread to start?
Man: No, thanks. Actually, can I order now? I’d like a pizza, please.
Waitress: OK and what would you like to drink?
Man: Water’s fine, but could I have some salad too, please?

Narrator: 3 How much does the man spend?
Man: Hello. Can I have two tickets for the new Pixar film which starts at 8:30, please?
Woman: Yes, of course. Are you students? Student tickets are £5.75 and you get a free drink too.
Man: I am, but my sister isn’t.
Woman: OK that’s £13.25 please. Adult tickets are £7.50 at the weekend.

Narrator: 4 Where are the girls going today?
Girl: Hi Maya. What shall we do this afternoon? Why don’t we go to the beach?
Maya: No! It’s really cold, so we can’t go swimming.
Girl: We could go to the museum instead. Jamie said it was fantastic.
Maya: OK. Then we can swim at the sports centre tomorrow.

Narrator: 5 When is the woman going to the dentist?
Man: Good morning. Birch Street Dentists.
Woman: Hi. Can I make an appointment to see the dentist in the afternoon, please?
Man: OK. I can give you an appointment at three o’clock on the 14th of March or, if you want to come in the morning she can see you at 10 a.m. on Thursday the 12th.
Woman: Oh. I’m going on holiday on the 13th. So can I have the morning one, please?
Man: OK. See you next Thursday.`,hints:["There’s a fantastic little café next to it.",`I’d like a pizza, please.
Waitress: OK and what would you like to drink?
Man: Water’s fine, but could I have some salad too, please?`,"that’s £13.25 please.","We could go to the museum instead.","10 a.m. on Thursday the 12th."]}},56:{keys:{L1:["B"],L2:["B"],L3:["B"],L4:["A"],L5:["C"]},script:{text:`Narrator: 1 Which bus goes to the supermarket?
Man: Sandra, do you know which bus goes to the supermarket? Is it number 23?
Sandra: I don’t know. I’ll have a look on their website … Well, it says you need to catch bus 33 and it takes 13 minutes. The next one is at 4:30.
Man: Great. It’s twenty past now. If I hurry, I’ll catch it!
Sandra: OK. Bye!

Narrator: 2 What time does the shop close?
Man: Oh no! We haven’t got any milk! Tom, can you go to the shop, please?
Tom: Yes, but it’s half past five now. What time does it close?
Man: At six on Saturday but it’s a 15-minute walk, so you’ll have to go now.
Tom: Right. I’ll put my shoes on! Shall I buy some more bread too?

Narrator: 3 Which T-shirt does the woman buy?
Man: Look at these T-shirts, Joanne. Do you like them?
Joanne: The white one’s nice and the black one is OK too, but I don’t like the grey one.
Man: Really? I love the grey one and it only costs ten pounds. But I like the black one too. How much is it?
Joanne: Only eight pounds! I’ll get that one! It’s the cheapest!

Narrator: 4 What time does the bookshop close on Saturday?
Man 1: Good morning. Is the bookshop open at the weekend?
Man 2: It is on Saturdays, but we’re closed on Sundays.
Man 1: Are you open all day on Saturday?
Man 2: Yes, but we don’t open until ten. On weekdays it’s 9:30, but we close at eight every night.

Narrator: 5 What did the man buy?
Woman: Have you been shopping, Graham?
Graham: Yes. I went to the shopping centre with Nicola. She bought a new mobile phone. Her old phone was stolen last week on the beach.
Woman: What did you buy?
Graham: I only bought a computer magazine! I wanted to buy a camera for my holiday, but they were too expensive.`,hints:["catch bus 33","At six on Saturday",`I like the black one too. How much is it?
Joanne: Only eight pounds! I’ll get that one!`,"we close at eight every night.","I only bought a computer magazine!"]}},58:{keys:{L1:["A"],L2:["A"],L3:["C"],L4:["B"],L5:["B"]},script:{text:`Narrator: 1 What is the boy’s favourite subject?
Girl: Harry, can you help me to study for my maths test, please?
Harry: Of course, but I need to finish my geography homework first.
Girl: Thanks. I’ve got to do a chemistry project too! I don’t like chemistry.
Harry: Really? I love it. It’s my favourite subject.

Narrator: 2 Where does the girl put the dictionary?
Teacher: OK. Everyone put your books in your bag or under your desks. We’re going to do a vocabulary test.
Girl: Shall I put this dictionary on the bookshelf? It’s not mine – it belongs to the school.
Teacher: No, can you leave it on that table near the door, please?
Girl: OK.

Narrator: 3 What does the boy lend the girl?
Boy: Hi Josie. Have you got your English book today?
Josie: Yes, I have. I put it in my bag last night and I’ve got my pencil case too … but I’ve left my ruler at home!
Boy: Oh Josie! You always forget something! Do you want to borrow mine?
Josie: Yes, please. I need it for the maths test today.

Narrator: 4 What time does the TV programme start?
Mum: There’s a programme on TV tomorrow that might be useful for your history project, Melissa.
Melissa: Really? What time is it on? I’ve got volleyball practice at 5:45 and the coach told us not to be late!
Mum: It’s on channel 10 at five thirty. It’s only half an hour long.
Melissa: I’ll probably watch it online later.

Narrator: 5 Where does the medical student have lessons?
Woman: Hello, Patrick. Are you enjoying your university course?
Patrick: Yes, I am. Medicine is very interesting and I love living in the city. And there’s a fantastic library near my flat. I usually study there at the weekends because I have a lot of exams!
Woman: Do you have lessons in the hospital?
Patrick: No, we spend a lot of time there every week, but all of our classes are in the main university building with the other students.`,hints:[`I don’t like chemistry.
Harry: Really? I love it. It’s my favourite subject.`,"leave it on that table near the door","I’ve left my ruler at home!","at five thirty","all of our classes are in the main university building"]}},60:{keys:{L1:["8","eight"],L2:["August","Aug"],L3:["475","£475","475 pounds"],L4:["towels"],L5:["2150699"]},script:{text:`For each question, write the correct answer in the gap. Write one word or a number or a date or a time. Look at questions 1 to 5 now. You have 10 seconds. You will hear a woman talking about renting a boat for a holiday.
Woman: Thank you for calling Riverboat Holidays. This is the information line for booking our boat called Moonlight. This boat can be booked by groups of different sizes. The smallest group is two people and the largest is eight people. There are three bedrooms and a large sofa that two people can sleep on. The boat can be booked for holidays from 1st June to 31st August, but this summer it’s only available in August. June and July are already booked. If you book a holiday on the boat, we ask you to pay £150 straightaway, and the rest of the money four weeks before your holiday. You’ll pay £475 altogether for one week. People often ask if they need to bring sheets and blankets, but these are already on the beds. However, there are no towels on the boat, so you will need to bring these. If you’d like to book the boat, please visit our website – www.riverboatholidays.com – or call us on 2150699. We’re open seven days a week.`,hints:["the largest is eight people","it’s only available in August","You’ll pay £475 altogether for one week.","there are no towels on the boat, so you will need to bring these.","call us on 2150699"]}},62:{keys:{L1:["library"],L2:["Moore"],L3:["Spanish"],L4:["5","five","5:00","5 pm","five pm","17:00"],L5:["467402"]},script:{text:`For each question, write the correct answer in the gap. Write one word or a number or a date or a time. Look at questions 1 to 5 now. You have 10 seconds. You will hear a woman talking about a medical centre.
Woman: If you’ve just moved to the town, it’s a good idea to get a doctor as soon as possible. We are the largest medical centre and you’ll find us in Park Street. That’s in the centre of town, opposite the post office and beside the library. People who are new to the centre will see Dr Moore – that’s M-double-O-R-E. She’s from England, but she’s lived in other countries and can speak Spanish too. The medical centre is open weekdays from 8 a.m. to 6 p.m., but on Mondays we open later, at 8.30 a.m., and Fridays we shut at 5.30 p.m. On Tuesdays we close at 5 p.m. for staff training. We’ll always try to see you the same day you call us. If you have a problem when the medical centre isn’t open, then you’ll need to call the hospital on 467402. They’ll give you advice or tell you if you need to go to hospital immediately.`,hints:["beside the library","Dr Moore – that’s M-double-O-R-E","can speak Spanish too","On Tuesdays we close at 5 p.m.","call the hospital on 467402"]}},64:{keys:{L1:["Wednesdays","Wednesday"],L2:["75","£75","75 pounds"],L3:["August","Aug"],L4:["9 pm","9 p.m.","nine pm","21.00","21:00","9","nine","nine p.m.","9pm","9.00 pm","9:00 pm"],L5:["Bracknell"]},script:{text:`For each question, write the correct answer in the gap. Write one word or a number or a date or a time. Look at questions 1 to 5 now. You have 10 seconds. You will hear a teacher talking about photography lessons.
Joe: I’m Joe and I’m a teacher on the photography course. Photography is a very popular subject, so we offer these courses three times a year. The next course starts on the third of October and finishes in the second week of December. All lessons are in the evenings. In the new year, the classes will be on Thursdays, but the first course, starting in October, is on Wednesdays. Classes start at 6.30 p.m. and finish at 8.30. What else? The price of the course is £75, and you’ll need your own camera, and you’ll probably need to spend about £20 on buying photo paper. If you want to book a place on the evening course, the college is open in July and September, but it’s not open at all in August. The college office is open from 9.30 a.m. to 12.45 p.m., and 5.30 p.m. to 9 p.m. The college address is 59 Bracknell Street – that’s B-R-A-C-K-N-E-double L. We’re very near the park, and we have a large car park.`,hints:["starting in October, is on Wednesdays","The price of the course is £75","it’s not open at all in August","5.30 p.m. to 9 p.m.","59 Bracknell Street"]}},66:{keys:{L1:["B"],L2:["A"],L3:["C"],L4:["B"],L5:["B"]},script:{text:`For each question, choose the correct answer. Look at questions 1–5 now. You have twenty seconds. You will hear Jack talking to his friend Martin about music.
Jack: Hi Martin. Have you heard the new ‘Sunny Days’ song? I love it.
Martin: Me too, Jack. I’m learning to play it on my guitar.
Jack: I’d love to play the guitar.
Martin: You should learn! I go to classes with Steve from football. We’re in the same class. Our teacher, Peter, is fantastic! He used to play with the group Harry’s Band.
Jack: Wow! Is there a class on Friday?
Martin: I don’t know. I go on Tuesdays now, but next term I’m changing to Thursdays.
Jack: How often do you practise?
Martin: During the week, an hour or two, and on Saturdays three hours with my band. We’re called The Red Chillies!
Jack: Cool.
Martin: Actually, we’re playing in the music festival on Saturday. Do you want to come?
Jack: I’d like to see you play, but what’s the festival like?
Martin: Really great. There aren’t too many people, the bands are all local like mine, and tickets aren’t too expensive.
Jack: Then I’ll come. And I’ll bring my camera.
Martin: Great. I have to get there at 6:15, and we play at 7:45.
Jack: Why don’t I come at seven and take photos before you go on stage?
Martin: Perfect.`,hints:["Our teacher, Peter, is fantastic!","I go on Tuesdays now","on Saturdays three hours with my band","the bands are all local like mine","Why don’t I come at seven"]}},68:{keys:{L1:["A"],L2:["A"],L3:["B"],L4:["B"],L5:["C"]},script:{text:`For each question, choose the correct answer. Look at questions 1–5 now. You have twenty seconds. You will hear Lisa talking to her friend Robert about computers.
Robert: Hi Lisa. How are you?
Lisa: Great. I’ve just got a new laptop.
Robert: Where did you buy it?
Lisa: In town. I went to the shop on the High Street, and I also looked in a new one on Green Street but they were very expensive, so I bought it in the little shop on Bridge Street.
Robert: I’ve only looked at websites. Parks-computers.com didn’t give much information. The same was true for new-laptop.com, but buy-a-computer.com was great … Is your new laptop heavy?
Lisa: It’s one and a half kilogrammes, but my old one was three kilogrammes. The best ones these days are only one kilogramme!
Robert: And was it expensive?
Lisa: Well, the one I really wanted cost £849! I didn’t get it. The shop assistant showed me one for £579, but it didn’t have enough memory. I spent £699 in the end … What do you need a laptop for?
Robert: I want to use it at university every day. And I’m going to help my brother improve the website for his camera shop.
Lisa: That sounds interesting!`,hints:["I bought it in the little shop on Bridge Street","buy-a-computer.com was great","It’s one and a half kilogrammes","I spent £699 in the end","I want to use it at university every day."]}},70:{keys:{L1:["C"],L2:["C"],L3:["A"],L4:["B"],L5:["C"]},script:{text:`Look at questions 1–5 now. You have twenty seconds. You will hear James talking to his friend Susan about his holiday.
Susan: Are you excited about your holiday, James?
James: Yes!
Susan: How long are you away for?
James: Three weeks. Some friends are going to stay at my house for two weeks. And my cousin will be there for the final week. I’ll be home on the 30th.
Susan: Where exactly are you going?
James: Miami and Paris. There are flights to France from Manchester every day, so I’m spending a few days exploring Paris before flying to Miami.
Susan: Amazing!
James: Have you ever been to the USA, Susan?
Susan: Not yet. I went to Mexico when I was younger, and I went skiing in Canada in January, but I’d like to visit the USA next year. How long’s the flight to Miami?
James: Eight and a half hours, which is OK. But I never sleep on planes, so I’m sure I will just want to go to bed when I arrive.
Susan: Shall I meet you at the airport when you get back?
James: Yes, please. I arrive at 5:35 in the afternoon.
Susan: The arrivals hall will be really busy then. And it’ll be hard to find a space in the car park. I’ll pick you up in the bus station, by the exit.
James: I know where you mean. Great, thanks.`,hints:["Three weeks.","exploring Paris before flying to Miami.","I went skiing in Canada in January","I never sleep on planes","I’ll pick you up in the bus station"]}},72:{keys:{L1:["B"],L2:["B"],L3:["C"],L4:["A"],L5:["A"]},script:{text:`For each question, choose the correct answer. 1 You will hear two friends talking about the man’s new apartment. What did he buy for his new apartment?
Woman: I like your new apartment, Pete. Have you bought many things for it?
Pete: My parents gave me some of their old furniture, including shelves to put my books on. The sofa isn’t very comfortable so I got myself that armchair – it was only £50 in a sale. The curtains were here already. I really like them.
Woman: They’re very nice.
Pete: Thanks!

Narrator: 2 You will hear a boy leaving a message for his mother. Where is the cake?
Matt: Mum, it’s Matt. If you get home before me and think I’ve eaten all that chocolate cake you left on the table, don’t worry – I haven’t! It was really hot in the kitchen because the oven was on, so I put it somewhere cool – the second shelf of the fridge, by the bowl of salad.

Narrator: 3 You will hear a woman talking to her daughter Jodie. Where is Jodie’s grandfather now?
Mum: Jodie, where’s your grandfather? I thought he was in the living room watching TV, but he’s not.
Jodie: He was just outside, Mum, putting new plants in the ground.
Mum: I can’t see him through the window.
Jodie: He said he wanted to fix the broken light on your car too. Maybe he’s doing that now. That’s why you can’t see him outside.

Narrator: 4 You will hear a woman talking about her office at home. What will the woman move?
Woman: I work from home and use a bedroom as an office. I’ve just bought some new furniture for it, so I have something to put my computer and all my papers on. But it’s in a dark corner so I’m going to get that small light from on top of the cupboard and put it next to me. That’ll help.

Narrator: 5 You will hear a man and a woman talking at home. What is broken?
Woman: Oh no. We’re going to be late for the restaurant. And the radio just said the traffic’s bad in town.
Man: Don’t worry. We can still be early. I’ve only just watched the six o’clock news.
Woman: But look at the time on the wall.
Man: Oh, that stopped working yesterday. I forgot to put a new battery in. Sorry!`,hints:["I got myself that armchair","the second shelf of the fridge","fix the broken light on your car","I’m going to get that small light",`look at the time on the wall.
Man: Oh, that stopped working yesterday.`]}},74:{keys:{L1:["B"],L2:["C"],L3:["C"],L4:["A"],L5:["A"]},script:{text:`For each question, choose the correct answer. 1 You will hear two friends talking about going to the theatre. How will the woman travel to the theatre?
Man: Do you need a lift to the theatre? I can pick you up at seven.
Woman: Thanks, but I have a meeting at five. I’ll stay in town to get supper and then walk to the theatre.
Man: Then I’ll come into town by bus.
Woman: We can share a taxi back after the play. Your house is on my way home.
Man: OK.

Narrator: 2 You will hear a boy talking about a book he has just read. What did he think about the book?
Boy: I usually prefer watching films to reading books, and I love comedies. But I have just read Last Chances. Normally, it takes me ages to finish a book but I only started this one three nights ago. As soon as I read the first page, I couldn’t put it down – I just had to find out what happened next.

Narrator: 3 You will hear two friends agreeing where to meet before a concert. Where will they meet?
Girl: Shall we meet by the ticket office at the concert hall?
Boy: There’ll be so many people there. I might miss you. Why don’t we wait for each other where you go in. If we stand by the doors, we’ll definitely see each other.
Girl: Good idea.
Boy: Hopefully there’ll be time to buy a coffee before the concert starts.

Narrator: 4 You will hear a woman describing her job. What is her job?
Woman: I’ve lived in this city all my life, and know lots about its history. I work for a travel company and we get visitors from around the world. I go with the coach to pick them up from the airport and take them on sightseeing trips every day. I stay with them till the coach drops them at the hotel.

Narrator: 5 You will hear a teacher talking to her class. What does she want the class to do?
Teacher: OK everyone, please put your pens down and look at page 27 in your art history books. Have a look at the pictures on that page, and then discuss the answers to the questions that I’ve put on the board. Please work with the person next to you.`,hints:["walk to the theatre","I couldn’t put it down","If we stand by the doors","take them on sightseeing trips","look at page 27 in your art history books"]}},76:{keys:{L1:["B"],L2:["C"],L3:["A"],L4:["C"],L5:["B"]},script:{text:`For each question, choose the correct answer. 1 You will hear a girl telling her uncle about school. What is her favourite subject?
Steph: Hi Uncle Jamie.
Uncle: Hi Steph, how’s school these days?
Steph: Well, science lessons have got really hard, so I’m losing interest in them. But art classes are the opposite. They give me a chance to relax, and are the best part of my week. I really like my history teacher, but I’m not so interested in this term’s topic.
Uncle: I see!

Narrator: 2 You will hear a teacher talking to students. What is different about today’s science club?
Teacher: Could I have everyone’s attention, please? If you’re going to the Year 9 science club in the chemistry lab at lunchtime today, I just want to let you know that Mrs Wilson is ill, so I’ll be running the session today. See you at midday then.

Narrator: 3 You will hear Jim telling his friend why he can’t play hockey. What has Jim hurt?
Girl: Hi Jim. I thought you had sport now?
Jim: I do, but I can’t play hockey.
Girl: Have you still got a problem with your leg?
Jim: That’s ok now. I cut my fingers when I was helping my grandad in his garden, and now it’s too painful to hold my hockey stick. I can’t even put my hockey boots on.
Girl: Oh.

Narrator: 4 You will hear two friends talking at school. What has the girl forgotten to bring to school?
Girl: Ben, can you lend me something to write with today?
Ben: Sure, but you normally have loads of pens.
Girl: I emptied my school bag last night when I was looking for my purse. I forgot to put my case back in.
Ben: Have you forgotten to bring money today too?
Girl: No, I put that back in my bag after I found it.

Narrator: 5 You will hear a teacher talking to her class about a visit yesterday. Where did they visit?
Teacher: Good morning, class. I hope you enjoyed the trip yesterday. This morning in biology, we’re going to use the computers to find out more information about the kinds of monkeys we enjoyed seeing yesterday afternoon and make posters about them. You can include any pictures you drew while you were watching them.`,hints:["art classes are the opposite. They give me a chance to relax, and are the best part of my week.","Mrs Wilson is ill, so I’ll be running the session today","I cut my fingers","I forgot to put my case back in.","the kinds of monkeys we enjoyed seeing yesterday afternoon"]}},78:{keys:{L1:["F"],L2:["C"],L3:["B"],L4:["A"],L5:["D"]},script:{text:`For each question, choose the correct answer. Look at questions 1–5 now. You have fifteen seconds. You will hear Sarah talking to Mike about a picnic. What will each person bring to the picnic?
Sarah: Hi, Mike. It’s Sarah. I’m phoning you about the food and drink for Samantha’s birthday picnic on Saturday.
Mike: Hi, Sarah. That’s good. What shall I bring?
Sarah: Well, I’m going to make some sandwiches. Why don’t you bring some crisps?
Mike: Maybe I could bring some ice cream instead? Everyone likes it and I think it’s going to be very hot this weekend.
Sarah: Good idea! Can you bring chocolate? It’s my favourite!
Mike: Sure. How many people are coming?
Sarah: There are going to be eight of us, including Sam. Margaret has already made some cakes. They’re amazing – they look like little hamburgers!
Mike: Cool! Sam loves hamburgers.
Sarah: John wanted to make some biscuits but he’s been really busy this week so I think he’s going to buy some.
Mike: Wow! We aren’t going to be hungry! Is Phil coming?
Sarah: No. He’s going to a pizza restaurant with his volleyball team.
Mike: What about Andrea?
Sarah: Yes. She’s going to bring some fruit from her dad’s garden. He’s got lots of apple trees.
Mike: Excellent! I think her dad grows strawberries too.
Sarah: Yes, but she told me that they’ve already eaten them all!
Mike: Oh no! Is anyone bringing drinks?
Sarah: Well, we can get some water from the café in the park and I think Eric is bringing some cola from his mum’s shop.
Mike: Cool! Shall I bring my MP3 player so we can listen to music?
Sarah: Good idea. It’s going to be great!
Mike: Yes! See you on Saturday.`,hints:["Maybe I could bring some ice cream instead?","Margaret has already made some cakes.","John wanted to make some biscuits","He’s got lots of apple trees.","Eric is bringing some cola"]}},80:{keys:{L1:["G"],L2:["B"],L3:["A"],L4:["E"],L5:["C"]},script:{text:`Dan: Hello, Sonia. How are you?
Sonia: Tired! I’ve just been to the shopping centre.
Dan: You have a lot of bags! Let me help you. What did you buy?
Sonia: Lots of things! First of all, I went to the chemist’s and bought some more of the shampoo that I like. Then I went to Fashion World.
Dan: Of course! Your favourite shop. What clothes did you buy today?
Sonia: Actually, I bought these trainers. I want to wear them with the black trousers that I bought last week.
Dan: Very nice!
Sonia: Then I went to the bookshop. I had a drink and I bought some cake. I wanted to buy a diary for my holiday, but I forgot!
Dan: Oh dear. Did you buy anything else for your holiday?
Sonia: Yes. I went to the supermarket to look for a towel for the beach, but I didn’t buy one. I bought this bag instead. Do you like it?
Dan: Yes, it’s cool! Did you remember to buy something for your dad’s birthday?
Sonia: Yes, I did. I bought him a present from the sports shop. He really likes football socks, so I bought him five pairs!
Dan: Wow! Did you buy anything from the market for dinner tomorrow?
Sonia: No, I didn’t. But I bought some flowers for Mum; she loves the pink ones that they sell there. I’ll buy some fish tomorrow morning.
Dan: You’ve had a busy day!
Sonia: I know. My feet hurt and I’ve spent lots of money, but I’ve had a great time!`,hints:["I bought these trainers","I had a drink and I bought some cake","I bought this bag instead","He really likes football socks, so I bought him five pairs!","I bought some flowers for Mum"]}},82:{keys:{L1:["H"],L2:["F"],L3:["G"],L4:["D"],L5:["A"]},script:{text:`For each question, choose the correct answer. Look at questions 1–5 now. You have fifteen seconds. You will hear Tanya talking to a friend about a sports camp. Which sport did each person try?
Eric: Hi, Tanya. Did you have a good time at the sports camp in Wales last weekend?
Tanya: Yes, thank you. I went with all my friends and there were university students from other countries too. We had a fantastic time!
Eric: Really? What sports did you try?
Tanya: I went climbing! It was fun, but I wasn’t very good.
Eric: What about Chris? He loves water sports. Did he go sailing again?
Tanya: No, this year he learnt to windsurf, but it wasn’t very windy so he didn’t enjoy it.
Eric: And what about Gina? What sport did she play?
Tanya: Well, she went to the pool every morning before breakfast. The teacher was fantastic and her swimming really improved. Next year she’s going to play water polo!
Eric: That’s great news! And what did Tom do?
Tanya: He wanted to play golf, but the teacher was ill so he had tennis lessons instead. There were lots of people on the courts so he had fun!
Eric: Did Emma go to the camp? She doesn’t like sports.
Tanya: That’s true, but she loves animals. She went horse riding on the beach every day. Her horse was called Thunder. He was beautiful and he ran really fast!
Eric: And did Harry play football?
Tanya: No. Football is his favourite sport, but this time he played basketball. He entered a competition with his team and they won first prize!
Eric: He’s very good at sport. He always wins competitions.
Tanya: Yes, but he didn’t win the competition on Sunday afternoon!
Eric: Why not?
Tanya: We were all very tired, so we left the camp before lunch. He didn’t play!`,hints:["he learnt to windsurf","her swimming really improved","he had tennis lessons instead","She went horse riding","this time he played basketball"]}},84:{keys:{}},86:{keys:{}},88:{keys:{}},90:{keys:{}},92:{keys:{}},94:{keys:{}}},ie={3012:{keys:{R1:["B"],R2:["A"],R3:["B"],R4:["C"],R5:["A"]}},3014:{keys:{R1:["A"],R2:["B"],R3:["C"],R4:["B"],R5:["C"]}},3016:{keys:{R1:["B"],R2:["C"],R3:["A"],R4:["B"],R5:["C"]}},3018:{keys:{R1:["F"],R2:["H"],R3:["C"],R4:["A"],R5:["E"]}},3020:{keys:{R1:["G"],R2:["E"],R3:["C"],R4:["H"],R5:["A"]}},3022:{keys:{R1:["D"],R2:["F"],R3:["G"],R4:["C"],R5:["B"]}},3024:{keys:{R1:["D"],R2:["A"],R3:["C"],R4:["B"],R5:["C"]}},3026:{keys:{R1:["B"],R2:["C"],R3:["D"],R4:["B"],R5:["A"]}},3028:{keys:{R1:["B"],R2:["C"],R3:["D"],R4:["A"],R5:["B"]}},3030:{keys:{R1:["G"],R2:["E"],R3:["A"],R4:["H"],R5:["C"]}},3032:{keys:{R1:["D"],R2:["A"],R3:["H"],R4:["C"],R5:["G"]}},3034:{keys:{R1:["H"],R2:["D"],R3:["A"],R4:["F"],R5:["B"]}},3036:{keys:{R1:["B"],R2:["A"],R3:["D"],R4:["C"],R5:["A"],R6:["C"]}},3038:{keys:{R1:["C"],R2:["A"],R3:["B"],R4:["D"],R5:["B"],R6:["A"]}},3040:{keys:{R1:["B"],R2:["A"],R3:["D"],R4:["C"],R5:["C"],R6:["B"]}},3042:{keys:{R1:["in","at"],R2:["used"],R3:["who"],R4:["too"],R5:["about","on"],R6:["if","whether","that"]}},3044:{keys:{R1:["between"],R2:["that","which"],R3:["to"],R4:["at","around","about"],R5:["or"],R6:["do","try"]}},3046:{keys:{R1:["that","which"],R2:["any"],R3:["by","at"],R4:["by","at","before","around"],R5:["even"],R6:["to"]}},3048:{keys:{},sample:`Hi Alex,
Thanks for your email. I can’t wait to see you, too!
I’d rather go to the old market than to the shopping centre. We’ve got lots of shopping centres in my city, but I’ve never been to a market in your country. I’d like to buy a mug for my dad and some second-hand books in English.
I’ll bring your brother a box of coconut sweets. They’re very popular here, and I’m sure he’ll love them.
The barbecue sounds fun! I eat almost everything, but I’m allergic to nuts, so I can’t have anything with nuts in it.
See you soon,
Minh`},3050:{keys:{},sample:`Hi Robin,
Thanks for telling me about Max. I understand why you feel nervous, because it’s a big change for the whole family.
I don’t think you should share a room. You both need a quiet place to study, and a year is a long time! Could he have the small room upstairs?
If I were you, I’d take him to our basketball club. It’s easier to talk to people when you’re playing a game, and everybody there is really friendly.
I’d love to meet him this weekend. Why don’t we go bowling on Saturday afternoon and have a pizza afterwards?
See you soon,
Lan`},3052:{keys:{},sample:`Hi Charlie,
That’s fantastic news! I’m so excited that we’re finally going to meet.
I think you should come in the autumn. In spring it’s often cloudy here, but in October it’s sunny and not too hot, so we’ll be able to go cycling every day.
You won’t need a big suitcase. Just bring T-shirts, shorts, comfortable shoes and a light jacket for the evenings.
If it rains all day, why don’t we stay at home and cook together? My mum can teach you how to make spring rolls. There’s also a great cinema near my flat.
Write soon,
Huy`},3054:{keys:{},sample:[`The best meal of my life
The best meal I’ve ever had didn’t cost much, and there wasn’t even a table! Last summer I went fishing with my grandfather and my two cousins. We caught four small fish, cooked them over a fire on the beach and ate them with our fingers.
I think food always tastes better when you share it. You talk, you laugh and you eat more slowly, so you really notice the taste. When I eat alone, I usually look at my phone and forget what’s on my plate.
So invite a friend to dinner tonight, and you’ll see that I’m right!`,`As soon as Jack tasted the soup, he knew that something was wrong. It was as sweet as cake! He looked at the kitchen table and saw two white bags next to each other. He had used sugar instead of salt.
His parents’ friends were arriving in ten minutes, and there was nothing else in the fridge. Jack thought quickly. He poured the soup into glasses, added some ice and put a piece of orange on top of each one.
‘What an unusual drink!’ said Mrs Lane when she had finished hers. ‘Could you give me the recipe?’ Jack smiled, but he never told anybody the truth.`]},3056:{keys:{},sample:[`A concert under the stars
Last August my cousin took me to a concert in the park. The singer was good, but that’s not why I’ll never forget it. In the middle of the show, the sky became dark and it began to rain. Nobody left! Three thousand people sang and danced in the rain, and the singer jumped off the stage to join us.
Watching films or shows at home is cheap and comfortable. However, I prefer to go out, because you share your feelings with everybody around you. A screen can’t give you that. So turn off your TV, call a friend and buy a ticket!`,`Nobody believed Emma when she said that she was going to be on TV. ‘You’re much too shy,’ her brother laughed.
It was true that Emma was shy, but she was also the best young cook in the city. She had sent a video of her chocolate cake to a cooking programme, and they had invited her to take part.
On Friday evening, the whole family was watching TV when a girl in a white hat appeared on the screen. It was Emma! She won the first prize, and she thanked everyone who had believed in her. Her brother’s face went red. He never laughed at her again.`]},3058:{keys:{},sample:[`Better together
Some people say that you’re free when you travel alone. I don’t agree! I prefer to travel with my family, because we laugh about our problems and remember them together for years.
The most interesting place I’ve ever visited is a small fishing village in the south of my country. We stayed with a family who didn’t have a television. Every evening we sat outside, listened to their stories and watched the boats. I learnt how to repair a fishing net, but I also learnt that you don’t need many things to be happy.
Pack your bag, take your family and go!`,`When Sam looked out of the window, he realised that he was on the wrong train. He could see the sea, but his grandmother lived in the mountains! He had been so busy with his phone that he hadn’t looked at the sign.
Sam got off at the next station. There were no more trains that day, and he had only two pounds in his pocket. An old man who was selling ice cream noticed his worried face. ‘My son drives a lorry to the mountains every night,’ he said.
At ten o’clock, Sam was drinking hot chocolate in his grandmother’s kitchen. ‘You’re early,’ she laughed. ‘I thought you were coming tomorrow!’`]},3060:{keys:{L1:["B"],L2:["C"],L3:["A"],L4:["A"],L5:["C"],L6:["B"],L7:["B"]},script:{text:`Narrator: 1 Which sport is the girl going to try on Saturday?
Girl: The sports centre’s having an open day on Saturday. You can try a new sport for free! Do you want to come?
Boy: Definitely. I’d love to have a go at climbing.
Girl: I did that in the summer, and my hands hurt for a week! I thought about ice skating, but you have to book, and there are no places left.
Boy: So what are you going to do?
Girl: Well, my cousin’s lent me his skateboard, so I’ll try that. I just hope I don’t fall off!

Narrator: 2 What time will the match begin?
Man: Good afternoon, and welcome to Hillside Stadium. We’re sorry to tell you that today’s match won’t start at a quarter past two, as planned. The visiting team’s coach is stuck in traffic, and we don’t expect it to arrive before a quarter to three. The players will then need half an hour to change and warm up, so the match will now begin at a quarter past three. The café behind the main entrance is open, and all hot drinks are half price until then.

Narrator: 3 What did the boy leave at the gym?
Boy: Mum, can we go back to the gym? I’ve left something there.
Woman: Not your trainers again?
Boy: No, they’re in my bag. And I put my watch in my pocket before the class started, look.
Woman: So what is it?
Boy: It’s my cap. I was wearing it when we arrived, and I put it on a chair in the changing room.
Woman: All right, but hurry up. They close in ten minutes.

Narrator: 4 What helped the woman to get fit?
Man: You look great, Kate! Are you still going running every morning?
Woman: No, I had to give it up because my knees hurt so much. My doctor told me to try swimming instead.
Man: And did that work?
Woman: Well, I went to the pool a few times, but it was always full of children. Then I sold my car and started riding my bike to work. That’s what really made the difference. It’s twelve kilometres a day!
Man: I’m impressed. I get tired when I climb the stairs.

Narrator: 5 What did the girl win?
Boy: I heard that your volleyball team came first. Congratulations! Can I see the cup?
Girl: We didn’t get one. You only get a cup if you win the national final.
Boy: So they gave you medals, then?
Girl: That’s what last year’s winners got. This time each of us won a ticket to see the national team play in May!
Boy: You’re so lucky. Can I come with you?
Girl: Sorry, I’ve only got one!

Narrator: 6 How much will the woman pay for her tennis lesson?
Woman: Hello. I’d like to book a tennis lesson, please. How much is it?
Man: An hour with one of our coaches is eighteen pounds.
Woman: Oh. It says fifteen on your website.
Man: That’s the price for club members. Students only pay twelve. Are you a member or a student?
Woman: I’m not a student, but I did join the club last week. Here’s my card.
Man: Thank you. Then you can have the lesson for fifteen pounds. Would you like to pay now?

Narrator: 7 What will the weather be like during the race?
Woman: And now the weather for tomorrow’s Great River Race. The good news is that this week’s heavy rain has finally moved away to the east, so the path along the river should be dry. Don’t expect to see any sunshine, though, because it’ll be cloudy all day. The real problem for the runners will be a strong wind from the north, so wear a warm jacket if you’re coming to watch. And if you’re running, good luck!`,hints:["Well, my cousin’s lent me his skateboard, so I’ll try that.","so the match will now begin at a quarter past three","It’s my cap. I was wearing it when we arrived, and I put it on a chair in the changing room.","Then I sold my car and started riding my bike to work. That’s what really made the difference.","This time each of us won a ticket to see the national team play in May!","Thank you. Then you can have the lesson for fifteen pounds.","The real problem for the runners will be a strong wind from the north"]}},3062:{keys:{L1:["A"],L2:["B"],L3:["C"],L4:["B"],L5:["C"],L6:["A"],L7:["B"]},script:{text:`Narrator: 1 How is the family going to travel to the island?
Woman: Have you booked our flights to the island yet?
Man: I looked at them last night, but they’re three hundred pounds each!
Woman: That’s ridiculous. We could drive to the coast and take the ferry.
Man: That’s what I thought, but it only runs until the end of September, and we’re going in October.
Woman: Oh no! So what are we going to do?
Man: Well, there’s a helicopter that takes passengers there every morning. It’s cheaper than you’d think, and I’ve already paid for our seats.

Narrator: 2 What does the girl need to buy at the airport?
Boy: The taxi’s here. Have you got everything? What about sun cream?
Girl: My sister gave me some of hers. Oh no – my toothbrush! I used it this morning, and it’s still in the bathroom at home.
Boy: Don’t worry. There’s a chemist’s at the airport.
Girl: OK, I’ll get one there.
Boy: And your sunglasses? You always forget them.
Girl: Not this time! Look, they’re on my head.

Narrator: 3 Where should passengers for Lisbon go now?
Woman: Attention, please. This is an announcement for passengers on flight two zero four to Lisbon. Your flight won’t be leaving from gate five, which is the number on your boarding pass. Please make your way to gate fifteen. To get there, go past the coffee shop and turn right just after gate nine. We’re sorry about this change. Boarding will start in twenty minutes, so please have your passport and your boarding pass ready.

Narrator: 4 Where did the woman sleep for most of her holiday?
Man: How was your week in the mountains? Did you stay in that big hotel by the lake?
Woman: We wanted to, but it was full. So we took our tent. But on the first night it rained so much that all our things got wet.
Man: Oh dear! Did you come home early?
Woman: No, we were lucky. The farmer felt sorry for us, so we spent the rest of the week in a little wooden hut on his farm. It was lovely and warm.

Narrator: 5 When is the boy’s school trip?
Boy: Dad, can you sign this letter, please? It’s about our school trip to the castle.
Man: It says that the trip’s on Tuesday the twelfth.
Boy: That’s changed, because the castle isn’t open on Tuesdays. Then they chose the fourteenth, but half of the class has got a maths exam on that day. So now it’s on the Friday, the fifteenth.
Man: That’s fine. When do you need the letter?
Boy: Tomorrow!

Narrator: 6 What did the boy like best about his day in the city?
Woman: So, did you have a good day in the city?
Boy: Yes, thanks. The museum was OK, but there were too many paintings of kings and queens!
Woman: And the boat trip? I’m sure you loved that.
Boy: It was fun, but I felt a bit sick afterwards. The best thing was the street market, where we tried food from ten different countries. The noodles were amazing!
Woman: So you won’t need any dinner tonight, then.

Narrator: 7 How much did the girl’s train ticket cost?
Boy: Was your train ticket expensive?
Girl: Well, it’s normally twenty-eight pounds to go there and back.
Boy: Twenty-eight? I couldn’t afford that!
Girl: Me neither. But if you’ve got a student card, it’s half price, so I paid fourteen.
Boy: That’s not bad.
Girl: I know. But my friend booked hers a month ago, and she only paid nine! I’ll do that next time.`,hints:["Well, there’s a helicopter that takes passengers there every morning.","Oh no – my toothbrush! I used it this morning, and it’s still in the bathroom at home.","Please make your way to gate fifteen.","so we spent the rest of the week in a little wooden hut on his farm","So now it’s on the Friday, the fifteenth.","The best thing was the street market, where we tried food from ten different countries.","so I paid fourteen"]}},3064:{keys:{L1:["B"],L2:["C"],L3:["A"],L4:["A"],L5:["C"],L6:["B"],L7:["A"]},script:{text:`Narrator: 1 What did the girl see in the forest?
Boy: Did you see any deer when you went for your walk?
Girl: No, we were much too noisy! And Dad said that there used to be bears in that forest, but they disappeared a hundred years ago, luckily.
Boy: So you didn’t see any animals at all?
Girl: We did, actually. While we were having our picnic, a fox came out of the trees and stole one of our sandwiches! It was so funny.
Boy: I hope it wasn’t mine!

Narrator: 2 What is the woman going to plant?
Man: Your garden looks lovely. Are those roses new?
Woman: No, they’ve been there for years. I’d love to grow some vegetables as well, carrots perhaps, but the rabbits would eat them all.
Man: What you need is something bigger in that corner.
Woman: That’s right. I’m going to put an apple tree there next week. Then we’ll be able to sit under it on hot days.
Man: Well, let me know if you need any help.

Narrator: 3 What did the storm damage?
Woman: Good morning. Here is the local news. Last night’s storm brought very strong winds to the whole area. In Oakham, a tree fell across the main road and only just missed a car. The driver was shocked, but not hurt. The old bridge over the river was not so lucky. Part of it fell into the water, and it will be closed for at least a month. All the boats in the harbour are safe, because their owners had moved them the day before.

Narrator: 4 What time does Tom have to be ready to leave home?
Woman: Hi, Tom, it’s Aunt Sue. I’ve booked our trip to see the dolphins tomorrow. I’m so excited! The boat leaves at half past nine, but they’d like us to be there half an hour earlier, at nine, because we have to put on life jackets. The harbour’s quite a long way from your house, so I’ll pick you up at twenty past eight. Please be ready! And bring a warm jumper. It can be cold out on the water, even in summer.

Narrator: 5 What will the students do in their science lesson today?
Girl: Are we going outside today, Mr Hill? You said that we’d look for butterflies in the park.
Man: I know, Amy, but it’s far too windy for butterflies today. We’ll do that next week.
Girl: So can we watch the rest of the film about the rainforest?
Man: I’m afraid the computer isn’t working. I’ve brought some leaves and flowers from my garden, and you’re going to look at them through the microscopes.
Girl: Oh, great! I love doing that.

Narrator: 6 Which photo did the woman send to the competition?
Man: Is it true that you’ve won the nature photo competition? Was it with your picture of the sunset?
Woman: No! Everybody sends photos of sunsets. I thought my best one was of the mountains in the snow, but my daughter made me choose something completely different.
Man: What was it?
Woman: It was just a bee on a flower in our garden! I took it with my phone while I was drinking my coffee.
Man: That’s amazing. Well done!

Narrator: 7 What does the boy have to get before they leave?
Woman: Right, are we ready for our walk? Have you got your boots?
Boy: They’re already in the car, Mum. And my coat’s in my backpack.
Woman: Good, and I’ve got the sandwiches. What about the map?
Boy: We don’t need one! You’ve got your phone.
Woman: Phones don’t work in the mountains. Go and get the map, please. It’s on the kitchen table.
Boy: OK. Don’t leave without me!`,hints:["While we were having our picnic, a fox came out of the trees and stole one of our sandwiches!","That’s right. I’m going to put an apple tree there next week.","The old bridge over the river was not so lucky. Part of it fell into the water, and it will be closed for at least a month.","so I’ll pick you up at twenty past eight. Please be ready!","I’ve brought some leaves and flowers from my garden, and you’re going to look at them through the microscopes.","It was just a bee on a flower in our garden!","Go and get the map, please. It’s on the kitchen table."]}},3066:{keys:{L1:["A"],L2:["B"],L3:["C"],L4:["B"],L5:["C"],L6:["A"]},script:{text:`Narrator: 1 You will hear two friends talking about a school trip. What did the boy like best?
Girl: How was your class trip to the old gold mine?
Boy: Better than I’d expected. To be honest, I thought it would be boring.
Girl: Was the guide good? My sister said that he was really funny.
Boy: He told a few jokes, but he spoke so quietly that we couldn’t hear most of them. And lunch was just a dry cheese sandwich. But then they gave us helmets and small hammers, and we could look for gold in the rocks. I could have done that all day!
Girl: Did you find any?
Boy: No, just a lot of dirt!

Narrator: 2 You will hear two friends talking about a new boy in their class. The friends agree that he is …
Boy: Have you talked to Marek, the new boy?
Girl: Yes, he was in my group in the science lesson. I don’t think he understood much of it!
Boy: Really? He knew all the answers in maths. But he didn’t say much at lunch, so I think he’s quite shy.
Girl: Shy? He told us about his whole life! And then he showed us how our teacher walks. I nearly fell off my chair!
Boy: Oh, he did that at lunch, too! I haven’t laughed so much for ages.
Girl: Let’s ask him to sit with us tomorrow.

Narrator: 3 You will hear a teacher talking to a student about his project. What does the teacher want the student to do?
Boy: Did you like my project, Mrs Lane?
Woman: Yes, very much, Oscar. Nobody else wrote about the old railway station. It’s a great topic, and your photos are lovely.
Boy: I took them all myself. I even talked to a man who used to drive trains.
Woman: I know, and that’s my favourite part. But I asked for five pages, and you’ve written fifteen! Visitors won’t have time to read all that at our open day. Can you decide which parts are the most important?
Boy: That won’t be easy, but I’ll try.

Narrator: 4 You will hear two friends talking about homework. What advice does the girl decide to follow?
Boy: You look tired, Zoe.
Girl: I was up until midnight with my history essay. I just couldn’t get started.
Boy: Why don’t you do your homework in the school library, like me?
Girl: I’ve tried that, but I can’t work with so many people around me.
Boy: My sister listens to music when she studies.
Girl: That would make it even worse!
Boy: OK, then begin with the subject that gives you the most trouble, as soon as you get home. Everything else will feel easy after that.
Girl: That’s a good idea. I’ll do that tonight.

Narrator: 5 You will hear two friends talking about the new school canteen. What is the girl’s problem with the new canteen?
Boy: Have you tried the new canteen yet?
Girl: Twice. The food’s much better than it used to be. I had a delicious vegetable curry today.
Boy: I heard that the prices have gone up.
Girl: Only by ten pence, so I don’t mind that. But there’s only one person taking the money now. I stood there for twenty-five minutes, and when I finally sat down, the bell rang!
Boy: Oh dear. Maybe I’ll bring some sandwiches tomorrow.
Girl: Good idea. Can you bring some for me, too?

Narrator: 6 You will hear a boy telling a friend about his exam results. How does he feel about them?
Girl: You got your exam results today, didn’t you? How did you do?
Boy: Well, I passed everything.
Girl: That’s brilliant! So why do you look so sad? Is it maths?
Boy: No, I knew I’d pass maths, because I’d done a lot of practice. But I really thought I’d get the top mark in art. I worked on my painting for months, and I only got a C.
Girl: That’s not fair! You should speak to your teacher.
Boy: I did. She explained it to me, and she’s right. I just wish it had been better.`,hints:["But then they gave us helmets and small hammers, and we could look for gold in the rocks. I could have done that all day!","Oh, he did that at lunch, too! I haven’t laughed so much for ages.","But I asked for five pages, and you’ve written fifteen! Visitors won’t have time to read all that at our open day. Can you decide which parts are the most important?","OK, then begin with the subject that gives you the most trouble, as soon as you get home. Everything else will feel easy after that.","But there’s only one person taking the money now. I stood there for twenty-five minutes, and when I finally sat down, the bell rang!","But I really thought I’d get the top mark in art. I worked on my painting for months, and I only got a C."]}},3068:{keys:{L1:["B"],L2:["C"],L3:["A"],L4:["C"],L5:["A"],L6:["B"]},script:{text:`Narrator: 1 You will hear two friends talking about a film they have just seen. What do they agree about?
Boy: So, what did you think?
Girl: I enjoyed it, but they could have cut half an hour. I kept looking at my watch.
Boy: Did you? I didn’t notice the time at all.
Girl: And the music! I had to cover my ears.
Boy: It was loud, but I thought it was fantastic. And the thief was the sister! I’d never have guessed that.
Girl: No, me neither! I was sure that it was the neighbour until the very last minute.

Narrator: 2 You will hear a girl telling a friend about a painting class. Why did she stop going to the class?
Boy: Are you still going to that painting class on Thursdays?
Girl: No, I gave it up last month.
Boy: Oh! Did it cost too much?
Girl: No, it was cheaper than the one at the college. And the teacher was brilliant. I learnt more from her in three weeks than in three years at school. But we were there until ten, and I have to get up at six to catch my bus. I was exhausted every Friday!
Boy: That’s a pity.
Girl: It’s OK. She’s starting a Saturday group after Easter, so I’ll go back then.

Narrator: 3 You will hear two friends making plans for Sunday. What do they decide to do?
Boy: What shall we do on Sunday? It’s going to be hot. How about the beach?
Girl: Everybody will have the same idea! We’d spend half the day in traffic.
Boy: Well, there’s a second-hand market in the old town. You like that sort of thing.
Girl: I do, but I’ve already spent all my money this month. Why don’t we each cook something and take it to the park? We can sit under the trees, and it won’t cost much.
Boy: Perfect! I’ll make my famous potato salad.
Girl: And I’ll bring a cake.

Narrator: 4 You will hear a boy telling a friend about his hobby. Why does he like collecting old maps?
Girl: Is it true that you collect old maps? What for? You can find any place on your phone.
Boy: I know. I use my phone, too, when I need to go somewhere.
Girl: So can you sell them for a lot of money?
Boy: No, most of them only cost a pound or two. But look at this one. There are coffee stains on it, and somebody’s drawn a little heart next to this village. Who was it, and what happened there? I love imagining that.
Girl: Oh, how romantic! Maybe that’s where they met.

Narrator: 5 You will hear a brother and sister talking about a computer game. Why doesn’t the girl want to play it?
Boy: Do you want to play City Builder with me?
Girl: No, thanks. Not again!
Boy: I thought you liked it. You said that the pictures were amazing.
Girl: They are. And I like the way it gets harder and harder. But last Sunday I sat down for ten minutes, and when I looked up, it was dark outside! I hadn’t even had lunch.
Boy: So set an alarm on your phone.
Girl: I did. I didn’t hear it!

Narrator: 6 You will hear two friends talking about a dance competition. How did the boy feel while he was dancing?
Girl: I saw the video of your dance competition! You looked so relaxed.
Boy: Did I? In the morning, I felt so nervous that I couldn’t eat anything.
Girl: Really? I’d never have guessed.
Boy: And I’d practised for five hours the day before, so I thought that my legs would be too tired. But as soon as the music started, I forgot about everything and just enjoyed myself. I didn’t even look at the judges!
Girl: And you came third. Well done!`,hints:["No, me neither! I was sure that it was the neighbour until the very last minute.","But we were there until ten, and I have to get up at six to catch my bus. I was exhausted every Friday!","Why don’t we each cook something and take it to the park? We can sit under the trees, and it won’t cost much.","But look at this one. There are coffee stains on it, and somebody’s drawn a little heart next to this village. Who was it, and what happened there? I love imagining that.","But last Sunday I sat down for ten minutes, and when I looked up, it was dark outside! I hadn’t even had lunch.","But as soon as the music started, I forgot about everything and just enjoyed myself."]}},3070:{keys:{L1:["B"],L2:["C"],L3:["A"],L4:["B"],L5:["A"],L6:["C"]},script:{text:`Narrator: 1 You will hear two friends talking about a tennis match. Why did the girl lose the match?
Boy: How was your match against Julia?
Girl: I lost. Six–two, six–three.
Boy: But you’ve beaten her twice this year! Was it your foot again?
Girl: No, my foot’s fine now. And to be honest, she didn’t play any better than last time. I just couldn’t stop worrying about my exam on Monday. Half the time I didn’t even see the ball!
Boy: Oh well. You’ll beat her next time.
Girl: I hope so. The next match is after the exams!

Narrator: 2 You will hear a boy asking a friend about a swimming club. What does the girl offer to do?
Boy: You’re in the swimming club, aren’t you? I’m thinking of joining, but I’m not sure if I’m good enough.
Girl: You don’t have to be fast. There are groups for everybody.
Boy: And is it expensive?
Girl: Twenty pounds a month, but the first two weeks are free. Listen, I know the coach really well. Come to the pool on Tuesday, and I’ll take you to meet her. She’ll tell you which group is right for you.
Boy: Great! Thanks.

Narrator: 3 You will hear two friends talking about chess. They agree that chess …
Girl: We’ve got a chess club at school now. I’ve played every day this week!
Boy: I tried it once, but I couldn’t remember how all the pieces move.
Girl: Really? I learnt that in half an hour.
Boy: And have you ever watched a competition? Nothing happens for hours!
Girl: I don’t agree. I think it’s really exciting. And since I started playing, I’ve been much better at maths.
Boy: Well, you’re right about that. The same thing happened to my cousin. All her marks went up!

Narrator: 4 You will hear a girl talking to her father about a race. What is she worried about?
Man: Are you ready for the big race tomorrow?
Girl: I think so. I’ve run ten kilometres twice this week, so I know that I can do it.
Man: And the weather’s going to be perfect. Not too hot.
Girl: Yes, that’s lucky. It’s just that there are two thousand of us, and we’ll all start together. What if someone pushes me and I fall?
Man: Stand near the side at the start. There’s more space there.
Girl: OK, I’ll do that.

Narrator: 5 You will hear two friends talking about a new football stadium. What didn’t the boy like?
Girl: So you’ve been to the new stadium! What’s it like?
Boy: Huge! We were right at the top, but we could see everything perfectly.
Girl: Was there anything to eat?
Boy: Yes, there are lots of cafés, and I had the best burger of my life. The trouble started after the match. There’s only one small station, and forty thousand people wanted to get on the same train!
Girl: Oh no! What time did you get back?
Boy: At one in the morning. Dad wasn’t very pleased.

Narrator: 6 You will hear two friends talking about a surfing lesson. What surprised the boy?
Girl: How was your first surfing lesson? Was the water freezing?
Boy: Yes, but I knew that it would be, so they gave us special suits.
Girl: My cousin says that it takes weeks before you can stand on the board.
Boy: That’s what everybody told me, too. But I did it on my third try! I couldn’t believe it. Of course, I fell off again two seconds later.
Girl: Well done! And how do you feel today?
Boy: I can’t move my arms, but the teacher had warned me about that.`,hints:["I just couldn’t stop worrying about my exam on Monday. Half the time I didn’t even see the ball!","Listen, I know the coach really well. Come to the pool on Tuesday, and I’ll take you to meet her.","Well, you’re right about that. The same thing happened to my cousin. All her marks went up!","It’s just that there are two thousand of us, and we’ll all start together. What if someone pushes me and I fall?","The trouble started after the match. There’s only one small station, and forty thousand people wanted to get on the same train!","But I did it on my third try! I couldn’t believe it."]}},3072:{keys:{L1:["19","19th","nineteen","nineteenth"],L2:["factory"],L3:["film","movie","video"],L4:["T-shirt","T shirt","tee shirt"],L5:["22.50","22.5"],L6:["Kearney"]},script:{text:`Woman: Hi, everyone. I’m Tara Bell, and I’m here to tell you about this summer’s Riverside Youth Arts Festival. It’s for anyone between twelve and eighteen, and it starts on the twelfth of July. Last year it was only a weekend, but this time we’ve got a whole week of events, so it doesn’t finish until the nineteenth.
Woman: We can’t use the town hall this year, because it’s being painted. But we’ve found somewhere even better. You know the old factory next to the river? That’s where everything will happen. It’s got huge windows, so there’s plenty of light for painting and photography.
Woman: So what can you do there? On the first day, we have a famous guest, the director Paul Stone. He’ll teach you how to make a short film using nothing but your phone. We’ll show the best ones on the last evening.
Woman: On Monday, there’s a class with a fashion designer. She’ll help you to give your old clothes a new life. We’ve got paint and brushes, but you’ll need to bring an old T-shirt with you. Choose one that your parents won’t miss!
Woman: Now, tickets. A ticket for one day is six pounds, and you can buy it at the door. If you’d like to come every day, there’s a festival ticket for twenty-two pounds fifty. I think that’s a much better idea.
Woman: Some of the classes are quite small, so please book now. There’s a form on our website, or you can phone our manager. His name’s Dan Kearney. That’s K, E, A, R, N, E, Y. He’s very friendly! See you by the river!`,hints:["so it doesn’t finish until the nineteenth","You know the old factory next to the river? That’s where everything will happen.","He’ll teach you how to make a short film","but you’ll need to bring an old T-shirt with you","there’s a festival ticket for twenty-two pounds fifty","His name’s Dan Kearney. That’s K, E, A, R, N, E, Y."]}},3074:{keys:{L1:["Sunday","Sundays"],L2:["3.45","3:45","quarter to four","a quarter to four"],L3:["85","eighty-five"],L4:["soap","soaps"],L5:["bicycle","bike","bicycles","bikes"],L6:["library"]},script:{text:`Man: Hello, and welcome to Town Talk. Today I’d like to tell you about my favourite place to shop, the new Station Street Market.
Man: When it opened last spring, it was a Saturday market, like the one in the main square. That didn’t work very well, because people can’t be in two places at once! So now it takes place on Sundays, and it’s much busier.
Man: The first customers come at half past eight, when the bread is still warm. Don’t get there too late, though. The sellers start to pack up at about three, and by a quarter to four everything is closed.
Man: In the beginning, there were only thirty sellers. Now there are eighty-five of them, and they all come from villages in the area. You’ll find fruit, cheese, flowers and a lot of things that people have made themselves. Everybody talks about the chocolate, and it is good, but what I always buy there is the soap. It’s made by hand, it smells of oranges, and it’s the perfect present.
Man: But it’s not only a place for shopping. You can have your hair cut there, or get your shoes cleaned. And while you’re walking around, a young man called Ali will repair your bicycle for you. He mended mine in ten minutes, and he only charged me five pounds.
Man: If you’re driving, don’t leave your car in Station Street, or you’ll have to pay. There used to be free parking next to the bank, but that’s finished now. Go to the car park behind the library instead. It doesn’t cost anything, and it’s only two minutes’ walk away. Have fun!`,hints:["So now it takes place on Sundays","and by a quarter to four everything is closed","Now there are eighty-five of them","but what I always buy there is the soap","And while you’re walking around, a young man called Ali will repair your bicycle for you.","Go to the car park behind the library instead. It doesn’t cost anything"]}},3076:{keys:{L1:["23","23rd","twenty-third","twenty-three"],L2:["8","eight"],L3:["yellow"],L4:["museum"],L5:["sandwich"],L6:["beds"]},script:{text:`Woman: Good evening, everybody, and thank you for coming to hear about this year’s Lakeside Fun Run. My name’s Fiona Grant, and I’m a nurse at the children’s hospital.
Woman: First of all, the date. It’s usually on the last Sunday in May, but there’s a big football match on the thirtieth, so this year it’ll be a week earlier, on the twenty-third. Please tell your friends, because the old posters are wrong!
Woman: You don’t have to be a good runner. You can walk if you like. There’s a three-kilometre route for families, which goes around the small lake. Last year, the long route was ten kilometres, but a lot of people told us that it was too hard, so we’ve made it shorter. It’s eight now.
Woman: Your clothes don’t need to be special, but we’d like all of you to put on something yellow. It’s the colour of the sun, and it makes our patients smile when they see the photos.
Woman: We’ll meet at half past nine, and the run starts at ten. Don’t go to the car park by the lake, as you did last year. This time we’re starting in front of the museum, because there’s more space there.
Woman: You’ll be hungry when you finish. A local baker has promised a free sandwich for every runner, and you can buy a hot drink for a pound.
Woman: And why are we doing this? Well, last year you helped us to buy toys for the waiting room. This year we need new beds, so that parents can stay with their children at night. So please come and run for us!`,hints:["so this year it’ll be a week earlier, on the twenty-third","so we’ve made it shorter. It’s eight now.","but we’d like all of you to put on something yellow","This time we’re starting in front of the museum","a free sandwich for every runner","This year we need new beds"]}},3078:{keys:{L1:["B"],L2:["A"],L3:["C"],L4:["B"],L5:["B"],L6:["A"]},script:{text:`Man: My guest today is Nina Hart, who’s twenty-two and travels around the country telling stories on stage. Nina, were you always good at speaking in public?
Nina: Not at all! When I was at school, I was terrified of it. If we had to give a talk in class, I used to say that I had a sore throat, or I’d hide in the library until the lesson was over. My friends thought it was funny, but I felt awful, and I never told my teachers why I did it.
Man: So what changed?
Nina: When I was sixteen, I won a writing competition. The winners had to read their stories to an audience, and I just couldn’t. So I asked my brother to do it for me. He was brilliant, and everybody clapped. But I sat there and thought, that’s my story. It should be me up there. I was so cross with myself!
Man: And how did you begin?
Nina: Well, I bought a book full of advice, but it was all about business meetings, so I gave up after ten pages. People told me to watch famous speakers online, and that only made me feel worse, because they were so good! What really made the difference was the animal centre where I helped at weekends. I read my stories to the dogs. They looked at me and listened, and they didn’t care if I made a mistake.
Man: What a great idea! Do you remember your first real show?
Nina: I’ll never forget it. It was in a café, and about thirty people came. The microphone was fine and the lights were fine. And then, in the middle of the story, I had no idea what came next. My mind was completely empty! So I asked the audience what they thought had happened. They had some wonderful ideas. It was the best part of the evening, and now I do it in every show.
Man: So you don’t get nervous any more?
Nina: Oh, I do! My hands still shake before I go on. But I’ve learnt that it isn’t a bad thing. It gives me energy. If I were completely relaxed, I think I’d be boring.
Man: Finally, what would you say to listeners who are afraid of speaking in front of people?
Nina: Don’t try to remember every word, because you’ll panic if you forget one. And don’t begin with a big audience. Tell a joke to two friends, and then tell a story at a family dinner. It gets a little easier each time. And look at people’s faces. Most of them are smiling at you.
Man: Nina Hart, thank you very much.`,hints:["I used to say that I had a sore throat, or I’d hide in the library until the lesson was over","But I sat there and thought, that’s my story. It should be me up there. I was so cross with myself!","What really made the difference was the animal centre where I helped at weekends. I read my stories to the dogs.","And then, in the middle of the story, I had no idea what came next. My mind was completely empty!","But I’ve learnt that it isn’t a bad thing. It gives me energy.","And don’t begin with a big audience. Tell a joke to two friends, and then tell a story at a family dinner."]}},3080:{keys:{L1:["B"],L2:["C"],L3:["A"],L4:["C"],L5:["B"],L6:["C"]},script:{text:`Woman: Today I’m talking to Leon Price. He’s only twenty-four, and he already has his own bakery. Leon, do you come from a family of bakers?
Leon: No, both of my parents are teachers, and nobody in our house could even make a cake! When I was seventeen, I was looking for something to do in the summer holidays, just to earn some money, and the baker in our street needed some help. After a week, I knew that this was what I wanted to do.
Woman: You get up at three o’clock in the morning. Isn’t that terrible?
Leon: Everybody asks me that! The first month was hard, I must say, and I used to drink far too much coffee. But now I wake up before the alarm rings. And I love walking to work, when nobody’s around and you can hear the birds. It feels as if the whole city belongs to me.
Woman: So what’s the worst thing about your job?
Leon: People imagine that it’s the heat, or carrying heavy bags all day. But you get used to that, and I’m quite strong now. The trouble is that I go to bed at eight, just when my friends are getting ready to go out. I’ve missed so many parties! That still makes me sad sometimes.
Woman: You took over the bakery two years ago. Did you change anything?
Leon: Not the recipes, because the customers would kill me! And we still open at half past six. But the old owner used to throw away all the bread that he hadn’t sold, and I couldn’t stand that. Now a volunteer picks it up every evening and takes it to people who need it.
Woman: That’s wonderful. And do you have any free time?
Leon: I finish at noon. In the first year I used to go straight to bed, but then I felt tired all day. These days I walk down to the river and jump in, even in winter. It’s freezing, but I feel fantastic afterwards. Then I have lunch and a short sleep.
Woman: And what about the future? Will there be more Leon Price bakeries?
Leon: People keep telling me to open a second one, but then I’d spend all my time in an office. I’d much rather show kids how to make their own bread. I’ve already spoken to two schools, and we’re going to start in the autumn. Everybody should know how to do it.
Woman: Leon, thank you. And good night!`,hints:["When I was seventeen, I was looking for something to do in the summer holidays, just to earn some money, and the baker in our street needed some help.","And I love walking to work, when nobody’s around and you can hear the birds. It feels as if the whole city belongs to me.","The trouble is that I go to bed at eight, just when my friends are getting ready to go out. I’ve missed so many parties!","Now a volunteer picks it up every evening and takes it to people who need it.","These days I walk down to the river and jump in, even in winter.","I’d much rather show kids how to make their own bread. I’ve already spoken to two schools, and we’re going to start in the autumn."]}},3082:{keys:{L1:["B"],L2:["A"],L3:["C"],L4:["A"],L5:["B"],L6:["C"]},script:{text:`Man: On City Lives today we meet Amira Khan, who grows vegetables in a very unusual place, the roof of a car park in the centre of town. Amira, how did it all begin?
Amira: When I moved here to work in a bank, I loved the city, but my flat didn’t even have a balcony. I grew up on a farm, you see, and after a year I really wanted to feel the earth in my hands again. One day I left my car on the top floor of the car park. It was empty and sunny, and I thought, this is my field!
Man: What did the owner of the car park say?
Amira: He was fine about it. Nobody ever parked up there, so he just gave me the key. But my neighbours thought I was joking. They said that nothing would ever grow up there except rubbish! Now some of them come and work with me every weekend.
Man: It can’t be easy to have a garden on the sixth floor.
Amira: No! I thought that the strong wind would kill the plants, so I built walls out of old doors, and that works very well. I also expected the birds to eat everything, but they don’t. The really hard thing is that there’s no tap on the roof, so we have to carry every drop up the stairs. I don’t need to go to the gym any more!
Man: Has anything surprised you?
Amira: Yes. My father still has his farm, so we compare our tomatoes. His are bigger, I must say, and they taste just as good as mine. But it’s warmer here in the city, so I was eating mine two weeks before his! He couldn’t believe it, and neither could I.
Man: And what do you do with all the food?
Amira: A restaurant offered to buy it, but I don’t want to make money out of my garden. We have only one rule. Everybody who helps can take some home. And once a year, we cook a huge soup together and invite the whole street.
Man: Would you like to go back to the country one day?
Amira: People often ask me that. No, I love it here, and the garden’s big enough for us now. But just imagine if you looked out of your office window and saw green on every roof in the city! That’s my dream. The library has already asked me to help them with theirs.
Man: Good luck, Amira, and thank you for talking to us.`,hints:["I grew up on a farm, you see, and after a year I really wanted to feel the earth in my hands again.","But my neighbours thought I was joking. They said that nothing would ever grow up there except rubbish!","The really hard thing is that there’s no tap on the roof, so we have to carry every drop up the stairs.","But it’s warmer here in the city, so I was eating mine two weeks before his!","We have only one rule. Everybody who helps can take some home.","But just imagine if you looked out of your office window and saw green on every roof in the city! That’s my dream."]}},3084:{keys:{},sample:`Who do you live with?
I live with my parents and my grandmother in a small flat near the station. My grandmother’s a wonderful cook, so we’re very lucky!
Can you tell us about a person in your family?
Yes, of course. I’ve got an older brother called Minh. He’s twenty, and he’s studying to be an engineer. He’s very funny, and he always helps me with my maths homework.
What do you do to help at home?
I do the washing-up every evening, and I water the plants once a week. I don’t mind doing it, but I hate cleaning the bathroom!
Which part of the day do you like best?
I like the evening best, because everybody’s at home and we have dinner together. In the morning, I’m always in a hurry.`},3086:{keys:{},sample:`What do you enjoy most about your studies?
What I enjoy most is doing experiments in the science lab. We work in groups, and it’s much more fun than reading about them in a book.
How do you practise English outside the classroom?
I watch films in English with English subtitles, and I write down the new words. I also sing English songs when I’m alone!
What job would you like to do in the future?
I’d like to be a vet, because I love animals. I know that I’ll have to study for a long time, but I think it’s worth it.
Would you like to work in another country?
Yes, for a year or two. It would be a good way to learn a language, but I’d miss my family and my mum’s cooking.`},3088:{keys:{},sample:`What do you enjoy doing in your free time?
I’m really into photography. I go for a walk along the river most weekends and take photos of birds. Some of them are quite good!
Do you prefer to spend your free time alone or with other people?
It depends. When I’m tired, I’d rather be alone and read a book. But at weekends I like being with my friends, especially when the weather’s nice.
Can you tell us about a film or a book that you’ve enjoyed?
Last month I read a book about a girl who crosses the sea in a small boat. I liked it because it was exciting and she never gave up.
Which new hobby would you like to try?
I’ve never tried climbing, but I’d love to, although I’m a bit afraid of high places.`},3090:{keys:{},sample:["This photo shows a railway station. I think it might be in Japan, because the trains look very modern. On the right, there’s a long white train at the platform, and behind it I can see another one with a blue stripe. On the left, some people are walking along the platform. The man at the front is wearing jeans and carrying a blue and black backpack, and next to him, somebody’s pulling a suitcase with a pink bag on top of it. There are red and green lines on the ground. They probably show passengers where to wait. In the background, there are some tall buildings, so the station must be in a big city. I’d love to travel on a train like this, because it looks really fast!","This photo was taken inside an old train or a tram. The seats are made of wood, so I imagine that they aren’t very comfortable! There aren’t many passengers, and we can only see them from behind. On the right, there’s a man with white hair and two people with curly hair. They might be looking out of the window. On the left, there’s a man in a brown hat, and there’s a big white plastic bag on the seat in front of him. Perhaps he’s been shopping. It’s probably quite cold outside, because they’re wearing coats. I can’t see a driver, so maybe the train hasn’t left yet. It looks like a very old train, but it’s clean, and I think it would be fun to travel on it."]},3092:{keys:{},sample:["In this photo, there are three people who are climbing a hill in the snow. We can’t see their faces, because they’re walking away from us. All of them are carrying big backpacks, and they’re using sticks to help them. The man at the back is wearing brown trousers and strong boots, but one of his friends has got shorts on, so maybe it isn’t very cold. On the left, there are some trees, and the sky is dark blue. I think that they’re on a walking holiday, and they might be on their way to the top of a mountain. They must be very fit! It looks like hard work, but I’m sure the view from the top will be fantastic.","This is a photo of a square in an old town. I think it’s in Spain, because there’s a sign that says ‘Plaza Mayor’. In the middle, two older men are standing and talking to each other. One of them is wearing a blue jumper and brown trousers. Behind them, there are a lot of tables and chairs outside the restaurants, with big white umbrellas. Most of the tables are empty, so perhaps it’s too early for lunch. The buildings have got long green balconies, and I can see a tower with a clock in the background. The weather’s nice, with a blue sky and a few clouds. It looks like a lovely place to sit and relax on holiday."]},3094:{keys:{},sample:["This photo was taken in a kitchen. At the front, there are two young women. We can’t see their faces very well, because they’re bending down and looking through the glass door of a small oven. The one with long black hair is pointing at something inside it. I guess that they’re baking a cake, and they want to know if it’s ready. Behind them, there’s a man with glasses, and he seems to be washing something in the sink. Next to him, I can see a lot of clean dishes. There’s a white cupboard on the wall, and on the right there’s a grey curtain. It’s dark outside, so it’s probably evening. Perhaps they share a flat and they’re making dinner together.","In this photo, two men are carrying a big wooden cupboard through a house. It’s got two glass doors at the top, and there’s an empty space below them, perhaps for a television. The man on the left has got dark hair, and there are sunglasses on his head. The man on the right is wearing a yellow shirt and a cap. They’ve tied something round the cupboard to stop the doors from opening. It must be very heavy, because they’re holding it carefully with both hands. The walls are light blue, and I can’t see any other furniture in the room, so I think that somebody’s moving house. I helped my uncle to move last year, and I was exhausted afterwards!"]},3096:{keys:{},sample:`A: Shall we start with the flowers? They’re beautiful, and most people like them.
B: That’s true, but they only last for a few days. What do you think about the book?
A: It’s a nice idea, because she loves reading. But we don’t know which books she’s already got.
B: Good point. How about the mug? We could put all our names on it.
A: Yes! Then she’d think of us every time she has a coffee. And the concert tickets?
B: I’m not so sure. They cost a lot, and perhaps she doesn’t like the same music as us.
A: I agree. A cake would be great for the party, but it isn’t something that she can keep.
B: And it’s difficult to choose a picture for another person’s wall.
A: So, do we both agree on the mug?
B: Yes. It’s cheap, it’s useful, and she’ll never forget us!`},3098:{keys:{},sample:`A: Let’s start with the pizza. Everybody loves it!
B: Yes, but it’s better when it’s hot, and there isn’t an oven at school. How about sandwiches instead?
A: Good idea. They’re easy to make, and you can eat them with your fingers.
B: And we shouldn’t forget that some people don’t eat meat, so let’s make some with cheese. What do you think about ice cream?
A: It would be great on a hot day, but where would we keep it?
B: You’re right. Fruit would be healthier, and it’s cheap at the moment.
A: I agree. Salad’s healthy, too, but then we’d need plates and forks.
B: And the cake? My mum makes a fantastic one.
A: That’s kind of her, but I think that people prefer something fresh in summer.
B: OK. So, let’s choose the sandwiches and the fruit.
A: Perfect. I’ll bring the bread!`},3100:{keys:{},sample:`A: So, which club would be the most popular? What do you think about chess?
B: Personally, I love it, but I’m not sure that enough people know how to play.
A: I see what you mean. How about a film club? Everyone likes films.
B: Yes, but you can watch films at home. In my opinion, a club should be something that you can’t do alone.
A: That’s a good point. What about music, then?
B: It’s such a good idea! But you need an instrument, and some of them are too expensive.
A: True. Painting would be cheaper, and gardening would make the school look nicer.
B: Gardening depends on the weather, though. What do you think about cooking?
A: I think lots of students would join, because they could eat the food afterwards!
B: Exactly! And it’s useful when you leave home.
A: So, do we both agree on the cooking club?
B: Yes, definitely.`}},he=[["CBCABA CABABCA CCAAB CABACB","about as too you and are","BCCAB",["8 pm/8 p.m./eight pm/eight p.m./20:00/8:00 pm","midnight/twelve am/12 am/12:00 am/00:00","20/twenty","£2.00/2.00/2/two/£2","020 876 9719"],"CCBAA ABACB HGCFB"],["BCABCA ABACACA BACAB CAABCC","on to about were/are do or","CBACC",["10/ten","Ernest","1.99/£1.99","50,000/fifty thousand","5.30/5:30/five thirty/half past five"],"ABCCA BABCA AFDHC"],["ACBCBC CABACBC CBCAC BCABCA","and/but is/gets to/till/until you does the","CBABC",["7.30/7:30/seven thirty/half past seven","Pankhurst","Monday","3/three","hat"],"BAACA BCABC BHDAC"],["ABBCAB ABCACBA CBBCA BACBCB","my any the to of lot","ACBCA",["Lyon","4th/fourth/4","11/eleven","50/£50/fifty","family"],"BBCAA BCABB GEHFD"],["CCABAC BCCABBA BCABA CABCAB","with do a from/for i if/whether","CCABC",["Campbell","10.30/10:30/ten thirty/half past ten","3/three","milk","180"],"CCABA BBABC CAFEG"],["BCCBCA BCABBAC BCACA BCABAC","or if have on/this him goes/is","ABBCB",["7,000/6,700","river","17/seventeen","1/one","5th/fifth/5"],"BCBAC ABABC CHBAG"],["BCABBC CABBCAA BACAC CABCAB","not and/so a for when/if you","CACAB",["24/24th","lake","2/two","old","bags"],"BCABB CBACA HADGB"],["ABBCAB BCACABA BCACC ACBCAA","at it going never a/the too","BCAAB",["dirty","15/fifteen","24,000/twenty-four thousand","3/three","exciting"],"ABCCA ACBBA DBFAG"]],le=he.map(([e,t,o,a,n])=>({Reading:[...e.replaceAll(" ",""),...t.split(" ")],Listening:[...o,...a,...n.replaceAll(" ","")]}));function Y(e){return e.trim().toLowerCase().replace(/\s+/g," ").replace(/(\d),(?=\d{3}\b)/g,"$1").replace(/(\d)\s+(?=\d)/g,"$1").replace(/\s*([ap])\.?m\.?$/,"$1m").replace(/-/g," ")}function ue(e,t,o){const a={};for(const[n,i]of Object.entries(le[e-1]))t!=="all"&&t!==n||i.forEach((s,h)=>{const l=n[0]+(h+1),d=s.split("/"),u=d.some(r=>Y(r)===Y(o[l]||""));a[l]={key:d[0],ok:u},d.length>1&&(a[l].alternatives=d)});return a}const E={...ne,...se},k={...re,...ie},F=[...Array.from({length:8},(e,t)=>({id:t+1,test:t+1,title:"Practice Test "+(t+1),kind:"test",open:!0})),...K.map(({id:e,test:t,title:o})=>({id:e,test:t,title:o,kind:"test",open:!0})),...Object.entries(j).map(([e,{id:t,title:o,book:a}])=>({id:Number(e),lesson:t,title:o,kind:"lesson",skill:"Grammar",open:!0,exercises:a.parts.length})),...Object.values(G).map(({id:e,title:t,skill:o})=>({id:e,title:t,skill:o,kind:"practice",open:!0})),...Object.values(V).map(({id:e,title:t,skill:o})=>({id:e,title:t,skill:o,kind:"booster",open:!0}))],B=()=>crypto.randomUUID().replaceAll("-","");function m(e,t){if(!e)throw new Error(t)}let L=1,T;function P(){return T||(T=new Promise((e,t)=>{const o=location.pathname.replace(/\/index\.html$/,"/"),a=indexedDB.open("keyup:"+o,1);a.onupgradeneeded=()=>{a.result.createObjectStore("class"),a.result.createObjectStore("voice")},a.onsuccess=async()=>{const n=a.result;try{const i=await O();if(i&&!(await f(n,"class","learning"))?.importedPrevious){const s=await f(i,"class","learning");s&&await S(h=>h.importedPrevious?{}:(te(h,s),{write:!0}),!1,n)}L=D(await f(n,"class","learners")).active,e(n)}catch(i){t(i)}},a.onerror=()=>t(new Error("Hãy cho phép trình duyệt lưu dữ liệu rồi tải lại trang."))})),T}async function S(e,t=!1,o){const a=o||await P();return new Promise((n,i)=>{const s=a.transaction(t?["class","voice"]:["class"],"readwrite"),h=s.objectStore("class"),l=o?1:L,d=oe(l),u=h.get("learners"),r=h.get(d);let y;r.onsuccess=()=>{try{const c=r.result||{tasks:[],saved:[],attempts:[]},W=de(c),v=D(u.result),g=v.people.find(w=>w.id===l);m(g,"Hãy tải lại trang để chọn hồ sơ."),y=e(c,t?s.objectStore("voice"):null,g,v),(W||y.write)&&h.put(c,d),y.learners&&h.put(y.learners,"learners")}catch(c){s.abort(),i(c)}},s.onabort=()=>i(new Error("Không thể lưu vào trình duyệt. Kiểm tra dung lượng trống.")),s.oncomplete=()=>{y.learners&&(L=y.learners.active),n(y.value)}})}function b(e){return e.kind==="practice"?$(e.activity,e.answers,E):e.kind==="booster"?Q(k[-e.activity],e.answers):e.kind==="lesson"?Z(e.activity,e.answers):e.test>8?X(e.test,e.skill,e.answers,k):ue(e.test,e.skill,e.answers)}function J(e,t){const o=Object.values(b(e));e.finished=t,e.correct=o.filter(a=>a.ok).length,e.total=o.length}function de(e){let t=!1;for(const o of e.attempts){const a=Math.min(o.expires||1/0,o.deadline||1/0);!o.finished&&Date.now()>=a&&(J(o,a),t=!0)}return t}function ye(e,t,o){return{now:Date.now(),user:{...t,role:"local"},learners:o.people,saved:e.saved,known:e.known||[],activities:[...F,...e.tasks],tracks:[],attempts:e.attempts.map(({answers:a,...n})=>({...n,...H(n,()=>b({...n,answers:a})),answered:Object.values(a).filter(Boolean).length}))}}function I(e){const t=G[e.activity],{script:o,sample:a}=e.finished&&e.kind==="booster"?k[-e.activity]:e.finished&&t?.track?{script:k[-t.booster].script}:{},n=e.finished&&e.kind==="practice"?U(e.activity,E).map(h=>h.sample):void 0,i=e.finished?b(e):void 0,s={samples:n,script:o,sample:a};if(e.finished&&e.test>8){const h=_(e.test,e.skill).map(({unit:l})=>k[-l.id]);Object.assign(s,{scripts:h.map(l=>l.script),samples:h.map(l=>l.sample)})}return{...e,...H({...e,result:i},b),...s,book:j[e.activity]?.book,now:Date.now(),result:i}}function me(e,t){const o=e.tasks.find(a=>a.id===t.id);return o?(m(C(o,location.href)===C(t,location.href),"Liên kết đã bị thay đổi. Hãy xin lại liên kết ban đầu."),!1):(e.tasks.push(t),!0)}function ce(e,t,o,a,n,i){const[s,h,l]=e.split("/"),d=Date.now();if(s==="state")return{value:ye(o,n,i)};if(s==="learner")return{learners:ae(i,n.id,t,B),value:{}};if(s==="word"){const r=new Set(o.known);return t.known?r.add(t.card):r.delete(t.card),o.known=[...r],{write:!0,value:{}}}if(s==="homework"){const r=t.hash??new URL(C({...t,id:B()},location.href)).hash,y=q(r);return m(y,"Thiếu thông tin bài tập."),t.hash||m(!y.deadline||y.deadline>d,"Hãy chọn hạn nộp trong tương lai."),{write:me(o,y),value:y}}if(s==="save")return o.saved=o.saved.filter(r=>r!==Number(h)),t.saved&&o.saved.push(Number(h)),{write:!0,value:{}};if(s==="start"){const r=[...F,...o.tasks].find(p=>String(p.id)===h);m(r,"Không tìm thấy bài.");const{id:y,kind:c,test:W,title:v,minutes:g,deadline:w}=r,M=c==="test"?t.skill:r.skill,R=o.attempts.find(p=>p.activity===y&&p.skill===M&&(c==="homework"||!p.finished));if(R)return{value:I(R)};m(!w||w>d,"Đã hết hạn nộp bài.");const x={id:B(),activity:y,user:n.id,kind:c,title:v,test:W,skill:M,deadline:w,started:d,expires:g?d+g*6e4:null,revision:0,answers:{},recordings:[]};return o.attempts.unshift(x),{write:!0,value:I(x)}}const u=o.attempts.find(r=>r.id===h);if(m(u,"Không tìm thấy bài làm trên trình duyệt này."),s==="voice")return m(!u.finished&&(z(u)==="PET"?/^S[123]$/:/^S[12]$/).test(l),"Không thể lưu bản ghi."),m(t?.type.startsWith("audio/")&&t.size<=25*1024*1024,"Chọn tệp âm thanh tối đa 25 MB."),a.put(t,h+":"+l),u.recordings.includes(l)||u.recordings.push(l),{write:!0,value:{}};if(s==="attempt"&&(!t||u.finished))return{value:I(u)};if(m(t?.revision===u.revision,"Bài đã thay đổi ở cửa sổ khác. Hãy tải lại trang."),s==="check"){const r=(u.kind==="practice"?"P":"G")+l+"_";return{value:Object.fromEntries(Object.entries(b(u)).filter(([y])=>y.startsWith(r)))}}return m(s==="attempt","Chức năng này cần máy chủ lớp học."),u.answers=t.answers,u.revision++,t.submit&&J(u,d),{write:!0,value:u.finished?I(u):{revision:u.revision}}}async function we(e,t){if(e==="word"){const{validWordChange:a}=await N(async()=>{const{validWordChange:n}=await import("./vocabulary-BdgF4txP.js");return{validWordChange:n}},[],import.meta.url);m(a(t),"Thẻ từ không hợp lệ.")}if(e.startsWith("voice/")&&!t){const a=await P(),[,n,i]=e.split("/"),s=await S(u=>({value:u.attempts.some(r=>r.id===n&&r.recordings.includes(i))}));m(s,"Không tìm thấy bản ghi trong hồ sơ này.");const h=n+":"+i,l=await f(a,"voice",h);if(l)return l;const d=await O();return d&&f(d,"voice",h)}const o=await S((...a)=>ce(e,t,...a),e.startsWith("voice/"));if(o?.finished&&o.test&&o.test<=8&&["all","Listening","Speaking"].includes(o.skill)){const{default:a}=await N(async()=>{const{default:n}=await import("./scripts-D2mBMOal.js");return{default:n}},[],import.meta.url);o.scripts=a.slice((o.test-1)*7,o.test*7)}return o}export{we as request};
