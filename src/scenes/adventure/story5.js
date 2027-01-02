import { story } from './script.js';

// Chapter 5: Sign Here. The sandbank in front of the island, and then the first day back at school.
story(`
= beach.flan | the whole island | hele øya
= beach.feet | ten small islets | ti små holmer
= beach.town | town on a head | by på et hode
= beach.grum | Grumbleton | Grumbleton
= beach.granny | Granny Grumbleton | Bestemor Grumbleton
= beach.stan | Stan | Stein
= beach.claw | Clawdia | Klodia
= beach.digby | Digby | Digby
= beach.gull | Mine | Min
= beach.mayor | Mayor Brulé | Borgermester Brulé
= beach.boat | rowing boat, upside down | robåt, opp ned
= beach.ship | Grumbleton's ship | skuta til Grumbleton
= beach.stage | stage | scene
= beach.chest | dressing-up box | utkledningskasse
= sign.stage | TODAY: EVERYBODY | I DAG: ALLE
= sign.ship | THE PATIENCE | TÅLMODIGHETEN
= sign.letsign | PUDDIKINS | PUDDINGEN
= who.teacher | The teacher | Læreren
= act.who | Who | Hvem
= act.does | Does what | Gjør hva
= act.wears | Wearing | Med på hodet
= act.who.mayor | The mayor | Borgermesteren
= act.who.granny | Granny | Bestemor
= act.who.grum | Grumbleton | Grumbleton
= act.who.claw | Clawdia | Klodia
= act.who.digby | Digby | Digby
= act.who.stan | Stan | Stein
= act.does.bow | bows deeply | bukker dypt
= act.does.dance | dances | danser
= act.does.slip | slips | sklir
= act.does.hush | says shh | sier hysj
= act.does.sneeze | sneezes | nyser
= act.wears.gull | a seagull | ei måke
= act.wears.wob | a pudding | en pudding
= act.wears.pot | a saucepan | en kjele
= act.wears.pants | big underpants | ei stor underbukse
= act.wears.cap | a nightcap | ei nattlue
= school.board1 | TODAY: THE TIDE | I DAG: TIDEVANN
= school.board2 | 1. In. | 1. Inn.
= school.board3 | 2. Out. | 2. Ut.
= beach.ow | HA! | HA!

@chapter5
*beachfall
pip(shock): Is everybody here? | Er alle her?
granny(happy): Here, dearie! I haven't been sneezed on since '61! | Her, vennen! Jeg har ikke blitt nyst på siden sekstién!
grum(whisper): Present. Under protest. | Til stede. Under protest.
claw(proud): Wind OUT! I said so! It's on record! | Vind UT! Jeg sa det! Det er tatt opp!
digby(happy): I can see the SKY! It's enormous! Who dug it? | Jeg ser HIMMELEN! Den er kjempestor! Hvem har gravd den?
wob(worry): And the town? Where's the town? | Og byen? Hvor er byen?
*cam 0 1
*wait 1.8
pip(shock): On its head. | På hodet dens.
*flanlook
flan(calm): ...You're very small. | ... Dere er veldig små.
pip(proud): SEA POST! Parcel! For you! | SJØPOSTEN! Pakke! Til deg!
flan(happy): For ME? | Til MEG?
pip(proud): Just sign here. | Bare signer her.
flan(stern): ...No. | ... Nei.
pip(shock): No? | Nei?
flan(grump): Don't want to. I only just woke up. I'm cross. | Vil ikke. Jeg våknet akkurat. Jeg er sur.
*cam off
*if !has:wob
*give wob
pip: There's a rule about that. 110: "A parcel may not be signed for by somebody who is cross. It isn't valid, and it isn't nice." | Det er en regel om det. 110: «En pakke kan ikke signeres for av noen som er sur. Det er ikke gyldig, og det er ikke hyggelig.»
granny(calm): Then we'll have to get it in a good mood, dearie. | Da må vi få den i godt humør, vennen.
grum(shock): You don't mean... | Du mener ikke ...
granny(sly): I mean out LOUD. | Jeg mener HØYT.

// ---------- the island ----------
@beach.flan.look !laughed
pip: It's as big as an island. That's because it is one. | Den er så stor som ei øy. Det er fordi den er det.
@beach.flan.look !laughed
pip: Two hills, a nose, a mouth with a gap in it, and a lower lip that you could moor a ferry to. | To hauger, ei nese, en munn med et hull i, og ei underleppe man kunne lagt til med ferje ved.
@beach.flan.look
pip: It's smiling. You can see it from the mainland. | Den smiler. Man ser det fra fastlandet.
@beach.feet.look
pip: I had put these on the map as "ten small islets". They're wiggling. | Jeg hadde ført disse opp på kartet som «ti små holmer». De vifter.
@beach.feet.use
pip: I tickle one of the islets. Ten seconds later, far away, somebody says "hee". It's a long way up. | Jeg kiler en av holmene. Ti sekunder senere, langt borte, sier noen «hi». Det er langt opp.
@beach.town.look
pip: The square, the pudding shop, the lot. Somebody's washing is still on the line. Somebody's ears are behind it. | Torget, puddingbutikken, alt sammen. Klesvasken til noen henger fortsatt på snora. Ørene til noen er bak den.

~beach.flan !met.flan
*set met.flan
flan(grump): I'm cross. | Jeg er sur.
pip: I heard. So did Denmark. | Jeg hørte det. Det gjorde Danmark også.
~beach.flan laughed !signed
flan(happy): I'm not cross any more. Where do I write? | Jeg er ikke sur lenger. Hvor skal jeg skrive?
~beach.flan
flan(grump): What? | Hva?
? laugh !laughed once: What do you usually laugh at? | Hva pleier du å le av?
flan(think): ...At school. Once. There was somebody VERY important. With a chain. And shiny on top. | ... På skolen. Én gang. Det var noen som var VELDIG viktig. Med kjede. Og blank på toppen.
flan(strain): And then they... No. I'm cross. | Og så ... Nei. Jeg er sur.
*set clue.who
? then clue.who !laughed once: What happened to the important one? | Hva skjedde med den viktige?
flan(think): They came walking. Like THIS. With their nose in the air. And there was a puddle. | De kom gående. SÅNN. Med nesa i været. Og så var det en dam.
pip: And then? | Og så?
flan(strain): I'm not allowed to say it. Then I'll have to stand in the corner again. | Jeg får ikke lov å si det. Da må jeg stå i kroken igjen.
*set clue.does
? hat clue.does !laughed once: Did the important one wear a hat? | Hadde den viktige hatt på seg?
flan(strain): No. A bird. It sat there the WHOLE LESSON. And nobody SAID anything. | Nei. En fugl. Den satt der HELE TIMEN. Og ingen SA noe.
flan(grump): Stop it. I'm CROSS. | Slutt. Jeg er SUR.
*set clue.wears
? try mayor.whole !laughed: Watch this! | Se på dette!
*show
*break
? try2 !mayor.whole !laughed: Watch this! | Se på dette!
pip(worry): No, wait. Not everybody's here. Where's the mayor? | Nei, vent. Ikke alle er her. Hvor er borgermesteren?
flan(grump): I'm waiting. And I'm good at it. | Jeg venter. Og det er jeg god til.
*set clue.missing
? sleep once: Did you sleep well? | Har du sovet godt?
flan(calm): Mm. I dreamt that I was a town. | Mm. Jeg drømte at jeg var en by.
pip: What was that like? | Hvordan var det?
flan(happy): Nice. There was always somebody home. | Fint. Det var alltid noen hjemme.
? sign laughed !signed: Here's the pen! | Her er pennen!
flan(think): I can't see it. | Jeg ser den ikke.
pip(worry): It's in my hand. | Den er i hånda mi.
flan(think): I can't see the hand, either. | Jeg ser ikke hånda heller.
pip(think): I need a bigger pen. A MUCH bigger pen. | Jeg trenger en større penn. En MYE større penn.
*set clue.bigpen
? bye end: Don't go anywhere. | Ikke gå noe sted.
flan(calm): I've never gone anywhere. That's the problem. | Jeg har aldri gått noe sted. Det er det som er problemet.
@beach.flan.parcel !signed
flan(think): It looks like a crumb. Is it a crumb? | Det ser ut som en smule. Er det en smule?
pip: It's a PARCEL. And nobody gets it without signing. | Det er en PAKKE. Og ingen får den uten å signere.
@beach.flan.pen !laughed
flan(grump): CROSS. | SUR.
@beach.flan.pen
*play beach.toosmall
@beach.toosmall
flan(think): That's a splinter. | Det er en flis.
pip(think): I need a bigger pen. MUCH bigger. With a good, long handle. | Jeg trenger en større penn. MYE større. Med et godt, langt skaft.
*set clue.bigpen
@beach.flan.spoon
flan(stern): I eat with my fingers. | Jeg spiser med fingrene.
@beach.flan.wob
flan(happy): Is that breakfast? | Er det frokost?
wob(shock): We have BEEN through this! | Vi har VÆRT gjennom dette!
@beach.flan.candle
flan(sad): Is it my birthday? | Har jeg bursdag?
pip: You've had 412 of them. | Du har hatt 412 av dem.
flan(shock): ...And nobody WOKE me? | ... Og ingen VEKTE meg?

// ---------- the mayor, under a boat ----------
@beach.boat.look !mayor.whole
pip: A rowing boat, lying upside down. It's shaking. And it's got two small, black shoes. | En robåt som ligger opp ned. Den skjelver. Og den har to små, svarte sko.
~beach.boat
mayor(worry): There's nobody here. | Det er ingen her.
? who once: Who's saying that? | Hvem er det som sier det?
mayor(important): The boat. | Båten.
pip: Good morning, boat. | God morgen, båt.
mayor(worry): Good morning. Go away. | God morgen. Gå vekk.
? need once: We need you out there! | Vi trenger deg der ute!
mayor(sad): I've CRACKED. Right across. In five places. A mayor has to be shiny! | Jeg har SPRUKKET. Tvers over. Fem steder. En borgermester skal være blank!
mayor(sad): Nobody laughs at a whole mayor. But at a cracked one... | Ingen ler av en hel borgermester. Men av en sprukket en ...
*set clue.crack
? glue clue.crack once: Can't it be glued? | Kan det ikke limes?
mayor(sad): With what? It would have to be sweet, sticky, golden brown, and WARM. | Med hva? Det måtte være søtt, klissete, gyllenbrunt og VARMT.
wob(think): ... | ...
wob(worry): Why has everybody gone quiet? | Hvorfor ble det så stille?
*set clue.caramel
? brave once: They won't laugh AT you. | De ler ikke AV deg.
mayor(worry): How do you know? | Hvordan vet du det?
pip: I've been laughed at since the quay. It's mostly been nice. | Jeg har blitt ledd av siden brygga. Det har mest vært hyggelig.
? bye end: Bye, boat. | Ha det, båt.
mayor(important): The boat thanks you for your visit. | Båten takker for besøket.
@beach.boat.spoon
mayor(shock): Is that a SPOON? I can HEAR that it's a spoon! | Er det en SKJE? Jeg HØRER at det er en skje!
@beach.boat.use
pip: I lift. The boat holds on. | Jeg løfter. Båten holder igjen.
@beach.boat.candle
mayor(shock): I'm a DESSERT! Keep away with that! | Jeg er en DESSERT! Hold deg unna med den!
@beach.boat.pen
pip: I could write "fragile" on the boat. | Jeg kunne skrevet «forsiktig» på båten.
mayor(sad): Yes, please. | Ja takk.
@beach.boat.parcel
mayor(sad): Is it for me? ...No. It never is. | Er det til meg? ... Nei. Det er det aldri.
@beach.boat.wob
*boatup
mayor(shock): Don't look! | Ikke se!
wob(worry): I've got caramel. I've still got some left that's warm. | Jeg har karamell. Jeg har fortsatt litt igjen som er varm.
mayor(sad): You stood under a lid for six years. Because I thought it was SAFEST. | Du sto under et lokk i seks år. Fordi jeg syntes det var TRYGGEST.
wob(calm): Yes. | Ja.
mayor(sad): It was mostly safest for me. I'm sorry. | Det var mest tryggest for meg. Unnskyld.
wob(happy): Stand still. This will tickle. | Stå stille. Dette kiler.
*mend
mayor(gasp): I'm whole. | Jeg er hel.
mayor(proud): I'm WHOLE! And a bit more caramel than before! | Jeg er HEL! Og litt mer karamell enn før!
wob(proud): I've never been USED for anything before. | Jeg har aldri blitt BRUKT til noe før.
*set mayor.whole

@beach.mayor.look
pip: Shiny as a new coin, with five thin lines of Wobbles on top. It suits him. | Blank som en ny mynt, med fem tynne striper av Vingle på toppen. Det kler ham.
~beach.mayor
mayor(proud): Good morning! Are we being seen? | God morgen! Blir vi sett?
? show !laughed once: Would you go on stage? | Vil du stå på scenen?
mayor(important): A mayor is always on stage. I walk in calmly, I look dignified, and I NEVER slip. | En borgermester står alltid på scenen. Jeg går rolig inn, ser verdig ut, og jeg sklir ALDRI.
pip: Never? | Aldri?
mayor(worry): I've never told anybody that I'm afraid of it. | Jeg har aldri fortalt noen at jeg er redd for det.
*set clue.slip
? after laughed once: You were laughed at. | Du ble ledd av.
mayor(happy): By an entire ISLAND! It's in the minutes! | Av ei hel ØY! Det står i protokollen!
? bye end: Chin up. | Hodet høyt.
mayor(proud): Always. It's what it's for. | Alltid. Det er det det er til.
@beach.mayor.spoon
mayor(calm): ...Just a small tap. I think I can take it now. | ... Bare et lite dunk. Jeg tror jeg tåler det nå.
*sfx tick
mayor(happy): Ooh. | Åå.

// ---------- the others ----------
@beach.granny.look
pip: Granny has sat down in the front row. She brought the row herself. | Bestemor har satt seg på første rad. Hun hadde med raden selv.
~beach.granny
granny(happy): I've got a good seat, dearie! Is it starting soon? | Jeg har god plass, vennen! Begynner det snart?
? how !laughed once: How do you make an island laugh? | Hvordan får man ei øy til å le?
granny(calm): Same as with everybody. Find out what it's been holding in the longest. ASK it. | Som med alle andre. Finn ut hva den har holdt inne lengst. SPØR den.
*set clue.ask
? mayor !mayor.whole once: Have you seen the mayor? | Har du sett borgermesteren?
granny(calm): He's being a boat, dearie. Don't tell him that we can see the shoes. | Han er en båt, vennen. Ikke si til ham at vi ser skoene.
*set clue.missing
? pen clue.bigpen !signed once: Where do I find a pen that's big enough? | Hvor finner jeg en penn som er stor nok?
granny(think): What's long, and straight, and hasn't been used for anything since '74? | Hva er langt og rett og har ikke blitt brukt til noe siden syttifire?
grum(stern): I can hear you, Mother. | Jeg hører deg, mor.
granny(sly): I meant the mast. | Jeg mente masta.
*set clue.mast
? bye end: Enjoy the show. | God fornøyelse.
granny(happy): I intend to. I have fifty years to catch up on. | Det har jeg tenkt. Jeg har femti år å ta igjen.
@beach.stan.look
pip: Stan flew a hundred metres and landed in exactly the same mood. | Stein fløy hundre meter og landet i nøyaktig samme humør.
~beach.stan
stan: ... | ...
pip: He's nervous. | Han er nervøs.
@beach.claw.look
pip: She's broadcasting live. To whom is unclear. | Hun sender direkte. Til hvem er uklart.
~beach.claw
claw(proud): We're live from the largest yawn in the history of weather! | Vi sender direkte fra det største gjespet i værets historie!
? sorry once: So it WAS a nose. | Så det VAR ei nese.
claw(important): I have always said so. Just not out loud. | Det har jeg alltid sagt. Bare ikke høyt.
? now once: What's the forecast now? | Hva sier varselet nå?
claw(happy): I don't KNOW! It could be ANYTHING! It's the best day of my life! | Jeg VET ikke! Det kan bli HVA SOM HELST! Det er den beste dagen i mitt liv!
? bye end: Over and out. | Over og ut.
claw(proud): Just over! | Bare over!
@beach.digby.look
pip: Digby and something that used to be his table. He's hugging it. | Digby og noe som pleide å være bordet hans. Han klemmer det.
~beach.digby
digby(proud): Look! My table came too! | Se! Bordet mitt ble med!
? teeth once: About the marble, Digby... | Om den marmoren, Digby ...
digby(stern): Don't say it. | Ikke si det.
pip: It was... | Det var ...
digby(stern): I have drunk coffee on it. Don't say it. | Jeg har drukket kaffe på det. Ikke si det.
? who once: Did you find out who was at the door? | Fant du ut hvem som var på døra?
digby(happy): Nobody! And then EVERYBODY came! | Ingen! Og så kom ALLE!
? bye end: Nice table. | Fint bord.
digby(proud): It was the best one in the row. | Det var det fineste i rekka.

@beach.gull.look
pip: Mine is sitting on top of the stage. She says it's hers. She says so to everybody. | Min sitter på toppen av scenen. Hun sier den er hennes. Hun sier det til alle.
~beach.gull
gull(proud): Mine. | Min.
? head !laughed once: Would you sit on somebody's head? | Kan du sitte på hodet til noen?
gull(think): ...Mine? | ... Min?
pip: While you're sitting there, yes. | Så lenge du sitter der, ja.
gull(happy): MINE. | MIN.
? all once: Is there anything that ISN'T yours? | Er det noe som IKKE er ditt?
gull(think): ... | ...
*wait 0.8
gull(think): ... | ...
pip: She's thinking about it. I didn't know there was room. | Hun tenker på det. Jeg visste ikke at det var plass.
? bye end: See you up there. | Ses der oppe.
gull: Mine. | Min.

@beach.chest.look
pip: "Dressing up. Only for funerals." A saucepan, a nightcap, and the largest underpants I've ever seen. | «Utkledning. Kun til begravelser.» En kjele, ei nattlue og den største underbuksa jeg har sett.
grum(whisper): Those are flags. | Det er flagg.
@beach.chest.take
pip: We'll do it on the stage. All of it. | Vi tar det på scenen. Alt sammen.
@beach.stage.look
pip: Two crates, a plank, and some bunting. I've seen worse. I've DELIVERED to worse. | To kasser, ei planke og litt vimpler. Jeg har sett verre. Jeg har LEVERT til verre.
@beach.stage.use mayor.whole !laughed
*show
@beach.stage.use !laughed
pip: We need everybody. And there's one mayor missing. | Vi trenger alle. Og det mangler én borgermester.
*set clue.missing
@beach.stage.use
pip: I take a bow. Stan doesn't clap. He's moved. | Jeg bukker. Stein klapper ikke. Han er rørt.

// ---------- the show ----------
@contest.flan.start
pip(proud): Ladies and gentlemen, puddings and rocks! For one day only! EVERYBODY! | Mine damer og herrer, puddinger og steiner! Bare i dag! ALLE!
flan(stone): ...I'm not going to laugh. | ... Jeg kommer ikke til å le.
@contest.flan.0
flan(stone): No. | Nei.
@contest.flan.0
flan(grump): I've slept through funnier things. I've slept through most things. | Jeg har sovet gjennom morsommere ting. Jeg har sovet gjennom det meste.
@contest.flan.0
flan(stone): Is it over? | Er det ferdig?
@contest.flan.1
flan(strain): ...One thing there was a bit funny. I'm not saying which. | ... Én ting der var litt morsom. Jeg sier ikke hvilken.
@contest.flan.1
flan(strain): Hm. A third. | Hm. En tredjedel.
@contest.flan.2
flan(strain): Mmpf. MMPF. No! Two things! That's not enough! | Mmpf. MMPF. Nei! To ting! Det er ikke nok!
claw(worry): We're registering 4.1 on the quay! | Vi måler 4,1 på brygga!
@contest.flan.2
flan(strain): Hnnngh. ALMOST. But I thought about fractions. | Hnnngh. NESTEN. Men jeg tenkte på brøk.
@contest.flan.lost
*clearstage
flan(stone): I'm still cross. | Jeg er fortsatt sur.
granny(calm): Interval, dearie! What does it remember? Ask it once more. | Pause, vennen! Hva er det den husker? Spør den en gang til.
@contest.flan.leave
*clearstage
pip: Interval! | Pause!
@contest.flan.won
flan(strain): ...It slipped. | ... Den skled.
flan(strain): With the bird... ON... | Med fuglen ... PÅ ...
*wait 0.8
flan(strain): Pff. | Pff.
*wait 0.7
flan(strain): Pffff... | Pffff ...
grum(shock): HOLD ON TO SOMETHING! | HOLD DERE FAST I NOE!
*islandlaugh
flan(laugh): HA HA HA HA HA HA! AGAIN! | HA HA HA HA HA HA! EN GANG TIL!
mayor(laugh): I SLIPPED! Did everybody see that I SLIPPED? | Jeg SKLED! Så alle at jeg SKLED?
gull(glad): MIIIINE! | MIIIIN!
granny(laugh): Hoo hoo! My stitches! | Ho ho! Maskene mine!
*clearstage
*set laughed
grum(think): Mother. If it's awake... Do I have to whisper any more? | Mor. Hvis den er våken ... Må jeg hviske lenger?
granny(happy): No, my boy. | Nei, gutten min.
grum(shock): HELLO. | HALLO.
*loud 0.6
grum(glad): SO THAT'S WHAT I SOUND LIKE. | DET ER SÅNN JEG HØRES UT.
flan(glad): You're FUNNY. All of you. I'll sign. Where? | Dere er MORSOMME. Alle sammen. Jeg signerer. Hvor?
*play beach.toosmall

// everybody can do everything (not equally well)
@show.mayor.bow
mayor(important): Most honoured island... | Høyst ærede øy ...
@show.mayor.dance
mayor(important): One, two, and DIGNITY, one, two... | En, to, og VERDIGHET, en, to ...
@show.mayor.slip
mayor(important): I never sl... | Jeg sklir aldr ...
@show.mayor.hush
mayor(stern): Shh! By order! | Hysj! Etter ordre!
@show.mayor.sneeze
mayor(worry): There went a bit of sugar. | Der gikk det en bit sukker.
@show.granny.bow
granny(strain): There. And now somebody has to help me up. | Sånn. Og nå må noen hjelpe meg opp.
@show.granny.dance
granny(happy): In '52 they called me The Whisk! | I femtito kalte de meg Vispen!
@show.granny.slip
granny(calm): I'll stay here a while, dearie. It's comfortable. | Jeg blir her litt, vennen. Det er behagelig.
@show.granny.hush
granny(stern): Shh. And wipe your feet. | Hysj. Og tørk av deg på beina.
@show.granny.sneeze
granny(calm): Bless me. I said it myself. I live alone. | Prosit. Jeg sa det selv. Jeg bor alene.
@show.grum.bow
grum(whisper): That's as far down as the uniform goes. | Det er så langt ned uniformen går.
@show.grum.dance
grum(whisper): Form 31, "Dancing". Approved. By me. Just now. | Skjema 31, «Dans». Godkjent. Av meg. Akkurat nå.
@show.grum.slip
grum(whisper): ...I fell QUIETLY. Did everybody notice? | ... Jeg falt STILLE. La alle merke til det?
@show.grum.hush
grum(stern): SHHHH. | HYSJJJJ.
pip: That isn't a number. That's his job. | Det er ikke et nummer. Det er jobben hans.
@show.grum.sneeze
grum(whisper): tsf. | tsf.
pip: That was the smallest sneeze I've ever seen. | Det var det minste nyset jeg har sett.
@show.claw.bow
claw(proud): Thank you! And now over to sport! | Takk! Og nå over til sporten!
@show.claw.dance
claw(happy): Sideways! And sideways! And back again sideways! | Sidelengs! Og sidelengs! Og tilbake igjen, sidelengs!
@show.claw.slip
claw(shock): Black ice! I should have WARNED about that! | Glatt føre! Det burde jeg ha VARSLET!
@show.claw.hush
claw(stern): Quiet in the studio! | Stille i studio!
@show.claw.sneeze
claw(proud): Wind out! From ME! | Vind ut! Fra MEG!
@show.digby.bow
digby(calm): Oh, look. There's floor here. | Nei, se. Det er gulv her.
@show.digby.dance
digby(happy): Is anybody else dancing? I can't see! | Er det noen andre som danser? Jeg ser ikke!
@show.digby.slip
digby(calm): I do that every morning. | Det gjør jeg hver morgen.
@show.digby.hush
digby(think): Shh... Did somebody knock? | Hysj ... Var det noen som banket?
@show.digby.sneeze
digby(shock): Who turned the light off? Oh. The helmet. | Hvem slo av lyset? Å. Hjelmen.
@show.stan.bow
stan: ... | ...
pip: That was deep. For Stan. | Det var dypt. Til Stein å være.
@show.stan.dance
stan: ... | ...
pip: He's doing it on the inside. | Han gjør det inni seg.
@show.stan.slip
stan: ... | ...
pip: He's lying down. He was already lying down. | Han ligger. Han lå fra før.
@show.stan.hush
stan: ... | ...
pip: Nobody does it better. | Ingen gjør det bedre.
@show.stan.sneeze
stan: ... | ...
pip: Wait for it. | Vent litt.
*wait 1.2
pip: No. False alarm. | Nei. Falsk alarm.

// ---------- a bigger pen ----------
@beach.ship.look
pip: "The Patience". He's built on it since '74. It has never been in the water, because it's "not quite finished". | «Tålmodigheten». Han har bygd på den siden syttifire. Den har aldri vært på vannet, for den er «ikke helt ferdig».
@beach.ship.look
pip: A very fine mast. Long. Straight. Round. Like an enormous... hm. | Ei veldig fin mast. Lang. Rett. Rund. Som en enorm ... hm.
*set clue.mast
@beach.ship.use
grum(stern): That's not a climbing frame. That's a LIFE'S WORK. | Det er ikke et klatrestativ. Det er et LIVSVERK.
@beach.ship.pen !laughed
pip: Writing on other people's ships is rule 12. Against. | Å skrive på andres skip er regel 12. Imot.
@beach.ship.pen !grum.mast
grum(stern): What are you doing to my mast? | Hva gjør du med masta mi?
pip(worry): I was just... measuring it. I should ask first. | Jeg bare ... målte den. Jeg bør spørre først.
*set clue.mast
@beach.ship.pen !signed
*bigpen
@beach.grum.look !laughed
pip: He sits completely still, in case somebody thinks he's enjoying himself. | Han sitter helt stille, i tilfelle noen tror at han koser seg.
@beach.grum.look
pip: He's trying out his voice. He's got as far as M. | Han prøver ut stemmen sin. Han har kommet til M.
~beach.grum !laughed
grum(whisper): The island is awake. There's no form for this. I've looked. | Øya er våken. Det finnes ikke noe skjema for dette. Jeg har lett.
? ship !laughed once: Is that your ship? | Er det skuta di?
grum(whisper): "The Patience". I've been building her since '74. She sails as soon as it's calm. | «Tålmodigheten». Jeg har bygd på henne siden syttifire. Hun seiler så snart det er stille.
pip: It HAS been calm. Since '74. | Det HAR vært stille. Siden syttifire.
grum(sad): ...Calmer. | ... Stillere.
? laugh !laughed once: Don't you want to hear it laugh? | Vil du ikke høre den le?
grum(whisper): I've kept people quiet for thirty years. I know everybody's laugh. I've heard the beginning of all of them. | Jeg har holdt folk stille i tretti år. Jeg kjenner latteren til alle sammen. Jeg har hørt begynnelsen på alle.
grum(think): ...Just never the end. | ... Bare aldri slutten.
? bye !laughed end: Carry on. | Fortsett.
grum(whisper): I AM carrying on. This is me carrying on. | Jeg FORTSETTER. Dette er meg som fortsetter.
~beach.grum
grum(glad): GOOD MORNING. | GOD MORGEN.
? mast clue.bigpen !grum.mast: Could I borrow your mast? | Kan jeg låne masta di?
grum(stern): THE MAST? SHE'S NEARLY FINISHED! I ONLY NEED... | MASTA? HUN ER NESTEN FERDIG! JEG MANGLER BARE ...
*talk beach.mast
? voice laughed once: How does it feel? | Hvordan føles det?
grum(happy): LOUD. | HØYT.
? bye2 laughed end: See you. | Ha det.
grum(happy): GOODBYE. GOODBYE! THERE'S AN ECHO! | HA DET. HA DET! DET ER EKKO!
~beach.mast
grum(think): WHAT FOR? | TIL HVA?
? steal once: I'm going to scribble with it. | Jeg skal skrible med den.
grum(shock): SCRIBBLE? | SKRIBLE?
? help once: It's for the island. | Det er til øya.
grum(stern): THE ISLAND HAS PLENTY OF TREES. | ØYA HAR NOK AV TRÆR.
? form: There's a form that's missing a signature. | Det er et skjema som mangler en underskrift.
grum(shock): ...MISSING? | ... MANGLER?
pip(sly): The biggest form in the history of the Sea Post. Four hundred and twelve years overdue. | Det største skjemaet i Sjøpostens historie. Fire hundre og tolv år på overtid.
grum(shock): AN UNSIGNED FORM. FOR FOUR HUNDRED YEARS. IN MY HARBOUR. | ET USIGNERT SKJEMA. I FIRE HUNDRE ÅR. I MIN HAVN.
grum(stern): TAKE THE MAST. | TA MASTA.
*set grum.mast
*break
? bye end: Forget it. | Glem det.
@beach.grum.pen laughed !grum.mast
*talk beach.mast
@beach.grum.parcel
grum(calm): I've thought about it, and I don't think it's a fish. | Jeg har tenkt på det, og jeg tror ikke det er en fisk.

@beach.sign1
pip(proud): Nib at the bottom, mast at the top, and a postal knot in the middle. | Pennespiss nederst, mast øverst, og en postknute på midten.
pip(proud): HERE! Sign on the sail! | HER! Signer på seilet!
flan(think): Whole name? | Hele navnet?
pip: What's your whole name? | Hva er hele navnet ditt?
flan(calm): ...What Mum calls me. | ... Det mamma kaller meg.
*signit
pip(gasp): That's a signature. | Det er en underskrift.
grum(sad): It's the most beautiful one I've ever seen. It goes outside the LINES. | Det er den vakreste jeg har sett. Den går utenfor LINJENE.
*set signed
pip(important): One parcel. From the Sea Post. With apologies. | Én pakke. Fra Sjøposten. Med unnskyldning.
flan(happy): You open it. My fingers are too big. | Du må åpne. Fingrene mine er for store.
*openit
pip: One cheese sandwich. Cut into triangles. No crusts. | Én brødskive med ost. Delt i trekanter. Uten skorpe.
wob(whisper): It wasn't a fish. | Det var ikke en fisk.
granny(calm): It wasn't a hat, either. | Det var ikke en hatt heller.
pip: And a note. | Og en lapp.
flan(calm): What does it say? | Hva står det?
mum(calm): "Have a nice day at school, Puddikins." | «Ha en fin dag på skolen, Puddingen min.»
mum(calm): "P.S. Don't lie down on the way." | «P.S. Ikke legg deg nedpå på veien.»
*wait 1.4
flan(sad): ...It's very small. | ... Den er veldig liten.
pip: You've grown. | Du har vokst.
flan(gasp): Have I? | Har jeg?
pip: Quite a lot. People live on you. | Ganske mye. Det bor folk på deg.
*eatit
flan(happy): ...She remembered to cut the crusts off. | ... Hun husket å ta av skorpa.
*wait 1
flan(shock): What time is it? | Hva er klokka?
pip: Five past eight. | Fem over åtte.
flan(happy): Oh! Then I'm only five minutes late! | Å! Da er jeg bare fem minutter for sen!
*wait 0.8
pip: And 412 years. | Og 412 år.
flan(think): ...Do you think they'll notice? | ... Tror du de merker det?
granny(happy): Say that you overslept, dearie. It usually works. | Si at du forsov deg, vennen. Det pleier å gå bra.
flan(worry): But you live on my head. | Men dere bor på hodet mitt.
mayor(worry): We could stay here. On the sandbank. It's... flat. | Vi kunne bli her. På sandbanken. Den er ... flat.
*wait 0.7
mayor(proud): No. I have always said that this town ought to MOVE FORWARD. | Nei. Jeg har alltid sagt at denne byen må KOMME SEG VIDERE.
crowd(glad): TO SCHOOL! | TIL SKOLEN!
*standup
*play school.morning

// ---------- school ----------
@school.morning
*room class start
*cam 0 1
*wait 0.8
teacher(stern): ...and ONE of you is late. | ... og ÉN av dere er for sen.
flan(worry): I overslept. | Jeg forsov meg.
teacher(stern): How long? | Hvor lenge?
flan(worry): ...Five minutes. | ... Fem minutter.
*wait 0.9
teacher(think): Hm. Have you brought a packed lunch? | Hm. Har du med matpakke?
flan(proud): I've EATEN it. | Jeg har SPIST den.
teacher(stern): And what is that on your head? | Og hva er det du har på hodet?
*wait 0.8
flan(proud): That's my town. They're REALLY funny. | Det er byen min. De er KJEMPEMORSOMME.
*mood flan proud
crowd(gasp): Oooooh! | Åååååå!
*room school start
*cam 0 1
*wait 0.6
mayor(important): Good morning, children! I am the MAYOR! | God morgen, barn! Jeg er BORGERMESTEREN!
*slipagain
crowd(laugh): HA HA HA HA! | HA HA HA HA!
teacher(strain): ...Pff. | ... Pff.
teacher(stern): Sit down. Page one. | Sett deg. Side én.
*cam -2.6 1.5
pip(happy): Delivered. | Levert.
grum(happy): I HAVE A FORM FOR YOU. | JEG HAR ET SKJEMA TIL DEG.
pip: "Trial period: passed." ...It says that I'm too loud. | «Prøvetid: bestått.» ... Det står at jeg er for høylytt.
grum(happy): THAT'S UNDER "STRENGTHS". | DET STÅR UNDER «STERKE SIDER».
*gullin
gull(calm): ... | ...
pip: She's got a parcel. | Hun har en pakke.
gull(think): ... | ...
gull(happy): Yours. | Din.
*wait 1.2
pip(gasp): She said YOURS. | Hun sa DIN.
wob(shock): She's got TWO words! | Hun har TO ord!
pip: "To: the Moon. Signature required." | «Til: Månen. Må signeres for.»
*wait 0.6
pip: Well. How hard can it be? You can see it from here. | Ja, ja. Hvor vanskelig kan det være? Man ser den jo herfra.
*moonlook
*finish

= rule.mend.1 | Rule 111: A cracked item should be mended before it is displayed. | Regel 111: En sprukket gjenstand skal repareres før den stilles ut.
= rule.mend.2 | Rule 111b: Warm caramel is glue. Who do we know with caramel? The boat is waiting. | Regel 111b: Varm karamell er lim. Hvem kjenner vi med karamell? Båten venter.
= rule.laugh.1 | Rule 112: The customer knows best what's funny. Ask. Then ask again. | Regel 112: Kunden vet best hva som er morsomt. Spør. Og spør en gang til.
= rule.laugh.2 | Rule 112b: Somebody important with a chain. A puddle. A bird on top. Put it on stage. | Regel 112b: En viktig en med kjede. En dam. En fugl på toppen. Sett det på scenen.
= rule.laugh.3 | Rule 112c: The mayor slips, with a seagull on. | Regel 112c: Borgermesteren sklir, med ei måke på.
= rule.mast.1 | Rule 113: Big customer, big pen. Look for something long and straight that isn't in use. | Regel 113: Stor kunde, stor penn. Se etter noe langt og rett som ikke er i bruk.
= rule.mast.2 | Rule 113b: Ask Grumbleton for the mast. Mention a form. | Regel 113b: Spør Grumbleton om masta. Nevn et skjema.
= rule.sign.1 | Rule 114: A pen plus a mast is a bigger pen. | Regel 114: En penn pluss ei mast er en større penn.
`);
