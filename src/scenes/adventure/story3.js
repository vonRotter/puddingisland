import { story } from './script.js';

// Chapter 3: Downstairs. The Straight Face Club, and behind the round door, the Ear.
story(`
= club.ladder | ladder up to the shop | stige opp til butikken
= club.stan | Stan | Stein
= club.granny | champion | mester
= club.mayor | member with a bag on | medlem med pose på
= club.gull | member with socks on | medlem med sokker på
= club.board | scoreboard | poengtavle
= club.candle | candle | stearinlys
= club.box | lost property | glemte ting
= club.cup | golden potato | gullpotet
= club.sacks | potatoes | poteter
= club.portraits | champions | mestere
= club.earDoor | round door | rund dør
= ear.back | door to the club | dør til klubben
= ear.echo | the Echo | Ekkoet
= ear.wax | golden wall | gyllen vegg
= ear.wax2 | soft golden wall | myk gyllen vegg
= ear.hairs | tall reeds | høye siv
= ear.drum | curtain of skin | forheng av skinn
= ear.puddle | puddle | dam
= ear.scratch | scratches in the wall | riper i veggen
= ear.hum | ceiling | tak
= item.chalk | chalk | kritt
= item.candle | candle | stearinlys
= item.wax | lump of wax | voksklump
= sign.club | STRAIGHT FACE CLUB | ALVORSKLUBBEN
= sign.rules1 | 1. The first to smile has lost. | 1. Den som smiler først, har tapt.
= sign.rules2 | 2. This is not fun. | 2. Dette er ikke gøy.
= sign.score1 | GRANNY 50 | BESTEMOR 50
= sign.score2 | STAN 31 | STEIN 31
= sign.score3 | the rest 0 | resten 0
= sign.ear1 | NO | NEI
= sign.ear2 | (that door) | (den døra)
= sign.lost | LOST PROPERTY | GLEMTE TING
= ear.five | ...five more minutes... | ... fem minutter til ...

@chapter3
*bagon
*cam 2.2 1.25
granny(stone): The Straight Face Club is now in session. All members are secret. Nobody knows who anybody is. | Alvorsklubben er satt. Alle medlemmer er hemmelige. Ingen vet hvem noen er.
mayor(important): Hear, hear! Says I, a completely ordinary person without a chain of office. | Hørt, hørt! Sier jeg, en helt vanlig person uten ordførerkjede.
gull(stone): Mine. | Min.
pip(whisper): I recognise everybody. | Jeg kjenner igjen alle sammen.
granny(stone): No, dearie. You don't. | Nei, vennen. Det gjør du ikke.
*cam off
*bagoff
pip: That's the door I need. The round one, which says NO. | Der er døra jeg må inn. Den runde, som det står NEI på.
granny(stone): Nobody goes through that door without beating the champion. And nobody meets the champion without beating number two. | Ingen går gjennom den døra uten å slå mesteren. Og ingen møter mesteren uten å slå nummer to.
pip: And who's number two? | Og hvem er nummer to?
*cam 0.4 1.6
*wait 1
pip: ...That's a rock. | ... Det er en stein.
granny(stone): That's Stan. Thirty-one years without a twitch. | Det er Stein. Trettién år uten en trekning.
*cam off

@club.ladder.look
pip: The ladder up to the pudding shop. It smells of potato and mystery. Mostly potato. | Stigen opp til puddingbutikken. Den lukter potet og mystikk. Mest potet.
@club.ladder.go
granny(stone): In the middle of a meeting, dearie? | Midt i møtet, vennen?
pip: No, no. I was only checking that it's still up. | Nei da. Jeg bare sjekket at den fortsatt går opp.
@club.sacks.look
pip: So there ARE potatoes here. They're the audience. | Så det ER poteter her. De er publikum.
@club.sacks.use
pip: I find a seat next to a potato. It's been following since the quarter-finals. | Jeg setter meg ved siden av en potet. Den har fulgt med siden kvartfinalen.
@club.portraits.look
pip: Fifty years of champions. Granny. Granny. Granny. Granny with a new bun. Granny. | Femti år med mestere. Bestemor. Bestemor. Bestemor. Bestemor med ny knute. Bestemor.
pip(think): And all the way to the left, a girl with plaits, who's laughing so hard that the picture is blurred. | Og helt til venstre ei jente med fletter, som ler så hardt at bildet er uskarpt.
*set clue.girl
@club.cup.look
pip: The cup is a golden potato. They keep it in a potato sack, among potatoes, so nobody will steal it. Nobody has found it since Christmas. | Pokalen er en gullpotet. De har den i en potetsekk, blant poteter, så ingen skal stjele den. Ingen har funnet den siden jul.
@club.cup.take
pip: I'll win it, or I'll leave it. Or I'll find out which one it is, first. | Jeg vinner den, eller så lar jeg den ligge. Eller så finner jeg ut hvilken det er først.

@club.board.look
pip: Granny 50. Stan 31. The rest 0. I am now one of the rest. | Bestemor 50. Stein 31. Resten 0. Jeg er nå en av resten.
narr: (1. THE FIRST TO SMILE HAS LOST. 2. THIS IS NOT FUN.) | (1. DEN SOM SMILER FØRST, HAR TAPT. 2. DETTE ER IKKE GØY.)
*set read.rules
@club.board.take !has:chalk !stan.out
pip: There's some chalk here. Nobody can tell me off. They'd have to change their faces. | Her ligger det kritt. Ingen kan kjefte på meg. Da måtte de endret fjes.
*takechalk
*give chalk
@club.board.take
pip: The rest of the board is screwed on. Somebody has tried to change the score. In wool. | Resten av tavla er skrudd fast. Noen har prøvd å endre stillingen. Med ull.
@club.board.chalk
pip: I could write "Pip 1000". But then I would have to live up to it. | Jeg kunne skrevet «Pip 1000». Men da måtte jeg leve opp til det.
@item.chalk.look
pip: Chalk. White, dry, and ready to give somebody an opinion. | Kritt. Hvitt, tørt og klart til å gi noen en mening.
@item.candle.look
pip: A candle. It smells of honey. It's the first thing down here that is warm. | Et stearinlys. Det lukter honning. Det er det første her nede som er varmt.
@item.wax.look
pip: A lump of soft, golden wax. From an ear the size of a church. I'll wash my hands later. Twice. | En klump med myk, gyllen voks. Fra et øre på størrelse med en kirke. Jeg vasker hendene etterpå. To ganger.
@item.candle+wob !ch4
wob(happy): Ooh. That's lovely on the caramel. Hey. HEY. Not so close! | Åh. Det er deilig på karamellen. Hei. HEI. Ikke så nær!
@item.candle+parcel
pip(stern): Rule 2: Do not set fire to the post. Somebody must have tried, since it's number two. | Regel 2: Ikke sett fyr på posten. Noen må ha prøvd, siden den er nummer to.
@item.wax+wob
wob(stern): I've got my own glaze, thank you very much. | Jeg har min egen glasur, takk som spør.

@club.candle.look
pip: The only light in the club. And Granny's knitting light. And the only warm thing in the whole cellar. | Det eneste lyset i klubben. Og strikkelyset til Bestemor. Og det eneste varme i hele kjelleren.
@club.candle.take !granny.beaten
granny(stone): That one stays, dearie. I'm in the middle of a heel. | Det lyset blir der, vennen. Jeg er midt i en hæl.
@club.candle.take
granny(happy): Take it. I've got light enough now. | Ta det. Jeg har lys nok nå.
*takecandle
*give candle
@club.box.look
pip: Lost property: four umbrellas, a moustache, and somebody's good mood, in a jar. | Glemte ting: fire paraplyer, en bart, og noens gode humør, i et glass.
@club.box.take !acts.sock
*set acts.sock
pip(happy): And a sock! It fits my head! | Og en sokk! Den passer på hodet mitt!
*learn hat sock
granny(strain): ...Not on your HEAD, dearie. | ... Ikke på HODET, vennen.
*set clue.sock
@club.box.take
pip: I've already got the best thing in the box. Except for the mood, and that isn't mine. | Jeg har alt det beste i kassa. Bortsett fra humøret, og det er ikke mitt.
@club.box.use
*play club.box.look

@club.earDoor.look
pip: A round door. It says NO. Under it, in brackets: "(that door)". Somebody has wanted to be very precise. | En rund dør. Det står NEI. Under, i parentes: «(den døra)». Noen har villet være veldig nøyaktig.
pip: If I hold my hand on it, it goes in. And out. | Hvis jeg holder hånda på den, går den inn. Og ut.
@club.earDoor.go !granny.beaten
granny(stone): First number two. Then number one. Then doors. | Først nummer to. Så nummer én. Så dører.
@club.earDoor.go
*room ear start
@club.earDoor.spoon
pip: I knock with the spoon. On the other side, somebody knocks back. But prettier. | Jeg banker med sleiva. På den andre siden banker noen tilbake. Men finere.

// ---------- members ----------
@club.mayor.look
pip(important): A bag with a custard under it. He's practising a speech for somebody who doesn't know who he is. | En pose med en krem under. Han øver på en tale til noen som ikke vet hvem han er.
*learn face important
@club.gull.look
pip: She has a bag on her head, and socks on everything else. | Hun har pose på hodet og sokker på alt det andre.
~club.mayor
mayor(important): We don't know each other. | Vi kjenner ikke hverandre.
? who once: Hello, Mayor. | Hei, borgermester.
mayor(shock): Who? Where? I've never seen him! | Hvem? Hvor? Jeg har aldri sett ham!
mayor(worry): How did you know? | Hvordan visste du det?
pip: You have a chain on. And a dish. And you said "I hereby" when you sneezed. | Du har kjede på. Og skål. Og du sa «Jeg erklærer» da du nøs.
? why once: Why do you come here? | Hvorfor kommer du hit?
mayor(sad): I'm not allowed to laugh anywhere. Here at least I'm not allowed to TOGETHER with somebody. | Jeg får ikke le noe sted. Her får jeg i hvert fall ikke lov SAMMEN med noen.
? door once: What's behind the round door? | Hva er bak den runde døra?
mayor(worry): I was told once. In my ear. By the mayor before me. | Jeg fikk vite det en gang. I øret. Av borgermesteren før meg.
mayor(worry): I said "Pardon?", and then he had retired. | Jeg sa «Hæ?», og så var han pensjonert.
? granny once: How do you beat the champion? | Hvordan slår man mesteren?
mayor(whisper): Nobody has. But she goes out when I make speeches. I suppose she's moved. | Ingen har klart det. Men hun går ut når jeg holder taler. Hun blir vel rørt.
*set clue.important
? bye end: Carry on. | Bare fortsett.
mayor(important): I hereby do. I mean: yes. | Det erklærer jeg. Jeg mener: ja.
~club.gull
gull(stone): Mine. | Min.
? bag: Nice bag. | Fin pose.
gull(proud): Mine. | Min.
? secret: So nobody knows who you are? | Så ingen vet hvem du er?
gull(whisper): ...Yours. | ... Din.
pip(shock): She's undercover. She's REALLY undercover. | Hun er i dekning. Hun er VIRKELIG i dekning.
? bye end: See you. | Ha det.
gull: Mine. | Min.
@club.mayor.pen
*noise rasp
*learn noise rasp
mayor(shock): AGAIN? | IGJEN?
granny(strain): ...Mmpf. | ... Mmpf.
granny(stone): I had something in my throat. | Jeg hadde noe i halsen.
*set clue.rasp
@club.gull.pen
*play club.mayor.pen
@club.stan.pen
*noise rasp
*learn noise rasp
pip: He didn't even blink. He doesn't have anything to blink with. | Han blunket ikke engang. Han har ikke noe å blunke med.
granny(strain): ...Mmpf. | ... Mmpf.
*set clue.rasp
@club.granny.pen
*noise rasp
*learn noise rasp
granny(strain): Put. That. Pen. Down. | Legg. Ned. Den. Pennen.
*set clue.rasp

// ---------- Stan ----------
@club.stan.look !stan.out
pip: Stan. Grey, square, and with moss on top. He's wearing a bow tie. Somebody takes this seriously. | Stein. Grå, firkantet og med mose på toppen. Han har på seg sløyfe. Noen tar dette alvorlig.
@club.stan.look !stan.out
pip: No eyes. No mouth. How do they know that he hasn't smiled? | Ingen øyne. Ingen munn. Hvordan vet de at han ikke har smilt?
*set clue.face
@club.stan.look
pip: He's still smiling. It suits him. You'd think he'd been waiting for it. | Han smiler ennå. Det kler ham. Man skulle tro han hadde ventet på det.
~club.stan !stan.out
pip: I'm Pip. I'm number... I don't have a number. | Jeg er Pip. Jeg er nummer ... jeg har ikke noe nummer.
stan: ... | ...
~club.stan
stan: :) | :)
? stare !stan.out: (Stare at Stan.) | (Stirre på Stein.)
*wait 1.4
stan: ... | ...
*wait 1.2
pip(strain): ... | ...
*wait 0.8
pip(laugh): PFFFT! How does he DO it? | PFFFT! Hvordan GJØR han det?
granny(stone): Thirty-two. | Trettito.
? joke !stan.out once: What did the rock say to the other rock? | Hva sa den ene steinen til den andre steinen?
stan: ... | ...
pip: Oh. He's heard it. | Å. Han har hørt den.
? lick !stan.out once: (The Long Lick, straight at him.) | (Det lange slikket, rett mot ham.)
stan: ... | ...
pip(gasp): Now I've got moss on my tongue. | Nå har jeg mose på tunga.
? cheat !stan.out once: Is it allowed to be a rock? | Er det lov å være en stein?
granny(stone): There's nothing in the rules against it. He's followed them to the letter. Both of them. | Det står ikke noe om det i reglene. Han har fulgt dem til punkt og prikke. Begge to.
*set clue.face
? proud stan.out once: Congratulations on the smile. | Gratulerer med smilet.
stan: :) | :)
pip: He's so touched that he doesn't say anything. | Han er så rørt at han ikke sier noe.
? bye end: Keep it up. | Stå på.
stan: ... | ...
@club.stan.spoon
pip: I tickle him with the spoon. Somewhere inside there, I think he's suffering. | Jeg kiler ham med sleiva. Et sted der inne tror jeg han lider.
@club.stan.parcel
stan: ... | ...
pip: "Something heavy," he says. He's probably hoping for family. | «Noe tungt», sier han. Han håper vel på familie.
*theory stan
@club.stan.wob
wob(shock): Rocky?! | Rolf?!
wob(sad): No. Sorry. You all look alike. I mean, YOU look alike. | Nei. Unnskyld. Dere er så like. Jeg mener, DU er så lik.
@club.stan.wax
pip: I could give him a nose. But then he'd catch a cold down here. | Jeg kunne gitt ham en nese. Men da ville han blitt forkjølet her nede.
@club.stan.chalk !stan.out
pip(sly): It isn't fair to say that somebody keeps a straight face, when they haven't got one. Let me help. | Det er ikke rettferdig å si at noen holder maska, når de ikke har noen. La meg hjelpe.
*drawface
pip: Two eyes. And then a mouth, completely straight... | To øyne. Og så en munn, helt rett ...
*loud 0.7
*wait 0.6
*cam 0.5 1.2
pip(gasp): Oh. The floor moved. | Oi. Gulvet rørte seg.
stan: :) | :)
mayor(shock): He's SMILING! | Han SMILER!
granny(stone): Rule 1. The first to smile has lost. Thirty-one years, Stan. And then a postal worker. | Regel 1. Den som smiler først, har tapt. Trettién år, Stein. Og så en postansatt.
*set stan.out
*drop chalk
*hop mayor
mayor(glad): Nobody has ever won here before! Is there something we're supposed to do? | Ingen har noen gang vunnet her før! Er det noe vi skal gjøre?
granny(stern): No. | Nei.

// ---------- the champion ----------
@club.granny.look !granny.beaten
pip: The champion. Without the bag, because "everybody knows who the champion is". Her face is completely still. Even the glasses are trying. | Mesteren. Uten pose, fordi «alle vet hvem mesteren er». Ansiktet er helt stille. Selv brillene anstrenger seg.
*learn face stone
@club.granny.look
pip: She's drying her glasses. It's the happiest I've seen anybody dry anything. | Hun tørker brillene. Jeg har aldri sett noen tørke noe så glad.
~club.granny !stan.out
granny(stone): Number two first, dearie. | Nummer to først, vennen.
~club.granny !granny.beaten
granny(stone): So. It's you and me. | Så. Da er det deg og meg.
~club.granny
granny(happy): Well, dearie? Are you off through that door? | Nå, vennen? Skal du inn den døra?
? duel stan.out !granny.beaten quiet: I challenge the champion. | Jeg utfordrer mesteren.
*grannyduel
*break
? how once: How does it work? | Hvordan gjør man det?
granny(stone): A face, a noise, and something on your head. Every face has three strings. You have to pull all three at once. | Et fjes, en lyd og noe på hodet. Hvert ansikt har tre strenger. Du må dra i alle tre på en gang.
granny(stone): You find out which ones by looking at what makes people go out for some air. | Man finner ut hvilke ved å se på hva som får folk til å gå ut og trekke luft.
? often once: When did you last laugh? | Når lo du sist?
granny(stone): Fifty years in March. I had plaits. | Femti år i mars. Jeg hadde fletter.
pip: What was so funny? | Hva var så morsomt?
granny(strain): A mayor with a... No. I can't think about it. My plaits are laughing. | En borgermester med en ... Nei. Jeg kan ikke tenke på det. Flettene ler.
*set clue.important
? grum once: Does your grandson know about the club? | Vet barnebarnet ditt om klubben?
granny(stone): He's the one who fines us for noise. We pay in mittens. | Det er han som bøtelegger oss for støy. Vi betaler i votter.
? what granny.beaten once: What happened when you laughed fifty years ago? | Hva skjedde da du lo for femti år siden?
granny(calm): I laughed for a whole afternoon. And it got WARM, dearie. Right up through the cobbles. The custard boiled by itself. | Jeg lo en hel ettermiddag. Og det ble VARMT, vennen. Rett opp gjennom brosteinen. Kremen kokte av seg selv.
granny(worry): And then the whole island sat up. | Og så satte hele øya seg opp.
pip(shock): Sat UP? | Satte seg OPP?
granny(sad): Only a little. And lay down again. But half the square was in the sea by then, and my mother's best trousers. | Bare litt. Og la seg igjen. Men da lå halve torget i sjøen, og de beste buksene til mor.
granny(sad): After that, we got the Quiet Rules. And it's never been properly warm since. | Etter det fikk vi stillhetsreglene. Og det har aldri blitt ordentlig varmt siden.
pip(think): So something is... down there. Asleep. | Så det er noe ... der nede. Som sover.
granny(whisper): We don't say it out loud, dearie. We have a club instead. | Vi sier det ikke høyt, vennen. Vi har en klubb i stedet.
*collect odd warm
? echo granny.beaten once: What's behind the door? | Hva er bak døra?
granny(calm): An echo, dearie. The worst-mannered one I know. It's been alone so long that it's started to improve on people. | Et ekko, vennen. Det uhøfligste jeg vet om. Det har vært alene så lenge at det har begynt å forbedre folk.
granny(calm): I said "good evening" to it once. It said "You can do better than that." | Jeg sa «god kveld» til det en gang. Det sa «Du kan bedre enn det der».
? bye end: I need to think. | Jeg må tenke litt.
granny(calm): Do that, dearie. With a straight face. | Gjør det, vennen. Med alvorlig fjes.
@club.granny.wob
granny(stone): No food in the clubroom. | Ikke mat i klubblokalet.
wob(shock): I'm a GUEST! | Jeg er GJEST!

@contest.granny.start
granny(stone): Fifty years, dearie. I've kept a straight face through four weddings, a flood, and the mayor's poems. | Femti år, vennen. Jeg har holdt maska gjennom fire bryllup, en flom og diktene til borgermesteren.
@contest.granny.0
granny(stone): I've seen funnier rye bread. | Jeg har sett morsommere rugbrød.
@contest.granny.0
granny(stone): No, dearie. But it's nice that you came. | Nei, vennen. Men det var koselig at du kom.
@contest.granny.1
granny(strain): Hm. One corner of my mouth went. ONE. I have two. | Hm. Den ene munnviken gikk. ÉN. Jeg har to.
@contest.granny.1
granny(strain): Something there itched. I won't say what. | Noe der klødde. Jeg sier ikke hva.
@contest.granny.2
granny(strain): Mmmpf. Needles. Think about needles. Counting rows. Two strings, dearie... mmpf... | Mmmpf. Pinner. Tenk på pinner. Telle masker. To strenger, vennen ... mmpf ...
@contest.granny.lost
granny(stone): There it came. Fifty-one. Have a glass of water, dearie. | Der kom den. Femtién. Ta et glass vann, vennen.
@contest.granny.leave
granny(stone): Sensible. Go and look for strings. | Fornuftig. Gå og let etter strenger.
@contest.granny.won
granny(strain): An important... with a sock... and that NOISE... | En viktig ... med en sokk ... og den LYDEN ...
granny(strain): Mmmmmmpf... | Mmmmmmpf ...
*cam 0.9 1.25
*grannylaugh
granny(laugh): HAAAA HA HA HA HA! | HAAAA HA HA HA HA!
mayor(shock): She's LAUGHING! Is that allowed? Who do we ASK? | Hun LER! Er det lov? Hvem SPØR vi?
mayor(strain): It's just that it's... pff... catching... | Det er bare det at det er ... pff ... smittsomt ...
*warm
pip(gasp): The floor is getting warm. | Gulvet blir varmt.
narr: (Fifty years of laughter is a lot to have had standing in the cellar. It took a while.) | (Femti år med latter er mye å ha hatt stående i kjelleren. Det tok litt tid.)
*wait 1
*cam off
granny(glad): Ohh. Oh dear, dearie. That did my knees good. | Åååh. Å, vennen. Det gjorde godt for knærne.
granny(happy): You've won. The door is yours. Take the candle. I don't need it. | Du har vunnet. Døra er din. Ta lyset. Jeg trenger det ikke.
*set granny.beaten

// ---------- the Ear ----------
@ear.back.look
pip: The door back to the club. From here it says YES. | Døra tilbake til klubben. Herfra står det JA på den.
@ear.back.go
*room club ear
@ear.hairs.look
pip: Tall reeds, in a cave without any water. Soft. They all lean the same way when it breathes. | Høye siv, i en hule uten vann. Myke. Alle lener seg samme vei når det puster.
pip(think): When WHAT breathes? | Når HVA puster?
*collect odd hairs
@ear.hairs.use
pip: I stroke them a little. Far down, somebody goes "hihi". | Jeg stryker litt på dem. Langt der nede sier noen «hihi».
*loud 0.5
pip(whisper): ...I won't do that again. Yet. | ... Det gjør jeg ikke igjen. Ennå.
@ear.hairs.candle
pip(shock): No! You don't put fire to hair! I mean reeds! Why did I say hair? | Nei! Man holder ikke ild mot hår! Jeg mener siv! Hvorfor sa jeg hår?
@ear.puddle.look
pip: A puddle. Yesterday's bath water, or last century's. | En dam. Badevann fra i går, eller fra forrige århundre.
@ear.scratch.look
pip: Somebody has counted days on the wall. 412 bundles. And then: "Do I knock? No. Let the child sleep. – The Sea Post, 1st attempt." | Noen har telt dager på veggen. 412 bunter. Og så: «Skal jeg banke? Nei. La barnet sove. – Sjøposten, 1. forsøk.»
pip(shock): We've been here BEFORE? And what child? | Har vi vært her FØR? Og hvilket barn?
*set clue.child
*collect odd scratch
@ear.hum.look
pip: Pink, and it goes round and round, like a snail shell. It carries every sound inwards. Even this one. Even THIS one. | Rosa, og det går rundt og rundt, som et sneglehus. Det bærer alle lyder innover. Denne også. DENNE også.
@ear.drum.look
pip: A curtain of skin, tight as a drum. And behind it, something enormous, breathing. In. Out. | Et forheng av skinn, stramt som en tromme. Og bak det noe enormt som puster. Inn. Ut.
@ear.drum.use
pip: I don't dare to drum on it. Somebody has to say something nice first. Somebody with a good voice. | Jeg tør ikke tromme på det. Noen må si noe hyggelig først. Noen med god stemme.
@ear.drum.spoon
pip: It would be a wonderful drum. That's exactly what worries me. | Det ville vært en fantastisk tromme. Det er akkurat det som bekymrer meg.
@ear.drum.parcel
pip: It won't go through. It needs somebody who can come OUT and sign. | Den går ikke gjennom. Jeg trenger noen som kan komme UT og signere.

@ear.wax.look
pip: A golden wall, right across the passage. It smells of honey and bedtime. | En gyllen vegg, rett over gangen. Den lukter honning og leggetid.
pip: There's somebody muttering behind it. Very well formulated. | Det er noen som mumler bak den. Veldig velformulert.
@ear.wax.use
pip: Hard as a candle. And when I say "candle"... | Hard som et stearinlys. Og når jeg sier «stearinlys» ...
@ear.wax.spoon
pip: Tock. The spoon gives up. The wall is cold. | Tokk. Sleiva gir opp. Veggen er kald.
@ear.wax.candle
*melt
pip(happy): It's going soft! Like butter. Like butter in somebody's ear. | Den blir myk! Som smør. Som smør i øret på noen.
pip(shock): ...Like butter in somebody's EAR. | ... Som smør i ØRET på noen.
*set wax.soft
@ear.wax2.look
pip: Soft as butter. Now I only need something to dig with. | Myk som smør. Nå mangler jeg bare noe å grave med.
@ear.wax2.use
pip: With my hands? I have to eat with those. | Med hendene? Dem skal jeg spise med.
@ear.wax2.candle
pip: It's soft enough. Any more, and I'll have to swim. | Den er myk nok. Mer nå, så må jeg svømme.
@ear.wax2.spoon
pip(proud): Letter opener. Coin fisher. And now: ear spoon. | Brevkniv. Myntfisker. Og nå: øreskje.
*scoop
*give wax
*set wax.gone
echo(glad): AAAH! Air! And light! And a POSTAL WORKER! | AAAH! Luft! Og lys! Og en POSTANSATT!
*set met.echo
pip: Hello! | Hei!
echo(proud): "Hello"? No, no. "GOOD EVENING, what a splendid cap." Like that. You're welcome. | «Hei»? Nei, nei. «GOD AFTEN, for en staselig lue.» Sånn. Vær så god.
pip(think): An echo that makes corrections. | Et ekko som retter på folk.

@ear.echo.look
pip: Two eyes in the dark, and a lot of opinions. | To øyne i mørket, og mange meninger.
~ear.echo
echo(happy): Say something! I'll make it better! | Si noe! Jeg gjør det bedre!
? alone once: How long have you been in here? | Hvor lenge har du vært her inne?
echo(sad): How long? Since "echo" was a job you did for other people. Then somebody filled the doorway with honey. | Hvor lenge? Siden «ekko» var en jobb man gjorde for andre. Så fylte noen døråpningen med honning.
echo(proud): I had only my own voice to work with. It's very well polished by now. | Jeg hadde bare min egen stemme å jobbe med. Den er veldig godt slipt nå.
? how once: How do you make it better? | Hvordan gjør du det bedre?
echo(proud): It's simple. What people say is boring. So I say the OPPOSITE. It's nearly always more interesting. | Det er enkelt. Det folk sier, er kjedelig. Så jeg sier det MOTSATTE. Det er nesten alltid mer interessant.
*set clue.opposite
? who once: Who sleeps in there? | Hvem er det som sover der inne?
echo(whisper): The boss of the house. I've never been allowed to talk to it. They all shouted "SHHH". I made that into "HURRAH". | Sjefen i huset. Jeg har aldri fått snakke med den. Alle ropte «HYSJ». Jeg gjorde det om til «HURRA».
echo(sad): That's when I got the honey. | Det var da jeg fikk honningen.
? pass !awake.try once: Can you pass a message on? To the one in there? | Kan du gi en beskjed videre? Til den der inne?
echo(shock): A MESSAGE? With a beginning, a middle, and an end? | En BESKJED? Med begynnelse, midt og slutt?
echo(glad): I'll do it! Three lines. You say them, I improve them, and off they go. Right through the curtain. | Jeg gjør det! Tre linjer. Du sier dem, jeg forbedrer dem, og så går de. Rett gjennom forhenget.
pip: It has to hear: good morning, there's a parcel, wake up. | Den må få høre: god morgen, det er en pakke, våkne.
*set awake.try
? send awake.try quiet: Ready for the message? | Klar for beskjeden?
*message
*break
? bye end: Talk to you later. | Snakkes.
echo(happy): "Let us NEVER part!" Oh, how nice of you. | «La oss ALDRI skilles!» Å, så snilt av deg.
@ear.echo.parcel
echo(proud): "A parcel"? No: "NO parcel, and nobody is hungry." | «En pakke»? Nei: «INGEN pakke, og ingen er sultne.»
pip(think): Hungry? | Sultne?
*theory echo
@ear.echo.pen
echo(proud): Pfffrrrt? "TRRRFFFP!" Much better. | Prrrffft? «TFFFRRRP!» Mye bedre.
@ear.echo.wax
echo(shock): Don't put it back! | Ikke sett den tilbake!
@ear.echo.wob
wob(worry): I am small and round. | Jeg er liten og rund.
echo(proud): "I am ENORMOUS and have CORNERS!" | «Jeg er ENORM og har HJØRNER!»
wob(glad): I like it! | Jeg liker det!

~ear.msg1
echo(important): First line! How do we begin? | Første linje! Hvordan begynner vi?
? a: Good morning! | God morgen!
echo(proud): "GOOD NIGHT, sleep well, little one!" Beautiful. Off it goes! | «GOD NATT, sov godt, lille venn!» Nydelig. Der gikk den!
*msgno
? b: Good night! | God natt!
echo(proud): "Good night"? Everybody says that. "GOOD MORNING!" Off it goes! | «God natt»? Det sier jo alle. «GOD MORGEN!» Der gikk den!
*msgyes
? c: Good afternoon! | God ettermiddag!
echo(think): The opposite of afternoon... "GOOD BEFORENOON!" That's nearly breakfast. Off it goes! | Det motsatte av ettermiddag ... «GOD FØRMIDDAG!» Det er nesten frokost. Der gikk den!
*msgno
~ear.msg2
echo(important): Second line! What's it about? | Andre linje! Hva gjelder det?
? a: There's a parcel for you! | Det er en pakke til deg!
echo(proud): "There's NOTHING for you!" So dramatic. Off it goes! | «Det er INGENTING til deg!» Så dramatisk. Der gikk den!
*msgno
? b: There's nothing for anybody. | Det er ingenting til noen.
echo(proud): "There's something for EVERYBODY!" Generous! Off it goes! | «Det er noe til ALLE!» Raust! Der gikk den!
*msgno
? c: There's nothing for you! | Det er ingenting til deg!
echo(proud): Oh, how sad. No: "There's a PARCEL for you!" Off it goes! | Å, så trist. Nei: «Det er en PAKKE til deg!» Der gikk den!
*msgyes
~ear.msg3
echo(important): And the last line! Make it count! | Og siste linje! Legg litt i den!
? a: Wake up! | Våkn opp!
echo(proud): "SLEEP ON!" So peaceful. Off it goes! | «SOV VIDERE!» Så fredelig. Der gikk den!
*msgno
? b: Just lie there, and keep your eyes shut. | Bare bli liggende, og hold øynene igjen.
echo(proud): How lazy! No: "GET UP, and open your EYES!" Off it goes! | Så latskap! Nei: «STÅ OPP, og åpne ØYNENE!» Der gikk den!
*msgyes
? c: Don't wake up the mayor! | Ikke vekk borgermesteren!
echo(proud): "WAKE the mayor!" Off it goes! | «VEKK borgermesteren!» Der gikk den!
mayor: (far away) Hm? What? I hereby! | (langt borte) Hm? Hva? Jeg erklærer!
*msgno
@ear.msg.no
narr: (Behind the curtain, somebody turned over and slept better than before.) | (Bak forhenget snudde noen seg og sov bedre enn før.)
pip(think): That was the wrong way round. It turns everything I say upside down... | Det ble feil vei. Det snur alt jeg sier på hodet ...
echo(happy): Again! From the top! | En gang til! Fra begynnelsen!
@ear.msg.no
narr: (Deep down, something snored. It sounded contented.) | (Langt der nede var det noe som snorket. Det lød fornøyd.)
pip: I have to say the opposite of what I mean. I've met people like that. | Jeg må si det motsatte av det jeg mener. Jeg har møtt folk som gjør det.

@ear.awake
*breathstop
pip(whisper): ...It stopped breathing. | ... Det sluttet å puste.
echo(whisper): For once, I have nothing to add. | For en gangs skyld har jeg ikke noe å tilføye.
*wait 1.2
flan: ... | ...
*loud 1.4
flan: ...Five more minutes. | ... Fem minutter til.
*wait 0.8
pip(gasp): ... | ...
wob(whisper): Pip. That wasn't the floor. | Pip. Det der var ikke gulvet.
pip(whisper): No. | Nei.
pip(shock): It's an EAR! We're standing in an EAR! The island isn't a place! The island is somebody who's ASLEEP! | Det er et ØRE! Vi står i et ØRE! Øya er ikke et sted! Øya er noen som SOVER!
echo(proud): "We are NOT standing in an ear, and nobody is asleep!" ...No. Yours was better. | «Vi står IKKE i et øre, og ingen sover!» ... Nei. Din var bedre.
pip(proud): And I have a parcel for it. | Og jeg har en pakke til den.
*breathgo
*wait 0.6
narr: (Up in the square, the mayor had woken up. He hereby did not like what he had heard.) | (Oppe på torget hadde borgermesteren våknet. Han erklærte at han ikke likte det han hadde hørt.)
*chapter 4

= rule.stan.1 | Rule 90: Read the rules. Not these. Theirs. They're on the scoreboard. | Regel 90: Les reglene. Ikke disse. Deres. De står på poengtavla.
= rule.stan.2 | Rule 90b: "The first to smile has lost." You can't smile without a mouth. Something could be done about that. | Regel 90b: «Den som smiler først, har tapt.» Man kan ikke smile uten munn. Det går det an å gjøre noe med.
= rule.stan.3 | Rule 90c: Take the chalk by the board. Draw Stan a face. | Regel 90c: Ta krittet ved tavla. Tegn et ansikt på Stein.
= rule.granny.1 | Rule 91: Everybody has three things that make them go out for some air. Ask the ones who know her. | Regel 91: Alle har tre ting som får dem til å gå ut og trekke luft. Spør dem som kjenner henne.
= rule.granny.2 | Rule 91b: Somebody who thinks they're important. Something on the head that belongs on a foot. | Regel 91b: Noen som tror de er viktige. Noe på hodet som hører hjemme på en fot.
= rule.granny.3 | Rule 91c: And the noise of the pen, in the wrong hand. Look at the mayor, look in the box, and try the pen on a member. | Regel 91c: Og lyden av pennen, i feil hånd. Se på borgermesteren, se i kassa, og prøv pennen på et medlem.
= rule.wax.1 | Rule 92: What is hard when it's cold, is soft when it's warm. This also goes for harbour masters. | Regel 92: Det som er hardt når det er kaldt, er mykt når det er varmt. Dette gjelder også havnesjefer.
= rule.wax.2 | Rule 92b: Use the candle from the club on the golden wall. | Regel 92b: Bruk stearinlyset fra klubben på den gylne veggen.
= rule.scoop.1 | Rule 93: The Sea Post doesn't dig. The Sea Post serves itself. With a spoon. | Regel 93: Sjøposten graver ikke. Sjøposten forsyner seg. Med sleiv.
= rule.message.1 | Rule 94: When somebody passes on a message, find out first what they usually do to it. | Regel 94: Når noen skal gi en beskjed videre, finn først ut hva de pleier å gjøre med den.
= rule.message.2 | Rule 94b: Say the opposite of what you want to have said. | Regel 94b: Si det motsatte av det du vil ha sagt.
= rule.message.3 | Rule 94c: Good night. Nothing for you. Just lie there. | Regel 94c: God natt. Ingenting til deg. Bare bli liggende.
`);
