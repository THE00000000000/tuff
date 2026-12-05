# Rift

A first-person, skill-based melee arena built with Three.js. The world has torn open, stones drift upward into the dark, and shadow beasts crawl out of the glowing fissures.

## Combat

- **Click** to thrust at the crosshair. **Hold and move** to slash: while the button is held, the weapon drives toward wherever the cursor is right now, as fast as that weapon can accelerate and move. It brakes onto the cursor without overshooting. Heavy weapons trail behind the hand and whip through.
- **Parry** by meeting a strike with your blade while the beast's claws or fangs burn red. A fast meet is a perfect parry. Every parry heals 10 vitality, a perfect one 15, and a parried beast is stunned (1.5 s, or 2.5 s for a perfect parry).
- **Return projectiles**: swing through a Witch's orb or a Spitter's acid to send it back.
- **Jump** over low sweeps and Gorehorn shockwaves, **double jump** in the air, **dash** through a Gorehorn's charge.
- **Head hits** deal 1.5× damage (2.5× with the Battle Axe). Staggered beasts take 1.6× (3× with the Dagger).
- **Thrusts** snap out a little past full reach and settle back, and your body steps in behind the point (about half a metre, less with polearms; backing away cancels the step). A thrust deals 15% more than before, drives the beast straight back along the line of the point (half again as far as a cut), and builds stagger half again as fast. It also carries past its point: a beast up to about 0.6 m beyond the tip (0.75 m with the pike) is still struck, at 75%. A point that meets a beast early in its drive still lands at least 70% of the thrust. **Finisher:** a run of thrusts, each started within about half a second of the last one landing home, builds up, and the third is a finisher. It deals 1.6×, snaps out faster and farther, carries three times as far past the point at full force, steps you in twice as far (1.5× with long weapons), throws the beast back hard, and staggers any ordinary beast outright (a 35% chance against Alphas and mini-lords; lords only recoil). A gust of air leaves the point with every thrust; the finisher's carries a ring of displaced air. The pike's held, continuous thrusts count toward finishers too.
- **Hit effects.** A cut leaves a curved streak of light across the beast along the line of the swing; a thrust drives a spike of light straight through it. Every blow flares into a star at the point of contact, throws hot sparks the way the blade was moving, and spatters the beast's ichor. Head hits flare gold, and heavy blows and finishers push out a ring of air.

### Weapons

You start with the Long Sword; the reliquary unseals the rest. Damage is with no Keen Edge (each level adds 15%) and does not grow with the wave. Every weapon's base damage is now 20% higher than it was, and the Thrust column includes the thrust's new 15% (a finisher deals 1.6× that).

**Close range with long weapons.** A beast standing inside a long weapon's reach meets the shaft rather than the head. Shafts and hafts strike at 50–70% of the head's force (axe and hammer 50%, pike 55%, reaper and spear 60%, guandao 70%). If the head reaches the beast later in the same swing, the blow is made up to what the head would have dealt. A polearm thrust (pike, spear, guandao) drives straight down your line of aim: a beast on that line inside the head's reach takes 75% of the thrust, and a beast the head reaches takes all of it.

| Weapon | Base | Slash (slow → full speed) | Thrust | Reach | Perk |
| --- | --- | --- | --- | --- | --- |
| Long Sword | 31 | 9 → 37 | 36 | 1.13 m | **Versatile.** Parry window 30% wider |
| Katana | 30 | 11 → 43 | 26 | 1.10 m | **Concentrated slash.** Every 4th hit deals double damage and always staggers (lords excepted) |
| Dagger | 17 | 5 → 18 | 26 | 0.85 m | **Opportunist.** Triple damage on staggered beasts |
| Dao | 26 | 9 → 37 | 15 | 1.04 m | **Flow.** Each hit within 0.6 s of the last adds +10%, with no limit |
| Sickle | 18 | 7 → 27 | 4 | 0.83 m | **Hook.** Every slash adds a bleed stack; each stack bleeds 2 every 0.5 s (raised by Keen Edge), and each new hit keeps all the stacks going for another 3 s |
| Battle Axe | 46 | 17 → 66 | 16 | 1.10 m | **Bash.** Head hits deal 2.5× |
| War Hammer | 53 | 16 → 64 | 27 | 1.10 m | **Concuss.** Any hit breaks an ordinary beast's wind-up; 20% chance against an Alpha, 10% against a lord early in an attack |
| Great Sword | 50 | 16 → 66 | 49 | 1.50 m | **Bulwark.** Parries from 75% farther out; returns shots from 35% farther |
| Reaper | 40 | 16 → 62 | 9 | 1.65 m | **Harvest.** Every kill restores 6 vitality, +1 per level of Bloodletting |
| Pike | 41 | 4 → 15 | 73 | 2.60 m | **Reach.** A fully extended thrust that lands with the head deals double (146); a beast too close for the head still takes 75% of a normal thrust (55). Hold the button to keep thrusting, about two thrusts a second, while you walk |
| Spear | 34 | 6 → 22 | 53 | 1.90 m | **Air reverence.** A rising slash throws beasts into the air and stuns them for 1.3 s (not lords or Alphas); they take 20 when they land (raised by Keen Edge) |
| Guandao | 44 | 14 → 88 | 40 | 2.05 m | **Momentum.** Damage climbs very steeply with the speed of the part that lands, so the far end of a fast swing hits hardest (88 at the tip, about 53 three-quarters along; about 30 at the tip at half speed) |

## Spells

Only your **weapon** draws **remanence** (the bar holds 100): blade hits and shots you strike back. Spells, bleeding and parries give none. It flows in continuously with every point of damage, in proportion to the share of the beast's vitality you take, at these rates per quarter of its vitality: ghoul, witch, shrike or spitter 2.25; hound 1.5; crawler 0.75; gorehorn 6; Gorehorn Alpha 22.5; a lord 75 (so a hit taking 10% of a ghoul's vitality gives 0.9). Damage beyond the vitality a beast has left gives nothing. **Hold Q** to open the **Field** and trace a glyph with the mouse button held down; **release Q** to cast what you drew. Casting is free: the only cost is the Field itself, which takes 10 remanence to open (you need more than 10), then burns 18 a second while open and collapses if the bar runs dry. The world keeps moving and you cannot strike while it is open. Stronger spells have harder glyphs. Each glyph is one stroke, except the cross (two strokes) and the sealed X (a ring and two strokes, in any order). Recognition reads the shape's structure (straight or curved, closed or open, its corners, self-crossings, inward bends and how many times it winds), then matches it against templates, so sloppy, tilted or stretched drawings still work. A one-stroke glyph drawn in pieces that meet end to end (a triangle as three lines, say) is joined and read as one shape. Spell damage grows with the wave.

