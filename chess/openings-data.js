/**
 * threepscoot.cc - Curated Chess Opening Repertoire Data
 * 3 Tracks: White 1. d4 (London System), White 1. e4 (Principles), Black ...c6 System (Caro-Kann & Slav)
 */
(function (global) {
  'use strict';

  const CHESS_REPERTOIRE = {
    london: {
      id: 'london',
      title: 'White: 1. d4 — London System',
      shortTitle: '♔ 1. d4 London',
      perspective: 'w',
      badge: 'White Repertoire • Solid + Sharp Traps',
      subtitle: 'Build the indestructible London Pyramid, preserve your dark-squared bishop on g3, occupy e5, and punish careless setups with tactical traps.',
      guideTitle: 'The London System Pyramid & Golden Rules',
      guideCards: [
        { title: '1. Pyramid Setup', text: 'd4 → Bf4 → e3 → Nf3 → c3 → Nbd2 → Bd3. Solid triangle of pawns (c3-d4-e3) blunts early counterplay.' },
        { title: '2. Bg3 Retreat Rule', text: 'After ...Bd6, avoid trading on d6 unless forced. Retreat Bg3! If ...Bxg3, hxg3 opens the h-file for your rook.' },
        { title: '3. The e5 Outpost', text: 'Plant Ne5 supported by d4 and f4. Follow with Bd3, Qf3/Qh5, and a kingside attack or Greek Gift sacrifice.' },
        { title: '4. Meet ...c5 / ...Qb6', text: 'Don’t panic if Black hits b2 early. Use Qb3! (or c3 + Qc2 + e4) and watch for the poisoned b2 pawn trap!' }
      ],
      lines: [
        {
          id: 'london-classical',
          title: 'Classical Main Line',
          tag: 'Main Line',
          description: 'The textbook London setup against ...d5, ...Nf6, ...e6, and ...Bd6 — highlighting the Bg3 retreat and kingside harmony.',
          moves: [
            { san: 'd4', tag: 'Center', comment: 'Stake an immediate claim to the center and open the dark-squared bishop diagonal.', arrows: [{ from: 'd4', to: 'e5', color: 'emerald' }] },
            { san: 'd5', comment: 'Black claims equal central space.' },
            { san: 'Bf4', tag: 'System', comment: 'Signature London move! Get the dark-squared bishop outside the pawn chain BEFORE playing e3.', arrows: [{ from: 'f4', to: 'c7', color: 'amber' }], highlights: [{ sq: 'f4', color: 'emerald' }] },
            { san: 'Nf6', comment: 'Flexible developing move eyeing e4.' },
            { san: 'e3', comment: 'Locks down d4 and opens the light-squared bishop diagonal to d3.', arrows: [{ from: 'f1', to: 'd3', color: 'emerald' }] },
            { san: 'e6', comment: 'Solid but blocks Black’s own c8 bishop inside the chain.' },
            { san: 'Nf3', comment: 'Natural knight development guarding e5 and d4.' },
            { san: 'c5', comment: 'Black challenges d4 right away — the most active reply.' },
            { san: 'c3', tag: 'Pyramid', comment: 'Completes the London triangle (c3-d4-e3). If Black plays cxd4, recapture exd4 to open the e-file and c1-h6 diagonal.' },
            { san: 'Nc6', comment: 'Puts another eye on d4 and prepares ...Bd6.' },
            { san: 'Nbd2', comment: 'Classic London square: supports e4 and avoids blocking the c-pawn.' },
            { san: 'Bd6', comment: 'Black challenges your active bishop on f4.' },
            { san: 'Bg3', tag: 'Key Rule', comment: 'Always prefer Bg3! If Black trades Bxg3, hxg3 opens the h-file for your rook on h1 with zero risk.', arrows: [{ from: 'h1', to: 'h8', color: 'amber' }], highlights: [{ sq: 'g3', color: 'emerald' }] },
            { san: 'O-O', comment: 'Black castles straight toward the half-open h-file if they ever take on g3.' },
            { san: 'Bd3', tag: 'Plan', comment: 'Golden attacking diagonal! Next up: Ne5, f4, and building a kingside attack.', arrows: [{ from: 'd3', to: 'h7', color: 'rose' }, { from: 'f3', to: 'e5', color: 'emerald' }] }
          ]
        },
        {
          id: 'london-qb6',
          title: 'Vs. Early ...c5 & ...Qb6',
          tag: 'Variation',
          description: 'How to neutralize Black’s aggressive ...c5 + ...Qb6 battery targeting b2 and d4 — turning it into a central e4 break.',
          moves: [
            { san: 'd4', comment: 'Standard London opening.' },
            { san: 'd5', comment: 'Black stakes central claim.' },
            { san: 'Bf4', comment: 'Active dark-squared bishop before e3.' },
            { san: 'c5', comment: 'Immediate challenge against d4.' },
            { san: 'e3', comment: 'Reinforces d4 and opens Bd3.' },
            { san: 'Nc6', comment: 'Natural development building pressure.' },
            { san: 'c3', comment: 'Forms the rock-solid pyramid.' },
            { san: 'Nf6', comment: 'Develops toward the center.' },
            { san: 'Nd2', comment: 'Supports future e4 and keeps c3 protected.' },
            { san: 'Qb6', tag: 'Threat', comment: 'Black hits b2 and tries to drag you into awkward defense.', arrows: [{ from: 'b6', to: 'b2', color: 'rose' }] },
            { san: 'Qb3!', tag: 'Counter', comment: 'Best practical answer! Offers a queen trade on YOUR terms. If Qxb3 axb3, the a-file opens for your rook!', arrows: [{ from: 'a1', to: 'a8', color: 'amber' }], highlights: [{ sq: 'b3', color: 'emerald' }] },
            { san: 'c4', comment: 'Black avoids trading and gains queenside space.' },
            { san: 'Qc2', comment: 'Tucks the queen safely behind the pawns while staring straight at e4 and h7.', arrows: [{ from: 'c2', to: 'e4', color: 'emerald' }] },
            { san: 'g6', comment: 'Black prepares ...Bf5 to harass the queen on c2.' },
            { san: 'e4!', tag: 'Break', comment: 'Strike the center immediately! Pushing e4 cracks open Black’s position while their king is still uncastled.', arrows: [{ from: 'e4', to: 'd5', color: 'amber' }], highlights: [{ sq: 'e4', color: 'emerald' }] }
          ]
        },
        {
          id: 'london-anti-kid',
          title: 'Anti-King’s Indian (h4 Attack)',
          tag: 'Attack',
          description: 'Punish passive ...g6 + ...Bg7 setups with the sharp Nc3, e3, h4–h5 battering ram straight down the h-file.',
          moves: [
            { san: 'd4', comment: 'Standard center claim.' },
            { san: 'Nf6', comment: 'Flexible Indian setup.' },
            { san: 'Bf4', comment: 'London bishop out immediately.' },
            { san: 'g6', comment: 'Black commits to the King’s Indian fianchetto.' },
            { san: 'Nc3', tag: 'Active', comment: 'Against ...g6, putting the knight on c3 is more dangerous than c3/Nbd2 — preparing e4 or Qd2/Bh6.', arrows: [{ from: 'c3', to: 'e4', color: 'emerald' }] },
            { san: 'd5', comment: 'Tries to stop e4.' },
            { san: 'e3', comment: 'Clears the diagonal for Bf1 while preparing h4!' },
            { san: 'Bg7', comment: 'Black prepares to castle kingside.' },
            { san: 'h4!', tag: 'Assault', comment: 'Launch the h-pawn! Target the g6 hook directly.', arrows: [{ from: 'h4', to: 'h5', color: 'rose' }], highlights: [{ sq: 'g6', color: 'amber' }] },
            { san: 'O-O', comment: 'Black castles right into the storm.' },
            { san: 'h5!', tag: 'Break', comment: 'Pries open the h-file. Even if Black captures with the knight, it’s a tactical win!' },
            { san: 'Nxh5?', tag: 'Blunder', comment: 'Greedy grab! Opens the door to a crushing exchange sacrifice.' },
            { san: 'Rxh5!', tag: 'Sacrifice', comment: 'Rip open the king’s shelter immediately.', highlights: [{ sq: 'h5', color: 'rose' }] },
            { san: 'gxh5', comment: 'Forced — otherwise Black is down a full piece.' },
            { san: 'Qxh5', tag: 'Winning', comment: 'White dominates the h-file with Bd3 next threatening mate on h7!', arrows: [{ from: 'h5', to: 'h7', color: 'rose' }, { from: 'f1', to: 'd3', color: 'emerald' }] }
          ]
        },
        {
          id: 'london-nb5-trap',
          title: 'Trap: Nb5 & c7 Fork Raid',
          tag: 'Trap',
          description: 'A classic Jobava-flavored London trap punishing ...c5 and ...Nc6 without ...a6 using a sudden Nb5 raid on c7.',
          moves: [
            { san: 'd4', comment: 'Center claim.' },
            { san: 'd5', comment: 'Symmetric reply.' },
            { san: 'Bf4', comment: 'Targets c7 right from move 2!', arrows: [{ from: 'f4', to: 'c7', color: 'amber' }] },
            { san: 'c5', comment: 'Active push against d4.' },
            { san: 'e3', comment: 'Solidifies d4 and opens the bishop.' },
            { san: 'Nc6', comment: 'Develops toward the center — leaving c7 guarded only by the queen.' },
            { san: 'Nc3', tag: 'Bait', comment: 'Notice the difference from Nbd2! This sets up Nb5 eyeing c7 with both knight and bishop.', arrows: [{ from: 'c3', to: 'b5', color: 'rose' }] },
            { san: 'Nf6', comment: 'Natural move — completely overlooking the c7 fork!' },
            { san: 'Nb5!', tag: 'Trap!', comment: 'Threatens Nc7+ winning the rook on a8! Black is already scrambling.', arrows: [{ from: 'b5', to: 'c7', color: 'rose' }, { from: 'f4', to: 'c7', color: 'rose' }], highlights: [{ sq: 'c7', color: 'rose' }] },
            { san: 'Qa5+', comment: 'Looks clever trying to kick/pin, but c3 shuts it down cold.' },
            { san: 'c3', comment: 'Blocks the check and keeps the Nc7+ threat alive!' },
            { san: 'e5', comment: 'Desperation counterattack trying to block the f4 bishop.' },
            { san: 'dxe5', comment: 'Opens the d-file and hits the f6 knight.' },
            { san: 'a6', comment: 'Tries to counterattack the b5 knight.' },
            { san: 'exf6', comment: 'Captures with a massive attack on the g7 pawn and c7 square.' },
            { san: 'axb5', comment: 'Black takes the knight, leaving d5 hanging.' },
            { san: 'Qxd5', tag: 'Crushing', comment: 'White wins a pawn, shreds Black’s center, and controls every diagonal!' }
          ]
        },
        {
          id: 'london-b2-trap',
          title: 'Trap: The Poisoned b2 Pawn',
          tag: 'Trap',
          description: 'When Black blindly grabs Qxb2 against Nc3, Nb5 and the rook trap demolish them in 10 moves!',
          moves: [
            { san: 'd4', comment: 'Opening claim.' },
            { san: 'd5', comment: 'Classical reply.' },
            { san: 'Bf4', comment: 'London bishop eyes c7.' },
            { san: 'c5', comment: 'Challenges d4.' },
            { san: 'e3', comment: 'Keeps the center sturdy.' },
            { san: 'Qb6', comment: 'Aggressive probe eyeing b2.' },
            { san: 'Nc3!', tag: 'Bait', comment: 'Dares Black to take the poisoned b2 pawn. Note: Nc3 also threatens Nb5 AND Nxd5!' },
            { san: 'Qxb2?', tag: 'Greedy!', comment: 'Fatal mistake — Black’s queen gets trapped while Nc7+ forks the king and rook!', highlights: [{ sq: 'b2', color: 'rose' }] },
            { san: 'Nb5!', tag: 'Threat', comment: 'Threatens Nc7+ AND prepares Rb1 to trap the queen.', arrows: [{ from: 'b5', to: 'c7', color: 'rose' }] },
            { san: 'Na6', comment: 'Only decent try to cover c7 — wait, Rb1 ruins everything!' },
            { san: 'Rb1', tag: 'Hunt', comment: 'Chases the queen straight into the corner.' },
            { san: 'Qxa2', comment: 'Only flight square keeping the queen alive.' },
            { san: 'Ra1', comment: 'Hunts her again!' },
            { san: 'Qb2', comment: 'Back to b2 — now walk straight into the skewer!' },
            { san: 'Rxa6!', tag: 'Kill Shot', comment: 'Removes the defender of c7!', highlights: [{ sq: 'a6', color: 'rose' }] },
            { san: 'bxa6', comment: 'Forced — otherwise down a piece.' },
            { san: 'Nc7+', tag: 'Fork!', comment: 'Forks King and Rook — and if Kd7, Bxa6 keeps a crushing attack!' },
            { san: 'Kd8', comment: 'Steps away from c7.' },
            { san: 'Nxa8', tag: 'Winning', comment: 'White wins the rook and completely shatters Black’s position.' }
          ]
        },
        {
          id: 'london-greek-gift',
          title: 'Thematic Greek Gift (Bxh7+)',
          tag: 'Trap',
          description: 'The #1 mating motif every London player MUST know: setting up Ne5 + Bd3 + Bxh7+ against a castled Black king.',
          moves: [
            { san: 'd4', comment: 'Center claim.' },
            { san: 'd5', comment: 'Classical center.' },
            { san: 'Bf4', comment: 'London bishop out.' },
            { san: 'Nf6', comment: 'Natural move.' },
            { san: 'e3', comment: 'Solid center.' },
            { san: 'e6', comment: 'Calm setup.' },
            { san: 'Nf3', comment: 'Guards e5.' },
            { san: 'Bd6', comment: 'Challenges f4.' },
            { san: 'Bg3', comment: 'Classic retreat.' },
            { san: 'O-O', comment: 'Black castles early.' },
            { san: 'Bd3', tag: 'Battery', comment: 'Aims laser directly at h7!', arrows: [{ from: 'd3', to: 'h7', color: 'rose' }] },
            { san: 'c5', comment: 'Queenside push.' },
            { san: 'c3', comment: 'London pyramid complete.' },
            { san: 'Nc6', comment: 'Develops toward center.' },
            { san: 'Nbd2', comment: 'Ready to support Ne5.' },
            { san: 'Re8', comment: 'Wait — leaving f7 thin and planning ...e5.' },
            { san: 'Ne5', tag: 'Outpost', comment: 'Classic London outpost locking down the kingside.', highlights: [{ sq: 'e5', color: 'emerald' }] },
            { san: 'Qc7', comment: 'Eyes e5.' },
            { san: 'f4', tag: 'Stonewall', comment: 'Reinforces e5 and clears the f3 rook-lift square!', arrows: [{ from: 'f1', to: 'f3', color: 'amber' }] },
            { san: 'b6', comment: 'Fianchetto plan.' },
            { san: 'O-O', comment: 'Connects rooks and brings f1-rook into the attack.' },
            { san: 'Bb7', comment: 'Normal looking, but nobody guards h7 anymore…' },
            { san: 'Bh4', comment: 'Pressures the f6 defender of h7!', arrows: [{ from: 'h4', to: 'f6', color: 'rose' }] },
            { san: 'Nd7?', tag: 'Blunder!', comment: 'Moves the ONLY defender away from h7! Time to unleash the Greek Gift!', highlights: [{ sq: 'h7', color: 'rose' }] },
            { san: 'Bxh7+!', tag: 'Greek Gift', comment: 'BOOM! Sacrifices the bishop to rip open the king.', highlights: [{ sq: 'h7', color: 'rose' }] },
            { san: 'Kxh7', comment: 'Accepts the gift.' },
            { san: 'Qh5+', comment: 'Check! Forces the king right back to g8.' },
            { san: 'Kg8', comment: 'Forced.' },
            { san: 'Qxf7+', comment: 'Check — grabs the f7 pawn and drives the king back into the net.' },
            { san: 'Kh7', comment: 'Forced.' },
            { san: 'Rf3', tag: 'Mate Net', comment: 'The lethal Rf3 → Rh3# rook lift ends the game on the spot!', arrows: [{ from: 'f3', to: 'h3', color: 'rose' }] }
          ]
        }
      ]
    },

    e4: {
      id: 'e4',
      title: 'White: 1. e4 — Principles & Blueprints',
      shortTitle: '♔ 1. e4 Principles',
      perspective: 'w',
      badge: 'White Repertoire • Strategy Over Theory',
      subtitle: 'Forget memorizing 20 moves of deep engine theory. Master 5 timeless rules and one reliable low-theory blueprint against every major reply.',
      guideTitle: 'The 5 Golden Rules for Playing 1. e4 Without Memorizing Tons of Theory',
      guideCards: [
        { title: '1. Claim e4 + d4', text: 'If Black lets you put two pawns side-by-side on e4 and d4 (vs ...e6, ...c6, ...d6, ...g6), do it immediately.' },
        { title: '2. Knights → Bishops & f7', text: 'Develop Nf3/Nc3 toward the center first, then aim your light bishop toward the weak f7 pawn before castling.' },
        { title: '3. Castle Early & e-File', text: 'Get your king safe by move 6–8, then swing a rook to e1 (Re1) to pin or pressurize the central e-file.' },
        { title: '4. One Rule vs. Every Reply', text: 'vs ...e5: Italian (c3+d3). vs ...c5: Alapin (2. c3). vs ...e6/...c6: Advance (e5 + c3/Be2) — grab space & develop!' }
      ],
      lines: [
        {
          id: 'e4-italian',
          title: 'Vs. 1...e5: Italian Blueprint',
          tag: 'Blueprint',
          description: 'Zero-gambit, timeless Giuoco Pianissimo plan: castle early, build with c3+d3, maneuver Nbd2–f1–g3 (or strike d4).',
          moves: [
            { san: 'e4', tag: 'Center', comment: 'Opens both the queen and light-squared bishop immediately.', arrows: [{ from: 'e4', to: 'd5', color: 'emerald' }, { from: 'e4', to: 'f5', color: 'emerald' }] },
            { san: 'e5', comment: 'Classical symmetric reply fighting for d4.' },
            { san: 'Nf3', tag: 'Rule 2', comment: 'Develops with tempo attacking e5 and eyeing d4.' },
            { san: 'Nc6', comment: 'Natural defense of e5.' },
            { san: 'Bc4', tag: 'Target f7', comment: 'Aims at f7 — Black’s weakest square in the opening.', arrows: [{ from: 'c4', to: 'f7', color: 'rose' }] },
            { san: 'Bc5', comment: 'Black mirrors actively on the diagonal.' },
            { san: 'c3', tag: 'Key Move', comment: 'Prepares a future d4 strike AND gives your bishop a safe retreat on b3/c2.', arrows: [{ from: 'c3', to: 'd4', color: 'amber' }] },
            { san: 'Nf6', comment: 'Hits e4 and prepares castling.' },
            { san: 'd3', tag: 'Solid', comment: 'Low-theory gem! Protects e4 rock-solidly and opens the dark-squared bishop.' },
            { san: 'd6', comment: 'Black mirrors safely.' },
            { san: 'O-O', tag: 'Rule 3', comment: 'King safe! Now think plans: Bb3, Nbd2, Re1, Nf1→g3.' },
            { san: 'O-O', comment: 'Both kings castled safely.' },
            { san: 'Bb3', comment: 'Steps out of potential ...Na5 / ...d5 tempo hits.' },
            { san: 'a6', comment: 'Black gives their own bishop a retreat square on a7.' },
            { san: 'Nbd2', tag: 'Maneuver', comment: 'Classic Spanish/Italian plan: Nbd2 → Nf1 → Ng3 (or e3/Be3) with effortless piece harmony.', arrows: [{ from: 'd2', to: 'f1', color: 'emerald' }, { from: 'f1', to: 'g3', color: 'emerald' }] }
          ]
        },
        {
          id: 'e4-f7-principle',
          title: 'Principle: Attacking f7 (3...Nf6)',
          tag: 'Tactic',
          description: 'See why f7 is called the Achilles heel of Black’s position when Black skips castling or defends sloppily.',
          moves: [
            { san: 'e4', comment: 'Standard central claim.' },
            { san: 'e5', comment: 'Symmetric reply.' },
            { san: 'Nf3', comment: 'Hits e5.' },
            { san: 'Nc6', comment: 'Defends e5.' },
            { san: 'Bc4', comment: 'Stares straight at f7.', arrows: [{ from: 'c4', to: 'f7', color: 'rose' }] },
            { san: 'Nf6', comment: 'Two Knights Defense — invites tactical calculation (calm 4. d3 is always safe too!).' },
            { san: 'Ng5!', tag: 'f7 Strike', comment: 'Two pieces attack f7 immediately! Only 4...d5 defends cleanly.', arrows: [{ from: 'g5', to: 'f7', color: 'rose' }, { from: 'c4', to: 'f7', color: 'rose' }], highlights: [{ sq: 'f7', color: 'rose' }] },
            { san: 'd5', comment: 'Blocks the bishop’s diagonal — Black’s best practical move.' },
            { san: 'exd5', comment: 'Opens the e-file toward the uncastled king.' },
            { san: 'Nxd5?', tag: 'Inaccuracy', comment: 'Allows the famous Fried Liver Attack! (5...Na5 is the safer book move).' },
            { san: 'Nxf7!', tag: 'Fried Liver', comment: 'Drags Black’s king right out into the center of the board!', highlights: [{ sq: 'f7', color: 'rose' }] },
            { san: 'Kxf7', comment: 'Forced to take or lose the queen/rook fork.' },
            { san: 'Qf3+', tag: 'Double Attack', comment: 'Checks the king AND hits the pinned knight on d5!', arrows: [{ from: 'f3', to: 'd5', color: 'amber' }] },
            { san: 'Ke6', comment: 'Only move keeping d5 defended — king stranded on e6.' },
            { san: 'Nc3', tag: 'Pile On', comment: 'Golden rule: add another attacker to a pinned piece! White crashes through.', arrows: [{ from: 'c3', to: 'd5', color: 'rose' }] }
          ]
        },
        {
          id: 'e4-alapin',
          title: 'Vs. 1...c5: Alapin Sicilian',
          tag: 'Blueprint',
          description: 'Sidestep 500 pages of Open Sicilian theory! 2. c3 fights straight for the ideal e4 + d4 center.',
          moves: [
            { san: 'e4', comment: 'Central claim.' },
            { san: 'c5', comment: 'The Sicilian — tries to prevent a clean White d4 pawn.' },
            { san: 'c3!', tag: 'Rule 1', comment: 'Alapin principle: prepare d4 backed by a pawn so ...cxd4 cxd4 keeps a full center!', arrows: [{ from: 'c3', to: 'd4', color: 'emerald' }] },
            { san: 'd5', comment: 'Black’s most principled attempt to stop a massive center.' },
            { san: 'exd5', comment: 'Simplifies while forcing Black’s queen out early.' },
            { san: 'Qxd5', comment: 'Queen recaptures — a target for future Nf3/Nc3 tempos.' },
            { san: 'd4!', tag: 'Full Center', comment: 'Claim the center immediately and open lines for both bishops.' },
            { san: 'Nf6', comment: 'Develops naturally.' },
            { san: 'Nf3', comment: 'Controls e5 and prepares castling.' },
            { san: 'e6', comment: 'Solid but keeps Black’s c8 bishop passive.' },
            { san: 'Be2', comment: 'Quiet, flexible development — fast castling.' },
            { san: 'Nc6', comment: 'Pressures d4.' },
            { san: 'O-O', tag: 'Rule 3', comment: 'King safe first!' },
            { san: 'cxd4', comment: 'Black resolves tension.' },
            { san: 'cxd4', tag: 'IQP Power', comment: 'Isolated Queen’s Pawn gives open piece diagonals (Nc3, Bg5/Be3, Re1) — super easy to play by principles!' }
          ]
        },
        {
          id: 'e4-french',
          title: 'Vs. 1...e6: French Advance',
          tag: 'Blueprint',
          description: 'Grab space with e5, lock Black’s c8 bishop behind pawns, reinforce d4 with c3, and remember: defend the base!',
          moves: [
            { san: 'e4', comment: 'Standard center claim.' },
            { san: 'e6', comment: 'French Defense — prepares ...d5 while trapping the c8 bishop.' },
            { san: 'd4', tag: 'Rule 1', comment: 'Take BOTH central squares whenever Black lets you!' },
            { san: 'd5', comment: 'Challenges e4.' },
            { san: 'e5!', tag: 'Space', comment: 'Advance Variation: claims a big kingside space advantage and tells you immediately which side to attack (kingside!).', arrows: [{ from: 'e5', to: 'f6', color: 'amber' }] },
            { san: 'c5', comment: 'Black attacks your pawn chain base on d4 — ALWAYS expect ...c5!' },
            { san: 'c3', tag: 'Defend Base', comment: 'Golden pawn-chain rule: protect d4 with a pawn so recapturing maintains your chain.' },
            { san: 'Nc6', comment: 'Adds a second attacker to d4.' },
            { san: 'Nf3', comment: 'Adds a second defender to d4.' },
            { san: 'Qb6', comment: 'Black piles a third attacker onto d4 and eyes b2.' },
            { san: 'a3', tag: 'Clamp', comment: 'Prevents ...Bb4 pinning Nc3 and threatens b4 to push Black back.' },
            { san: 'c4', comment: 'Closes the queenside — relieving all pressure on d4!' },
            { san: 'Nbd2', comment: 'Solid development planning Be2, O-O, and eventual kingside expansion.' }
          ]
        },
        {
          id: 'e4-caro',
          title: 'Vs. 1...c6: Caro-Kann Advance',
          tag: 'Blueprint',
          description: 'Same simple principle as the French! Claim e4+d4, push e5 for space, develop calmly with Nf3 + Be2, and challenge ...Bf5.',
          moves: [
            { san: 'e4', comment: 'Standard claim.' },
            { san: 'c6', comment: 'Caro-Kann — prepares ...d5 while keeping the c8 bishop free.' },
            { san: 'd4', tag: 'Rule 1', comment: 'Take the full center!' },
            { san: 'd5', comment: 'Challenges e4.' },
            { san: 'e5', tag: 'Space', comment: 'Claims the same space clamp as vs the French — simple & cohesive for White.' },
            { san: 'Bf5', comment: 'Black’s signature move: bishop gets out before ...e6.' },
            { san: 'Nf3', comment: 'Short Variation setup — develops smoothly without sharp gambit homework.' },
            { san: 'e6', comment: 'Solidifies d5.' },
            { san: 'Be2', comment: 'Prepares fast O-O and keeps the knight away from annoying pins.' },
            { san: 'c5', comment: 'Black strikes at the d4 center.' },
            { san: 'Be3', tag: 'Simple', comment: 'Reinforces d4 and prepares O-O/Nbd2.' },
            { san: 'cxd4', comment: 'Black resolves tension.' },
            { san: 'Nxd4!', tag: 'Centralize', comment: 'Recaptures with tempo hitting the f5 bishop! Easy, active White position.', arrows: [{ from: 'd4', to: 'f5', color: 'rose' }] }
          ]
        }
      ]
    },

    c6: {
      id: 'c6',
      title: 'Black: ...c6 System (Caro-Kann & Slav)',
      shortTitle: '♚ Black ...c6 System',
      perspective: 'b',
      badge: 'Black Repertoire • One Unified Plan vs e4 & d4',
      subtitle: 'Play 1...c6 and 2...d5 against virtually everything! Support the d5 center while freeing your light-squared bishop on c8 before playing ...e6.',
      guideTitle: 'Why ...c6 Is the Ultimate Unified Black Repertoire',
      guideCards: [
        { title: '1. Vs 1. e4 → Caro-Kann', text: '1...c6 2...d5 keeps the c8 bishop FREE (...Bf5 or ...Bg4) before closing the chain with ...e6.' },
        { title: '2. Vs 1. d4 → Slav / Anti-London', text: 'Same 1...d5 / 2...c6 bone structure! Supports d5 cleanly and lets your bishop escape to f5.' },
        { title: '3. The Golden ...c5 Strike', text: 'In Caro-Kann Advance lines, once your bishop is on f5 and e6 is played, ALWAYS strike d4 with ...c5!' },
        { title: '4. Trap Watch: Nd6#', text: 'Never play ...Nd7 then ...Ngf6?? when White has Qe2 + Ne4 — smothered mate in 6! Always cover d6 with ...e6.' }
      ],
      lines: [
        {
          id: 'c6-caro-advance',
          title: 'Caro-Kann Advance (3. e5)',
          tag: 'Main Line',
          description: 'Black’s textbook counter to 3. e5: get the bishop out to f5 FIRST, solidify with ...e6, then hammer d4 with ...c5 and ...Qb6.',
          moves: [
            { san: 'e4', comment: 'White opens with the king’s pawn.' },
            { san: 'c6', tag: '...c6 Plan', comment: 'Prepares ...d5 while keeping the c8-h3 diagonal wide open!' },
            { san: 'd4', comment: 'White takes the center.' },
            { san: 'd5', comment: 'Immediate counter-claim against e4.' },
            { san: 'e5', comment: 'Advance Variation — grabs space.' },
            { san: 'Bf5!', tag: 'Key Rule', comment: 'Mission #1 accomplished! Your light-squared bishop escapes OUTSIDE the pawn chain before ...e6.', highlights: [{ sq: 'f5', color: 'emerald' }] },
            { san: 'Nf3', comment: 'Popular Short Variation.' },
            { san: 'e6', comment: 'Locks down the light squares — your bishop on f5 is happy outside!' },
            { san: 'Be2', comment: 'Calm White development.' },
            { san: 'c5!', tag: 'Core Break', comment: 'Always strike the base of White’s pawn chain! Opens the c-file and hits d4.', arrows: [{ from: 'c5', to: 'd4', color: 'amber' }] },
            { san: 'Be3', comment: 'White supports d4.' },
            { san: 'Qb6', tag: 'Pressure', comment: 'Hits b2 and reinforces the pressure on d4.', arrows: [{ from: 'b6', to: 'b2', color: 'amber' }] },
            { san: 'Nc3', comment: 'Tactical nuance: defends b2 indirectly via Na4 if needed.' },
            { san: 'Nc6', tag: 'Active', comment: 'Harmonious Black position! You have super active pieces and easy pressure on d4.' }
          ]
        },
        {
          id: 'c6-caro-classical',
          title: 'Caro-Kann Classical (3. Nc3)',
          tag: 'Main Line',
          description: 'Trade dxe4 and develop ...Bf5 — maneuvering gracefully via ...Bg6 → ...Bh7 to trade off your light bishop.',
          moves: [
            { san: 'e4', comment: 'King’s pawn.' },
            { san: 'c6', comment: 'Caro-Kann setup.' },
            { san: 'd4', comment: 'Full center.' },
            { san: 'd5', comment: 'Challenges e4.' },
            { san: 'Nc3', comment: 'Classical main line defending e4.' },
            { san: 'dxe4', comment: 'Clears the center and hands White the e4 knight square.' },
            { san: 'Nxe4', comment: 'White centralizes the knight.' },
            { san: 'Bf5', tag: 'Active', comment: 'Develops with tempo attacking the e4 knight!', arrows: [{ from: 'f5', to: 'e4', color: 'amber' }] },
            { san: 'Ng3', comment: 'White kicks the bishop back.' },
            { san: 'Bg6', comment: 'Stays actively on the h7-b1 diagonal.' },
            { san: 'h4', comment: 'Modern aggressive thrust threatening h5 trapping the bishop!' },
            { san: 'h6!', tag: 'Escape!', comment: 'Mandatory safety pocket! Gives your bishop a clean retreat to h7.', highlights: [{ sq: 'h7', color: 'emerald' }] },
            { san: 'Nf3', comment: 'White continues development.' },
            { san: 'Nd7', comment: 'Prevents Ne5 tactics and prepares ...Ngf6.' },
            { san: 'h5', comment: 'Pushes the bishop back.' },
            { san: 'Bh7', comment: 'Safe haven controlling b1-h7.' },
            { san: 'Bd3', comment: 'Offers the trade of light-squared bishops.' },
            { san: 'Bxd3', comment: 'Happy trade — removes Black’s only slightly cramped bishop!' },
            { san: 'Qxd3', comment: 'White recaptures.' },
            { san: 'e6', tag: 'Rock Solid', comment: 'Zero weaknesses, ready for ...Ngf6, ...Be7, ...O-O, and ...c5 counterplay!' }
          ]
        },
        {
          id: 'c6-caro-exchange',
          title: 'Caro-Kann Exchange (3. exd5)',
          tag: 'Variation',
          description: 'Classic Carlsbad structure! Pin Nf3 with ...Bg4, watch b7 with ...Qd7, and plan the queenside minority attack (...b5–b4).',
          moves: [
            { san: 'e4', comment: 'King’s pawn.' },
            { san: 'c6', comment: 'Caro-Kann.' },
            { san: 'd4', comment: 'Center claim.' },
            { san: 'd5', comment: 'Challenge.' },
            { san: 'exd5', comment: 'Exchange Variation — clarifies the central pawns early.' },
            { san: 'cxd5', tag: 'Carlsbad', comment: 'Notice Black’s b-pawn will run up the queenside (...b5→b4) later — the minority attack!' },
            { san: 'Bd3', comment: 'White develops actively eyeing h7.' },
            { san: 'Nc6', comment: 'Hits d4 with tempo.' },
            { san: 'c3', comment: 'Reinforces d4.' },
            { san: 'Nf6', comment: 'Natural move.' },
            { san: 'Bf4', comment: 'Prevents ...Bf5 cleanly.' },
            { san: 'Bg4!', tag: 'Pin', comment: 'Since Bf5 isn’t available, get the bishop out to g4 instead!' },
            { san: 'Qb3', comment: 'Pressures b7 immediately.' },
            { san: 'Qd7', tag: 'Multi-Purpose', comment: 'Defends b7, connects rooks, and supports ...e6!' },
            { san: 'Nd2', comment: 'Standard development.' },
            { san: 'e6', comment: 'Super solid structure with active pieces.' }
          ]
        },
        {
          id: 'c6-caro-two-knights',
          title: 'Caro-Kann Two Knights (3. Nf3)',
          tag: 'Variation',
          description: 'Simple active recipe vs the tricky Two Knights Attack: pin and swap off the f3 knight with ...Bg4 → ...Bxf3.',
          moves: [
            { san: 'e4', comment: 'King’s pawn.' },
            { san: 'c6', comment: 'Caro-Kann.' },
            { san: 'Nc3', comment: 'Flexible knight move.' },
            { san: 'd5', comment: 'Immediate central counter.' },
            { san: 'Nf3', comment: 'Two Knights Attack — develops rapidly and sets small tactical traps.' },
            { san: 'Bg4!', tag: 'Simple Fix', comment: 'Best practical answer! Pins the knight immediately and sidesteps sharp dxe4 lines.', arrows: [{ from: 'g4', to: 'd1', color: 'amber' }] },
            { san: 'h3', comment: 'Asks the bishop the question.' },
            { san: 'Bxf3', comment: 'Trade cleanly — keeps your structure totally healthy!' },
            { san: 'Qxf3', comment: 'Queen recaptures (if gxf3 e6 gives White damaged pawns).' },
            { san: 'e6', tag: 'Fortress', comment: 'Solid dark/light square control, followed by ...Nf6, ...Nbd7, ...Be7, ...O-O.' },
            { san: 'd4', comment: 'White claims space.' },
            { san: 'Nf6', comment: 'Smooth, comfortable Black game.' }
          ]
        },
        {
          id: 'c6-caro-smothered-trap',
          title: 'Trap Alert: Avoid Nd6# Mate!',
          tag: 'Trap',
          description: 'Every Caro-Kann player MUST see this infamous 6-move smothered mate once — so you never fall for 5...Ngf6??!',
          moves: [
            { san: 'e4', comment: 'King’s pawn.' },
            { san: 'c6', comment: 'Caro-Kann.' },
            { san: 'd4', comment: 'Center claim.' },
            { san: 'd5', comment: 'Challenge.' },
            { san: 'Nc3', comment: 'Classical setup.' },
            { san: 'dxe4', comment: 'Standard exchange.' },
            { san: 'Nxe4', comment: 'Centralized knight.' },
            { san: 'Nd7', comment: 'Karpov/Modern Variation — very solid if you play accurately!' },
            { san: 'Qe2!', tag: 'Sneaky!', comment: 'Subtle trap! Lines the queen up on the e-file directly against your king on e8.', arrows: [{ from: 'e2', to: 'e8', color: 'rose' }] },
            { san: 'Ngf6??', tag: 'BLUNDER!', comment: 'Disastrous autopilot move! Leaves d6 completely unguarded and pins the e7 pawn to the king! (Correct move: 5...e6! or 5...Ndf6).', highlights: [{ sq: 'e7', color: 'rose' }, { sq: 'd6', color: 'rose' }] },
            { san: 'Nd6#', tag: 'CHECKMATE!', comment: 'Smothered mate! The e7 pawn is PINNED by Qe2 and cannot capture Nd6. Remember: play 5...e6 to stop this forever!', highlights: [{ sq: 'e8', color: 'rose' }, { sq: 'd6', color: 'rose' }] }
          ]
        },
        {
          id: 'c6-slav',
          title: 'Vs. 1. d4: Slav Defense',
          tag: 'Main Line',
          description: 'Meet the Queen’s Gambit with the exact same ...c6 + ...d5 + ...Bf5 harmony as your Caro-Kann!',
          moves: [
            { san: 'd4', comment: 'White opens with the queen’s pawn.' },
            { san: 'd5', comment: 'Claims equal central space.' },
            { san: 'c4', comment: 'Queen’s Gambit challenges d5.' },
            { san: 'c6', tag: 'Slav!', comment: 'Same ...c6 instinct as the Caro-Kann! Protects d5 while leaving the c8 bishop totally FREE!' },
            { san: 'Nf3', comment: 'Develops toward e5/d4.' },
            { san: 'Nf6', comment: 'Matches harmoniously.' },
            { san: 'Nc3', comment: 'Builds pressure on d5.' },
            { san: 'dxc4', comment: 'Grabs the pawn cleanly to create space for ...Bf5.' },
            { san: 'a4', comment: 'Prevents Black from clinging on with ...b5.' },
            { san: 'Bf5!', tag: 'Signature', comment: 'Exact same Caro-Kann idea! Light-squared bishop gets out BEFORE ...e6.', highlights: [{ sq: 'f5', color: 'emerald' }] },
            { san: 'e3', comment: 'White prepares Bxc4.' },
            { san: 'e6', comment: 'Rock-solid Slav pyramid.' },
            { san: 'Bxc4', comment: 'Recaptures the pawn.' },
            { san: 'Bb4', comment: 'Active development pinning Nc3 and guarding the center.' },
            { san: 'O-O', comment: 'White castles.' },
            { san: 'O-O', tag: 'Equal!', comment: 'Dream Black setup: safe king, active bishops, easy plan with ...Nbd7 and ...c5!' }
          ]
        },
        {
          id: 'c6-semislav-london',
          title: 'Vs. 1. d4 London: Anti-London ...c6',
          tag: 'Variation',
          description: 'How to face your OWN London System as Black using ...d5, ...c6, ...Bf5, and quick ...Qb6 counterplay.',
          moves: [
            { san: 'd4', comment: 'White opens d4.' },
            { san: 'd5', comment: 'Claim the center.' },
            { san: 'Bf4', comment: 'White chooses the London System.' },
            { san: 'c6', tag: '...c6 Unity', comment: 'Flexible, rock-solid reply that stays right in your Slav/Caro-Kann comfort zone.' },
            { san: 'e3', comment: 'London pyramid.' },
            { san: 'Bf5!', tag: 'Mirror', comment: 'Challenge the dark squares immediately — copy White’s best idea!' },
            { san: 'c4', comment: 'Aggressive White attempt to hit d5.' },
            { san: 'e6', comment: 'Solidifies d5 with your bishop safely outside.' },
            { san: 'Nc3', comment: 'Develops toward the center.' },
            { san: 'Nf6', comment: 'Matches piece activity.' },
            { san: 'Qb3', comment: 'White hits b7.' },
            { san: 'Qb6!', tag: 'Equalizer', comment: 'Best practical answer! Matches queen pressure directly and keeps your structure intact.' },
            { san: 'c5', comment: 'White tries to gain queenside space.' },
            { san: 'Qxb3', comment: 'Trade queens smoothly — endgames are great for Black here.' },
            { san: 'axb3', comment: 'White opens the a-file.' },
            { san: 'Nbd7', tag: 'Balanced', comment: 'Easy play with ...Be7, ...O-O, and potential ...b6 or ...e5 break later!' }
          ]
        }
      ]
    }
  };

  global.CHESS_REPERTOIRE = CHESS_REPERTOIRE;
})(typeof window !== 'undefined' ? window : globalThis);
