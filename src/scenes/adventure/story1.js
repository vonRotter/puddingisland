import { story } from './script.js';

// Chapter 1: A Small Parcel. The quay, in the morning fog.
story(`
= quay.cod | crate of cod | kasse med torsk
= quay.barnacles | barnacles | rur
= quay.gull | seagull | måke
= quay.pot | harbour porridge | havnegrøt
= quay.bell | harbour bell | havneklokke
= quay.bench | bench | benk
= quay.desk | desk | skrivebord
= quay.thimble | thimble | fingerbøl
= quay.grum | Grumbleton | Grumbleton
= quay.gate | gate | port
= quay.boat | Sea Post boat | sjøpostbåt
= quay.horn | foghorn | tåkelur
= quay.bucket | bucket | bøtte
= quay.star | starfish | sjøstjerne
= quay.sea | sea | hav
= quay.light | lighthouse | fyrtårn
= quay.prints | stamp marks | stempelmerker
= quay.poster | poster | plakat
= sign.quiet1 | QUIET | STILLE
= sign.quiet2 | That means you. | Dette gjelder deg.
= sign.cod1 | COD | TORSK
= sign.cod2 | Do not look it in the eye. | Ikke se den i øynene.
= sign.cod3 | I have had to leave twice. – G. | Jeg har måttet gå to ganger. – G.
= sign.poster1 | LICKING | SLIKKING
= sign.poster2 | allowed after 3 o'clock | tillatt etter klokka tre
= sign.approved | APPROVED | GODKJENT
= sign.seapost | SEA POST | SJØPOSTEN
= quay.shh | SHHHHH! | HYSJJJ!

@chapter1
*cam -7.6 1.6
*wait 0.6
pip(glad): LAND AHOY! | LAND I SIKTE!
*loud 1.4
*float quay.shh gull
*float quay.shh grum
*sfx shh
*wait 1
crowd(shock): SHHHHHHH! | HYSJJJJJJ!
pip(whisper): ...Land ahoy. | ... Land i sikte.
*cam off
pip: First day at the Sea Post. I'm on trial. One parcel, one address, one signature. | Første dag i Sjøposten. Jeg er på prøve. Én pakke, én adresse, én underskrift.
pip: It says: To Pudding Island. Not to somebody ON Pudding Island. To the island. | Det står: Til Puddingøya. Ikke til noen PÅ Puddingøya. Til øya.
pip(proud): How hard can it be to find an island? I'm standing on it. | Hvor vanskelig kan det være å finne ei øy? Jeg står på den.
*learn noise squeak
*goal

@quay.boat.look
pip: My boat. It used to be a bath. The Sea Post says it still is, on Saturdays. | Båten min. Den var et badekar. Sjøposten sier at den fortsatt er det, på lørdager.
@quay.boat.look
pip: It leaks a little. But it leaks in both directions, so it evens out. | Den lekker litt. Men den lekker begge veier, så det går opp i opp.
@quay.boat.use
pip: I can't go back without a signature. I can't go back WITH one either. I forgot the oars. | Jeg kan ikke dra hjem uten underskrift. Jeg kan ikke dra hjem MED heller. Jeg glemte årene.

@quay.cod.look
*mood pip cod
pip(cod): I looked it in the eye. | Jeg så den i øynene.
pip(cod): It knows something. And it has known it for a while. | Den vet noe. Og den har visst det lenge.
*learn face cod
@quay.cod.take
pip: One does not pick up a cod. One is introduced. | Man tar ikke opp en torsk. Man blir presentert.
@quay.cod.use
pip: I pat the cod. Now I smell like somebody who pats cod. | Jeg klapper torsken. Nå lukter jeg som en som klapper torsk.
@quay.cod.talk
pip: Good morning. ...It looks exactly as shocked as I would be. | God morgen. ... Den ser akkurat like sjokkert ut som jeg ville vært.
@quay.cod.spoon
pip: I show it a spoon. It is already as frightened as it gets. | Jeg viser den en sleiv. Den er allerede så redd som den kan bli.

@quay.barnacles.look
pip: Barnacles. They've stuck themselves to the quay with their foreheads. Respect. | Rur. De har limt seg fast til brygga med panna. Respekt.
@quay.barnacles.take !has:barnacle !swapped
*squat
*sfx pop
pip: One barnacle. It let go a bit too easily. I think it was lonely. | Én rur. Den slapp litt for lett. Jeg tror den var ensom.
*give barnacle
@quay.barnacles.take
pip: One barnacle is plenty. Two is a collection. | Én rur holder. To er en samling.

@quay.bucket.look
pip: A bucket. It says "FIRE" on it, and inside there is sand, and in the sand there is a fork. | Ei bøtte. Det står «BRANN» på den, og i den er det sand, og i sanda står det en gaffel.
@quay.bucket.take
pip: I try it on. It's dark in here. It sounds important. Hello. HELLO. Sorry. | Jeg prøver den på. Det er mørkt her inne. Det låter viktig. Hallo. HALLO. Unnskyld.
*learn hat bucket
@quay.star.look
pip: A starfish. Five arms and not one single plan. | En sjøstjerne. Fem armer og ikke en eneste plan.
@quay.star.take
*learn hat starfish
pip: It sits perfectly on a head. It clearly has experience. | Den sitter perfekt på et hode. Den har tydelig erfaring.

@quay.horn.look
pip: The foghorn. Somebody has put a sock in it, and then a second sock, to be sure. | Tåkeluren. Noen har stappet en sokk i den, og så en sokk til, for sikkerhets skyld.
@quay.horn.use !hornd
*set hornd
*noise horn
*wait 0.5
pip(shock): Two socks were not enough. | To sokker var ikke nok.
*learn noise horn
*loud 0.8
grum(angry): *That* is why there are two. | *Derfor* er det to.
@quay.horn.use hornd
pip: Once was plenty. My teeth are still in B flat. | En gang holdt. Tennene mine går fortsatt i b-moll.

@quay.sea.look
pip: The tide goes in. And then out. And then in. | Flo. Og så fjære. Og så flo.
pip(think): Isn't that supposed to take all day? | Skal ikke det ta hele dagen?
*collect odd tide
@quay.sea.look
pip: In. Out. In. Out. It's very restful. I could lie down here for five minutes. | Inn. Ut. Inn. Ut. Det er veldig avslappende. Jeg kunne lagt meg ned her i fem minutter.
@quay.sea.use
pip: No swimming on duty. And no duty while swimming. | Ikke bade på jobb. Og ikke jobbe i badet.
@quay.sea.parcel
pip: If I throw it in the sea, the sea has to sign for it. I know how this ends. | Hvis jeg kaster den på sjøen, må sjøen signere. Jeg vet hvordan det ender.
@quay.light.look
pip: The lighthouse is wearing a nightcap. I thought that was fog. | Fyrtårnet har på seg nattlue. Jeg trodde det var tåke.
@quay.light.look
pip: The light is off. There's a note on the door: "Too bright. Said who? Never mind who." | Lyset er av. Det henger en lapp på døra: «For lyst. Sa hvem? Glem hvem.»
@quay.poster.look
pip(lick): "Licking allowed after 3 o'clock." What a sad little sentence. | «Slikking tillatt etter klokka tre.» For en trist liten setning.
pip: There's a drawing that shows how. Very thorough. | Det er en tegning som viser hvordan. Veldig grundig.
*learn face lick
@quay.poster.take
pip: It's nailed to the wall. With silent nails. They're knitted. | Den er spikret fast. Med stille spiker. De er strikket.

@quay.prints.look
pip: APPROVED. APPROVED. APPROVED. On the crate. On the bollard. On the bench. | GODKJENT. GODKJENT. GODKJENT. På kassa. På pullerten. På benken.
pip(think): All at the same height. About as high as... a sitting-down. | Alle i samme høyde. Omtrent så høyt som ... et sitt.
*set prints
@quay.prints.use
pip: The ink is dry. This one has been approved since Tuesday. | Blekket er tørt. Denne har vært godkjent siden tirsdag.

@quay.bench.look !formDown
pip: A bench. Worn down in the middle by something large and official. | En benk. Slitt ned på midten av noe stort og offentlig.
@quay.bench.look
pip: Form 9 is lying on the bench, exactly where somebody large would sit. I'm not saying anything. | Skjema 9 ligger på benken, akkurat der noen store ville satt seg. Jeg sier ingenting.
@quay.bench.use !formDown
*sit
pip: I sit for a moment. It's still warm. That's the worst thing about benches. | Jeg sitter litt. Den er fortsatt varm. Det er det verste med benker.
@quay.bench.use
pip: Not now. It's reserved. | Ikke nå. Den er reservert.
@quay.bench.form !prints
pip: I put the form on the bench. ...Why did I do that? I pick it up again. | Jeg legger skjemaet på benken. ... Hvorfor gjorde jeg det? Jeg tar det opp igjen.
@quay.bench.form
*formdown
pip(sly): There. Face up. Now somebody just has to get tired. | Sånn. Med framsida opp. Nå må bare noen bli slitne.
@quay.bench.take formDown
pip: No, it's lying well. Like a mousetrap, only with paperwork. | Nei, det ligger godt. Som en musefelle, bare med papirarbeid.

@quay.desk.look
pip: Forms in three copies. One for him, one for the archive, and one that he reads to himself at night. | Skjemaer i tre eksemplarer. Ett til ham, ett til arkivet, og ett han leser for seg selv om kvelden.
@quay.desk.look
pip: There's a drawing of the stamp. Under it: "HAVE YOU SEEN ME?" | Det ligger en tegning av stempelet. Under står det: «HAR DU SETT MEG?»
@quay.desk.take
pip: He counts them. Out loud. I mean, quietly. | Han teller dem. Høyt. Jeg mener, stille.
@quay.thimble.look
pip: A thimble. Or a very small hat, for a very big occasion. | Et fingerbøl. Eller en veldig liten hatt, til en veldig stor anledning.
@quay.thimble.take
*thimble
pip(happy): It fits! Me, I mean. It doesn't fit the rest of the world. | Den passer! Meg, altså. Den passer ikke resten av verden.
*learn hat tiny

// ---------- the porridge and the bell ----------
@quay.pot.look
pip: Harbour porridge. The spoon that was in it is still in it. So is the cook's glove. | Havnegrøt. Skjea som var i den, er fortsatt i den. Det er kokkens vott også.
@quay.pot.look
pip: A bubble comes up. It takes its time. Then it goes back down. | Ei boble kommer opp. Den tar seg god tid. Så går den ned igjen.
@quay.pot.use
pip: I'm not touching that with my hands. I need my hands. They're from home. | Jeg tar ikke i den med hendene. Jeg trenger hendene. Jeg har dem hjemmefra.
@quay.pot.spoon !has:porridge !clapper
*sfx squelch
pip: The porridge holds on to the spoon. We pull. The porridge sighs. I win. | Grøten holder fast i sleiva. Vi drar. Grøten sukker. Jeg vinner.
*give porridge
@quay.pot.spoon
pip: That's enough porridge. That sentence is always true. | Det er nok grøt. Den setningen er alltid sann.
@quay.pot.take
pip: The pot is stuck to the stove, the stove is stuck to the quay. I see a pattern. | Gryta sitter fast i ovnen, ovnen sitter fast i brygga. Jeg ser et mønster.

@quay.bell.look !clapper !cosyGone
pip: The harbour bell, in a knitted cosy. It's the best dressed thing out here. | Havneklokka, i en strikket varmer. Den er best kledd av alle her ute.
@quay.bell.look clapper !cosyGone
pip: The clapper is stuck in porridge. This bell has told its last secret. | Kneppet sitter fast i grøt. Denne klokka har fortalt sin siste hemmelighet.
@quay.bell.look
pip: A bare bell. It looks away, and so do I. | Ei naken klokke. Den ser vekk, og det gjør jeg også.
@quay.bell.use !clapper
pip: Ring it? HERE? I've been on this island for four minutes, and even I know that one. | Ringe? HER? Jeg har vært på denne øya i fire minutter, og selv jeg skjønner den.
@quay.bell.use
pip: I give it a push. Thup. That was the sound of a wet sponge in a good mood. | Jeg gir den en dytt. Flupp. Det var lyden av en våt svamp i godt humør.
@quay.bell.take !clapper
*ring
grum(shock): SHHHHHH! | HYSJJJJ!
grum(stern): The cosy stays on the bell. The bell swings in the wind. I do not wish to discuss the rest. | Varmeren blir på klokka. Klokka svinger i vinden. Resten ønsker jeg ikke å diskutere.
pip(think): So if the bell COULDN'T ring, nobody would need the cosy. | Så hvis klokka IKKE KUNNE ringe, ville ingen trenge varmeren.
@quay.bell.take !cosyGone
*cosy
pip: One cosy. Warm, soft, and smelling slightly of bell. | Én varmer. Varm, myk og med svak lukt av klokke.
*give cosy
@quay.bell.porridge
*gum
pip: Porridge on the clapper. Ding becomes... nothing. Ding becomes breakfast. | Grøt på kneppet. Dong blir til ... ingenting. Dong blir til frokost.
*drop porridge
*set clapper
@quay.bell.spoon !clapper
pip: A bell and a spoon. I've never wanted anything so much. No. | Ei klokke og ei sleiv. Jeg har aldri hatt så lyst på noe. Nei.

// ---------- Mine ----------
@quay.gull.look !swapped
pip: A seagull with four socks. Two on the feet and two on... the ears? Do seagulls have ears? | Ei måke med fire sokker. To på føttene og to på ... ørene? Har måker ører?
@quay.gull.look
pip: She's guarding the barnacle with her whole body. And it's the same barnacle. | Hun vokter ruren med hele kroppen. Og det er samme rur.
~quay.gull !met.gull
*set met.gull
pip: Good morning! | God morgen!
gull: Mine. | Min.
pip: What is? | Hva er det?
gull: Mine. | Min.
pip(think): We're getting somewhere. | Nå kommer vi noen vei.
~quay.gull
gull: Mine. | Min.
? name: What's your name? | Hva heter du?
gull: Mine. | Min.
pip: Mine. That's a lovely name. Short. Clear. A bit much. | Min. Det er et fint navn. Kort. Klart. Litt mye.
*set named
? socks !swapped: Could I have two of your socks? | Kan jeg få to av sokkene dine?
gull(angry): MINE! | MIN!
pip: She doesn't want them. She only wants that nobody ELSE has them. | Hun vil ikke ha dem. Hun vil bare at ingen ANDRE skal ha dem.
? give has:barnacle: Would you like a barnacle? You may have it. | Vil du ha en rur? Du kan få den.
gull(stern): ... | ...
pip: No. Of course not. It's free. | Nei. Selvfølgelig ikke. Den er gratis.
? my has:barnacle: This is MY barnacle. It's the finest one in the world, and nobody may have it. | Dette er MIN rur. Den er den fineste i verden, og ingen får den.
gull(shock): ...! | ...!
gull(shock): MINE! MINE! MINE! | MIN! MIN! MIN!
*swap
*break
? bye end: Well. Keep it up. | Ja, ja. Stå på.
gull: Mine. | Min.
@quay.gull.barnacle
pip(think): I could just give it to her. But what does a seagull want with something she's allowed to have? | Jeg kan jo bare gi den til henne. Men hva skal ei måke med noe hun får lov til å ha?
*talk quay.gull
@gull.parcel
gull: Mine. | Min.
pip: That is a theory, too. I'll write it down: "It's hers." | Det er også en teori. Jeg skriver den ned: «Den er hennes.»
*theory gull
@gull.pen
gull: Mine. | Min.
*noise rasp
pip: She wasn't even ashamed. | Hun skammet seg ikke engang.
@gull.spoon
gull: Mine. | Min.
pip(stern): No. My letter opener. | Nei. Brevkniven min.
@gull.cosy
gull: Mine. | Min.
pip: You have four socks! | Du har fire sokker!

@quay.swapped
pip: And two socks for the trouble. She didn't even look up. | Og to sokker for bryet. Hun så ikke opp en gang.
@quay.socks
pip(happy): Listen! ...Exactly. | Hør! ... Nettopp.
narr: (Pip's feet are now quiet. They also have toes in two different colours.) | (Føttene til Pip er nå stille. De har også tær i to forskjellige farger.)
@quay.wrap
pip: The parcel gets the cosy on. Left sleeve. Right sleeve. It doesn't have sleeves. Forget it. | Pakken får på seg varmeren. Venstre erme. Høyre erme. Den har ikke ermer. Glem det.
*learn noise blorp
narr: (From far inside, it says: blrp.) | (Langt der inne sier den: blrp.)

// ---------- Grumbleton ----------
@quay.grum.look
pip(think): He's big. The uniform isn't. It's holding its breath. | Han er stor. Det er ikke uniformen. Den holder pusten.
pip(grump): And the face! Like somebody who has just been told about the sea. | Og fjeset! Som en som akkurat har fått høre om havet.
*learn face grump
@quay.grum.look
pip: That is the smallest cap I've ever seen on the largest head I've ever seen. | Det er den minste lua jeg har sett på det største hodet jeg har sett.
~quay.grum !met.grum
*set met.grum
grum(whisper): WELCOME TO PUDDING ISLAND. | VELKOMMEN TIL PUDDINGØYA.
pip: Are you whispering or shouting? | Hvisker du eller roper du?
grum(whisper): I AM WHISPERING. I HAVE A LARGE WHISPER. | JEG HVISKER. JEG HAR EN STOR HVISKING.
grum(proud): Grumbleton. Harbour Master and Head of Quiet. Here we do not run, ring, sing, whistle, or laugh aloud. | Grumbleton. Havnesjef og stillhetssjef. Her blir det ikke løpt, ringt, sunget, plystret eller ledd høyt.
pip: Why not? | Hvorfor ikke?
grum(think): ...Because of the rules. | ... På grunn av reglene.
pip: And why are there rules? | Og hvorfor er det regler?
grum(stern): So that we have something to follow. Do you have a lot of questions, or only these? | Så vi har noe å følge. Har du mange spørsmål, eller bare disse?
~quay.grum formok
grum(whisper): Ah. The bean. Again. | Å. Bønna. Igjen.
~quay.grum
grum(whisper): Yes? Quietly. | Ja? Stille.
? parcel once: I have a parcel for the island. Can you sign? | Jeg har en pakke til øya. Kan du signere?
grum(proud): I sign for everything that lands here. It's the best part of the job. | Jeg signerer for alt som kommer i land her. Det er det beste ved jobben.
*noise rasp
*loud 1.2
*learn noise rasp
*wait 0.8
grum(shock): That was the pen. | Det var pennen.
pip: It writes only for the right one. So you aren't an island. | Den skriver bare for den riktige. Så du er ikke ei øy.
grum(sad): People have said so. But never with a pen. | Folk har sagt det. Men aldri med penn.
*set pentold
? in !has:form !formDown !formok: May I go in to town? | Kan jeg gå inn til byen?
grum(stern): With Form 9. Permission to Be Heard Walking About. | Med skjema 9. Tillatelse til å høres gå omkring.
*give form
*set form.seen
grum: One: quiet feet. Yours say "squeak". Two: quiet luggage. Yours says "blorp". Three: my stamp. | Én: stille føtter. Dine sier «piip». To: stille bagasje. Din sier «blorp». Tre: stempelet mitt.
pip: And where is your stamp? | Og hvor er stempelet ditt?
grum(worry): ...That is being looked into. | ... Det er under etterforskning.
? stamp has:form !stampd once: How do you lose a stamp? | Hvordan mister man et stempel?
grum(sad): It was Tuesday. I had it in my hand. I sat down for a moment, and when I got up, it was gone. | Det var tirsdag. Jeg hadde det i hånda. Jeg satte meg et øyeblikk, og da jeg reiste meg, var det borte.
pip: Have you looked... everywhere? | Har du lett ... overalt?
grum(stern): In front of me, yes. | Foran meg, ja.
? tired prints !formDown !stampd: You've been standing here all day. Don't you ever sit down? | Du har stått her i hele dag. Setter du deg aldri?
grum(proud): Never. Sitting is for people with time. | Aldri. Å sitte er for folk med tid.
pip(sly): The crate says something else. And the bollard. And the bench. In ink. | Kassa sier noe annet. Og pullerten. Og benken. Med blekk.
grum(worry): ...I rest. Briefly. Nine times a day. | ... Jeg hviler. Kort. Ni ganger om dagen.
? sit formDown !stampd: You look tired. There's a bench right there. | Du ser sliten ut. Det står en benk rett der.
*stampit
? feet has:form !socks: My feet really aren't that loud. | Føttene mine er ikke så høye.
*sfx squeak
grum(strain): Stop. Please. I had shoes like that once. At a funeral. | Slutt. Vær så snill. Jeg hadde sånne sko en gang. I en begravelse.
grum(strain): For every step. All the way up. And all the way back. I had to bite a candle. | For hvert skritt. Hele veien fram. Og hele veien tilbake. Jeg måtte bite i et lys.
*set clue.squeak
? cap once: Nice cap. | Fin lue.
grum(stern): It's regulation. I ordered "large". It came like this. | Den er etter reglementet. Jeg bestilte «large». Den kom sånn.
grum(strain): I don't have a mirror at home. Large people in small hats are NOT funny. I've had to decide that. | Jeg har ikke speil hjemme. Store folk med små hatter er IKKE morsomt. Det har jeg måttet bestemme meg for.
*set clue.tiny
? cod once: What's wrong with the cod? | Hva er galt med torsken?
grum(strain): We don't look at the cod. | Vi ser ikke på torsken.
pip: It only has a surprised f... | Den har bare et overrasket fj...
grum(strain): WE DO NOT LOOK AT THE COD. | VI SER IKKE PÅ TORSKEN.
*set clue.cod
? done socks quiet stampd !formok: Quiet feet. Quiet parcel. One stamp. Form 9! | Stille føtter. Stille pakke. Ett stempel. Skjema 9!
*drop form
*set formok
grum(shock): Nobody has ever finished Form 9. | Ingen har noen gang fullført skjema 9.
grum(worry): There is no Form 10. ...I mean: there is one last thing. | Det finnes ikke noe skjema 10. ... Jeg mener: Det er én ting til.
grum(stern): The Serious Test. We look at each other. The first one to laugh goes home. | Alvorsprøven. Vi ser på hverandre. Den som ler først, går hjem.
pip: You LIVE here. | Du BOR her.
grum(proud): Then you understand how sure I am. | Da skjønner du hvor sikker jeg er.
*test
*break
? test formok: I'm ready for the Serious Test. | Jeg er klar for Alvorsprøven.
*test
*break
? bye end: I'll be quiet somewhere else. | Jeg skal være stille et annet sted.
grum(whisper): THANK YOU. | TAKK.
@grum.parcel !quiet
grum(stern): It is undeclared, it is damp in one corner, and it has said something. I'm guessing a cheese. | Den er ikke deklarert, den er fuktig i det ene hjørnet, og den har sagt noe. Jeg tipper ost.
*theory grum
@grum.parcel
grum(think): Now that it's quiet: a cheese that has calmed down. | Nå som den er stille: en ost som har roet seg.
*theory grum
@grum.pen
grum(stern): No. That pen and I have spoken. | Nei. Den pennen og jeg har snakket ut.
@grum.form !stampd
grum(whisper): Three things are missing. I've counted. I love counting. | Det mangler tre ting. Jeg har telt. Jeg elsker å telle.
@grum.barnacle
grum(stern): Is that declared? | Er den deklarert?
@grum.spoon
grum(worry): Not near the Mayor, please. | Ikke i nærheten av borgermesteren, takk.
@grum.porridge
grum(sad): That's my lunch. | Det er lunsjen min.

@quay.gate.look
pip: The gate to the town. It has felt on the hinges, and felt on the felt. | Porten til byen. Den har filt på hengslene, og filt på filten.
@quay.gate.go !has:form
grum(whisper): FORM 9. | SKJEMA 9.
@quay.gate.go has:form
grum(whisper): Is it filled in? Do not lie to me. I can hear you lying. You squeak. | Er det fylt ut? Ikke lyv. Jeg hører at du lyver. Du piper.

@quay.sit1
grum(worry): I don't sit. ...Is it a soft bench? | Jeg sitter ikke. ... Er det en myk benk?
pip(sly): Very. Nobody is looking. The cod is, but it's always looking. | Veldig. Ingen ser på. Torsken gjør det, men den ser alltid på.
@quay.sit2
grum(happy): Aaaah. | Aaaah.
pip: THUD, it said. In red. | DUNK, sa det. I rødt.
@quay.sit3
pip(happy): Form 9. Stamped! | Skjema 9. Stemplet!
grum(shock): Where did you find my stamp? | Hvor fant du stempelet mitt?
pip: It has been... behind you, all the way. | Det har vært ... bak deg, hele veien.
grum(happy): How loyal. | Så trofast.

// ---------- the Serious Test ----------
@contest.grum.start
grum(stone): Ready. I have not laughed on duty for eleven years. | Klar. Jeg har ikke ledd i tjenesten på elleve år.
@contest.grum.0
grum(stone): Nothing. I thought about gravel. | Ingenting. Jeg tenkte på grus.
@contest.grum.0
grum(stone): I've had letters from the tax office that were funnier. | Jeg har fått brev fra skatten som var morsommere.
@contest.grum.1
grum(strain): Mf. ...That was a cough. | Mf. ... Det var et host.
@contest.grum.1
grum(strain): Something moved. In the moustache. It was the wind. | Noe rørte seg. I barten. Det var vinden.
@contest.grum.2
grum(strain): Hm! Hmf! HM! ...I am clearing my whole head. | Hm! Hmf! HM! ... Jeg renser hele hodet.
@contest.grum.yes.face
pip: It was the face. He looked away. | Det var fjeset. Han så vekk.
@contest.grum.yes.noise
pip: It was the noise. He's thinking about candles. | Det var lyden. Han tenker på stearinlys.
@contest.grum.yes.hat
pip: It was the hat. He's trying not to look up. | Det var hatten. Han prøver å ikke se opp.
@contest.grum.lost
pip(laugh): HA! Sorry! It's your FACE! You look like a walrus at the dentist! | HA! Unnskyld! Det er FJESET ditt! Du ser ut som en hvalross hos tannlegen!
grum(proud): You laughed. I won. I get nothing for it, but I won. | Du lo. Jeg vant. Jeg får ingenting for det, men jeg vant.
grum: You may try again. I have nothing else on today. | Du får prøve igjen. Jeg har ikke noe annet i dag.
@contest.grum.leave
pip: I need to practise being funny first. | Jeg må øve på å være morsom først.
grum(stone): Take your time. I'm very good at waiting. I've been on courses. | Ta den tida du trenger. Jeg er veldig god til å vente. Jeg har vært på kurs.
@contest.grum.won
grum(strain): The cod... with the tiny hat... and the SHOES... | Torsken ... med den lille hatten ... og SKOENE ...
grum(strain): Mmmf. Mmmmmf. MMMMMFFF... | Mmmf. Mmmmmf. MMMMMFFF ...
*biglaugh
grum(laugh): BWAAAA-HA-HA-HA-HA! | BUAAAA-HA-HA-HA-HA!
@quay.after
*wait 1.4
*mood grum gasp
grum(shock): I laughed. On duty. In uniform. | Jeg lo. I tjenesten. I uniform.
pip: Did the whole quay just... tip? | Tippet hele brygga akkurat?
*hush
pip(gasp): ...The sea has stopped. | ... Havet har stoppet.
*wait 1.6
narr: (Nothing moves. The fog waits. Somewhere, far down, something changes its mind.) | (Ingenting rører seg. Tåka venter. Et sted, langt der nede, ombestemmer noe seg.)
*breathe
*mood grum worry
narr: (And the tide goes on. In. Out.) | (Og havet fortsetter. Inn. Ut.)
grum(whisper): Go. Before anybody asks. And take this with you: do NOT laugh in town. Not with the mayor. Not even at him. | Gå. Før noen spør. Og ta med deg dette: IKKE le i byen. Ikke med borgermesteren. Ikke engang av ham.
pip(happy): I won't laugh at anybody! | Jeg skal ikke le av noen!
narr: (Pip had not seen the mayor yet.) | (Pip hadde ikke sett borgermesteren ennå.)
*gate
*chapter 2

// ---------- the rulebook ----------
= rule.start.1 | Rule 4: A postal worker greets the harbour master before entering. Harbour masters are large and easy to find. | Regel 4: En postansatt hilser på havnesjefen før man går inn. Havnesjefer er store og lette å finne.
= rule.start.2 | Rule 4b: Ask to be let in to town. There is always a form. | Regel 4b: Spør om å få komme inn til byen. Det finnes alltid et skjema.
= rule.socks.1 | Rule 12: Shoes that squeak are to be dressed. See "birds". | Regel 12: Sko som piper, skal kles på. Se «fugler».
= rule.socks.2 | Rule 12b: A seagull only wants what belongs to somebody else. Bring something that nobody wants. | Regel 12b: Ei måke vil bare ha det som er andres. Ta med noe ingen vil ha.
= rule.socks.3 | Rule 12c: Take a barnacle from the quay, talk to the seagull, and tell her that it is YOURS. | Regel 12c: Ta en rur fra brygga, snakk med måka, og si at den er DIN.
= rule.quiet.1 | Rule 19: Parcels that speak are to be wrapped in something warm. | Regel 19: Pakker som snakker, skal pakkes inn i noe varmt.
= rule.quiet.2 | Rule 19b: A bell without a voice needs no hat. Porridge has many uses. Food is not one of them. | Regel 19b: Ei klokke uten stemme trenger ingen lue. Grøt kan brukes til mye. Mat er ikke en av tingene.
= rule.quiet.3 | Rule 19c: Spoon in the porridge, porridge on the bell, take the cosy, and put it on the parcel in your bag. | Regel 19c: Sleiv i grøten, grøt på klokka, ta varmeren, og ha den på pakken i veska.
= rule.stamp.1 | Rule 23: A lost stamp is where it was last used. Look for marks. | Regel 23: Et mistet stempel er der det sist ble brukt. Se etter merker.
= rule.stamp.2 | Rule 23b: If the stamp is stuck to somebody, take the paper to them. Or under them. | Regel 23b: Hvis stempelet sitter fast på noen, ta papiret til dem. Eller under dem.
= rule.stamp.3 | Rule 23c: Look at the stamp marks, put Form 9 on the bench, and tell the harbour master that he looks tired. | Regel 23c: Se på stempelmerkene, legg skjema 9 på benken, og si til havnesjefen at han ser sliten ut.
= rule.form.1 | Rule 24: A form that is finished is to be handed in with a certain look on your face. | Regel 24: Et skjema som er ferdig, leveres med et visst uttrykk i fjeset.
= rule.test.1 | Rule 40: Anybody who never laughs has told somebody why. Ask them about it. | Regel 40: Den som aldri ler, har fortalt noen hvorfor. Spør dem om det.
= rule.test.2 | Rule 40b: What may he not look at? What did his shoes do? What does he think of his cap? | Regel 40b: Hva får han ikke se på? Hva gjorde skoene hans? Hva synes han om lua?
= rule.test.3 | Rule 40c: A cod's face, a squeaky shoe, and the smallest hat on the quay. It lies on the desk. | Regel 40c: Et torskefjes, en sko som piper, og den minste hatten på brygga. Den ligger på skrivebordet.
`);