You start with **Rift Step** and **Severing Wave**. The other spells are unsealed from the **spell chest** in the Collection for 20 rift shards each, and stay yours for good. The altar shop sells **Focus** (the Field drains 8% slower, compounding) and **Arcana** (+15% spell damage per level).

| Glyph | Spell | Effect |
| --- | --- | --- |
| Vertical line | Rift Step | Tear 7 m forward, cutting everything on the path for 40 and staggering it; untouchable while passing |
| Horizontal line | Severing Wave | A 4 m crescent sweeps 30 m ahead, cutting beasts for 24 (no stagger) and destroying projectiles |
| Cross (2 strokes) | Mend | Heal 15% of your vitality |
| Circle (ovals, overshoots and loops drawn twice are fine) | Aegis | A 3 s ward that absorbs every strike, beam, marking, shockwave and projectile that reaches you (projectiles are destroyed, not returned; the attacker is not staggered) |
| Triangle | Shardburst | Three rings of crystal spikes to 10 m, 42 to every beast they reach (tossed up, but not stunned) |
| Peak ^ | Upheaval | No damage: everything within 14 m is hurled up and slammed down, stunned for 2.2 s; lords and Alphas are stunned for 0.8 s (a lord's current attack is broken off) |
| Lightning bolt | Stormcall | Eight bolts on the nearest beasts, 20 each, chaining to neighbours within 3.2 m for 10 |
| Square (rectangles, rounded corners, four separate lines are fine) | Sanctum | 10 s warded square: beasts inside move at 80% speed and burn for 10 a second, you heal 4 a second, projectiles destroyed |
| Infinity ∞ | Spectral Blades | Six orbiting blades for 10 s, 10 a cut (no stagger; they do not catch projectiles) |
| Hourglass (one stroke) | Stillness | Freeze beasts and projectiles within 20 m for 4 s (lords and Alphas 2 s); frozen beasts take +30% damage and carry on as soon as they thaw |
| Spiral, two full turns | Singularity | No damage: a black star pulls beasts and projectiles within 15 m in for 4 s, holding them, then implodes and flings them away |
| Five-point star | Starfall | Twenty-four stars fall on nearby beasts over 4 s, 16 each within 2 m of where they land |
| Sealed X: a ring and two strokes | Judgement | Every beast within 20 m loses 40% of its vitality; the weakened are executed |

## Beasts

| Beast | Behaviour |
| --- | --- |
| Ghoul | Hunched claw-fiend: sweeps, diagonals, overheads, low sweeps, uppercuts, two- and three-hit combos, and a leaping overhead |
| Shade Hound | Quadruped: single, double, feinting and long-range pounces |
| Crawler | Spider-like, arrives in packs of three: low lunges, long lunges, feints and double bites |
| Gorehorn | Horned brute: heavy combos, ground slams that send out a shockwave, and a lowered-horn charge. |
| Hollow Witch | Floating caster: single orbs, three-orb volleys, fans and a slow homing orb |
| Spitter | Bloated beast: arcing acid, scattered triple shots and rapid double spits |
| Shrike | Winged hunter that circles high overhead, drops low, then dives: single dives, feints that pull up, and double dives. Any hit knocks it out of the air and leaves it stunned on the ground for a few seconds |

Attacks are chosen by distance with some randomness. Wind-ups vary in length, some strikes are held a beat before they land, and from wave 3 beasts can feint into a different attack.

**Up close, every beast is a more detailed model.** Each is built twice: the plain model seen from afar, and a finer one (smoother shapes plus a detail pass) worn by the six nearest beasts within about 17 metres. The two share one skeleton, so the swap is seamless. The detail pass adds:
- **Ghoul:** exposed ribs, a breastbone and collarbones, spine knobs, cheekbones, ear spines, fangs, glowing scars from its eyes, elbow and knee spurs, forearm scutes, knuckles, dewclaws and barbed tendrils.
- **Gorehorn:** riveted shoulder plates, ridged horns, an iron nose ring, glowing nostrils and chest scars, bony studs across its hump, ribs, iron wrist shackles trailing broken chain, an iron belt, a serrated horn blade, and knee and heel spikes.
- **Shade Hound:** a mane down its neck and shoulders, ribs ridging its flanks, hip bones and shoulder blades, brow spikes, cheek ridges, fangs, glowing scars, toes and a barbed tail.
- **Crawler:** banded plates and a glowing sigil on its abdomen, bristles, spined legs with knobbed joints, palps and ringed fangs.
- **Hollow Witch:** a seamed robe with a bone hem, bands of glowing runes at hem and collar, a belt hung with charms, a bead necklace and pendant, a trimmed hood, glowing cracks down her face, a ring for her crown, and bone hoops round her orb.
- **Spitter:** glowing pustules and veins over its sac, a fleshy collar, bony studs, a ring of teeth round its maw, dripping slime, a brow ridge, and spined, knobbed legs.
- **Shrike:** veined wing membranes, wrist claws, a ruff of spines, a bladed tail, extra eyes, a serrated beak and bristled legs.

Every beast also has procedural surface relief: wrinkled hide, fur, chitin scutes, porous bone, woven robes.

Ghouls, Gorehorns and hounds plant their feet as they walk, step by step, like the lords, so their feet no longer slide.

Every wave, every beast gains health, damage and speed, winds up faster, attacks more often and arrives in larger numbers. Health climbs steadily (about 2.1× by wave 10, 4.1× by wave 20, 6.7× by wave 30 and 19× by wave 60), while damage keeps accelerating close behind it: about 1.9× by wave 10, 3.2× by wave 20, 4.9× by wave 30, 7× by wave 40 and 12× by wave 60. Combos and feints become more common. From wave 4, gold-rimmed elites appear.

### Each place's own beasts

The beasts above haunt the Rift. Every other place sends its own: they come in as the act goes on (a new kind every chapter or two), and from the middle of an act on all of them can appear. In the Sundered Sanctum each side sends its own kinds: heaven's come in on the white marble, the storm's on the black rock.

| Place | Beasts |
| --- | --- |
| **The Inferno** | **Devil**: fork thrusts and sweeps, and a spray of fire at medium range · **Lava Goblin**: small and floating; lobs lava blobs that burn you for 3 s (three at a time later in the act) · **Ashmin**: a dark puff of ash that dashes into you · **Magma Slime**: climbs out of the lava, lobs magma, and once you stay within 2 m of it for 2.5 s it bursts · **Lava Golem**: big and slow; throws boulders from afar and punches and slams up close · **Magma Fish**: swims through the ground and lava, surfacing to fire a red magma laser; after the laser it hangs above the surface for 1 s before diving again, which is your chance to hit it |
| **The Alluring Garden** | **Gardener**: a straw hat pulled down so low only its eyes glow; armed with a pitchfork (thrusts), a shovel (chops and swings, a combo ending in a ground slam) or shears (quick snips) · **Moth**: comes in threes, flying at your height, and darts into you · **Sparrow**: like a shrike but smaller, faster and frailer, in pairs · **Chomper**: a rooted flytrap that coils back and whips forward to bite · **Chrysanthemum**: rooted; fires a fan of petals (5, then 7 later in the act) · **Serpent**: long and purple, hidden low in the grass until it rears and lunges; its bite leaves *venom* · **Ent**: a slow tree-giant; swings its arms, pounds the ground to send out a shockwave, and sends roots bursting up under your feet (each marked on the ground first) |
| **The Ossuary** | **Skeleton**: throws bones; a bone sword up close · **Zombie**: crawls out of the graves; every bite and slash *poisons*, and it retches a stream of vomit at you (up to about 4.5 m) that burns and poisons you for 3 s · **Ghost**: appears to blow a gale that hurls you back; when its gale lands it stays visible for a second longer. A ghost has 1 vitality, whatever the wave: any blow that reaches it while it shows destroys it · **Soul Grappler**: traces a ring round you; stay in it for 0.6 s and your soul is *seized*. Jumping clears it: time in the air doesn't count, and you can't be seized mid-jump (it also throws homing wisps) · **Werewolf**: claws, three lunges in a row, and a howl that calls wolves out of the ground (the wolves die with it) · **Wyrmling**: a small bone snake that swims in the ground, surfacing to spit shards or bursting up under your feet |
| **The Hollow Hall** | **Castle Guard**: quick on its feet, with fast longsword combos · **Castle Archer**: one fast arrow, a three-arrow volley, or arrows raining on where you stand · **Wizard**: fireballs, lightning called down on you, and a ring that mends every beast within 16 m by 30% · **Bat**: dives fast; a bite that lands heals it completely and leaves you *bleeding* for 1.5 s; any weapon hit knocks it down · **Vampire**: blinks around, throws homing dark orbs, claws, and up close latches on to drink your blood (healing itself); every one of its attacks leaves you *bleeding* for 3 s · **Cursed Knight**: rides a ghost horse round the hall, then charges at full speed to run you through with its lance. Caught on the lance tip, you are carried along on it, stunned, for a second before it flings you off; rears and stamps if you get close |
| **The Sundered Sanctum: heaven** | **Priest**: calls pillars of light down on you, quickly (the marks appear about a quarter of a second after it raises its staff), and fires fans of very fast holy motes; both leave *holy fire* · **Holy Knight**: big but quick on its feet; greatsword and shield. A blow that lands on the shield is turned aside (and now and then answered at once); its strikes leave *stigmata*; it also drives in behind the shield · **Half Angel**: a half-grown Seraphim, about a third of its size (some 4 m across), built from the same feathers, eyes and old gold: three half-feathered wings a side where the Seraphim has five, their bones still bare and pricked with pin feathers, a column of eyes with only the great eye and the pair above it open (the two below are still sealed under skin), and half a wheel of gold with three eyes in its rim. It labours to stay in the air and has a great deal of vitality (half again what it had); it charges at you, calls pillars of light (no holy fire) and scythes at you with its lower wings. Strike the great eye for a head hit · **Heavenly Soul**: a translucent golden soul; either rushes you, or keeps away and burns you with a heavy laser of light (a short glow warns you first); 40% of blows pass straight through it |
| **The Sundered Sanctum: storm** | **Demon**: big; trident combos, a sigil under your feet that *curses* you, and a spray of acid that *corrodes* · **Thunder Spirit**: a floating orb of lightning; calls a heavy bolt down on you, or hurls itself at you; both *electrocute* · **Spiritual Demon**: a laser from its third eye that *slows* you, and a ring round you that sends you into *chaos* if you stay in it for 1 s · **Hell Ghoul**: black liquid barely holding a shape, and fast; lunges and spits black bullets. It takes no knockback and can't be staggered or stunned by spells; only a parry stuns it, for half as long |

### Mini-lords

Halfway through every act (chapter 5 of 10 in Story, the third wave of each five in the endless mode) a mini-lord joins the wave, announced with a banner and its own health bar. It has the place's look and fights alongside the others.

| Place | Mini-lord | What it does |
| --- | --- | --- |
| The Rift | **Gorehorn Alpha** | A huge Gorehorn, half again as big, with far more vitality and heavier blows |
| The Inferno | **Elite Devil**, Lord of the Brimstone Fork | A faster, tougher devil. A strike that lands launches you into the air, and it follows you up to strike again |
| The Alluring Garden | **The Ancient Ent**, Oldest of the Garden | A giant ent hung with moss and blossom. Heavy blows, a ground-pound sending out three huge shockwaves, roots under your feet and two rings of roots round itself. Can't be knocked back, and slowly grows back its vitality (0.65% a second), so keep at it |
| The Ossuary | **The Beholder**, Eye of the Ossuary | A floating eye with tentacles: a laser gaze, a sweeping beam, soul grips and tentacle lashes. Near death it begins to swell: get 7 m away before it bursts |
| The Hollow Hall | **The Fallen Hero**, Last Knight of the Hollow Crown | An old knight with a torn blue cape and a greatsword. Rushes you, leaps in with a jumping slash, and parries about a third of your blows, answering at once |
| The Sundered Sanctum | **Cerberus**, Warden of the Sundered Gate | A three-headed hound, collared and spiked. Single, double and triple bites, head sweeps, pounces that land with a shockwave and a charge. Its three heads breathe in turn: fire on the left (*burning*), lightning from the middle (*electrocuted*) and acid on the right (*corroded*). It also lobs brimstone from all three mouths, and howls up two rings of hellfire round itself. Can't be knocked back |

### Status effects

Some attacks leave an effect on you. Each shows as a small icon above your health bar while it lasts. Damage over time is listed at the start and grows with the wave just as the beasts' damage does. The Aegis ward keeps all of them off you. They all clear at the end of a wave.

| Effect | From | Lasts | What it does |
| --- | --- | --- | --- |
| Burning | Lava goblins, the Elite Devil, Cerberus's fire | 3 s | 4 a second |
| Poisoned | Zombies (their vomit: 3 s) | 4 s | 3 a second, and no healing of any kind |
| Bleeding | Vampires (3 s), bats (1.5 s) | 3 s | 4 a second, and no healing |
| Venom | Serpents | 4 s | 4 a second (healing still works) |
| Holy fire | Priests; every attack of the Seraphim not listed under stigmata | 3 s | 5 a second, no healing, and no spells (the Field won't open) |
| Stigmata | Holy Knights; the Seraphim's lances, wing-scythes, feather volleys, choir, sign of the cross and descent | 2 s | Everything you do runs at 70% speed, and no healing |
| Corroded | Demons' acid, Cerberus's acid | 5 s | 6 a second for each layer; layers stack, and each new one restarts the timer |
| Cursed | Demons' sigil | 6 s | Every hit you take deals 30% more |
| Electrocuted | Thunder spirits, Cerberus's lightning | 3 s | Your movement and attacks seize up for a moment every half second or so, then carry on |
| Chaos | Spiritual demons' ring | 2 s | Your steps go astray; afterwards you can't be thrown into chaos again for 1 s |
| Slowed | Spiritual demons' laser | 2 s | You move at 70% speed |
| Soul seized | Soul Grapplers' ring (0.6 s inside it, on the ground) | 1 s | You're stunned (and take a hit); afterwards your soul can't be seized again for 1 s |
| Stunned | The Cursed Knight's lance | 1 s | You hang on the lance tip and are carried along, then flung off |

## Rift Lords (bosses)

In the endless mode, every fifth wave (5, 10, 15, …) is a boss wave (in Story, each act ends with its own lord instead): one Rift Lord and nothing else, always in the same order: the Weaver (wave 5), Gravemaw (10), Vesper (15), the Hollow King (20), the Ossuary Wyrm (25) and the Seraphim (30), the last lord. The cycle then repeats (the Weaver on 35, Gravemaw on 40, and so on to the Seraphim on 60). Each stretch of five waves is fought in the place of the lord that ends it, so when a lord falls the run moves on (behind a fade, during a longer break) to the next lord's place: waves 1–5 in the Rift, 6–10 in the Inferno, 11–15 in the Alluring Garden, 16–20 in the Hollow Hall, 21–25 in the Ossuary, 26–30 in the Sundered Sanctum, then back to the Rift. Trying again after a fall starts over in the Rift. The boss music (Zombie World) plays only during these fights.

- **Telegraphs.** Every attack is announced. A glowing weapon or talon can be parried. Only two kinds of attack are marked on the ground before they strike: whatever comes down from the sky (Vesper's moonfall, Gravemaw's meteors, flares and embers, the Weaver's venom rain, the Hollow King's rain, and the Seraphim's lances, pillars, sun and sanctum strikes and its dive in descent), and the scan of a beam before it fires (every sweeping beam's cone, and judgement's ring and spots). Those markings fill up and then strike: step out, or dash through them (a dash makes you briefly untouchable). Everything else (stomps, slams, charges, fissures, eruptions, breath, whirls, threads and leap landings) strikes with the same timing and damage but is not marked: read the lord's wind-up. Lingering ground effects, such as fire, webs, burning ground and a lord's arrival, are not warnings and stay visible. Expanding rings, skimming walls of shards or dust, threads and sweeping beams can be jumped. Orbs and shards can be swung back.
- **Parries.** A perfect parry makes the lord reel and abandon its attack. There is no posture meter: lords never collapse, so the fight is won on vitality alone. The Hollow King now turns about a quarter of your blows aside with his own blade (at most once every 2.4 s), recoiling and striking back sooner than usual.
- **Enrage.** At half vitality the lord roars, sends out a shockwave, speeds up and unlocks new attacks; several attacks also gain extra strokes, volleys or beams.
- **Pressure.** Lords move 40% faster and turn 35% faster than their base speed, wind up about 14% faster (28% when enraged; the Hollow King winds up a further 10% faster and the Seraphim a further 20% faster), wait about half as long between attacks, and often chain one attack straight into the next (30% of the time, 50% when enraged); cooldowns are 38% shorter.
- **Gap closers.** The Hollow King, Gravemaw and the Weaver will not let you keep your distance. When you are far away the King leaps onto you from any distance (Kingsfall steers toward you through the first part of the flight, its landing circle following you, then commits), Gravemaw charges at you, running long enough to reach you, and the Weaver pounces onto you from anywhere in the arena. Vesper, the Wyrm and the Seraphim are happy to fight you at range.
- **Beams.** Boss lasers hit hard: every damaging beam deals 2.6 times its listed damage and ticks every 0.2 s. Sweeping beams (Vesper's halo beam, the Seraphim's gaze, Gravemaw's lantern) aim through a point at chest height above the ground where you stand, at your current distance, then run on past you until they meet the ground (or off over the edge of the arena). So however far away you are, and whatever the ground does between you, they neither sail over your head nor bury themselves in the ground short of you: jump them or get outside the fan. The Seraphim's judgement fires three beams at once into a ring marked round you: the three spots they burn into wheel round its middle a third of a turn apart, swinging in toward it and out to its edge so they rake all of it, and from the moment it is cast the ring chases where you are heading at 5.8 m/s (6.4 m/s when enraged), a little over your running pace of 5.4 m/s, so it cannot simply be outrun. The ring and the spots are marked on the ground and move with it. Weave through the gaps between the beams, or dash: standing in it is fatal. Its radiant gaze sweeps three beams across its fan together, a third of a second apart, at about 1 radian a second, so it is hard to outrun across the fan: get outside it, or jump the beams.
- **The Seraphim's heart.** When the Seraphim comes down, it leaves its heart where it touched the ground: a shining ball of gold light hanging over the floor, ringed by two small wheels of old gold, with a thread of light running up from it to the Seraphim. **The Seraphim itself can't be wounded**: your blade passes through it like light, and spells that reach it do it no harm. Every wound has to be struck into the heart, which passes it on in full (weapon hits on the heart give remanence as a lord does; spells that reach the heart, bleeding and shots you strike back into it count too). The heart can't be moved, stunned or killed on its own, and it goes out when the Seraphim falls. So the fight is a tug of war: the Seraphim fights wherever you are, and you have to get back to its heart to hurt it.
- **The Seraphim's afflictions.** Its heavenly lances, wing-scythes, feather volleys, choir rings, sign of the cross and descent leave *stigmata* (2 s at 70% speed, no healing); everything else it does (its gaze, judgement, pillars, wingtip storm, sanctum, the thousand eyes, its sun and its roar when enraged) leaves *holy fire* (3 s of burning, no healing and no spells).
- **Resistances.** Lords cannot be knocked back, launched or pulled, and most stunning spells only jolt them; Upheaval is the exception, stunning a lord for 0.8 s and breaking off its attack. Judgement takes 7% of a lord's vitality (15% of an Alpha's) instead of 40%, and Stillness freezes a lord for 2 seconds.
- **Remanence.** Every blow your weapon lands on a lord (or a shot it strikes back) gives remanence at 75 per quarter of its vitality, paid continuously with the damage: about 3 for each 1% of its vitality, some 300 across a fight.
- **Reward.** +15 extra rift shards and full vitality. Lords deal 90% more damage than the shared curve alone would give (the Hollow King 15% more again). Their damage grows on the same curve as the beasts', and their vitality on a steeper one of its own (wave 10 lords have about 1.5× the vitality and 1.39× the damage of wave 5 lords; wave 30 about 5× and 3.6×; wave 60 about 14× and 9.1×).
- **Vitality at wave 5.** Hollow King 5,400 · Vesper 4,600 · Ossuary Wyrm 5,100 · Gravemaw 6,000 · Weaver 4,800 · Seraphim 9,000 (before wave scaling: each lord grows with the wave it appears on, so the King on wave 20 and the Seraphim on wave 30 are far tougher than these figures).
- **Detail.** Every lord is built at higher tessellation than ordinary beasts and carries a fine-detail pass: trim, rivets, filigree, chains, teeth, claws, fur, bristles, runes and cracks modelled as geometry, plus procedural surface relief per material (hammered metal, cellular cracked stone, porous bone, chitin scutes, fur strands, woven cloth and mail, wrinkled hide, crazed porcelain, engraved gold) computed in the shader from each part's own coordinates, so it needs no textures and fades out with distance so it never shimmers. All detail variants share one shader per mesh type, compiled during the loading warm-up. Fine parts skip the shadow pass.
- **Animation.** The King, Gravemaw and the Weaver plant their feet and step (two-bone leg reach with alternating gait groups), so feet never slide and knees bend under crouches and slams; the King moves as one body: his pelvis rises and drops with each footfall, shifts over the standing foot and turns with his stride while his chest turns back against it; he leans into his speed and into turns (head and chest lead, hips follow), breathes, keeps his eyes on you, lowers his hips as he speeds up so his long strides land where they are planted, and his free arm swings against his stride; the sword trails the turn of his shoulders and drifts while he stands; poses blend over several frames and settle without wobble; his sword strokes travel through the space in front of him at body height and he steps into every swing, so they connect; his cape and tabard are swinging cloth chains; Gravemaw's body rolls and its head bobs with each step; for every lantern attack (fireballs, meteors, the lantern beam, ember rain) it bows its head and the lure arcs forward over its snout, holding the lantern out in front of its face, burning brighter; the lantern always hangs straight down from the lure and swings like a pendulum; Vesper's wings bend and trail as they beat; a slithering wave rolls down the Wyrm's body; heavy impacts compress and recoil the body.

| Lord | Look | Attacks (phase 2 attacks in italics) |
| --- | --- | --- |
| The Hollow King | A giant knight of hammered, rift-cracked plate trimmed and riveted in gold, with a burning hollow in his chest, filigree, a mail skirt, gauntleted fingers, a jewelled helm, a runed greatsword with a wrapped grip, and a crown of spectral blades | Overhead cleave that splits the ground ahead in three cracks (five when enraged) · horizontal sweep, always reversed into a second stroke that throws a crescent when enraged or when you are not close · three-hit combo ending in a shockwave and three cracks running ahead · Execution: four strokes without a pause, the last cracking the ground in a cross · Grave March: a crack that runs after you and bursts in a ring · whirling blade advance, longer than before (parry it) · crescent of skimming blades (jump it) · crown volley (six fast blades in a fan, wider when enraged; returnable) · Grave March's crack runs after you for longer · Kingsfall leap onto you from any distance, its landing cracking the ground in three directions (five when enraged) · four fissures radiating along the ground (six when enraged) · *Judgement Rain of spectral swords* · *charging thrust* |
| Vesper, the Moth Seraph | A hovering, furred moth-angel on four painted luminous wings (scales, bands, branching veins, eyespots, a margin of crescents), with faceted compound eyes, a coiled golden proboscis, barbed antennae and a rune-ringed halo, shedding glowing dust | Fan of light orbs · scattering fans offset from each other · spiral bloom of orbs · talon dive · swooping talon passes, one after another · wing gale that hurls you back · walls of moth-dust rolling along the ground (jump them) · halo beam that sweeps across the ground (two crossing beams when enraged) · pillars of moonlight · a landing to rest (strike her then) · *homing moths* · *nova: a shockwave and a ring of orbs* |
| The Ossuary Wyrm | A bone serpent some 33 metres long, forty-four ribcages with a soul burning in every cage, that swims through the ground; its skull has ringed horns, glowing sutures, spurred sockets, a crest and a second row of teeth, and its tail ends in a bone fin | Lunging bite · fan of bone shards · homing skull-lights and a skimming row of shards · soulfire breath (reaching 20 m) that leaves the ground burning · burrow and erupt beneath you · Grave Tide: it bursts up beneath you three times running · breach along a line · bone spears falling in lines that cross where you stand · encircling coil (jump the body) · *bone spikes erupting all around* · *rearing body slam* |
| Gravemaw, the Lantern Behemoth | A stone-shelled quadruped with a furnace maw and an angler's lantern of embers; rift-glass crystals break through its cracked shell, chains are slung over its back, runes are burned into its flanks, and it has iron-banded tusks, clawed toes and a stalactite beard; its heavy tail grows out of its haunches in one tapering, drooping piece, plated with stone, ending in a club | Tusk gore · rearing stomp with a shockwave · rampaging charge · rampage: charge, turn, charge again · lantern fireballs that leave fire behind · meteors lobbed at where you are about to be · lantern beam that sets its path burning · furnace breath (reaching 20 m) · belly slam · tremor: stomps that split the ground in six turning lines · *ember rain* · *triple quake* |
| **Seraphim** (always the last lord) | Modelled on the engraving of the six-winged seraph: ten great dark wings, five a side, two raised in a U around a bright opening, one held out level and two angled down, so the whole figure is an X; each is a raptor's wing bent at elbow and wrist, built from about 300 individually placed feathers (scaled leading edge, three rows of lesser coverts, median and greater coverts, secondaries, tertials, scapulars, an alula, and twelve primaries spread like fingers), with a white panel round every wrist. Every feather is its own cambered, curved, slightly twisted blade cut from a painted atlas of eight feather kinds drawn like an engraving (hatched barbs, pale shafts and worn edges, splits in the vane) with a normal map so the barbs catch the light; they are lit in warm greys whatever colour the arena throws at them, with a soft rim of holy light, and keep their shape at a distance. At its heart, in a column of barred feathers, owl-faces of eyes are stacked: a great eye with feathered lids and a frowning brow, a close-set pair above it under ear tufts, a pair below, and four more at the roots of the wings, each a bird's eye of gold iris and black pupil in a dark ring of skin and a disc of radiating feathers, all of them watching you and blinking. Two wheels of old gold turn about it, a wheel within a wheel: one stands upright and crosses the spread of the wings only above and below the body, the other lies nearly flat inside it, and each spins on its own axis, faster as it attacks, so the eyes along its rim go round and round while the pair sways. Each wheel is a moulded band with a channel between two rounded lips; ten or twelve eyes sit in the channel, each a bird's eye like those on the body, lidded in dark skin and ringed with little feathers, watching you and blinking, with runes of light between them and a thread of gold light round the inside. When the Seraphim sinks low or is beaten down, the wheels tip back just enough to stay clear of the ground. A mirrored cloud of light pours from behind it, and a shaft of light from heaven stands on it wherever it goes: a tall cone of lit air, brightest through its middle, with streaks of light running down it and motes of light sinking through it, pooling in a glow on the ground beneath it. Everything of the Seraphim that faces the sky is lit warmly from above by it. The light opens as the Seraphim descends, brightens when it is enraged, dims while it is broken and narrows shut as it dies; seen from inside the shaft it is dimmer so it never blinds you, and the pool stays faint where you usually stand so warnings on the ground still read clearly. (It is drawn without adding a real light, so no shaders recompile mid-fight.) The wings ripple in a slow wave from top to bottom | Heaven's lances falling around you · radiant gaze: three beams at once, from the great eye and the two lesser eyes above it, raking fast across a marked fan one just behind another (the three sweep back across it when enraged) · judgement: three beams at once, from the great eye and two lesser eyes, each burning into its own spot inside a ring marked round you · wing-scythes (it comes down and slashes with its lowest wings; parry them; a third stroke and a cross when enraged) · feather volleys, loosed very fast (34 m/s) · wingtip storm: feathers raining very fast (36 m/s) in a ring that turns around you · halo choir: three rings of light to jump · the sign of the cross burned across the ground · pillars of judgement closing in on you (they strike 0.7, 1.1 and 1.5 s after they are marked) · *sanctum: rings of light rising from three points around you in turn* · *descent: it plummets onto you, then lies low and open* · *the thousand eyes: every eye fires a fast homing light (13 m/s) that cannot be parried or returned: outrun it, dodge it, or burn it away with Severing Wave or Sanctum* · *solar crown: a sun of its own, ringing the ground while lances fall* |
| The Weaver | A house-sized spider with a crazed porcelain mask of eight eyes mended with gold seams and weeping light, a crown of porcelain spines, scythe forelegs, bristled legs with glowing knees, and a glowing sigil ringed with runes | Scythe stab combos · scythe flurry as she walks into you · silk volley (slows you if it hits) · long pounce · web fields that slow you · razor threads across the ground (jump them) · a cage of threads around you, then two across it · a brood of spiderlings that run you down along the ground · skittering flank and stab · *venom rain that pools* · *whirling scythe spin* |

## Story

**Story** on the main menu is sixty chapters in six acts. Each chapter is one wave, and the tenth chapter of each act is that act's lord. Chapters run one after another, with the altar between them, until you fall or the last lord does. When an act's lord falls you are taken (behind a fade) to the next act's place. Your coins and upgrades come with you.

You can start from any chapter you have reached: **Continue** picks up at the next one, and the chapter grid lets you replay any earlier chapter. Your furthest chapter is saved to your account with the rest of your progress.

**Upgrades carry over.** The altar upgrades you buy in Story, and your unspent coins, stay with you from run to run: falling, quitting to the menu or closing the game keeps them, and **Try again** or **Continue** starts with them. They are saved to your account too. The Story panel shows how many upgrades and coins you are carrying.

**Resetting an act.** Every act you have reached has a **Reset act** button under its chapters (press it, then confirm within five seconds). It makes that act's first chapter your next one again, and returns your upgrades and coins to what they were when you first reached that act. Because the story runs in order, the acts after it are reset too. Resetting act I starts the whole story fresh, with no upgrades. A run in which admin was used doesn't advance your chapters or keep its upgrades. **Play** on the menu is still the endless mode in the Rift, with a lord every five waves.

| Act | Chapters | Place | Lord |
| --- | --- | --- | --- |
| I | 1–10 | **The Rift**, the endless mode's arena | The Weaver |
| II | 11–20 | **The Inferno**: a ragged plateau of black basalt over a lake of lava, split by glowing cracks and sunk with lava pools. Around it, a ring of black cliffs with lava pouring down them in falls and smouldering volcanoes beyond. Organ-pipe basalt columns, obsidian blades, the charred ribs of something enormous, smoke, embers and ash | Gravemaw |
| III | 21–30 | **The Alluring Garden**: a walled garden at sunset, Vesper's hour, under a painted dusk sky with the evening star. Deep swaying grass and drifts of wildflowers everywhere, gravel walks, a three-tier fountain, a lily pond under willows, a pergola hung with wisteria, cherry trees in blossom, rose bushes and a marble rotunda at the head of the long walk. Butterflies, moths at the lamps, fireflies and falling blossom | Vesper |
| IV | 31–40 | **The Ossuary**: a walled graveyard under a green moon. Rows of leaning, broken and fallen headstones, mossy crypts, open graves breathing green light, gnarled dead trees, an iron fence with its gates hanging open, and bones scattered everywhere. Beyond the back fence stands the ossuary chapel, its front faced with skulls, lit green from within. Green lanterns, wisps, rising souls and a low green mist | The Ossuary Wyrm |
| V | 41–50 | **The Hollow Hall**: a long medieval throne hall, ruined. Clustered piers carry great pointed arches under a timber roof; three piers and their arches have fallen, the roof is holed and a side wall is breached. Moonlight slants through the tall windows and the holes onto flagstones and a torn carpet; stained glass hangs on in the frames, braziers burn, and tattered banners of the King hang on the walls. At the far end, above the dais and under a broken rose window, the King's throne floats with rubble circling it | The Hollow King |
| VI | 51–60 | **The Sundered Sanctum** (the largest place): the broken floor of a vast temple, split in two. To the west, black rock lies under an endless storm, its cracks glowing blue, with rain, lightning and thunder. To the east, heaven's light falls on cracked white marble, holy pillars (some broken, some still carrying blocks of the roof) and the rest of the roof lying in pieces everywhere. The two halves fade into each other across a wide, wandering seam | The Seraphim |

The places aren't round like the Rift: the Hall is a long rectangle, the Ossuary a walled yard, the Garden an irregular walled plot and the Sanctum a broad, ragged platform. Each place is built the first time you enter it, behind the fade, and its shaders are compiled there, so nothing stalls once a fight begins.

**Getting over things.** What's in the way is only in the way while your feet are below its top. A jump lifts your feet about 1 metre and a double jump about 2, and as you come down you can catch an edge up to about half a metre above your feet. So:
- you **jump over** low things such as headstones, open graves, fallen timbers and overturned tables (braziers take a double jump);
- you **land on and stand on** anything with a top: standing tables, fallen pillar drums (a double jump), basalt columns (hop from one to the next, upward), roof slabs, a plinth whose pillar has gone, the fountain's rim, the rotunda's steps;
- you **walk up** heaps of rubble and dug earth;
- walls, piers, whole pillars, crypts, trees, lamps, obelisks and tall rock spires stay in the way.

The enemies still go round all of it.

**Pools.** You can wade into them, slowed while you are in:
- **water** (the Garden's pond and the fountain's basin) is safe. The enemies follow you into the pond, but not over the fountain's rim.
- **lava** (the Inferno's pools) burns for about 20 health a second at the start. It grows with the wave exactly as the beasts' damage does: about 100 a second by wave or chapter 30, and 250 by 60.
- the **blue light** lying in the Sanctum's storm-side chasms burns for about 14 a second at the start, growing the same way: about 70 a second by wave 30, and 180 by 60.

The enemies keep out of the lava.

**The altar** is dressed to suit each place:

| Place | Altar | Glow |
| --- | --- | --- |
| The Inferno | An ember crystal over a dais of basalt columns, with lava glowing between them and obsidian blades leaning out around it | Ember-red |
| The Hollow Hall | A gilt stone altar table on a step, with a violet runner and a candelabrum either side | The King's violet |
| The Ossuary | A mossy sarcophagus with its lid pushed askew, skulls on top and green candles round it | Green |
| The Alluring Garden | A marble birdbath with a gilt rim, water in its bowl, in a ring of flowers | Rose and gold |
| The Sundered Sanctum | A tiered dais of white marble and gold, with a gilt armillary about the crystal | White-gold |

## Admin

Pause the game (P, or Esc when the cursor is free) and choose **Admin**. Enter the admin code to unlock it for the rest of the browser session. It can:

- send the run to any wave from 1 to 999 (the arena is cleared and the wave starts a moment after you resume), and pick which lord appears on a lord wave (choosing a lord rounds the wave up to the next multiple of 5);
- add coins (spent at the altar) and rift shards (kept forever);
- fill remanence and restore vitality;
- unlock every weapon and every spell.

A run in which admin was used never counts toward your best wave. The code is not stored in the page, only a hash of it; to change it, compute `adminHash(newCode, ADMIN_SEED)` in the browser console and put the result in `ADMIN_HASH` (search for it in `index.html`), and the same value in `ADMIN_HASH` in `api/_lib/core.js`, since the same code opens developer mode's account manager. Because the game runs entirely in the browser, the code keeps casual players out but is not real security.

## Accounts

On the Vercel site every player creates an account (a player name and a password) or signs in before playing, and their progress lives in that account: rift shards, weapons and spells owned, the weapon they wield, their deepest wave, runs and kills, and their story: the furthest chapter, the upgrades and coins they carry, and how they stood on first reaching each act. It loads wherever they sign in and is sent back a moment after each change (and when the page closes). The home screen shows who is signed in, with **Change password** and **Sign out**.

- Names are 3 to 16 letters, numbers, `-` or `_`, unique regardless of case; passwords are 6 to 72 characters.
- Passwords are never stored, only salted scrypt hashes. Sessions are signed tokens; changing or resetting a password signs that account out everywhere.
- Five wrong passwords in a row lock an account for five minutes; sign-ups and sign-in attempts are also rate-limited per address.
- If an account is changed while its player is in a game (by you, or by the same account playing on another device), that game takes the account's progress instead of overwriting it.
- Where there is no account server at all (the claude.ai preview, or the page opened from a file) the game plays as before, with progress kept in the browser. On the site itself, if the account server is down, players see an error and **Try again**; they cannot skip signing in.

**Developer mode.** Enter the admin code either under **Developer** on the sign-in screen, or in the pause menu's Admin panel and then **Manage accounts**. It lists every account (search by name) with its progress, when it joined and when it was last seen, and lets you:

- edit rift shards and deepest wave, or unlock every weapon and spell;
- ban (with an optional reason) or unban: a ban takes effect on the player's next request, and they see the reason;
- reset a password: you get a temporary password to give them, and they are signed out; they can choose a new one under Change password;
- delete an account and its progress.

Every action asks once more before it bans, resets or deletes. The code is checked again by the server, which alone opens a developer session (8 hours), so the panel cannot be opened by editing the page. Because the code's hash is in the page (for the Admin panel), use a long code: anyone who guesses it can manage accounts.

**How it is built.** Two Vercel Functions, `api/account.js` (players) and `api/dev.js` (developer), with shared code in `api/_lib/core.js`. Each account is one JSON document in a private Vercel Blob store (`accounts/<name>.json`). Reads bypass the cache, writes are conditional on the document not having changed since it was read (and retried), and a new account is only written if its name is free.

## Two currencies

- **Coins** drop from beasts and are spent during a run at the rift altar in the arena's centre (press E) on upgrades: vitality, damage, lifesteal, damage reduction, mobility, greed (+15% coins per level, compounding: ×1.15, ×1.32, ×1.52, …) and healing. Upgrades have no level cap, but each purchase raises the price of the next. Coins and upgrades end with the run.
- **Rift shards** are earned for every wave you clear and are kept forever. Spend 20 at the reliquary in your Collection to unseal a new weapon, or 20 at the spell chest to unseal a spell. Weapons you unseal stay in your collection, and you choose your starting weapon there.

## Your weapons and the arena

Every weapon has procedural surface detail:
- **Blades:** pattern-welded (damascus) steel. The long sword, great sword and dagger have fullers that fade out before the point; single-edged blades have a bevel line and a rounded spine.
- **Fittings:** hammered steel, engraved gold, wood grain on the hafts and wrinkled leather on the grips, with rivets, studs, rings and gems added.
- **Japanese fittings:** the katana and guandao gain seppa washers, menuki and a mekugi pin; the polearms get more tassels.

Your gauntlets are made of three plated joints per finger, knuckle domes, lamed and riveted back plates, a two-jointed thumb and a riveted cuff. The vambraces are lamed, strapped, buckled and riveted.

In the arena:
- **Altar:** silver trims on every edge, corner studs, and runes cut into each face.
- **Monoliths and rocks:** cracked, chipped stone.

## Controls

| Input | Action |
| --- | --- |
| Mouse (button up) | Look |
| Click / hold + move | Thrust / slash |
| W A S D | Move |
| Space | Jump; again in the air to double jump |
| Shift | Dash with brief invulnerability |
| Q (hold) | Field: trace a glyph, release Q to cast |
| E | Open the altar's upgrade shop |
| 1–0, -, = / wheel | Change weapon |
| Esc / P | Pause (the game also pauses when you switch tabs or windows) |

## Sound

Level music is *Borders of Time* (Danijel Zambo); boss fights switch to *Zombie World* (Alex Besss). Recorded effects cover footsteps, hits, parries, swings, dashes, purchases, defeat and every beast's voice. All audio lives in `audio/` beside `index.html`; if a file is missing the game falls back to synthesized sounds. Music and effects volumes are in How to play and the pause menu.

## Performance

Detail is spent where it shows:
- The finer beast models are worn only by the six nearest beasts within about 17 metres; the rest use the plain models.
- Small parts skip the shadow pass, small blobs and thin tubes get fewer segments, and surface relief is not computed where it would be finer than a pixel.
- Each beast is drawn as one rigidly skinned mesh per material instead of dozens of separate parts. Shaders are compiled before play, and hidden geometry and out-of-range light maths are skipped.

The story places are tuned the same way:
- Scenery is merged or instanced. Instanced scenery is split into patches of ground, so patches out of view, or out of the shadow's reach, aren't drawn.
- The Sundered Sanctum's crack network is drawn once, when the place loads, into a texture the ground looks up. The cloud sky works out only the storm or the heaven half it is showing, and the light shafts use lighter noise.
- Scenery stone and marble use a cheaper cell pattern than the lords. Large surfaces such as walls and lava use three octaves of noise instead of five.
- Per-frame effects (rain, lights choosing the nearest lantern) create no garbage, so the game doesn't stutter while memory is cleaned up.

If play still runs below about 50 frames a second for a moment, the game draws at a slightly lower resolution (never below 70%) until it is smooth again, then returns to full resolution. A machine that keeps up never sees this.

Power and heat (none of this changes what you see):
- While the game is paused the world is frozen, so the frozen frame is drawn once and not again until something happens (a key, a click, a slider, a resize). The graphics card idles behind the pause screen instead of redrawing the same picture many times a second.
- Every frame is drawn into its own multisampled target and post-processed, so the screen itself no longer carries a depth and stencil buffer that had to be cleared every frame.
- Spark and ember pools are neither re-uploaded to the graphics card nor drawn while nothing in them is alive.
- The cursor overlay is no longer cleared every frame on screens where it has nothing to show.

**Frame rate limit** (Graphics settings; off by default): None, 60 or 30. The game normally draws as many frames as your screen shows, so on a 120 Hz or faster laptop screen it draws 120 or more a second. A limit of 60 roughly halves the work the graphics card does, so the laptop runs cooler and the battery lasts longer. On an ordinary 60 Hz screen, 60 changes nothing. Frames in between are skipped outright, so nothing is simulated or drawn twice, and the resolution governor measures 'slow' against your limit (it doesn't treat a 30 limit as running slow).

## Deploying

`index.html` and the `audio/` folder are static, with no build step; `api/` holds the account functions and `package.json` their one dependency (`@vercel/blob`). On Vercel:

1. Import the project (framework preset "Other"; no build command, root as the output).
2. Create a **private** Blob store and connect it to the project (Storage → Blob). That sets `BLOB_READ_WRITE_TOKEN` for you.
3. Add an environment variable `SESSION_SECRET`: a random string of at least 32 characters (it signs sessions; changing it signs everyone out).
4. Deploy. `GET /api/account?a=health` should answer `{"rift":"accounts","ready":true}`.

To test locally without Vercel, the functions also run against a folder: set `RIFT_LOCAL_STORE=<folder>` and `SESSION_SECRET`, and serve `/api/account` and `/api/dev` from `api/account.js` and `api/dev.js` (each exports `{ fetch(request) }`).
