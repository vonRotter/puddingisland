import { story } from './script.js';

// Chapter 2: Somebody in Charge. The square, and Granny's pudding shop.
story(`
= square.quaypath | path to the quay | stien til brygga
= square.statue | statue | statue
= square.fountain | custard fountain | vaniljesausfontene
= square.gull | Mine | Min
= square.mayor | Mayor Brulé | borgermester Brulé
= square.register | The Register | Registeret
= square.map | map | kart
= square.shop | pudding shop | puddingbutikk
= square.machine | queue tickets | kølapper
= square.houses | houses | hus
= shop.door | door to the square | døra til torget
= shop.granny | Granny Grumbleton | Bestemor Grumbleton
= shop.wob | pudding under glass | pudding under glass
= shop.serving | queue number | kønummer
= shop.basket | knitting basket | strikkekurv
= shop.portrait | portrait | portrett
= shop.hatch | hatch in the floor | luke i gulvet
= shop.shelf | puddings | puddinger
= shop.scarf | scarf | skjerf
= shop.doily | doily | kakeserviett
= item.letterA | pink letter | rosa brev
= item.letterB | grey letter | grått brev
= item.letterC | gold letter | gullbrev
= item.ticket | queue ticket | kølapp
= item.coin | coin | mynt
= item.key | key | nøkkel
= item.wob | Wobbles | Vingle
= sign.shop | GRANNY'S PUDDINGS | BESTEMORS PUDDINGER
= sign.hall | TOWN HALL | RÅDHUS
= sign.to | To the quay | Til brygga
= sign.map1 | WHERE WE ARE | HER ER VI
= sign.map2 | (this year) | (i år)
= sign.n99 | 99 | 99
= sign.blank | · | ·
= sign.owner1 | OWNER OF THE ISLAND: | EIER AV ØYA:
= sign.owner2 | THE ISLAND | ØYA
= sign.owner3 | Where: downstairs | Hvor: i kjelleren
= sign.wob | 1 coin please | 1 mynt takk
= sign.serve | NOW SERVING | NÅ BETJENES
= sign.ticket | Take a number | Trekk et nummer
= sign.menu1 | TODAY | I DAG
= sign.menu2 | Wobbly pudding: 1 coin | Vinglete pudding: 1 mynt
= sign.menu3 | All other puddings: also puddings | Alle andre puddinger: også puddinger
= sign.down | DOWNSTAIRS – members only | NEDE – bare for medlemmer
= sign.admiral | ADMIRAL CUSTARD | ADMIRAL KUSTARD

@chapter2
*cam -6.4 1.4
pip(glad): A whole town of pudding! | En hel by av pudding!
pip(whisper): ...A whole town of pudding. | ... En hel by av pudding.
*cam off
pip: There has to be somebody in charge here. And whoever is in charge of the island can sign for the island. | Det må være noen som bestemmer her. Og den som bestemmer over øya, kan signere for øya.
pip: Oh, and these were at the bottom of the bag. Three letters nobody has managed to deliver. | Å, og disse lå på bunnen av veska. Tre brev som ingen har klart å levere.
*give letterA
*give letterB
*give letterC
pip: The addresses are a bit... creative. | Adressene er litt ... kreative.

@item.letterA.look
narr: (TO THE ONE NOBODY PICKS.) | (TIL DEN INGEN VELGER.)
pip: No street. No number. Just a small lump in the throat. | Ingen gate. Ikke noe nummer. Bare en liten klump i halsen.
@item.letterB.look
narr: (TO THE ONE WHO HAS NOT SMILED FOR FIFTY YEARS.) | (TIL DEN SOM IKKE HAR SMILT PÅ FEMTI ÅR.)
pip: There's a lot of competition for that one here. | Det er mye konkurranse om det her.
@item.letterC.look
narr: (TO WHOEVER IS REALLY IN CHARGE. No, REALLY.) | (TIL DEN SOM EGENTLIG BESTEMMER. Nei, EGENTLIG.)
pip: Underlined twice. Somebody has had it with something. | Understreket to ganger. Noen har fått nok av noe.
@item.ticket.look
*set saw.ticket
pip: Number 66. In very round handwriting. Somebody has put a line under it. Or over it. It depends on how you hold it. | Nummer 66. Med veldig rund håndskrift. Noen har satt en strek under. Eller over. Det kommer an på hvordan man holder den.
@item.coin.look
pip: A coin with a wish on it. There's a tiny note: "I wish it would be quiet." It came true. Poor thing. | En mynt med et ønske på. Det er en bitte liten lapp: «Jeg ønsker at det blir stille.» Det gikk i oppfyllelse. Stakkar.
@item.key.look
pip: The mayor's key. It tastes of caramel. I don't want to say how I know that. | Borgermesterens nøkkel. Den smaker karamell. Jeg vil ikke si hvordan jeg vet det.
@item.wob.look
pip: Wobbles, to go. On a plate, in a bag, on an adventure. | Vingle, til å ta med. På en tallerken, i en veske, på eventyr.
wob(worry): It's dark in here! And there's a parcel looking at me! | Det er mørkt her inne! Og det er en pakke som ser på meg!
@item.wob+parcel
wob(think): It smells like... a lunch break. A very old one. | Den lukter som ... et friminutt. Et veldig gammelt et.
*theory wob
@item.wob+spoon
wob(shock): NOT FUNNY. | IKKE MORSOMT.
@item.pen+letterA
pip: The pen writes for the one it's for. I'm not that one. I was picked out of four. | Pennen skriver for den det er til. Det er ikke meg. Jeg ble valgt ut av fire.

// ---------- the square ----------
@square.quaypath.look
pip: The path down to the quay. The sea goes in and out at the end of it. | Stien ned til brygga. Havet går inn og ut i enden av den.
@square.quaypath.go
pip: The harbour master told me to go before anybody asks. He had the look of somebody who's asking himself. | Havnesjefen ba meg gå før noen spør. Han så ut som en som spør seg selv.
@square.houses.look
pip: Houses of pudding. The neighbours borrow sugar by leaning out of the window. | Hus av pudding. Naboene låner sukker ved å lene seg ut av vinduet.
@square.houses.look
pip: Every door has felt on it, and a little sign: "Please do not knock. Think of us, and we will come." | Hver dør har filt på, og et lite skilt: «Ikke bank på. Tenk på oss, så kommer vi.»
@square.houses.use
pip: I think of them, hard. ...Somebody closes a curtain. It works! | Jeg tenker på dem, hardt. ... Noen trekker for en gardin. Det virker!
@square.houses.spoon
pip: I take a tiny taste of the corner. Almond. I owe somebody a corner. | Jeg tar en bitte liten smak av hjørnet. Mandel. Jeg skylder noen et hjørne.

@square.statue.look
pip: Admiral Custard, who discovered the island. He's yawning. Carved in stone. | Admiral Kustard, som oppdaget øya. Han gjesper. Hogd i stein.
narr: (HE FOUND THE ISLAND ON A TUESDAY. ON WEDNESDAY IT LAY SOMEWHERE ELSE. HE SAT DOWN TO WAIT.) | (HAN FANT ØYA EN TIRSDAG. ONSDAG LÅ DEN ET ANNET STED. HAN SATTE SEG NED FOR Å VENTE.)
*collect odd statue
@square.statue.look
pip(gums): He has no teeth. The sculptor was either very honest, or very sleepy. | Han har ingen tenner. Billedhoggeren var enten veldig ærlig eller veldig trøtt.
*learn face gums
@square.statue.talk
pip: Admiral! Post! ...He's been waiting since that Wednesday. | Admiral! Post! ... Han har ventet siden den onsdagen.
@square.statue.letterB
pip: Not smiled for fifty years? He hasn't smiled for two hundred. And he's yawning. That's not the same thing. | Ikke smilt på femti år? Han har ikke smilt på to hundre. Og han gjesper. Det er ikke det samme.
@square.statue.letterA
pip: Nobody picks him? They picked him out of forty stones. | Ingen velger ham? Han ble valgt ut av førti steiner.
@square.statue.parcel
pip: He can't sign. But he looks like somebody who knows what it's like to wait for a parcel. | Han kan ikke signere. Men han ser ut som en som vet hvordan det er å vente på en pakke.
@square.statue.use
pip: I tickle his foot. Nothing. He's a professional. | Jeg kiler ham under foten. Ingenting. Han er profesjonell.

@square.fountain.look !coin.got
pip: A fountain of custard. Warm. On the bottom lies a coin, and on top lies a skin. | En fontene av vaniljesaus. Varm. På bunnen ligger en mynt, og på toppen ligger det snerk.
*learn noise drip
@square.fountain.look
pip: The custard fountain. Plip, plip, plip. All day. And all night, says somebody's curtain. | Vaniljesausfontenen. Pling, pling, pling. Hele dagen. Og hele natta, sier noens gardin.
*learn noise drip
@square.fountain.use
pip: I make a wish. I can't say what it was. But it was about custard. | Jeg ønsker meg noe. Jeg kan ikke si hva. Men det handlet om vaniljesaus.
@square.fountain.take
pip: Too deep for my arms. My arms are mostly for waving. | For dypt for armene mine. Armene mine er mest til å vinke med.
@square.fountain.spoon !coin.got
*fish
pip(strain): Through the skin... past the dumpling... | Gjennom snerken ... forbi bollen ...
*sfx splash
pip(proud): Got it! THIS is why you bring a spoon to work. | Der! DETTE er grunnen til at man har med sleiv på jobb.
*give coin
*set coin.got
@square.fountain.spoon
pip: One more taste, for quality control. The quality has been controlled. | En smak til, for kvalitetskontrollen. Kvaliteten er kontrollert.
@square.fountain.coin
pip: If I throw it back, I have a wish and no coin. I've tried living like that. | Kaster jeg den tilbake, har jeg et ønske og ingen mynt. Jeg har prøvd å leve sånn.

@square.map.look
pip: A map with a cross on it: "We are here." And then twelve crossed-out crosses: "No, here." "Here." "HERE." | Et kart med et kryss på: «Her er vi.» Og så tolv overstrøkne kryss: «Nei, her.» «Her.» «HER.»
pip(think): Every year they draw the island somewhere else. Who keeps moving the map? | Hvert år tegner de øya et nytt sted. Hvem er det som flytter på kartet?
*collect odd map
@square.map.look
pip: Somebody has written along the edge: "It is NOT the map. – Mayor Brulé." | Noen har skrevet langs kanten: «Det er IKKE kartet. – Borgermester Brulé.»
@square.map.use
pip: I turn it a little. Now we're in the mountains. I turn it back. | Jeg snur det litt. Nå er vi på fjellet. Jeg snur det tilbake.
@square.map.pen
pip: I could put in a cross where we are. But I would only be right this week. | Jeg kunne satt et kryss der vi er. Men jeg ville bare hatt rett denne uka.

@square.machine.look
pip: A machine with queue tickets. There's no queue. There's nobody. But order there shall be. | En maskin med kølapper. Det er ingen kø. Det er ingen. Men orden skal det være.
@square.machine.use !has:ticket !served
*sfx tick
pip: Number 66! | Nummer 66!
*give ticket
@square.machine.use !served
pip: One ticket is enough. I can't stand in front of myself in the queue. | En lapp er nok. Jeg kan ikke stå foran meg selv i køen.
@square.machine.use
pip: I've been served. I've been served SO well. | Jeg har blitt betjent. Jeg har blitt SÅ godt betjent.
@square.shop.look
pip: Granny's Puddings. It smells of vanilla, and a little bit of secret. | Bestemors puddinger. Det lukter vanilje, og litt hemmelighet.
@square.shop.go
*room shop door

// ---------- Mine ----------
@square.gull.look
pip: She has sat down on the admiral's head. She doesn't ask. She never asks. | Hun har satt seg på hodet til admiralen. Hun spør ikke. Hun spør aldri.
~square.gull
gull: Mine. | Min.
? statue: That's the admiral's head. | Det er hodet til admiralen.
gull: Mine. | Min.
pip: Here she is, telling everybody what belongs to her. And nobody says no. | Her sitter hun og sier til alle hva som er hennes. Og ingen sier nei.
*set clue.charge
? barn: How is the barnacle? | Hvordan har ruren det?
gull(happy): Mine. | Min.
? bye end: See you. | Ha det.
gull: Mine. | Min.
@square.gull.letterC
pip: "To whoever is really in charge." Is that... you? | «Til den som egentlig bestemmer.» Er det ... deg?
gull(proud): Mine. | Min.
*gullsign
pip(shock): The pen wrote! It wrote for a FOOT! | Pennen skrev! Den skrev for en FOT!
*drop letterC
narr: (The letter said: "Dear you. It is all yours. We give up. Regards, the other seagulls.") | (I brevet stod det: «Kjære deg. Alt er ditt. Vi gir opp. Hilsen de andre måkene.»)
gull(glad): MIIINE! | MIIIN!
*loud 0.6
*gullon
pip: And now my head is hers. I understand how that happened. I don't understand how to stop it. | Og nå er hodet mitt hennes. Jeg skjønner hvordan det skjedde. Jeg skjønner ikke hvordan man stopper det.
@gull.letterA
gull(stern): ... | ...
pip: No. She picks herself. Every time. | Nei. Hun velger seg selv. Hver gang.
@gull.letterB
gull(happy): Mine. | Min.
pip: That was a smile! Or a beak. It's hard to tell on birds. | Det var et smil! Eller et nebb. Det er vanskelig å se på fugler.

// ---------- the mayor ----------
@square.mayor.look !saw.key !key.got
pip(important): Mayor Brulé. Custard at the bottom, sugar on top, and importance in between. | Borgermester Brulé. Krem nederst, sukker øverst, og viktighet imellom.
*learn face important
pip(think): There's a key on his head. Under the sugar. Does... does he know? | Det ligger en nøkkel på hodet hans. Under sukkeret. Vet ... vet han det?
*set saw.key
@square.mayor.look !key.got
pip: Everybody who walks past looks at the key, and then at the ground. Nobody tells him. | Alle som går forbi, ser på nøkkelen, og så i bakken. Ingen sier det til ham.
@square.mayor.look
pip: He has a crack in the top now. It suits him. You can see the custard. | Han har fått en sprekk i toppen. Den kler ham. Man kan se kremen.
~square.mayor !met.mayor
*set met.mayor
mayor(important): Ahem. Dear citizens. Dear guests. Dear... is that a spoon? | Ahem. Kjære innbyggere. Kjære gjester. Kjære ... er det ei sleiv?
pip: It's my letter opener. | Det er brevkniven min.
mayor(worry): Would you point it somewhere else? Anywhere. At somebody else. | Kunne du peke med den et annet sted? Hvor som helst. På noen andre.
*learn noise hmm
~square.mayor cracked
mayor(calm): Ah. The bean. There is a draught in me now. It's rather refreshing. | Å. Bønna. Det trekker i meg nå. Det er faktisk ganske friskt.
~square.mayor
mayor(important): Hmm. The bean. And the spoon. | Hmm. Bønna. Og sleiva.
? sign once: Are you in charge of the island? I have a parcel. | Er det du som bestemmer over øya? Jeg har en pakke.
mayor(proud): In a very real sense, I AM the island. Give me the pen. | På en veldig ordentlig måte ER jeg øya. Gi meg pennen.
*noise rasp
*loud 1.1
*wait 0.8
mayor(shock): I would like it noted that it was not me. | Jeg vil ha det notert at det ikke var meg.
pip: It was noted by the whole square. | Det ble notert av hele torget.
mayor(think): Then you must look in the Register. It says who owns everything. Even who owns the Register. | Da må du se i Registeret. Der står det hvem som eier alt. Også hvem som eier Registeret.
*set ask.register
? register ask.register !key.got: May I look in the Register? | Får jeg se i Registeret?
mayor(sad): It's locked. The key has been gone for six years. We've turned over every single stone. Except Stan. | Det er låst. Nøkkelen har vært borte i seks år. Vi har snudd hver eneste stein. Unntatt Stein.
? head saw.key ask.register !gullon !key.got: The key is on your head. | Nøkkelen er på hodet ditt.
mayor(important): On my HEAD? Dear bean. That's the kind of thing one notices. | På HODET mitt? Kjære bønne. Sånt merker man.
pip: Shall I just... | Skal jeg bare ...
mayor(shock): NOBODY touches my top! It has never been touched! Put down the spoon! | INGEN rører toppen min! Den har aldri blitt rørt! Legg ned sleiva!
pip(think): I need somebody who touches things without asking. | Jeg trenger noen som tar på ting uten å spørre.
*set clue.touch
? head2 gullon saw.key !key.got: The key is on your head. Is it really yours? | Nøkkelen er på hodet ditt. Er den virkelig din?
mayor(proud): If there is a key on my head, it is naturally MINE. | Hvis det er en nøkkel på hodet mitt, er den selvfølgelig MIN.
gull(shock): ...! | ...!
pip(sly): Say that again? A little louder? | Kan du si det igjen? Litt høyere?
mayor(important): MINE! | MIN!
*crack
*break
? tremble once: Why does everything shake when somebody is loud? | Hvorfor rister alt når noen er høye?
mayor(worry): Does it? I haven't noticed. Nobody has noticed. We have a committee that hasn't noticed. | Gjør det det? Det har jeg ikke merket. Ingen har merket det. Vi har en komité som ikke har merket det.
*collect odd shake
? quiet once: Who decided that everybody has to be quiet? | Hvem bestemte at alle må være stille?
mayor(think): The mayor before me. And the one before that one. When you're elected, they whisper something in your ear. | Borgermesteren før meg. Og den før der. Når man blir valgt, hvisker de noe i øret på deg.
pip: What do they whisper? | Hva hvisker de?
mayor(worry): I said "Pardon?" And they said "Exactly." | Jeg sa «Hæ?» Og de sa «Nettopp».
? speech once: Do you hold a lot of speeches? | Holder du mange taler?
mayor(important): Every New Year's Eve. Three hours. Everybody is so moved that they look at the floor. | Hver nyttårsaften. Tre timer. Alle blir så rørt at de ser i gulvet.
mayor(sad): Except Granny Grumbleton. She has to go out. Every time. With her apron in her mouth. | Unntatt Bestemor Grumbleton. Hun må gå ut. Hver gang. Med forkleet i munnen.
*set clue.important
? down read.register once: What does "downstairs" mean? | Hva betyr «i kjelleren»?
mayor(shock): You've READ it? | Har du LEST det?
mayor(worry): There is no downstairs. And nobody goes there. And the pudding shop has nothing to do with it. | Det finnes ingen kjeller. Og ingen går dit. Og puddingbutikken har ingenting med saken å gjøre.
pip(sly): Thank you. That was very helpful. | Takk. Det var veldig nyttig.
? bye end: Have a nice day. | Ha en fin dag.
mayor(important): I'm having all of them. | Jeg har alle sammen.
@mayor.spoon
mayor(shock): AAH! | AAH!
*loud 0.5
mayor(worry): Please. I have a family. Six small ramekins. | Vær så snill. Jeg har familie. Seks små skåler.
@mayor.parcel
mayor(important): A gift. For me. For being so modest. | En gave. Til meg. For at jeg er så beskjeden.
*theory mayor
@mayor.pen
mayor(worry): Once was enough. I can still hear it. In E flat. | En gang var nok. Jeg hører det fortsatt. I ess.
@mayor.letterA
mayor(proud): Nobody picks me? I won by eleven votes to ten! We are eleven who vote. | Velger ingen meg? Jeg vant med elleve mot ti stemmer! Vi er elleve som stemmer.
@mayor.letterB
mayor(important): I smile every Friday, from three to four. | Jeg smiler hver fredag, fra tre til fire.
@mayor.letterC
mayor(proud): "Whoever is really in charge." Finally! Give me the pen! | «Den som egentlig bestemmer.» Endelig! Gi meg pennen!
*noise rasp
*loud 1
*wait 0.7
mayor(sad): ...I see. | ... Jeg skjønner.
@mayor.coin
mayor(important): I do not take bribes. Not that small. | Jeg tar ikke imot bestikkelser. Ikke så små.
@mayor.ticket
mayor(important): I never queue. I open queues. With scissors. | Jeg står aldri i kø. Jeg åpner køer. Med saks.
@mayor.wob
wob(shock): Cousin! | Fetter!
mayor(important): I don't think we've met. I'm from the other side of the oven. | Jeg tror ikke vi kjenner hverandre. Jeg er fra den andre siden av ovnen.

@square.cracked
mayor(shock): MY TOP! | TOPPEN MIN!
mayor(worry): ... | ...
mayor(calm): ...Oh. There's air in here. | ... Å. Det er luft her inne.
pip: Mine? May I have the key? It belongs to the mayor. | Min? Kan jeg få nøkkelen? Den er borgermesterens.
gull(stern): Mine. | Min.
pip(sly): Yes. That's a pity. Because I've got some pocket fluff here. And it's only MINE. | Ja. Det er dumt. For jeg har en lodott her. Og den er bare MIN.
gull(shock): MINE! | MIN!
narr: (A piece of pocket fluff changed owners. So did a key.) | (En lodott byttet eier. Det gjorde en nøkkel også.)

@square.register.look !read.register
pip: The Register. A book the size of a door, on a stand, with a lock the size of a small book. | Registeret. Ei bok på størrelse med ei dør, på et stativ, med en lås på størrelse med ei lita bok.
@square.register.look
narr: (OWNER OF THE ISLAND: THE ISLAND. WHERE TO FIND IT: DOWNSTAIRS.) | (EIER AV ØYA: ØYA. HVOR DEN ER Å FINNE: I KJELLEREN.)
@square.register.use !read.register
pip: Locked. It says "Ask the mayor". In small letters it says "Don't ask the mayor". | Låst. Det står «Spør borgermesteren». Med små bokstaver står det «Ikke spør borgermesteren».
@square.register.use
*play square.register.look
@square.register.key
*openbook
pip: I. Ice cream van: nobody. Insects: themselves. Island... | I. Insekter: seg selv. Iskrembil: ingen. Så på Ø ... Øks. Øl. Øre. Øy ...
narr: (OWNER OF THE ISLAND: THE ISLAND. ITSELF.) | (EIER AV ØYA: ØYA. SELV.)
narr: (WHERE TO FIND IT: DOWNSTAIRS. DO NOT WAKE BEFORE – and then there's a stain of jam.) | (HVOR DEN ER Å FINNE: I KJELLEREN. MÅ IKKE VEKKES FØR – og så er det en syltetøyflekk.)
pip(shock): So the island CAN sign. And it's downstairs! | Så øya KAN signere. Og den er i kjelleren!
*drop key
*set read.register
@square.register.spoon
pip: I could pry. But it's a book. You don't spoon a book. | Jeg kunne lirke. Men det er ei bok. Man sleiver ikke ei bok.
@square.register.pen
pip: I write nothing in it. I've seen what happens to people who write in books. They get jobs in libraries. | Jeg skriver ikke i den. Jeg har sett hva som skjer med folk som skriver i bøker. De får jobb på bibliotek.

// ---------- the pudding shop ----------
@shop.door.look
pip: The door to the square. The bell over it is a spoon in a mitten. | Døra til torget. Bjella over den er ei skje i en vott.
@shop.door.go
*room square shop
@shop.portrait.look
pip: Grumbleton as a baby. He's already wearing the cap. It was too small then, too. | Grumbleton som baby. Han har alt på seg lua. Den var for liten da også.
@shop.shelf.look
pip: Puddings of every kind. They look straight ahead. Nobody here wants to be picked first. | Puddinger av alle slag. De ser rett fram. Ingen her vil bli valgt først.
@shop.shelf.take
pip: They're for paying people. I'm a postal worker. We are paid in cap. | De er til folk som betaler. Jeg er postansatt. Vi får betalt i lue.
@shop.scarf.look
pip: It goes across the floor, out through the cat flap, and round the town. She started it for her grandson. He's been cold for eleven years. | Det går over gulvet, ut av kattedøra og rundt byen. Hun begynte på det til barnebarnet. Han har frosset i elleve år.
@shop.scarf.take
pip: I pull carefully. Far away, somebody says "Oi". | Jeg drar forsiktig. Langt borte sier noen «Oi».
@shop.doily.look
pip: A doily. A tablecloth for one cake with ambitions. | En kakeserviett. En duk for én kake med ambisjoner.
@shop.doily.take
pip(happy): It fits my head. Now I look like I'm being served. | Den passer hodet mitt. Nå ser jeg ut som jeg blir servert.
*learn hat doily
@shop.basket.look
pip: Yarn, needles, and socks for birds. In sets of four. Nobody has dared to tell her. | Garn, pinner og sokker til fugler. I sett på fire. Ingen har turt å si det.
@shop.basket.take !acts.sock
*set acts.sock
pip(happy): One of them fits my whole head! | En av dem passer hele hodet mitt!
*learn hat sock
granny(strain): ...Take it OFF, dearie. Socks go on feet. It isn't funny. It is NOT. | ... Ta den AV, vennen. Sokker skal på føttene. Det er ikke morsomt. Det er IKKE det.
granny(stern): That silly bird put hers on her head, too. I had to go into the back room for a while. To count flour. | Den tullete fuglen tok også sin på hodet. Jeg måtte gå på bakrommet en stund. For å telle mel.
*set clue.sock
@shop.basket.take
pip: I've already got a sock on my conscience. | Jeg har alt en sokk på samvittigheten.
@shop.serving.look
pip: NOW SERVING: 99. And after 99 they start again from 1, says the small print. | NÅ BETJENES: 99. Og etter 99 begynner de på 1 igjen, står det med liten skrift.
@shop.serving.ticket !saw.ticket
pip: 99. And I've got 66. So close, and yet so... hm. I should have a closer look at this ticket. | 99. Og jeg har 66. Så nær, og likevel så ... hm. Jeg burde se nærmere på denne lappen.
@shop.serving.ticket
pip(think): 99 up there. 66 down here. If I stood on my head, we would agree. | 99 der oppe. 66 her nede. Hvis jeg sto på hodet, ville vi vært enige.
@shop.hatch.look
pip: A hatch in the floor. DOWNSTAIRS – members only. Under the rug, under the scarf, under a chair. Very discreet, apart from the sign. | En luke i gulvet. NEDE – bare for medlemmer. Under teppet, under skjerfet, under en stol. Veldig diskré, bortsett fra skiltet.
@shop.hatch.use
granny(stern): That's the potato cellar, dearie. | Det er potetkjelleren, vennen.
pip: It says "members only". | Det står «bare for medlemmer».
granny(stern): They're very particular potatoes. | Det er veldig nøye poteter.

@shop.granny.look
pip: Granny Grumbleton. She's knitting without looking, and looking without knitting. I feel seen. Twice. | Bestemor Grumbleton. Hun strikker uten å se, og ser uten å strikke. Jeg føler meg sett. To ganger.
~shop.granny !served
granny(calm): Number ninety-nine! | Nummer nittini!
pip: It's only me here. | Det er bare meg her.
granny(calm): Then it won't be a long wait, dearie. Number ninety-nine! | Da blir det ikke lenge å vente, vennen. Nummer nittini!
~shop.granny ready.down
granny(whisper): All right, dearie. You've got the nerve, you've got the company, and you've got the address. | Greit, vennen. Du har motet, du har følget, og du har adressen.
~shop.granny
granny(calm): What'll it be, dearie? | Hva skal det være, vennen?
? none !served !has:ticket: I don't have a number. | Jeg har ikke noe nummer.
granny(stern): No number? What do you think this is, dearie? A free-for-all? The machine is outside. | Ikke noe nummer? Hva tror du dette er, vennen? Fritt fram? Maskinen står ute.
*break
? have !served has:ticket: I've got sixty-six. | Jeg har sekstiseks.
granny(calm): Then you're after ninety-nine, and one, and two, and... do you have a book with you? | Da er du etter nittini, og en, og to, og ... har du med deg ei bok?
pip: A rulebook. | Ei regelbok.
granny(calm): Lovely. Then you'll have time to fall asleep, too. | Så fint. Da rekker du å sovne også.
? flip !served has:ticket saw.ticket quiet: (Turn the ticket upside down.) Ninety-nine! | (Snu lappen på hodet.) Nittini!
*sfx paper
pip(sly): Ninety-nine! Here! That's me! | Nittini! Her! Det er meg!
granny(shock): Ninety-nine! At last! Do you know how long I've been calling? | Nittini! Endelig! Vet du hvor lenge jeg har ropt?
granny(happy): Six years, dearie. What'll it be? | Seks år, vennen. Hva skal det være?
*drop ticket
*set served
? order served letterA.done !wob.free !has:coin: One wobbly pudding. To go. | Én vinglete pudding. Til å ta med.
granny(calm): Him? That's one coin, dearie. | Han der? Det blir én mynt, vennen.
pip: Do you take spoons? | Tar dere sleiver?
granny(calm): I take coins. I GIVE spoons. | Jeg tar mynter. Jeg GIR skjeer.
? buy served letterA.done !wob.free has:coin: One wobbly pudding. To go! | Én vinglete pudding. Til å ta med!
granny(shock): To go? Nobody has ever wanted him to go. Nobody has ever wanted him at all! | Til å ta med? Ingen har noen gang villet ha ham med. Ingen har noen gang villet ha ham i det hele tatt!
*drop coin
*freewob
? sign served once: I have a parcel for the island. Is that you? | Jeg har en pakke til øya. Er det deg?
granny(calm): I'm everybody's granny, dearie, but there are limits. | Jeg er alles bestemor, vennen, men det finnes grenser.
? boy served once: I've met your grandson. | Jeg har møtt barnebarnet ditt.
granny(happy): Grumbly! Is he dressed warmly? Does he eat? Has he found his stamp? | Gumle! Er han varmt kledd? Spiser han? Har han funnet stempelet sitt?
pip: It was behind him all along. | Det var bak ham hele tiden.
granny(calm): It always is, dearie. That's what I said about his mittens. | Det er det alltid, vennen. Det samme sa jeg om vottene hans.
? smile served once: You look very serious. | Du ser veldig alvorlig ut.
granny(stone): It's only my face, dearie. It comes like this. | Det er bare fjeset mitt, vennen. Det kommer sånn.
pip: Since when? | Siden når?
granny(stone): ...Fifty years in March. | ... Femti år i mars.
*set clue.fifty
? down served read.register letterB.done wob.free: I need to go downstairs. | Jeg må ned i kjelleren.
*godown
*break
? down2 served read.register !letterB.done: I need to go downstairs. The island lives there. | Jeg må ned i kjelleren. Øya bor der.
granny(stone): There's nothing down there but potatoes. And anybody who knows better has a letter for me. | Det er ikke noe der nede annet enn poteter. Og den som vet bedre, har et brev til meg.
? down3 served read.register letterB.done !wob.free: I need to go downstairs. | Jeg må ned i kjelleren.
granny(stern): Alone? Nobody goes down there alone. You need somebody who can feel which way is down. | Alene? Ingen går ned dit alene. Du trenger noen som kan kjenne hvilken vei som er ned.
wob(whisper): Psst! Me! I feel EVERYTHING! | Psst! Meg! Jeg kjenner ALT!
? bye end: Bye, Granny! | Ha det, Bestemor!
granny(calm): Wrap up warm, dearie. | Kle på deg godt, vennen.
@granny.letterB !served
granny(stern): Number first, dearie. Post afterwards. | Nummer først, vennen. Post etterpå.
@granny.letterB
pip: "To the one who has not smiled for fifty years." | «Til den som ikke har smilt på femti år.»
granny(stone): ... | ...
*sfx paper
pip(gasp): The pen wrote. By itself. Very neat. | Pennen skrev. Av seg selv. Veldig pent.
*drop letterB
granny(whisper): It's a challenge. From... him. The one who never moves a muscle. | Det er en utfordring. Fra ... ham. Han som aldri rører en muskel.
pip(whisper): Why are we whispering more than usual? | Hvorfor hvisker vi mer enn vanlig?
granny(whisper): Because downstairs isn't potatoes, dearie. It's the Straight Face Club. | Fordi det ikke er poteter der nede, vennen. Det er Alvorsklubben.
granny(whisper): You aren't allowed to laugh on this island. So some of us meet, and try not to. Properly. With points. | Man får ikke le på denne øya. Så noen av oss møtes og prøver å la være. Ordentlig. Med poeng.
pip(proud): I've beaten a harbour master! | Jeg har slått en havnesjef!
granny(strain): You made Grumbly laugh? In the uniform? ...Excuse me. I have to look at something in the oven. | Fikk du Gumle til å le? I uniformen? ... Unnskyld meg. Jeg må se til noe i ovnen.
*set letterB.done
@granny.letterA
granny(stern): I've been picked, dearie. Three times. I said no to two of them. | Jeg har blitt valgt, vennen. Tre ganger. Jeg sa nei til to av dem.
@granny.letterC
granny(calm): In charge? I only run the shop, the cellar, and my grandson. | Bestemmer? Jeg styrer bare butikken, kjelleren og barnebarnet mitt.
@granny.parcel
granny(think): That's a parcel from somebody's mother. Look at the corners. Nobody else folds corners like that. | Det er en pakke fra noens mor. Se på hjørnene. Ingen andre bretter hjørner sånn.
*theory granny
@granny.pen
granny(strain): Put that away. Somebody signed for the wrong flour in here once. That NOISE. | Legg bort den. Noen signerte for feil mel her inne en gang. Den LYDEN.
granny(stone): I bit a rolling pin in two. I'm not proud of it. | Jeg beit over ei kjevle. Jeg er ikke stolt av det.
*set clue.rasp
@granny.spoon
granny(calm): Good spoon. Good bowl, straight back. You don't see that every day. | Fin sleiv. Godt blad, rett rygg. Det ser man ikke hver dag.
@granny.coin letterA.done
*talk shop.granny
@granny.coin
granny(calm): And what do you want for it, dearie? "One of something" isn't an order. | Og hva vil du ha for den, vennen? «En av noe» er ikke en bestilling.
@granny.ticket
*talk shop.granny
@granny.wob
granny(happy): He's got colour in his cheeks! | Han har fått farge i kinnene!
wob(proud): I AM colour. | Jeg ER farge.

// ---------- Wobbles ----------
@shop.wob.look
pip: A pudding under a glass lid. It says "1 coin". Under that, in tiny letters, it says "please". | En pudding under et glasslokk. Det står «1 mynt». Under det, med bitte små bokstaver, står det «vær så snill».
~shop.wob !met.wob
*set met.wob
wob(whisper): Psst. Don't look. Well, do look. But as if you wanted to buy me. | Psst. Ikke se. Altså, se. Men som om du ville kjøpe meg.
pip(gasp): A pudding that talks! | En pudding som snakker!
wob(sad): They all do. I'm just the only one who's bored. | Det gjør alle. Jeg er bare den eneste som kjeder seg.
~shop.wob letterA.done
wob(gasp): Have you ordered me yet? Is it now? | Har du bestilt meg ennå? Er det nå?
~shop.wob
wob(calm): Still here. Still one coin. | Fortsatt her. Fortsatt én mynt.
? long once: How long have you been under there? | Hvor lenge har du vært under der?
wob(sad): Six years. People come in, they look at me, they say "ooh", and then they take the almond one. | Seks år. Folk kommer inn, de ser på meg, de sier «åå», og så tar de den med mandel.
wob(sad): Always the almond one. Nobody picks me. | Alltid den med mandel. Ingen velger meg.
*set clue.pick
? wobble once: Why do you wobble so much? | Hvorfor vingler du så mye?
wob(worry): I don't! It's the floor! I can feel it a second before it happens. Everybody else notices when the cups fall. | Det gjør jeg ikke! Det er gulvet! Jeg kjenner det et sekund før det skjer. Alle andre merker det når koppene faller.
wob(worry): In. And out. All the time. Like somebody... No. I'm a dessert. I don't think about such things. | Inn. Og ut. Hele tiden. Som om noen ... Nei. Jeg er en dessert. Jeg tenker ikke på sånt.
*collect odd floor
? granny once: What is Granny like? | Hvordan er Bestemor?
wob(whisper): She never laughs. But she gets CLOSE. It's three things. I've kept count. | Hun ler aldri. Men hun er NÆR. Det er tre ting. Jeg har telt.
wob(whisper): Somebody who thinks they're important. Somebody with something on their head that belongs on a foot. And a certain noise. From a pen. | Noen som tror de er viktige. Noen med noe på hodet som hører hjemme på en fot. Og en viss lyd. Fra en penn.
*set clue.important
*set clue.sock
*set clue.rasp
? bye end: I'll be back. | Jeg kommer tilbake.
wob(sad): That's what the man with the almond one said. | Det sa han med mandel også.
@wob.letterA
pip: "To the one nobody picks." | «Til den ingen velger.»
wob(shock): For ME? I've never been... I've only ever been NEXT to post! | Til MEG? Jeg har aldri ... Jeg har bare stått VED SIDEN AV post!
*sfx paper
*drop letterA
narr: ("Dear cousin. I have become a wall. It's steady work. Don't wait to be picked. ORDER yourself. Regards, Rocky.") | («Kjære fetter. Jeg har blitt en vegg. Det er fast arbeid. Ikke vent på å bli valgt. BESTILL deg selv. Hilsen Rolf.»)
wob(shock): I can't order myself. I've got no arms, and I've got no money. But YOU could! | Jeg kan ikke bestille meg selv. Jeg har ikke armer, og jeg har ikke penger. Men DU kan!
wob(whisper): Say "to go". It's very important that you say "to go". Otherwise it's... spoons. | Si «til å ta med». Det er veldig viktig at du sier «til å ta med». Ellers blir det ... skjeer.
*set letterA.done
@wob.letterB
wob(worry): I smile all the time! Look! :) | Jeg smiler hele tiden! Se! :)
@wob.letterC
wob(sad): I'm not even in charge of my own cherry. | Jeg bestemmer ikke engang over mitt eget bær.
@shop.wob.coin
wob(whisper): Not to ME! To HER! And "to go"! | Ikke til MEG! Til HENNE! Og «til å ta med»!
@shop.wob.spoon
wob(shock): I knew it. I KNEW it. | Jeg visste det. Jeg VISSTE det.
pip: It's a letter opener! | Det er en brevkniv!
@shop.wob.parcel
wob(think): It smells like... a lunch break. A very old one. | Den lukter som ... et friminutt. Et veldig gammelt et.
*theory wob
@shop.wob.take
granny(stern): Order first, dearie. Then hands. | Bestill først, vennen. Så hender.
@shop.freed
wob(shock): Air! Actual air! It goes all the way up! | Luft! Ordentlig luft! Den går helt opp!
wob(glad): I've been PICKED! | Jeg har blitt VALGT!
*learn hat lid
pip(happy): Welcome to the Sea Post. You're on trial, too. | Velkommen til Sjøposten. Du er også på prøve.
@shop.godown
granny(whisper): Lift the chair. Then the scarf. Then the rug. And then you duck. | Løft stolen. Så skjerfet. Så teppet. Og så dukker du.
pip: Why do I have to duck? | Hvorfor må jeg dukke?
*sfx creak
granny(stone): Because the members can't know who you are. Here. Put this bag over your head. | Fordi medlemmene ikke skal vite hvem du er. Her. Ta denne posen over hodet.
pip: There's only one postal worker on the island. | Det finnes bare én postansatt på øya.
granny(stone): Then make two holes for your eyes, and act surprised. | Lag to hull til øynene da, og lat som du er overrasket.

= rule.served.1 | Rule 51: In a shop, take a number first. Queues without people are the worst. | Regel 51: I en butikk trekker man nummer først. Køer uten folk er de verste.
= rule.served.2 | Rule 51b: Look carefully at what it says on the ticket. Then look again, from the other side. | Regel 51b: Se nøye på hva som står på lappen. Se så igjen, fra den andre siden.
= rule.served.3 | Rule 51c: Look at the ticket in your bag, talk to Granny, and turn 66 upside down. | Regel 51c: Se på lappen i veska, snakk med Bestemor, og snu 66 på hodet.
= rule.letterA.1 | Rule 60: A letter with a strange address is a riddle with a stamp on. Talk to everybody. | Regel 60: Et brev med rar adresse er en gåte med frimerke. Snakk med alle.
= rule.letterA.2 | Rule 60b: The one nobody picks is usually standing in a shop. Under glass. | Regel 60b: Den ingen velger, står som regel i en butikk. Under glass.
= rule.coin.1 | Rule 61: The Sea Post pays no expenses. Other people's wishes, however, are often left lying about. | Regel 61: Sjøposten dekker ingen utlegg. Andres ønsker ligger derimot ofte og flyter.
= rule.coin.2 | Rule 61b: Fish the coin out of the fountain with the spoon. | Regel 61b: Fisk mynten ut av fontenen med sleiva.
= rule.order.1 | Rule 62: Say "to go". See "spoons". | Regel 62: Si «til å ta med». Se «skjeer».
= rule.letterB.1 | Rule 63: Statues don't count. Look for somebody who could smile, but doesn't. | Regel 63: Statuer teller ikke. Let etter noen som kunne smilt, men ikke gjør det.
= rule.letterB.2 | Rule 63b: She stands behind a counter, and it will be fifty years in March. | Regel 63b: Hun står bak en disk, og det blir femti år i mars.
= rule.letterC.1 | Rule 64: Whoever is in charge doesn't say so. Well. Says one word. | Regel 64: Den som bestemmer, sier det ikke. Jo. Sier ett ord.
= rule.letterC.2 | Rule 64b: Give the gold letter to the seagull on the statue. | Regel 64b: Gi gullbrevet til måka på statuen.
= rule.key.1 | Rule 70: What is lost is often where everybody sees it, and nobody says it. Look at the mayor. | Regel 70: Det som er mistet, er ofte der alle ser det, og ingen sier det. Se på borgermesteren.
= rule.key.2 | Rule 70b: Some things need to be picked up by somebody who never asks. Bring her along. | Regel 70b: Noen ting må plukkes opp av noen som aldri spør. Ta henne med.
= rule.key.3 | Rule 70c: With the seagull on your head: tell the mayor about the key, and get him to say "mine". | Regel 70c: Med måka på hodet: fortell borgermesteren om nøkkelen, og få ham til å si «min».
= rule.register.1 | Rule 71: A key and a lock should meet at least once. | Regel 71: En nøkkel og en lås bør møtes minst en gang.
= rule.down.1 | Rule 80: Post for the cellar is to be delivered in the cellar. Ask whoever stands on the hatch. | Regel 80: Post til kjelleren leveres i kjelleren. Spør den som står på luka.
`);
