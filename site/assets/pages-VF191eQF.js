import{_ as J,h as I,p as O,b as G,g as E}from"./index-Dfbp3YLg.js";function P(e,t){const o=(a,s)=>{const i=new Set(a.map(r=>r.id));return s.filter(r=>!i.has(r.id))};e.saved=[...new Set([...e.saved,...t.saved])],e.tasks.push(...o(e.tasks,t.tasks)),e.attempts.push(...o(e.attempts,t.attempts)),e.attempts.sort((a,s)=>s.started-a.started),e.importedPrevious=!0}function k(e,t,o){return new Promise((a,s)=>{const i=e.transaction(t).objectStore(t).get(o);i.onsuccess=()=>a(i.result),i.onerror=()=>s(i.error)})}let C;function T(){return location.origin!=="https://thanh990522.github.io"||!/^\/ket-builder\/(index\.html)?$/.test(location.pathname)?null:(C||(C=new Promise((e,t)=>{const o=indexedDB.open("keyup:/gia-huy/");o.onupgradeneeded=()=>{o.transaction.abort(),e(null)},o.onsuccess=()=>e(o.result),o.onerror=()=>t(o.error)})),C)}const R={12:{keys:{R1:["A"],R2:["C"],R3:["B"],R4:["B"],R5:["A"],R6:["C"]}},14:{keys:{R1:["B"],R2:["C"],R3:["A"],R4:["C"],R5:["C"],R6:["B"]}},16:{keys:{R1:["C"],R2:["B"],R3:["B"],R4:["A"],R5:["C"],R6:["A"]}},18:{keys:{R1:["C"],R2:["B"],R3:["A"],R4:["B"],R5:["A"],R6:["C"],R7:["B"]}},20:{keys:{R1:["C"],R2:["A"],R3:["B"],R4:["A"],R5:["B"],R6:["C"],R7:["A"]}},22:{keys:{R1:["C"],R2:["A"],R3:["C"],R4:["A"],R5:["B"],R6:["A"],R7:["B"],L1:["A"],L2:["B"],L3:["B"],L4:["A"],L5:["B"],L6:["B"],L7:["A"],L8:["A"]},script:{text:`Narrator: 1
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
Man: Actually, it’s the first. Quick – it’s just here!`,hints:["It’s north of here","The first turning – go left.","There’s one just across the road.","it’s quicker to turn left here and then first right.","we need to go west","It’s actually the other way – behind us!","Just go along this road to the end and you’ll see it there in front of you.","it’s the first. Quick – it’s just here!"]}},24:{keys:{R1:["B"],R2:["A"],R3:["B"],R4:["C"],R5:["C"]}},26:{keys:{R1:["B"],R2:["A"],R3:["C"],R4:["B"],R5:["C"],L1:["Saturday","on Saturday"],L2:["no"],L3:["yes"],L4:["8","eight","8 o’clock","8:00","eight o’clock","8.00","at 8","at eight","at 8 o’clock","at eight o’clock"],L5:["no"],L6:["burgers"],L7:["jeans"],L8:["the woman’s laptop","woman’s laptop","the woman’s","woman’s","hers","the woman","the woman’s one","her laptop"]},script:{text:`Narrator: 1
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
Man: Yes. But it’s not as good as yours!`,hints:["Saturday’s better.","Oh no, I prefer driving!","Sure. It’s much better than the old one!","I’m sure eight is fine.","That film was terrible!","I prefer burgers to pizza.","Just go in jeans!","it’s not as good as yours!"]}},28:{keys:{R1:["B"],R2:["A"],R3:["C"],R4:["A"],R5:["B"]}},30:{keys:{R1:["B"],R2:["C"],R3:["C"],R4:["A"],R5:["B"],R6:["A"]}},32:{keys:{R1:["C"],R2:["A"],R3:["B"],R4:["B"],R5:["C"],R6:["C"]}},34:{keys:{R1:["A"],R2:["B"],R3:["C"],R4:["B"],R5:["C"],R6:["A"]}},36:{keys:{R1:["what"],R2:["do"],R3:["because","as","since"],R4:["to"],R5:["will","’ll","can"],R6:["this","the"]}},38:{keys:{R1:["to"],R2:["me","us"],R3:["a"],R4:["for"],R5:["is"],R6:["what"]}},40:{keys:{R1:["to"],R2:["lots","plenty","loads"],R3:["which","that"],R4:["one","a"],R5:["the"],R6:["if","whether"]}},42:{keys:{},sample:"Dear Jo, I want to go running with you tomorrow. Is that OK? What time do you go running? I know a nice park where we can go. I can show you. Best wishes, (student’s name)"},44:{keys:{},sample:"Dear Maxi, Why don’t you stay with me? Men usually wear suits to weddings, and women wear dresses. They’re buying a new house, so anything for the house is fine for a present. Best wishes, (student’s name)"},46:{keys:{},sample:"Dear Charlie, I’m sorry, but I can’t go to the cinema with you tomorrow because I have to study. I can go on Saturday. Are you free then? See you soon, (student’s name)"},48:{keys:{},sample:"Maria and her friend Tamsin were walking along the street. It was a hot day and they were feeling very tired. Suddenly they saw a new café. ‘Shall we go in?’ said Maria to her friend. ‘Yes, please,’ said Tamsin. They both ordered ice creams. When the waitress brought their ice-creams, the girls were so happy."},50:{keys:{},sample:"One day Katie and her mum went shopping in town. Katie was looking for a new T-shirt but couldn’t find anything she liked. Then her mum showed her another T-shirt, which she loved. That evening, Katie wore her new T-shirt to a party with her friends."},52:{keys:{},sample:"One Sunday Jamie and his family went to the beach. It was a lovely sunny day and they were enjoying a picnic. Suddenly it started raining, so they picked up all their things and ran to the car. In the end, they had to eat their picnic in the car. They were very wet, but they were laughing."},54:{keys:{L1:["B"],L2:["A"],L3:["C"],L4:["B"],L5:["A"]},script:{text:`Narrator: 1 Where is the post office?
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
Woman: Thank you for calling Riverboat Holidays. This is the information line for booking our boat called Moonlight. This boat can be booked by groups of different sizes. The smallest group is two people and the largest is eight people. There are three bedrooms and a large sofa that two people can sleep on. The boat can be booked for holidays from 1st June to 31st August, but this summer it’s only available in August. June and July are already booked. If you book a holiday on the boat, we ask you to pay £150 straightaway, and the rest of the money four weeks before your holiday. You’ll pay £475 altogether for one week. People often ask if they need to bring sheets and blankets, but these are already on the beds. However, there are no towels on the boat, so you will need to bring these. If you’d like to book the boat, please visit our website – www.riverboatholidays.com – or call us on 2150699. We’re open seven days a week.`,hints:["the largest is eight people","it’s only available in August","You’ll pay £475 altogether for one week.","there are no towels on the boat, so you will need to bring these.","call us on 2150699"]}},62:{keys:{L1:["library"],L2:["Moore"],L3:["Spanish"],L4:["5","five"],L5:["467402"]},script:{text:`For each question, write the correct answer in the gap. Write one word or a number or a date or a time. Look at questions 1 to 5 now. You have 10 seconds. You will hear a woman talking about a medical centre.
Woman: If you’ve just moved to the town, it’s a good idea to get a doctor as soon as possible. We are the largest medical centre and you’ll find us in Park Street. That’s in the centre of town, opposite the post office and beside the library. People who are new to the centre will see Dr Moore – that’s M-double-O-R-E. She’s from England, but she’s lived in other countries and can speak Spanish too. The medical centre is open weekdays from 8 a.m. to 6 p.m., but on Mondays we open later, at 8.30 a.m., and Fridays we shut at 5.30 p.m. On Tuesdays we close at 5 p.m. for staff training. We’ll always try to see you the same day you call us. If you have a problem when the medical centre isn’t open, then you’ll need to call the hospital on 467402. They’ll give you advice or tell you if you need to go to hospital immediately.`,hints:["beside the library","Dr Moore – that’s M-double-O-R-E","can speak Spanish too","On Tuesdays we close at 5 p.m.","call the hospital on 467402"]}},64:{keys:{L1:["Wednesdays"],L2:["75","£75","75 pounds"],L3:["August"],L4:["9 pm","9 p.m.","nine pm","21.00","21:00","9","nine","nine p.m.","9pm","9.00 pm","9:00 pm"],L5:["Bracknell"]},script:{text:`For each question, write the correct answer in the gap. Write one word or a number or a date or a time. Look at questions 1 to 5 now. You have 10 seconds. You will hear a teacher talking about photography lessons.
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
Eric: Hi, Tanya. Did you have good time at the sports camp in Wales last weekend?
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
Tanya: We were all very tired, so we left the camp before lunch. He didn’t play!`,hints:["he learnt to windsurf","her swimming really improved","he had tennis lessons instead","She went horse riding","this time he played basketball"]}},84:{keys:{}},86:{keys:{}},88:{keys:{}},90:{keys:{}},92:{keys:{}},94:{keys:{}}},q=[["CBCABA CABABCA CCAAB CABACB","about as too you and are","BCCAB",["8 pm/8 p.m./eight pm/eight p.m./20:00/8:00 pm","midnight/twelve am/12 am/12:00 am/00:00","20/twenty","£2.00/2.00/2/two/£2","020 876 9719"],"CCBAA ABACB HGCFB"],["BCABCA ABACACA BACAB CAABCC","on to about were/are do or","CBACC",["10/ten","Ernest","1.99/£1.99","50,000/fifty thousand","5.30/5:30/five thirty/half past five"],"ABCCA BABCA AFDHC"],["ACBCBC CABACBC CBCAC BCABCA","and is to/till/until you does the","CBABC",["7.30/7:30/seven thirty/half past seven","Pankhurst","Monday","3/three","hat"],"BAACA BCABC BHDAC"],["ABBCAB ABCACBA CBBCA BACBCB","my any the to of lot","ACBCA",["Lyon","4th/fourth/4","11/eleven","50/£50/fifty","family"],"BBCAA BCABB GEHFD"],["CCABAC BCCABCA BCABA CABCAB","with do a from i if/whether","CCABC",["Campbell","10.30/10:30/ten thirty/half past ten","3/three","milk","180"],"CCABA BBABC CAFEG"],["BCCBCA BCABBAC BCACA BCABAC","or if have on him goes","ABBCB",["7,000/6,700","river","17/seventeen","1/one","5th/fifth/5"],"BCBAC ABABC CHBAG"],["BCABBC CABBCAA BACAC CABCAB","not and/so a for when you","CACAB",["24/24th","lake","2/two","old","bags"],"BCABB CBACA HADGB"],["ABBCAB BCACABA BCACC ACBCAA","at it going never a/the too","BCAAB",["dirty","15/fifteen","24,000/twenty four thousand","3/three","exciting"],"ABCCA ACBBA DBFAG"]],F=q.map(([e,t,o,a,s])=>({Reading:[...e.replaceAll(" ",""),...t.split(" ")],Listening:[...o,...a,...s.replaceAll(" ","")]}));function L(e){return e.trim().toLowerCase().replace(/\s+/g," ").replace(/(\d),(?=\d{3}\b)/g,"$1").replace(/(\d)\s+(?=\d)/g,"$1").replace(/\s*([ap])\.?m\.?$/,"$1m").replace(/-/g," ")}function K(e,t,o){const a={};for(const[s,i]of Object.entries(F[e-1]))t!=="all"&&t!==s||i.forEach((r,d)=>{const l=s[0]+(d+1),h=r.split("/"),u=h.some(m=>L(m)===L(o[l]||""));a[l]={key:h[0],ok:u},h.length>1&&(a[l].alternatives=h)});return a}const n="ABCD",g={};function c(e,t,o,a,s){const i={},r=s.map(([d,l,h,u],m)=>{const w=typeof h=="number"?Array(h).fill(null):h.includes("|")?h.split("|"):u?[...h]:h.split(" ");return w.forEach((B,f)=>{i["G"+(m+1)+"_"+(f+1)]=B}),{start:d,end:l,count:w.length,options:typeof u=="string"?[...u]:u,manual:!w[0]}});g[e+100]={id:e,title:t,keys:i,book:{id:e,volume:e>9?2:1,theory:o,keyPages:a,parts:r}}}c(10,"Subject–Verb Agreement",3,2,[[6,6,"is|were|does work|is wearing|like|enjoys|was|have gone|are|hasn't finished/has not finished"],[6,7,"is|has|come|is|have looked for|knows|are|has|take place|is|was|is|isn't/is not|is|is"],[7,8,"speak|are swimming|know|is living|beats|wear|have|have sent|is|stay"],[8,9,"are|has been|consists of|was|live|has stolen|makes|provide|is going to hold|rings"],[9,9,"is are enjoys speaks are lives are is was has"],[9,10,"are|are have|are|work|has|is|are|is|don't/do not|were|is|was was|have|was|is"],[10,11,"BBABCABACB","ABC"],[11,13,"BBCACDBDCBADBCD",n],[13,14,10],[14,15,10]]);c(11,"Question Tags",16,2,[[23,23,"is does did should will has had was might am"],[23,24,"can won't isn't was aren't do shall mustn't did doesn't"],[24,24,"don't they|does she|isn't she|did he|didn't they|wasn't he|don't they|aren't they|were there|didn't he"],[25,25,"isn't she|wasn't he|aren't we|isn't it|will he|weren't they|are they|am I|wasn't he|aren't they"],[25,26,"haven't they|haven't we|hadn't she|haven't I|hasn't she|have I|haven't we|hadn't they|hasn't she|haven't they"],[26,26,"can't he|could he|should you|mightn't she|won't we|needn't they|shan't I|need she|must we|need they"],[26,27,"aren't I|shall we|will you|will you|wouldn't she|hadn't you|are we|aren't they|doesn't it|won't she"],[27,27,"must we|do they|can you|doesn't she|hasn't she|wouldn't he|doesn't she|won't they|didn't there|do they"],[28,28,"isn't wasn't doesn't can't will hadn't must aren't doesn't ought"],[28,28,"DFJAHBCIGE","ABCDEFGHIJ"],[29,29,"can shall was didn't x will would is are will"],[29,29,"it he they he they you we they you they"],[30,31,10],[31,32,"CACBCCBDDA",n],[32,33,10]]);c(12,"Conditional Sentences · Type 0, 1, 2",34,3,[[40,40,"0212101120","012"],[40,41,10],[41,42,10],[42,42,10],[42,43,"will go|gets|don't hurry|would help|ask|will be|saw|would become|comes|would lose"],[43,43,"if unless unless if if unless if unless if unless".split(" ").join("|"),["if","unless"]],[44,45,10],[45,45,"had will shrink could put unless gets were would knew"],[45,46,"Were|Should|Should|Were|Were|Were|Should|Were|Should|Were",["Were","Should"]],[46,47,10],[47,47,"EGHIBDAJCF","ABCDEFGHIJ"],[48,48,"will come tastes practice would get were boils will were"],[48,49,"ADBCABCDDC",n],[49,50,10],[50,51,10]]);c(13,"Wish Clauses",52,2,[[54,54,"Chọn|Chọn|Bỏ|Bỏ|Bỏ|Chọn|Chọn|Bỏ|Bỏ|Chọn",["Chọn","Bỏ"]],[54,55,"Bỏ|Chọn|Bỏ|Bỏ|Chọn|Bỏ|Bỏ|Chọn|Bỏ|Chọn",["Chọn","Bỏ"]],[55,55,"went|called|played|sent|arrived|went|bought|were|didn't keep|won"],[55,56,"would go|would buy|would visit|wouldn't ask|wouldn't pay|would cook|would go|wouldn't drive|would help|would be"],[56,56,"wish didn't wishes had would could give we were wouldn't"],[57,58,10],[58,59,10],[59,60,"CBDBDBCBAD",n],[60,61,10],[61,62,10]]);c(14,"Conjunctions",63,3,[[68,68,"Simple|Compound|Complex|Simple|Compound|Simple|Complex|Complex|Simple|Simple",["Simple","Compound","Complex"]],[69,69,"dependent|dependent|independent|dependent|independent|dependent|dependent|independent|dependent|independent",["dependent","independent"]],[69,70,"but/yet so nor or or for and or so but/yet"],[70,71,"when|in case|since|although|after|unless|as though|because|while|as long as"],[71,72,10],[72,73,10],[73,74,"although/though unless because/as so when after if for unless and"],[74,75,"a result|moreover|for instance|in conclusion|similarly|on the other hand|subsequently|the whole|in other words|finally"],[75,76,"CCBABCBDBC",n],[76,77,10],[77,78,10]]);c(15,"Clauses",79,2,[[92,92,"although/though|in spite of/despite|in spite of/despite|although/though|in spite of/despite|although/though|although/though|in spite of/despite|in spite of/despite|although/though"],[92,93,"because of/due to|because of/due to|because/since/as|because of/due to|for|because of/due to|because/since/as|for|because/since/as|because of/due to"],[93,94,"so|such|such|such|so|so|so|such|so|such",["so","such"]],[94,94,"too|enough|enough|too|too|enough|too|too|enough|too",["too","enough"]],[95,95,"in order to/so as to|so that/in order that/so as that|in order to/so as to|in order to/so as to|in order to/so as to|so that/in order that/so as that|so that/in order that/so as that|so that/in order that/so as that|in order to/so as to|so that/in order that/so as that"],[95,96,"after|while|before|no sooner|since|until|as soon as|by the time|when|whenever"],[96,97,"so|because of|before|hardly|although|so as to|until|since|for|while"],[97,98,"BAACBCBBAC",n],[98,99,10],[100,100,10]]);c(16,"Passive Voice",101,4,[[107,107,"Passive|Active|Active|Active|Passive|Active|Passive|Passive|Active|Active",["Active","Passive"]],[108,108,"is are is was was be be being be been"],[108,109,"bought met taken mopped painted mended translated found received won"],[109,112,45],[112,112,"driven flown by aren't was sung is watering sent given find cooked"],[113,113,20],[114,114,10],[114,115,10],[116,117,10],[117,117,"said call is expected washed keep decorated was by sprinkling"],[118,119,"BDBBBACBCA",n],[119,120,10],[120,121,10],[121,122,10],[122,122,10]]);c(17,"Reported Speech",123,4,[[134,134,"KHELAIFGCDJB","ABCDEFGHIJKL"],[135,135,"loved|was listening|had lost|had finished|had been paying|would visit|was going to tell|could dance|might rain|had to work"],[136,137,"am|am looking|visited|have lived|had finished|was playing|have been playing|had been reading|will|would|can|may|must|have to"],[137,138,"that night|then|the previous day/the day before|that day|the previous week/the week before|the following day/the next day|two months before|the next morning|there|the previous night/the night before"],[138,138,"told said said tell said told said said tell said told said said told said"],[139,139,10],[139,140,10],[140,141,10],[142,142,10],[143,145,25],[145,147,"CBACDCABADBADCB",n],[147,148,10],[148,149,10],[149,150,10],[150,151,10]]);c(18,"Relative Clauses",152,2,[[162,162,"who/that who/that which/that which/that who who/that which/that where whose whose"],[162,163,"NDDNDDDNND","ND"],[163,164,"who|who|who who|who|who|that|whom|who|which|who"],[164,165,"BABABAAABB","AB"],[165,165,10],[166,167,10],[167,168,10],[168,170,"BACABBCDABBBBCCADCBB",n],[170,171,10],[171,172,10]]);function U(e,t){const o=Object.entries(g[e]?.keys||{}),a=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[?,.!]/g,"").replace(/[\s–-]+/g," ").trim();return Object.fromEntries(o.filter(([,s])=>s).map(([s,i])=>{const r=i.split("/");return[s,{key:r[0],alternatives:r,ok:r.some(d=>a(d)===a(t[s]||""))}]}))}const z="bread freedom meat orange flower food glasses milk dog tree monkey skirt water ball sleep time weather house money motorbike tea rice work furniture student".split(" ");c(1,"Nouns",6,4,[[10,10,"UUUCCUCUCCCCUCUUUCUCUUUUC","CU"],[10,11,"books teeth potatoes watches men bookshelves rooms sheep babies horses women days wolves scarves radios people/persons boxes lives children deer"],[11,11,"candies bananas scissors dishes watches pencils windows glasses men days"],[12,12,"girls toys|wolves|buffaloes/buffalos|ways|candies|mangoes/mangos|glasses|buses|photos|years|radios|stories|keys|countries|wishes"],[12,13,"brothers sandwiches countries people scarves sheep toys tomatoes buses chopsticks"],[13,14,"furniture food cheese water soup sugar bread time money smoke"],[14,14,"biscuits news mice mathematics shelves butter coffee women luggage strawberries"],[15,15,"recycling bin|bus driver|flower pot|swimming pool|life jacket|hair dryer|alarm clock|mobile phone|toothbrush|headache"],[15,16,"washing machine|mother tongue|traffic jam|bus stop|blackboard|bedroom|housework|sunrise|seafood|classmate"],[17,17,"table milk glasses computers meat raincoat food weather questions juice bus roses wishes church men"],[17,18,"girls|wolves|children|stairs|fish|houses|chess time|bedrooms|sugar tea|kids housework"],[18,20,"ABCADABBACDACDB",n],[20,21,10],[21,22,10],[22,23,10]]);g[101].book.parts[0].labels=z;g[101].book.parts[0].note="C = Countable (đếm được) · U = Uncountable (không đếm được)";c(2,"Pronouns",24,3,[[27,27,"I It hers myself yours him Its Their Our them"],[27,28,"We|her|it|he|She|they|them|She us|you|her"],[29,29,"this those that that these that that this these those"],[29,30,"nothing something|anybody no one|nobody|someone|anywhere|anywhere|something|somewhere|anything somebody|everybody"],[30,31,"I|your|we|She|My|her|you me mine|These|It|everyone"],[31,32,"I|She|we|She|I|he|we|She I|It|He I|my|his|their|Its|her|our|her|their|our|Their"],[32,33,"my|us|your hers|him|this mine|him|My|me|you|their|Ours|hers|We|mine|Its"],[33,34,"our our parents' their they I his her his our"],[34,35,"BDDCACCAAC",n],[35,36,"BBCABDBADD",n],[36,37,"CCBCABBABACBBBC","ABC"],[37,38,10],[38,38,10],[39,39,12]]);c(3,"Articles & Quantifiers",40,6,[[48,48,"an a a a a x a x a an x a x x a x a a x an a a a a a x a a an a an an a x an x an x a a".split(" ").join("|"),["a","an","x"]],[49,49,"the an a an an the an a a the"],[49,50,"an the a a a the a a a an the the the the a"],[50,50,"a|the|the|the|a|a x|the|the|the|the|an|a|the|x|an"],[51,51,"x|the|x|x|x x x|the|the|x|x|x"],[51,52,"a a the|the the|a the|a an|the an|x the the x|x x|the a x|a a|x"],[52,53,"x|an|x|x x|the|the the|an a a|x|the|the|a|an|a|the|x the x"],[53,53,"a|the a|a a|x|the|a the|the the|x an|x|the|the x|a|the the|an the|x x"],[54,54,"a a a an a a an an an a a an a a a an an a a a".split(" ").join("|"),["a","an"]],[55,55,"work|an owl|an umbrella|an apple|igloos|a hat|noise|a nonsense|good advice|a piece of"],[55,55,"JFLAHKBEGCID","ABCDEFGHIJKL"],[56,57,15],[57,59,"BCBCACACCCCBCAA","ABC"],[59,61,"CBDDDCABAACBADBBABAB",n],[61,62,"any some any any some any some any any some some some any some some any some some any some".split(" ").join("|"),["some","any"]],[62,63,"a|any|some|an some|any|a|any|any|any|an|any|some|some|any|a|some|an|some some|any|some"],[63,64,"any no some no any no some no some no some no any any some any no no any some".split(" ").join("|"),["some","any","no"]],[64,65,"a lot of|much|many|many|many/a lot of|much|a lot of|many/a lot of|many/a lot of|many|many/a lot of|many|many|much|many|much|much/a lot of|a lot of|much|many/a lot of"],[65,65,"many|lots of|many|many|lots of|much|many|many much/lots of much|much|many|much|many/lots of|much|many lots of|lots of|many|much|many lots of|lots of|much"],[66,67,10],[67,67,"a few|few|little|much|a little|few|any|some|any|some|any|much|a little|a few|any|a lot of|a little|many|a little|some"],[68,68,"enough no|lots of|too much|a lot of|some|much|some some|too much a|enough|All|a few|some|each|some|both"],[69,70,"CACBACDDCCADCCD",n],[70,72,"BACACBABBBAABDAAABBB",n],[72,73,10],[73,74,15]]);c(4,"Adjectives & Adverbs",75,5,[[81,81,"beautiful|small cosy|nervous final|intelligent|brave|yellow|good|big|silent|comfortable"],[81,82,"loudly|early|already|quite|next weekend|outside|now|politely|in the living room|often"],[82,82,"adv adj adj adj adv adj adv adv adv adj".split(" ").join("|"),["adj","adv"]],[83,83,"slowly beautifully strongly tidily quietly busily happily hard/hardly carefully quickly fast noisily late/lately easily well honestly early interestingly safely clearly"],[83,84,"careless nervous easy good funny busy interested wonderful kind surprising"],[84,84,"safely quietly carefully regularly sadly brightly closely clearly quickly correctly"],[84,85,"excited frightening boring annoyed disappointed interested amusing embarrassing shocked exciting"],[85,86,"disappointing disappointed|exhausted exhausting|bored boring|confusing confused|pleased pleasant"],[86,86,8],[87,88,"big blue school|new pink Italian leather|small round black Swiss|new white sleeping|tall metal reading|rectangular wooden dining|pretty short Japanese|small brown leather|small modern red|expensive brown silk"],[88,88,"lately|for a week|last summer|once a day|on the bus|slowly|all day|very"],[88,89,"terrible fast|good quickly|well clearly|angry noisily|fast easily|old carefully|early|easily easy|sad sadly|good"],[89,90,"bad|an interesting new|exciting|happy|heavy|red sun hat|tired|careful|surprised|confident|rich|quiet|embarrassed|interesting|silent"],[90,91,"wonderful|hard|often tells|fast|heavily|carefully|quickly|easy|happily|soft|lazy|luckily|quickly completely|loudly angry|famous destinations"],[91,91,"BCABACBCAA","ABC"],[92,93,"BDBABCDACBCAADA",n],[93,94,8],[94,95,6],[95,96,10],[96,96,10]]);g[104].book.parts[8].labels=["Opinion","Size","Age","Shape","Colour","Origin","Material","Purpose"];c(5,"Comparisons",97,5,[[101,101,20],[102,102,"bigger|heavier|more interesting|farther/further|older|more expensive|richer|narrower|noisier|better"],[102,103,"bigger|more expensive|more polluted|more difficult|hotter|more exciting|healthier|worse|better|smaller"],[103,103,"the hottest|the cheapest|the highest|the best|the cleverest|the most difficult|the most crowded|the strongest|the fattest|the coldest"],[104,105,20],[105,106,20],[106,106,15],[107,107,15],[108,109,"ACBDACBCBBAADBC",n],[110,111,"CCDBCBCADBBCBDA",n],[111,113,"CDADDCCBDACCBDC",n],[113,114,"DBABBABCCDABDCA",n],[114,115,10],[116,116,10],[117,117,10],[118,119,"CCAABDDCDC",n],[119,121,"BADACBABAD",n],[121,122,10],[122,123,10],[123,124,15]]);c(6,"Modal Verbs",125,5,[[129,129,"shouldn't/ought not to/had better not|mustn't|would|may/can|have to|need|might/may|can|shall/can|may not/might not"],[130,130,"shouldn't|could|don't have to|mustn't|may|can|may can|must|need|ought to"],[130,131,"can't|would|may|mustn't|could|ought not to|shall|needn't|have to|can"],[131,131,"can|couldn't|can/will|has to/must|can/may|mustn't|may|should|don't have to/needn't|must/have to"],[132,132,"may|had better|can|mustn't|doesn't have to/needn't|may|needn't|couldn't|would|have to"],[132,133,"mustn't|should|might|don't have to|may|can't|can|must|ought not to|can"],[133,134,"don't have to|should|can't|must|can|mustn't|should|may|needn't|has to"],[134,134,"must|ought to|can|mustn't|must|should|couldn't|would|had better|would"],[134,135,"has to|mustn't|has to|may|need|may|must|would|will|mustn't|has to|needn't|have to|should|can't"],[135,136,"can't|would|couldn't can|have to|had better|can|mustn't|can't|must|may|need to|shall|must|needn't|can can't"],[136,138,"ABCABCDCBAADCDB",n],[138,139,"BACDABCABDCCADB",n],[139,140,"ADCDBABBDACDCAB",n],[141,141,10],[142,143,"CDDCCCCBAA",n],[143,145,"AABACBCDAB",n],[145,147,"ABDBABCACB",n],[147,148,"ABDBABCACB",n],[149,149,10],[149,150,10],[150,151,15]]);c(7,"Prepositions",152,4,[[160,160,"on in on in at in at/on on on in in at at in on at on at in at"],[160,161,"in in at in at in on on at at"],[161,161,"in|at|on|in|in|in|on|in|at in|at|in|on|at|on|at"],[162,162,"on x at on x at on x at at x on at x on/at"],[162,163,"in at at in in on in on in at on in at in on in on on in on"],[163,163,"on in on on on in on in on in"],[163,164,"in in at in on at at at in on"],[164,165,"on in on on at on on at in on in at on in in"],[165,165,"from for on to for in about for with of"],[165,166,"on|from to|to about|for|to|in|for|on|for|in"],[166,166,"with on for of from with of about at to"],[167,167,"of for with of of of of/about about of for"],[167,168,"on in of with of of on to for with"],[168,168,"on|in|on in|on|at|to|at|on|in|at|in|at|to|in|on"],[169,169,"in|in|at|in|on|at|on|at|on|in|in|at at|at|x|on"],[169,170,"in|on|among|in for|at|until on to|at|under|between|after|in front of|in|at|before|at"],[170,171,"on|in|on|by on|in|on|at|at in|at in|in|beside|in|at|before|at"],[171,172,"for about of in from on with at of on with in from of with with of to to to"],[172,173,"CABBCABCBAACACB","ABC"],[174,175,"BBBACCAAABDDCDADDCAA",n],[175,176,"ADBDABDDCD",n],[176,177,"BADAADDABD",n],[177,178,10],[178,179,10],[179,180,10],[180,181,"ACDABCDBAC",n]]);c(8,"Verb Forms",182,5,[[190,190,4],[190,191,"to see|to go|see|to play|do/to do|stay|to play|to go stay|talk|to spend"],[191,192,"going|to ride|to drive|opening|taking|painting to paint|crossing|making|laughing at|reading"],[192,192,"to be/being|to leave|watching|having|to pronounce|eating|playing|tell|fix|to play"],[193,193,"to persuade to agree|cooking|singing to concentrate|to buy to ask|to inform|not pursuing|to send|paying|to turn off|meeting"],[193,194,"to pay|changing|send|taking|to meet|breaking|to have|to follow|go|to look|to find|to drink|to phone|answering|listening/to listen"],[194,195,"to see|typing|to see|surfing|stay|not to be|to have|work|to give up smoking|eating eat|watching|to be|not paying|to live|visiting"],[195,196,"to know|leaking|writing|to lock going|not to touch|to give up smoking|not to stay|reading|taking|not to make to play|running/to run|to give|going|teaching|to quit working"],[196,196,"speaking|study|talking|to ride|playing|watching|visiting|to water|to meeting|listening to"],[197,197,"not to drive|to give|living|to drink|watching|playing|eating|collecting|to show|to be"],[197,198,"to book to enjoy|to speak|to seeing|to take|sit|to exercise|to find|going|to become|going|cleaning|to borrow|to fix do|doing|to paint"],[198,199,"doing|smoking|to understand|going|to stay go|to help|to fix|to retire|to buy|listening|come clapping|helping|to call|not buying to buy|stealing"],[199,200,"to arrive|saying|forgetting|helping|playing|to revise|lending|reserving|to complete|to ride having|to make rubbing|drinking|not to be|washing up|fix"],[200,201,"to cook|to work|building|playing|to like|making|to drive|drawing|riding|going to go|asking|to know|winning|to use|making"],[201,203,"BABCCBABACABCBA","ABC"],[203,205,"ABACABDCBACCBACBADCD",n],[205,207,"BCABCBACBDBACCCADBBD",n],[207,208,"AABCBDACBDCADCBBDDBA",n],[209,210,"BCBDCADDBA",n],[211,213,"CABDBCDABC",n],[213,214,"BADCDBAADB",n],[215,216,15],[216,217,15],[217,219,15],[219,220,15]]);g[108].book.parts[0].labels=["V + to V","V + V-ing","V + to V / V-ing (1)","V + to V / V-ing (2)"];c(9,"Tenses",221,5,[[230,230,"is|are|am|visits|is watching|are working|do get|looks|goes|leaves|don't go/do not go|are playing|loves|isn't doing is cleaning/is not doing is cleaning|does come"],[231,231,"have lived|have never been|hasn't seen/has not seen|have published|has just washed|have finished|have travelled/have traveled|have ever tried|haven't finished/have not finished|has rained"],[231,232,"is cooking|weighs|hasn't taken|is snowing|does Ryan take|have learnt/have learned|aren't reading are talking|are having|haven't contacted|are climbing is|consists of|hasn't met|are always going|have built|thinks is"],[232,232,"went|were playing|was were|did attend|was having|wrote|was watching|didn't receive/did not receive|were learning|used to play"],[233,233,15],[234,234,15],[235,235,15],[236,236,"will close|are you going to paint|will win|is going to rain|will be|are going to enjoy|will do|am going to read|won't go/will not go|are going to go"],[236,237,"am going to play|will do|will be enjoying|are going to travel|will you go|am going to make|will help|are going to move|will be doing|will be|will be waiting|am going to meet|will call|will be having|will be living"],[237,238,15],[238,239,"usually watches|am looking up|is getting|haven't seen|always plays|has known|have never met|is has|have had|have just baked"],[239,240,10],[240,240,10],[241,241,10],[241,242,"CADDBABCAC",n],[243,243,"BDACBACDCD",n],[244,246,"CDBABBCCCADBDAC",n],[246,247,"ACCBDBADCABCDAA",n],[248,249,"BAADDBBCABDBCAD",n],[249,250,10],[250,251,10],[251,254,"BBDCDCBCBADDCCA",n],[254,256,"DABDBBDDADCBABC",n],[257,258,"ABDCDABACD",n],[259,260,15],[260,261,15]]);const H=[...Array.from({length:8},(e,t)=>({id:t+1,test:t+1,title:"Practice Test "+(t+1),kind:"test",open:!0})),...Object.values(g).map(({id:e,title:t,book:o})=>({id:100+e,lesson:e,title:t,kind:"lesson",skill:"Grammar",open:!0,exercises:o.parts.length})),...Object.values(G).map(({id:e,title:t,skill:o})=>({id:e,title:t,skill:o,kind:"booster",open:!0}))],M=()=>crypto.randomUUID().replaceAll("-","");function y(e,t){if(!e)throw new Error(t)}let v;function j(){return v||(v=new Promise((e,t)=>{const o=location.pathname.replace(/\/index\.html$/,"/"),a=indexedDB.open("keyup:"+o,1);a.onupgradeneeded=()=>{a.result.createObjectStore("class"),a.result.createObjectStore("voice")},a.onsuccess=async()=>{const s=a.result;try{const i=await T();if(i&&!(await k(s,"class","learning"))?.importedPrevious){const r=await k(i,"class","learning");r&&await N(d=>d.importedPrevious?{}:(P(d,r),{write:!0}),!1,s)}e(s)}catch(i){t(i)}},a.onerror=()=>t(new Error("Hãy cho phép trình duyệt lưu dữ liệu rồi tải lại trang."))})),v}async function N(e,t=!1,o){const a=o||await j();return new Promise((s,i)=>{const r=a.transaction(t?["class","voice"]:["class"],"readwrite"),d=r.objectStore("class"),l=d.get("learning");let h;l.onsuccess=()=>{try{const u=l.result||{tasks:[],saved:[],attempts:[]},m=V(u);h=e(u,t?r.objectStore("voice"):null),(m||h.write)&&d.put(u,"learning")}catch(u){r.abort(),i(u)}},r.onabort=()=>i(new Error("Không thể lưu vào trình duyệt. Kiểm tra dung lượng trống.")),r.oncomplete=()=>s(h.value)})}function D(e){return e.kind==="booster"?E(R[-e.activity],e.answers):e.kind==="lesson"?U(e.activity,e.answers):K(e.test,e.skill,e.answers)}function Y(e,t){const o=Object.values(D(e));e.finished=t,e.correct=o.filter(a=>a.ok).length,e.total=o.length}function V(e){let t=!1;for(const o of e.attempts){const a=Math.min(o.expires||1/0,o.deadline||1/0);!o.finished&&Date.now()>=a&&(Y(o,a),t=!0)}return t}function _(e){return{now:Date.now(),user:{id:1,name:"Tự học",role:"local"},saved:e.saved,activities:[...H,...e.tasks],tracks:[],attempts:e.attempts.map(({answers:t,...o})=>({...o,answered:Object.values(t).filter(Boolean).length}))}}function b(e){const{script:t,sample:o}=e.finished&&e.kind==="booster"?R[-e.activity]:{};return{...e,script:t,sample:o,book:g[e.activity]?.book,now:Date.now(),result:e.finished?D(e):void 0}}function $(e,t){const o=e.tasks.find(a=>a.id===t.id);return o?(y(I(o,location.href)===I(t,location.href),"Liên kết đã bị thay đổi. Hãy xin lại liên kết ban đầu."),!1):(e.tasks.push(t),!0)}function Q(e,t,o,a){const[s,i,r]=e.split("/"),d=Date.now();if(s==="state")return{value:_(o)};if(s==="homework"){const h=t.hash??new URL(I({...t,id:M()},location.href)).hash,u=O(h);return y(u,"Thiếu thông tin bài tập."),t.hash||y(!u.deadline||u.deadline>d,"Hãy chọn hạn nộp trong tương lai."),{write:$(o,u),value:u}}if(s==="save")return o.saved=o.saved.filter(h=>h!==Number(i)),t.saved&&o.saved.push(Number(i)),{write:!0,value:{}};if(s==="start"){const h=[...H,...o.tasks].find(p=>String(p.id)===i);y(h,"Không tìm thấy bài.");const{id:u,kind:m,test:w,title:B,minutes:f,deadline:A}=h,W=m==="test"?t.skill:h.skill,S=o.attempts.find(p=>p.activity===u&&p.skill===W&&(m==="homework"||!p.finished));if(S)return{value:b(S)};y(!A||A>d,"Đã hết hạn nộp bài.");const x={id:M(),activity:u,user:1,kind:m,title:B,test:w,skill:W,deadline:A,started:d,expires:f?d+f*6e4:null,revision:0,answers:{},recordings:[]};return o.attempts.unshift(x),{write:!0,value:b(x)}}const l=o.attempts.find(h=>h.id===i);return y(l,"Không tìm thấy bài làm trên trình duyệt này."),s==="voice"?(y(!l.finished&&["S1","S2"].includes(r),"Không thể lưu bản ghi."),y(t?.type.startsWith("audio/")&&t.size<=25*1024*1024,"Chọn tệp âm thanh tối đa 25 MB."),a.put(t,i+":"+r),l.recordings.includes(r)||l.recordings.push(r),{write:!0,value:{}}):s==="attempt"&&(!t||l.finished)?{value:b(l)}:(y(t?.revision===l.revision,"Bài đã thay đổi ở cửa sổ khác. Hãy tải lại trang."),s==="check"?{value:Object.fromEntries(Object.entries(D(l)).filter(([h])=>h.startsWith("G"+r+"_")))}:(y(s==="attempt","Chức năng này cần máy chủ lớp học."),l.answers=t.answers,l.revision++,t.submit&&Y(l,d),{write:!0,value:l.finished?b(l):{revision:l.revision}}))}async function Z(e,t){if(e.startsWith("voice/")&&!t){const a=await j(),[,s,i]=e.split("/"),r=s+":"+i,d=await k(a,"voice",r);if(d)return d;const l=await T();return l&&k(l,"voice",r)}const o=await N((a,s)=>Q(e,t,a,s),e.startsWith("voice/"));if(o?.finished&&o.test&&["all","Listening","Speaking"].includes(o.skill)){const{default:a}=await J(async()=>{const{default:s}=await import("./scripts-BT9TYnqX.js");return{default:s}},[],import.meta.url);o.scripts=a.slice((o.test-1)*7,o.test*7)}return o}export{Z as request};
