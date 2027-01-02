import { story } from './script.js';

// Everything that is not tied to one chapter: menus, names, things in the bag, the contest, the rulebook, and what Pip says
// when there is nothing better to say. English | Norwegian.

story(`
= game.adventure | Pudding Island | Puddingøya
= adv.title | Pudding Island | Pudding Øya
= adv.tag | One parcel. One island. Sign here, please. | Én pakke. Én øy. Signer her, takk.
= adv.continue | Continue | Fortsett
= adv.last | The first day of school, again | Første skoledag, en gang til
= adv.new | New game | Nytt spill
= adv.newSub | starts over from the beginning | starter helt på nytt
= adv.titleHint | Stick up/down · [A]: choose | Pinne opp/ned · [A]: velg
= adv.loaded | The Sea Post carries on. | Sjøposten fortsetter.
= adv.chapter | Chapter {n} | Kapittel {n}
= adv.scene1 | A Small Parcel | En liten pakke
= adv.scene2 | Somebody in Charge | Noen som bestemmer
= adv.scene3 | Downstairs | I kjelleren
= adv.scene4 | The Weather and the Marble | Været og marmoren
= adv.scene5 | Sign Here | Signer her
= adv.doneAll | Delivered. 412 years late. | Levert. 412 år for sent.
= adv.theEnd | Delivered | Levert
= adv.tbcSub | The Sea Post apologises for the delay. | Sjøposten beklager forsinkelsen.
= adv.resValue | no longer on trial | ikke lenger på prøve
= adv.resDetail | Theories about the parcel: {n} | Teorier om pakken: {n}
= adv.v.look | Look at {x} | Se på {x}
= adv.v.talk | Talk to {x} | Snakk med {x}
= adv.v.take | Pick up {x} | Ta {x}
= adv.v.use | Use {x} | Bruk {x}
= adv.v.go | Go to {x} | Gå til {x}
= adv.v.useOn | Use {i} on {x} | Bruk {i} på {x}
= adv.v.useOnNothing | Use {i} on ... | Bruk {i} på ...
= adv.v.walk | Walk here | Gå hit
= adv.v.pick | Use {i} | Bruk {i}
= adv.h.look | look | se
= adv.h.talk | talk | snakk
= adv.h.take | pick up | ta
= adv.h.use | use | bruk
= adv.h.go | go | gå
= adv.h.walk | walk | gå
= adv.h.items | bag | veske
= adv.h.cancel | put away | legg bort
= adv.h.pick | take out | ta fram
= adv.h.skip | next | neste
= adv.h.close | close | lukk
= adv.help | Point with the stick or the mouse. [A]: do it · [B]: look · [C]: your bag. Stuck? Look in the rulebook. | Pek med pinnen eller musa. [A]: gjør det · [B]: se · [C]: veska. Står du fast? Slå opp i regelboka.
= adv.invEmpty | The bag is empty. | Veska er tom.

= who.pip | Pip | Pip
= who.grum | Grumbleton | Grumbleton
= who.gull | Seagull | Måke
= who.mine | Mine | Min
= who.granny | Granny Grumbleton | Bestemor Grumbleton
= who.mayor | Mayor Brulé | Borgermester Brulé
= who.wob | Wobbles | Vingle
= who.stan | Stan | Stein
= who.echo | The Echo | Ekkoet
= who.claw | Clawdia | Klodia
= who.digby | Digby | Digby
= who.flan | The island | Øya
= who.mum | Somebody bigger | Noen som er større
= who.crowd | Everybody | Alle

// ---------- the bag ----------
= item.parcel | parcel | pakke
= item.pen | Sea Post pen | sjøpostpenn
= item.spoon | wooden spoon | tresleiv
= item.book | rulebook | regelbok
= item.form | Form 9 | skjema 9
= item.barnacle | barnacle | rur
= item.porridge | spoonful of porridge | skje med grøt
= item.cosy | bell cosy | klokkevarmer

@item.parcel.look !quiet
narr: (TO: PUDDING ISLAND. THE ISLAND ITSELF. Signature required. This way up. No, the other way.) | (TIL: PUDDINGØYA. SELVE ØYA. Må signeres for. Denne siden opp. Nei, den andre.)
pip: I may not open it. I may not shake it. I may not lick it. That last one is a rule of its own. | Jeg får ikke åpne den. Jeg får ikke riste den. Jeg får ikke slikke på den. Det siste er en egen regel.
*noise blorp
pip(shock): It said BLORP. | Den sa BLORP.
*learn noise blorp
@item.parcel.look
narr: (TO: PUDDING ISLAND. THE ISLAND ITSELF. Posted: the date is smudged. It ends in "ago".) | (TIL: PUDDINGØYA. SELVE ØYA. Postet: datoen er utydelig. Den slutter på «siden».)
pip: It is wearing a bell cosy now. We both feel better about it. | Den har på seg en klokkevarmer nå. Vi har det bedre, begge to.
@item.parcel.look
pip: It smells a little. Egg? Time? Something with both in it. | Den lukter litt. Egg? Tid? Noe med begge deler i.
@item.pen.look
pip: The Sea Post pen. It writes only for the person the parcel is for. | Sjøpostpennen. Den skriver bare for den pakken er til.
pip: For anybody else, it makes a noise. I have been asked not to do the noise. | For alle andre lager den en lyd. Jeg har blitt bedt om å ikke lage lyden.
@item.pen.look
pip: I tried to sign for my own lunch once. It did the noise. It wasn't my lunch. | Jeg prøvde å signere for min egen matpakke en gang. Den lagde lyden. Det var ikke min matpakke.
@item.spoon.look
pip: My letter opener. They were out of letter openers. | Brevkniven min. De var tomme for brevkniver.
@item.spoon.look
pip: It can't open letters. On the other hand, it is very good at soup. | Den kan ikke åpne brev. Til gjengjeld er den veldig god på suppe.
@item.form.look !stampd
narr: (FORM 9: Permission to Be Heard Walking About. One: quiet feet. Two: quiet luggage. Three: a stamp.) | (SKJEMA 9: Tillatelse til å høres gå omkring. Én: stille føtter. To: stille bagasje. Tre: et stempel.)
@item.form.look stampd
pip: It says APPROVED, in a slightly sitting-down way. | Det står GODKJENT, på en litt sittende måte.
@item.barnacle.look
pip: A barnacle. Nobody in the world wants a barnacle. | En rur. Ingen i hele verden vil ha en rur.
@item.porridge.look
pip: Harbour porridge. It doesn't drip. It waits. | Havnegrøt. Den drypper ikke. Den venter.
@item.cosy.look
pip: A woolly hat for a bell. There is a label: "Made by Granny. Do not ring while wet." | En ullue til en klokke. Det står en lapp: «Laget av Bestemor. Må ikke ringes våt.»
@item.cosy+parcel
*wrap
@item.spoon+parcel
pip(stern): No opening. No peeking. And no stirring. | Ikke åpne. Ikke kikke. Og ikke røre.
@item.pen+parcel
pip: I'm not the island. I checked this morning. | Jeg er ikke øya. Jeg sjekket i morges.
@item.pen+form
pip: I am not supposed to fill it in myself. That's called "a career". | Jeg skal ikke fylle det ut selv. Det kalles «karriere».
@item.barnacle+parcel
pip: The parcel and the barnacle look at each other. Nothing in common. | Pakken og ruren ser på hverandre. Ingenting til felles.
@item.porridge+parcel
pip: Porridge on the parcel? Then it would be quiet, and I would be fired. | Grøt på pakken? Da blir den stille, og jeg får sparken.

// ---------- when there is nothing better to say ----------
@gen.look
pip: Yes. That is definitely one of those. | Ja. Det er absolutt en sånn.
@gen.look
pip: I look at it. It gets on with its day. | Jeg ser på den. Den fortsetter med sitt.
@gen.take
pip: The Sea Post brings things. It doesn't take things. That's a different firm. | Sjøposten kommer med ting. Den tar ikke ting. Det er et annet firma.
@gen.take
pip: That won't fit in the bag. I know what fits in the bag. I slept in it. | Den får ikke plass i veska. Jeg vet hva som får plass i veska. Jeg har sovet i den.
@gen.use
pip: I give it a friendly pat. It doesn't hurt to be known for that. | Jeg gir den en vennlig klapp. Det skader ikke å være kjent for det.
@gen.use
pip: Nothing happens. But it happens quietly, so I am learning. | Ingenting skjer. Men det skjer stille, så jeg lærer.
@gen.talk
pip: Hello! ...Not much of a talker. | Hei! ... Ikke så snakkesalig.
@gen.useOn
pip: I try it in my head first. My head says no. | Jeg prøver det i hodet først. Hodet sier nei.
@gen.useOn
pip: I can see how you got there. But no. | Jeg skjønner hvordan man kommer på det. Men nei.
@gen.useOn
pip: That would be a very short job, and a very long explanation. | Det ville vært en veldig kort jobb, og en veldig lang forklaring.
@gen.combine
pip: These two have nothing to say to each other. | De to har ingenting å si hverandre.
@gen.combine
pip: I hold them together. I let go again. Nobody saw that. | Jeg holder dem sammen. Jeg slipper igjen. Ingen så det.
@gen.parcel
pip: Excuse me, is this for you? ...No. It would have said. | Unnskyld, er denne til deg? ... Nei. Det ville stått der.
@gen.pen
pip: It has to be somebody who can hold a pen. Or be one. No, just hold. | Det må være noen som kan holde en penn. Eller være en. Nei, bare holde.
@gen.book
pip: I read it a rule out loud. It does not improve. | Jeg leser en regel høyt for den. Den blir ikke bedre av det.
@gen.person.parcel
pip: What do you think is in it? | Hva tror du er i den?
@gen.spoon
pip: A tap with the spoon. Tock. It sounds like the thing it is. | Et lite dunk med sleiva. Tokk. Det låter som det det er.

// ---------- the contest ----------
= act.title | The straight-face contest | Alvorskonkurransen
= act.cheeks | Pip is holding it in | Pip holder latteren inne
= act.notes | Pip's notebook | Pips notatbok
= act.go | Go! | Kjør!
= act.leave | Not now | Ikke nå
= act.face | Face | Fjes
= act.noise | Noise | Lyd
= act.hat | Hat | Hatt
= act.new.face | New face: {x} | Nytt fjes: {x}
= act.new.noise | New noise: {x} | Ny lyd: {x}
= act.new.hat | New hat: {x} | Ny hatt: {x}
= act.face.cod | The Startled Cod | Den skremte torsken
= act.face.lick | The Long Lick | Det lange slikket
= act.face.grump | The Grumbleton | Grumbletonen
= act.face.gums | No Teeth Today | Uten tenner i dag
= act.face.important | Somebody Important | En viktig person
= act.face.stone | Nothing at All | Ingenting i det hele tatt
= act.face.teeth | All of Them at Once | Alle på en gang
= act.noise.squeak | The squeaky shoe | Skoen som piper
= act.noise.blorp | The parcel | Pakken
= act.noise.horn | The foghorn | Tåkeluren
= act.noise.mine | The seagull | Måka
= act.noise.rasp | The wrong signature | Feil underskrift
= act.noise.hmm | The thoughtful hmm | Det kloke hm-et
= act.noise.drip | The tap at night | Krana om natta
= act.hat.tiny | A thimble | Et fingerbøl
= act.hat.bucket | A bucket | En bøtte
= act.hat.starfish | A starfish | En sjøstjerne
= act.hat.sock | A sock | En sokk
= act.hat.doily | A doily | En kakeserviett
= act.hat.lid | A glass lid | Et glasslokk
= act.hat.cream | Whipped cream | Pisket krem
= act.sound.squeak | squeeeak | piiip
= act.sound.blorp | BLORP | BLORP
= act.sound.horn | BOOOOP | BØØØØØ
= act.sound.mine | MINE! | MIN!
= act.sound.rasp | PFFFRRRT | PRRRFFFT
= act.sound.hmm | hmmmMMMmm | hmmmMMMmm
= act.sound.drip | plip ... plip ... plip | pling ... pling ... pling

= rule.none | Rule 1: The post must arrive. That's the whole rule. The rest of the book is about how. | Regel 1: Posten skal fram. Det er hele regelen. Resten av boka handler om hvordan.
= adv.skip.idea | Then Pip has a brilliant idea... | Da får Pip en strålende idé ...
= adv.skip.pocket | Oh! That was in my bag all along? | Oi! Lå den i veska hele tiden?
= adv.helped | Puzzles skipped: {n}. Solve every one in a new game to win it. | Gåter hoppet over: {n}. Løs alle i et nytt spill for å vinne det.
`);
