import { story } from './script.js';

// Chapter 4: The Weather and the Marble. On top of the island before sunrise, and in Digby's marble mine.
story(`
= top.path | path down to town | stien ned til byen
= top.eye1 | round hill | rund haug
= top.eye2 | the other round hill | den andre runde haugen
= top.grass | long black grass | langt svart gress
= top.light | lighthouse in a nightcap | fyrtårn med nattlue
= top.claw | Clawdia | Klodia
= top.station | weather station | værstasjon
= top.sock | windsock | vindpølse
= top.nose | hole that breathes | hull som puster
= top.granny | Granny Grumbleton | Bestemor Grumbleton
= top.gull | Mine | Min
= top.lift | lift down to the mine | heis ned til gruva
= top.stars | stars | stjerner
= mine.lift | lift up | heis opp
= mine.digby | Digby | Digby
= mine.table | marble table | marmorbord
= mine.teeth | rows of marble | rader med marmor
= mine.teeth2 | hanging marble | hengende marmor
= mine.floor | red carpet | rødt teppe
= mine.door | door with nothing round it | dør uten noe rundt
= mine.scarf | end of a scarf | enden av et skjerf
= mine.pick | pickaxe | hakke
= mine.cart | mine cart | gruvevogn
= mine.bell | thing hanging from the ceiling | noe som henger fra taket
= sign.rope | NOBODY HAS GONE UP HERE | INGEN HAR GÅTT OPP HER
= sign.rope2 | By order of the Mayor | Etter ordre fra borgermesteren
= sign.weather1 | WEATHER | VÆR
= sign.weather2 | In. Later: out. | Inn. Senere: ut.
= sign.mine | DIGBY & SON'S MARBLE | DIGBY & SØNNS MARMOR
= sign.mine2 | (no son yet) | (ingen sønn ennå)
= sign.knock | KNOCK FIRST | BANK PÅ FØRST
= top.zzz | mmmm... | mmmm ...

@chapter4
*set ch4
*cam -3.4 1.35
mayor(worry): I hereby forbid anybody to wake anybody! Do you know what will happen if it wakes up? | Jeg forbyr herved alle å vekke alle! Vet du hva som skjer hvis den våkner?
pip: No? | Nei?
mayor(shock): Nor do I! That's what's so TERRIBLE! | Ikke jeg heller! Det er det som er så FORFERDELIG!
granny(calm): Go home and lie down, Brulé. You're cracking. | Gå hjem og legg deg, Brulé. Du sprekker.
mayor(important): I shall lie down. But OFFICIALLY. | Jeg skal legge meg. Men OFFISIELT.
*mayorleaves
*cam off
granny(calm): So. You've got a child who won't get up, dearie. I've had four of those. | Så. Du har et barn som ikke vil stå opp, vennen. Jeg har hatt fire sånne.
granny(calm): Shouting never helps. But there are three things no child can sleep through. | Å rope hjelper aldri. Men det er tre ting ingen barn kan sove seg gjennom.
granny(stern): LIGHT in the eyes. A good SMELL in the nose. And a TOOTH that's loose. | LYS i øynene. En god LUKT i nesa. Og en TANN som er løs.
pip(think): Then I only need to find some eyes, a nose, and a mouth. On an island. In the dark. | Da trenger jeg bare å finne noen øyne, ei nese og en munn. På ei øy. I mørket.
wob(whisper): Pip. Look at the hills. | Pip. Se på haugene.
*cam 0 1.05
*wait 1.6
pip(shock): ...Oh. | ... Oi.
*cam off
*if !has:candle
*give candle
// ---------- the top ----------
@top.path.look
pip: The mayor has put a rope across. "Nobody has gone up here." It's tied with a very uncertain bow. | Borgermesteren har satt opp et tau. «Ingen har gått opp her.» Det er knyttet med en veldig usikker sløyfe.
@top.path.go
pip: Not without a signature. I've come too far to go home and lie down. | Ikke uten en underskrift. Jeg har kommet for langt til å gå hjem og legge meg.
@top.stars.look
pip: The last stars. They stay up late, because nobody tells them not to. | De siste stjernene. De er lenge oppe, for ingen sier til dem at de ikke får lov.
@top.eye1.look !light.done
pip: A round hill. Grass all over it, and along the front edge a whole row of long, black straws. | En rund haug. Gress over det hele, og langs kanten foran en hel rekke med lange, svarte strå.
pip: It's an eyelid. I'm not going to panic. I'm going to write it in the report. | Det er et øyelokk. Jeg skal ikke få panikk. Jeg skal skrive det i rapporten.
@top.eye1.look
pip: It's screwing up its eye! It's doing that thing where you pretend to be asleep! | Den kniper igjen øyet! Den gjør det der man gjør når man later som man sover!
@top.eye1.use
pip: I try to lift it. It weighs about one meadow. | Jeg prøver å løfte det. Det veier omtrent én eng.
@top.eye1.spoon
pip: No. I have been taught not to put spoons in eyes. By somebody who sounded as if they knew. | Nei. Jeg har lært at man ikke skal ha skjeer i øynene. Av en som hørtes ut som hen visste det.
@top.eye1.candle
pip: I hold up the candle. It's like showing a whale a pea. I need a bigger light. MUCH bigger. | Jeg holder opp lyset. Det er som å vise en hval en ert. Jeg trenger et større lys. MYE større.
*set clue.biglight
@top.eye1.parcel
pip(whisper): Post! ...It's not a delivery if they don't open their eyes. That's rule 11. | Post! ... Det er ikke levert hvis de ikke åpner øynene. Det er regel 11.
@top.eye2.look
pip: The same hill, once more. People said the landscape here was "unusually well arranged". | Den samme haugen, en gang til. Folk sa at landskapet her var «uvanlig ryddig».
@top.eye2.use
*play top.eye1.use
@top.eye2.candle
*play top.eye1.candle
@top.eye2.spoon
*play top.eye1.spoon
@top.grass.look
pip: Long, black, and curved. Clawdia calls it "ornamental grass". It's eyelashes. | Langt, svart og buet. Klodia kaller det «prydgress». Det er øyevipper.
@top.grass.use
pip: If I pull one out, I get to make a wish. And then I get to run. | Hvis jeg drar ut ett, får jeg ønske meg noe. Og så får jeg løpe.

@top.light.look !light.done
pip: The lighthouse. The biggest lamp on the whole island, and somebody has put a nightcap on it, so it wouldn't be in the way. | Fyrtårnet. Den største lampa på hele øya, og noen har satt nattlue på det så det ikke skulle være i veien.
*set clue.biglight
pip: It still goes round in there. You can see it on the cap. | Det går fortsatt rundt der inne. Man ser det på lua.
@top.light.look
pip: Round and round. Flash in the eye, flash in the sea, flash in the eye. I couldn't sleep either. | Rundt og rundt. Blink i øyet, blink i havet, blink i øyet. Jeg hadde ikke fått sove, jeg heller.
@top.light.use
pip: I can't reach. It's out at sea, and I'm... not long. | Jeg når ikke. Det står ute i havet, og jeg er ... ikke lang.

~top.gull
gull: Mine. | Min.
? please !light.done: Would you fetch that nightcap? Please? | Kan du hente den nattlua? Vær så snill?
gull(stern): ... | ...
pip: No. She's never fetched anything for anybody. It would ruin her name. | Nei. Hun har aldri hentet noe for noen. Det ville ødelagt navnet hennes.
? mine !light.done: That nightcap is mine! | Den nattlua er min!
gull(think): ... | ...
gull(sly): ...Mine? | ... Min?
pip(worry): She's looking at my head. There's no nightcap on my head. She's getting cleverer. | Hun ser på hodet mitt. Det er ingen nattlue på hodet mitt. Hun begynner å bli smart.
pip(think): Somebody has to really HAVE it. Otherwise it isn't worth anything to her. | Noen må virkelig HA den. Ellers er den ikke verdt noe for henne.
? nobody !light.done: That nightcap belongs to nobody. | Den nattlua er ingens.
gull(sleepy): ... | ...
pip: She yawned. What nobody has, nobody wants. | Hun gjespet. Det ingen har, er det ingen som vil ha.
? his !light.done: That's the lighthouse's very own nightcap. It loves it. | Det er fyrtårnets helt egen nattlue. Det elsker den.
gull(shock): ...! | ...!
gull(angry): MINE! | MIN!
*capoff
*break
? cap light.done once: It suits you. | Den kler deg.
gull(proud): Mine. | Min.
? bye end: See you. | Ha det.
gull: Mine. | Min.
@top.gull.look
pip: Mine on a signpost. In the dark you can only see the socks. | Min på en skiltstolpe. I mørket ser man bare sokkene.
@top.gull.candle
gull(happy): Mine. | Min.
pip: No! That one I need! | Nei! Den trenger jeg!

// ---------- Granny ----------
@top.granny.look
pip: Granny has brought a folding chair and her knitting. She's been knitting on that scarf so long that she doesn't know where the other end went. | Bestemor har med klappstol og strikketøy. Hun har strikket så lenge på det skjerfet at hun ikke vet hvor den andre enden ble av.
*set clue.scarf
~top.granny
granny(calm): How's it going, dearie? Is anybody up yet? | Hvordan går det, vennen? Er noen oppe ennå?
? light !light.done once: How do I get light in its eyes? | Hvordan får jeg lys i øynene på den?
granny(calm): I used to pull the curtains open. All at once. It's cruel, but it works. | Jeg pleide å dra fra gardinene. Alt på en gang. Det er slemt, men det virker.
granny(calm): You need a lamp that's been put to bed, dearie. There's one over there. | Du trenger ei lampe som er lagt til sengs, vennen. Det står ei der borte.
? smell !smell.done once: What smells good enough? | Hva lukter godt nok?
granny(happy): Something newly baked. WARM. Cold pudding doesn't smell of anything but the fridge. | Noe nybakt. VARMT. Kald pudding lukter ikke av annet enn kjøleskap.
wob(worry): Why is everybody looking at me? | Hvorfor ser alle på meg?
*set clue.warm
? tooth !tooth.done once: How do you get out a loose tooth? | Hvordan får man ut en løs tann?
granny(glad): Ooh! String round the tooth, the other end round a door handle, and then you ask somebody to fetch the milk. | Åå! Tråd rundt tanna, den andre enden i et dørhåndtak, og så ber man noen hente melk.
granny(calm): But it takes a good, long thread. And somebody at the other end with a firm hand. | Men det krever en god, lang tråd. Og noen i andre enden med godt tak.
*set clue.thread
? scarf clue.scarf once: Where does your scarf end? | Hvor slutter skjerfet ditt?
granny(think): I don't know, dearie. I dropped the other end down a hole in '88. But if anybody pulls it, I pull BACK. | Aner ikke, vennen. Jeg mistet den andre enden ned i et hull i åttiåtte. Men drar noen i det, så drar jeg TILBAKE.
*set clue.pull
? sure once: Aren't you afraid that it will wake up? | Er du ikke redd for at den våkner?
granny(calm): I've been afraid for fifty years, dearie. It's time-consuming. And then I thought: 412 years without breakfast. Poor little thing. | Jeg har vært redd i femti år, vennen. Det tar så mye tid. Og så tenkte jeg: 412 år uten frokost. Stakkars liten.
? bye end: I'll carry on. | Jeg går videre.
granny(calm): Wrap up warm. | Kle på deg godt.

// ---------- Clawdia ----------
@top.claw.look
pip: A crab in a rain hat. She's got a pointer, a chart, and a very fixed look towards a camera that isn't there. | En krabbe med sydvest. Hun har en pekestokk, et kart, og et veldig fast blikk mot et kamera som ikke finnes.
~top.claw !met.claw
*set met.claw
claw(proud): Good MORNING, and welcome to the weather! Right now: wind in. | God MORGEN, og velkommen til været! Akkurat nå: vind inn.
*wait 1.2
claw(proud): And there we have: wind out! | Og der har vi: vind ut!
pip: Does it ever do anything else? | Gjør den noen gang noe annet?
claw(important): I have been right every three seconds for nineteen years. Nobody else in the trade is even close. | Jeg har hatt rett hvert tredje sekund i nitten år. Ingen andre i bransjen er i nærheten.
~top.claw sock.stuck !smell.done
claw(shock): The wind has STOPPED! It goes in, and then it doesn't come out! It's the END OF THE WEATHER! | Vinden har STOPPET! Den går inn, og så kommer den ikke ut! Det er VÆRETS SLUTT!
~top.claw
claw(proud): We are now going over to the weather. | Vi går nå over til været.
? sock !sock.stuck once: Is that a real sock? | Er det der en ordentlig sokk?
claw(important): It's the most important instrument we have. When it points in, the wind is going in. When it points out, it's going out. When it hangs... it never hangs. | Det er det viktigste instrumentet vi har. Peker den inn, går vinden inn. Peker den ut, går vinden ut. Henger den ... den henger aldri.
claw(worry): If it ever stood still, I'd have to go down the other side and measure by CLAW. | Hvis den noen gang sto stille, måtte jeg gå ned på andre siden og måle med KLO.
*set clue.sock2
? hole once: What's that hole? | Hva er det hullet?
claw(proud): The source of the wind! I found it myself. I sit on it, so that nobody else finds it. | Vindens kilde! Jeg fant den selv. Jeg sitter på den så ingen andre skal finne den.
pip: It's a nose. | Det er ei nese.
claw(important): It's METEOROLOGY. | Det er METEOROLOGI.
? move !sock.stuck !smell.done: Could you move a bit? | Kan du flytte deg litt?
claw(stern): During a BROADCAST? | Under en SENDING?
? pudding once: What's the forecast? | Hva sier varselet?
claw(proud): Wind in. Later in the day: wind out. Towards evening: wind in, with a chance of vanilla. | Vind inn. Utpå dagen: vind ut. Mot kvelden: vind inn, med mulighet for vanilje.
pip: Vanilla? | Vanilje?
claw(think): When they bake down in the town, it goes in TWICE. I've published on it. | Når de baker nede i byen, går den inn TO ganger. Jeg har publisert om det.
*set clue.vanilla
? bye end: Back to the studio. | Tilbake til studio.
claw(proud): Thank you, postal worker in the field! | Takk, postansatt i felten!
@top.claw.parcel
claw(proud): I predict... contents! With outbreaks of string. | Jeg spår ... innhold! Med spredt hyssing.
*theory claw
@top.claw.pen
*noise rasp
claw(shock): Local gusts! LOCAL GUSTS! | Lokale vindkast! LOKALE VINDKAST!
@top.claw.wax
claw(stern): We don't touch the presenter. | Vi tar ikke på programlederen.
pip(think): But the instruments? | Men på instrumentene, da?
@top.claw.candle
claw(happy): Lighting! Finally a production with a budget! | Lyssetting! Endelig en produksjon med budsjett!
@top.station.look
pip: A wind gauge made of cupcake cases, a thermometer that only says "yes", and a sock. | En vindmåler av muffinsformer, et termometer som bare sier «ja», og en sokk.
@top.sock.look !sock.stuck
pip: The windsock is a sock. It points towards the hole. Now away. Now towards. It's the seagull's left one. | Vindpølsa er en sokk. Den peker mot hullet. Nå bort. Nå mot. Det er den venstre til måka.
@top.sock.look
pip: Stiff as a stick. The weather is over. | Stiv som en pinne. Været er slutt.
@top.sock.take
claw(shock): Don't touch the METEOROLOGY! | Ikke rør METEOROLOGIEN!
@top.sock.wax
*stiffsock
claw(shock): What? WHAT? Wind in... and no wind out? | Hva? HVA? Vind inn ... og ingen vind ut?
claw(worry): We interrupt this broadcast! I have to measure by claw! | Vi avbryter sendingen! Jeg må måle med klo!
*clawleaves
pip(sly): And the source of the wind is vacant. | Og vindens kilde er ledig.
*set sock.stuck
*drop wax

@top.nose.look
pip: A hole as big as a well. Warm air out. Cold air in. And now and then, a small whistle. | Et hull så stort som en brønn. Varm luft ut. Kald luft inn. Og av og til en liten fløytelyd.
@top.nose.use !sock.stuck
claw(stern): Behind the barrier, please. We're on the AIR. | Bak sperringen, takk. Vi er på LUFTA.
@top.nose.use
pip: I call "Post!" down into it. It tickles me back in the face. | Jeg roper «Post!» ned i det. Det kiler meg i ansiktet tilbake.
@top.nose.wob !sock.stuck
claw(stern): No food near the instruments! | Ikke mat ved instrumentene!
@top.nose.wob !wob.warm
pip: Wobbles, would you mind standing there and smelling a bit? | Vingle, kan du stå der og lukte litt?
wob(important): With pleasure. ... How do I smell? | Med glede. ... Hvordan lukter jeg?
*wait 1
pip: Of fridge. | Kjøleskap.
wob(sad): That's what happens when you're kept cold for six years. | Sånn går det når man står kaldt i seks år.
*set clue.warm
@top.nose.wob !smell.done
*smell
@top.nose.wob
wob(shock): NEVER again. I was halfway IN. | ALDRI mer. Jeg var halvveis INNE.
@top.nose.parcel
pip: I hold the parcel up to it. It sniffs. It goes "mmm?" Then it loses the thread. It needs to be something warm. | Jeg holder pakken bort til det. Det snuser. Det sier «mmm?» Så mister det tråden. Det må være noe varmt.
*collect odd sniff
@top.nose.candle
pip: No fire in noses. I don't need a rule for that. But it's rule 58. | Ikke ild i neser. Det trenger jeg ingen regel for. Men det er regel 58.
@top.nose.spoon
pip: I stir carefully. Somewhere down there, somebody says "nnngh". I stop stirring. | Jeg rører forsiktig. Et sted der nede sier noen «nnngh». Jeg slutter å røre.
@top.nose.porridge
pip: No. | Nei.

@item.candle+wob !wob.warm
*warmwob
wob(worry): What are you doing? That's close. That's CLOSE. | Hva gjør du? Det er nærme. Det er NÆRME.
wob(happy): ...Oh. Oh, that's good. My caramel is running down my back. | ... Å. Å, det var godt. Karamellen renner nedover ryggen min.
wob(proud): I smell AMAZING. | Jeg lukter FANTASTISK.
pip: Like a whole kitchen on a Sunday. | Som et helt kjøkken på en søndag.
*set wob.warm
@item.candle+wob
wob(happy): A bit more on the left. | Litt mer på venstre side.

@top.smell
wob(worry): Am I supposed to just stand here? | Skal jeg bare stå her?
pip: Yes. Think of something delicious. | Ja. Tenk på noe godt.
wob(proud): That's easy. | Det er lett.
*sniff
flan: Mmmm... | Mmmm ...
wob(shock): PIP! IT'S PULLING! | PIP! DET SUGER!
*pullwob
pip(gasp): Got you! | Har deg!
flan: ...Breakfast? | ... Frokost?
wob(shock): I am NOT BREAKFAST! | Jeg er IKKE FROKOST!
@top.capoff
pip(gasp): There! Right in the eyes! | Der! Rett i øynene!
flan: Nnngh. ...Turn it off. | Nnngh. ... Skru av.
pip: It talks in its sleep. In whole sentences. That's further than I get before breakfast. | Den snakker i søvne. I hele setninger. Det er lenger enn jeg kommer før frokost.

@top.lift.look
pip: A basket on a rope, and a sign: "DIGBY & SON'S MARBLE (no son yet)". | En kurv i et tau, og et skilt: «DIGBY & SØNNS MARMOR (ingen sønn ennå)».
@top.lift.go
*room mine start

// ---------- the mine ----------
@mine.lift.look
pip: The basket back up. It smells of wet toffee down here. And a little of a mouth. | Kurven opp igjen. Det lukter våt karamell her nede. Og litt munn.
@mine.lift.go
*room top lift
@mine.teeth.look
pip: White marble. In a neat row. All the same height, with rounded corners. Who digs as tidily as that? | Hvit marmor. På en pen rekke. Alle like høye, med runde hjørner. Hvem graver så ryddig?
*learn face teeth
*collect odd teeth
@mine.teeth.use
pip: Smooth. Cold. And the one at the back has a hole in it. Somebody has been eating toffee in bed. | Glatt. Kald. Og den bakerste har hull. Noen har spist karamell på senga.
@mine.teeth.spoon
pip: Tock. Tock. Tock. They sit like rock. | Tokk. Tokk. Tokk. De sitter som fjell.
@mine.teeth2.look
pip: And the same row from above, pointing down. I am standing between two rows of... I am not going to say it until I'm outside. | Og samme rekka ovenfra, pekende ned. Jeg står mellom to rader med ... Jeg sier det ikke før jeg er ute igjen.
@mine.floor.look
pip: A soft, red carpet. Slightly damp. When I stand in one place for a while, it moves me a bit further in. | Et mykt, rødt teppe. Litt fuktig. Når jeg står et sted en stund, flytter det meg litt lenger inn.
@mine.floor.use
pip: I jump on it. Somebody far away says "lll". | Jeg hopper på det. Langt borte sier noen «lll».
@mine.bell.look
pip: A sort of pink punchbag at the very back. It wobbles when somebody snores. | En slags rosa boksesekk helt innerst. Den dingler når noen snorker.
@mine.bell.use
pip: I am NOT ringing that bell. I had a big breakfast. | Jeg ringer IKKE på den bjella. Jeg har spist en stor frokost.
@mine.pick.look
pip: A pickaxe. Worn out. He's been hacking at the same spot since Tuesday. | En hakke. Utslitt. Han har hakket på samme sted siden tirsdag.
*set clue.tuesday
@mine.pick.take
digby(stern): Not without a licence. | Ikke uten sertifikat.
@mine.cart.look
pip: A cart full of marble dust. He thinks it's marble dust. It's what the dentist warns you about. | Ei vogn full av marmorstøv. Han tror det er marmorstøv. Det er det tannlegen advarer mot.

@mine.table.look !tooth.done
pip: A table of marble, with a cup of coffee on it. And it's rocking. It's the only one of them that rocks. | Et bord av marmor med en kaffekopp på. Og det vipper. Det er det eneste av dem som vipper.
*set clue.loose
@mine.table.look
pip: A hole. It's already itching to have something new in it. | Et hull. Det klør allerede etter å få noe nytt i seg.
@mine.table.use !digby.out
digby(stern): Hands off. That's my good table. It took me since Tuesday to get it to rock properly. | Fingrene fra fatet. Det er det fine bordet mitt. Jeg har brukt siden tirsdag på å få det til å vippe ordentlig.
@mine.table.spoon !digby.out
pip: Tock. ...And then a tiny "ow", from everywhere. | Tokk. ... Og så et lite «au», fra alle kanter.
digby(stern): Don't knock on the furniture. We have a door for that. | Ikke bank på møblene. Vi har ei dør til sånt.
*set clue.loose
*set clue.knock
@mine.table.use !scarf.tied
pip: It's completely loose. But I can't get it out with my hands. I need a thread. A good, long one. | Den er helt løs. Men jeg får den ikke ut med hendene. Jeg trenger en tråd. En god, lang en.
*set clue.thread
@mine.table.use
*play mine.scarf.use
@mine.table.spoon
*play mine.table.use
@mine.scarf.look !scarf.tied
pip: The end of a scarf, hanging down from a hole in the ceiling. Pink, white, green, yellow. I know that scarf. | Enden av et skjerf, som henger ned fra et hull i taket. Rosa, hvitt, grønt, gult. Det skjerfet kjenner jeg.
*set clue.scarf
@mine.scarf.look
pip: Tied to the tooth with a postal knot. It can't be undone. There's a rule about that, too. | Knyttet til tanna med en postknute. Den kan ikke løses opp. Det finnes en regel om det også.
@mine.scarf.use !digby.out
pip: It would reach all the way to the table. | Det hadde rukket helt bort til bordet.
digby(stern): Don't you go tying things to my table. | Ikke begynn å knyte ting til bordet mitt.
*set clue.tie
@mine.scarf.use !scarf.tied
*tie
pip: Once round the tooth. Under, over, and a postal knot. | En gang rundt tanna. Under, over, og en postknute.
*set scarf.tied
pip(think): And now I only need somebody at the other end with a firm hand. | Og nå trenger jeg bare noen i andre enden med godt tak.
@mine.scarf.use !tooth.done
pip: I pull carefully... | Jeg drar forsiktig ...
*tug
@mine.scarf.use
pip: The scarf went up and never came back. Just like in '88. | Skjerfet dro opp og kom aldri tilbake. Akkurat som i åttiåtte.

@mine.door.look
pip: A door with no wall. It says "KNOCK FIRST". He goes round it when nobody is looking. | Ei dør uten vegg. Det står «BANK PÅ FØRST». Han går rundt den når ingen ser.
@mine.door.use digby.out
pip: I knock. From outside, Digby says: "Who's there?" No. That's MY line now. | Jeg banker på. Utenfra sier Digby: «Hvem er det?» Nei. Det er MIN replikk nå.
@mine.door.use
*sfx knock
*talk mine.knock
@mine.door.spoon
*play mine.door.use

@mine.digby.look
pip: A mole in a helmet. He can't see much, but he's very sure of it. | En muldvarp med hjelm. Han ser ikke så mye, men han er veldig sikker på det.
~mine.digby !met.digby
*set met.digby
digby(stern): Who's there? | Hvem er det?
pip: Pip, from the Sea Post. | Pip, fra Sjøposten.
digby(stern): You didn't KNOCK. | Du BANKET ikke.
pip: There's no wall. | Det er jo ingen vegg.
digby(proud): That's what the door is for. | Det er det døra er til.
~mine.digby digby.out
digby(stern): (from the other side of the door) Nobody? Are you still there? | (fra andre siden av døra) Ingen? Er du der ennå?
~mine.digby
digby(calm): Mind the marble. | Pass deg for marmoren.
? marble !digby.out once: What are you digging for? | Hva graver du etter?
digby(proud): Marble. The finest there is. It lies in two rows, twenty to a row. My father found it. He thought it was a piano. | Marmor. Den fineste som finnes. Den ligger i to rader, tjue i hver. Faren min fant den. Han trodde det var et piano.
? table !digby.out once: Is that table loose? | Er det bordet løst?
digby(proud): Since Tuesday! I hacked at it a bit, and then it began to rock. You can't BUY a table that rocks like that. | Siden tirsdag! Jeg hakket litt på det, og så begynte det å vippe. Man får ikke KJØPT et bord som vipper sånn.
*set clue.loose
*set clue.tuesday
? see !digby.out once: Do you know where we are? | Vet du hvor vi er?
digby(calm): In a mine. | I ei gruve.
pip: With a wet carpet? | Med vått teppe?
digby(calm): It came with the place. | Det fulgte med.
? knock !digby.out once: Do you get many visitors? | Får du mye besøk?
digby(sad): Nobody has knocked since my father moved out. I lie awake and listen. | Ingen har banket på siden faren min flyttet ut. Jeg ligger våken og lytter.
digby(happy): If somebody KNOCKS, I drop everything. Everything! It's the best there is! "Who's there?" It could be ANYBODY! | Hvis noen BANKER, slipper jeg alt. Alt! Det er det beste som finnes! «Hvem er det?» Det kan jo være HVEM SOM HELST!
*set clue.knock
? come digby.out once: You can come in again. | Du kan komme inn igjen.
digby(stern): Not until I've found out who it was! | Ikke før jeg har funnet ut hvem det var!
? bye end: I'll look around. | Jeg ser meg litt om.
digby(calm): With your eyes. | Med øynene.
@mine.digby.parcel
digby(think): If it's marble, it's mine. If it's a piano, it's my father's. | Er det marmor, er den min. Er det et piano, er den faren min sin.
*theory digby
@mine.digby.candle
digby(shock): Argh! LIGHT! Put it away, before somebody sees how it looks in here! | Argh! LYS! Legg det bort før noen ser hvordan det ser ut her!
@mine.digby.spoon
digby(stern): On the DOOR. | På DØRA.

~mine.knock
digby(glad): SOMEBODY KNOCKED! Who's there? | NOEN BANKET! Hvem er det?
? pip once: Pip. | Pip.
digby(happy): Pip who? | Hvilken Pip?
pip: Pip who's standing right here. | Pip som står rett her.
digby(sad): Oh. I can see that. You're no use. It has to be somebody I can't SEE. | Å. Ja, det ser jeg jo. Da er det ikke noe moro. Det må være noen jeg ikke SER.
*set clue.cantsee
? post once: The post. | Posten.
digby(happy): The post who? | Hvilken post?
pip: The post that's standing right here. | Den posten som står rett her.
digby(sad): It's the same one as before. | Det er den samme som i sted.
? cow once: A cow. | Ei ku.
digby(happy): A cow who? | Ei ku som hva da?
pip: A cow that... moo? | Ei ku som ... mø?
digby(stern): I can HEAR that you're not a cow. You need to practise. | Jeg HØRER at du ikke er ei ku. Du må øve.
? nobody: Nobody. | Ingen.
digby(happy): Nobody who? | Ingen hvem da?
pip: ... | ...
*wait 1
digby(think): Nobody WHO? | Ingen HVEM?
pip(sly): ... | ...
*wait 1.1
digby(shock): There's nobody there! I have to go out and see who it is! | Det er ingen der! Jeg må ut og se hvem det er!
*digbyout
digby(glad): (outside) NOBODY'S HERE! IT'S TRUE! | (utenfor) DET ER INGEN HER! DET STEMMER!
*set digby.out
*break
? bye end: Sorry. Wrong door. | Unnskyld. Feil dør.
digby(sad): That's what they all say. That is, nobody says it. Nobody comes. | Det er det alle sier. Det vil si, ingen sier det. Ingen kommer.

@mine.tug
*wait 0.8
granny: (far, far up) OI! | (langt, langt der oppe) OI!
pip(worry): Uh-oh. | Oi sann.
*pop
flan: OW! | AU!
*loud 1.6
pip(shock): I said CAREFULLY! | Jeg sa FORSIKTIG!
flan: ...Ith it out? | ... Er den uthe?
pip: It's out! You were very brave! | Den er ute! Du var kjempeflink!
flan: ...Do I get a coin? | ... Får jeg en mynt?
pip(important): The Sea Post has a department for that. | Sjøposten har en avdeling for det.

// ---------- it wakes up ----------
@top.stir.1
narr: (The whole island turned a little in its sleep. One down. Two to go.) | (Hele øya snudde litt på seg i søvne. Én i boks. To igjen.)
@top.stir.2
narr: (Something the size of a valley sighed. It was nearly morning. One to go.) | (Noe på størrelse med en dal sukket. Det var nesten morgen. Én igjen.)
@top.wake
*openeyes
pip(shock): ... | ...
wob(shock): ... | ...
granny(happy): Good morning, little one. | God morgen, lille venn.
flan: ...There's somebody on my nose. | ... Det er noen på nesa mi.
pip(proud): Sea Post! Parcel for you! Signature required! | Sjøposten! Pakke til deg! Må signeres for!
flan: ...It tickles. | ... Det kiler.
claw(proud): We interrupt the programme for a warning! Wind IN... | Vi avbryter programmet med et varsel! Vind INN ...
*inhale
flan: Aaah... | Aaah ...
claw(worry): ...wind in... | ... vind inn ...
flan: AAAAAH... | AAAAAH ...
claw(shock): ...and hold on to your HATS! | ... og hold på HATTENE!
*sneeze
*chapter 5

= rule.light.1 | Rule 100: The Sea Post doesn't own a big lamp. But somebody always does. Look out to sea. | Regel 100: Sjøposten eier ingen stor lampe. Men det er alltid noen som gjør det. Se ut mot havet.
= rule.light.2 | Rule 100b: To get a seagull to take something, it must belong to somebody. Somebody who's fond of it. | Regel 100b: Skal man få ei måke til å ta noe, må det tilhøre noen. Noen som er glad i det.
= rule.light.3 | Rule 100c: Tell Mine that the nightcap is the lighthouse's very own. | Regel 100c: Si til Min at nattlua er fyrtårnets helt egen.
= rule.sock.1 | Rule 101: If somebody is sitting on your letter box, find out what would make them get up. | Regel 101: Sitter noen på postkassa, må du finne ut hva som får dem til å reise seg.
= rule.sock.2 | Rule 101b: Clawdia leaves if the windsock stands still. Wax goes stiff in cold air. | Regel 101b: Klodia går hvis vindpølsa står stille. Voks blir stiv i kald luft.
= rule.warm.1 | Rule 102: Colleagues should be kept warm. Especially those with caramel. | Regel 102: Kolleger skal holdes varme. Spesielt de med karamell.
= rule.warm.2 | Rule 102b: In the bag: the candle and Wobbles. | Regel 102b: I veska: stearinlyset og Vingle.
= rule.smell.1 | Rule 103: Hold whatever smells good where it can be smelt. And hold on tight. | Regel 103: Hold det som lukter godt, der det kan luktes. Og hold godt fast.
= rule.digby.1 | Rule 104: Some people will leave anything for a knock at the door. | Regel 104: Noen forlater hva som helst for et bank på døra.
= rule.digby.2 | Rule 104b: Knock on Digby's door. If there's somebody there, he sees it. So say that there's nobody. | Regel 104b: Bank på døra til Digby. Er det noen der, ser han det. Så si at det er ingen.
= rule.tooth.1 | Rule 105: A loose tooth needs a thread. The longest thread on the island has an end down here. | Regel 105: En løs tann trenger en tråd. Den lengste tråden på øya har en ende her nede.
= rule.tooth.2 | Rule 105b: Tie the scarf to the table. Then pull it. Then watch your head. | Regel 105b: Knyt skjerfet til bordet. Dra i det. Pass så hodet.
`);
