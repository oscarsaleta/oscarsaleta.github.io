/**
 * threepscoot.cc - Zero-Dependency ES6 Chess Engine, SVG Staunton Renderer & Drill Trainer
 */
(function (global) {
  'use strict';

  const FILES = 'abcdefgh';
  const RANKS = '12345678';

  const PIECE_SVGS = {
    wK: `<svg viewBox="0 0 45 45" class="ts-chess-piece"><g fill="#fff" fill-rule="evenodd" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" fill="none" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/><path d="M11.5 30c5.5-3 15.5-3 21 0M11.5 33.5c5.5-3 15.5-3 21 0M11.5 37c5.5-3 15.5-3 21 0" fill="none"/></g></svg>`,
    wQ: `<svg viewBox="0 0 45 45" class="ts-chess-piece"><g fill="#fff" fill-rule="evenodd" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM24.5 7.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0z"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none"/></g></svg>`,
    wR: `<svg viewBox="0 0 45 45" class="ts-chess-piece"><g fill="#fff" fill-rule="evenodd" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5" stroke-linecap="butt"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none" stroke-linejoin="miter"/></g></svg>`,
    wB: `<svg viewBox="0 0 45 45" class="ts-chess-piece"><g fill="none" fill-rule="evenodd" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><g fill="#fff" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke-linejoin="miter"/></g></svg>`,
    wN: `<svg viewBox="0 0 45 45" class="ts-chess-piece"><g fill="none" fill-rule="evenodd" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#fff"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.04-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#fff"/><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0zM14.933 15.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z" fill="#1e293b"/></g></svg>`,
    wP: `<svg viewBox="0 0 45 45" class="ts-chess-piece"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#fff" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    bK: `<svg viewBox="0 0 45 45" class="ts-chess-piece"><g fill="none" fill-rule="evenodd" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#1e293b" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#1e293b"/><path d="M20 8h5" stroke-linejoin="miter"/><path d="M32 29.5s8.5-4 6.03-9.65C34.15 14 25 18 22.5 24.5v2.1-2.1C20 18 9.906 14 6.997 19.85c-2.497 5.65 4.853 9 4.853 9M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" stroke="#e2e8f0" stroke-width="1.3"/></g></svg>`,
    bQ: `<svg viewBox="0 0 45 45" class="ts-chess-piece"><g fill-rule="evenodd" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><g fill="#1e293b"><circle cx="6" cy="12" r="2.75"/><circle cx="14" cy="9" r="2.75"/><circle cx="22.5" cy="8" r="2.75"/><circle cx="31" cy="9" r="2.75"/><circle cx="39" cy="12" r="2.75"/></g><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z" fill="#1e293b" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" fill="#1e293b" stroke-linecap="butt"/><path d="M11 38.5a35 35 1 0 0 23 0" fill="none" stroke-linecap="butt"/><path d="M11 29a35 35 1 0 1 23 0M12.5 31.5h20M11.5 34.5a35 35 1 0 0 22 0M10.5 37.5a35 35 1 0 0 24 0" fill="none" stroke="#e2e8f0" stroke-width="1.3"/></g></svg>`,
    bR: `<svg viewBox="0 0 45 45" class="ts-chess-piece"><g fill-rule="evenodd" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z" fill="#1e293b" stroke-linecap="butt"/><path d="M14 29.5v-13h17v13H14z" fill="#1e293b" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z" fill="#1e293b" stroke-linecap="butt"/><path d="M12 35.5h21M13 31.5h19M14 29.5h17M14 16.5h17M11 14h23" fill="none" stroke="#e2e8f0" stroke-width="1.2" stroke-linejoin="miter"/></g></svg>`,
    bB: `<svg viewBox="0 0 45 45" class="ts-chess-piece"><g fill="none" fill-rule="evenodd" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><g fill="#1e293b" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke="#e2e8f0" stroke-width="1.3" stroke-linejoin="miter"/></g></svg>`,
    bN: `<svg viewBox="0 0 45 45" class="ts-chess-piece"><g fill="none" fill-rule="evenodd" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#1e293b"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.04-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#1e293b"/><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0zM14.933 15.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z" fill="#e2e8f0" stroke="#e2e8f0"/><path d="M24.55 10.4l-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34-2.37-4.49-5.79-6.64-9.19-7.16l-.51-.1z" fill="#e2e8f0" stroke="none"/></g></svg>`,
    bP: `<svg viewBox="0 0 45 45" class="ts-chess-piece"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#1e293b" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round"/></svg>`
  };

  function sqToCoords(sq) {
    const f = FILES.indexOf(sq[0]);
    const r = RANKS.indexOf(sq[1]);
    if (f < 0 || r < 0) return null;
    return { f, r }; // f: 0=a..7=h, r: 0=rank1..7=rank8
  }

  function coordsToSq(f, r) {
    if (f < 0 || f > 7 || r < 0 || r > 7) return null;
    return FILES[f] + RANKS[r];
  }

  function cloneBoard(board) {
    return Object.assign({}, board);
  }

  function cloneState(s) {
    return {
      board: cloneBoard(s.board),
      turn: s.turn,
      castling: Object.assign({}, s.castling),
      ep: s.ep,
      halfmove: s.halfmove,
      fullmove: s.fullmove
    };
  }

  function createInitialState() {
    const board = {};
    const back = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];
    for (let f = 0; f < 8; f++) {
      board[coordsToSq(f, 0)] = 'w' + back[f];
      board[coordsToSq(f, 1)] = 'wP';
      board[coordsToSq(f, 6)] = 'bP';
      board[coordsToSq(f, 7)] = 'b' + back[f];
    }
    return {
      board,
      turn: 'w',
      castling: { K: true, Q: true, k: true, q: true },
      ep: null,
      halfmove: 0,
      fullmove: 1
    };
  }

  function isSquareAttacked(board, targetSq, byColor) {
    const t = sqToCoords(targetSq);
    if (!t) return false;

    // Pawns
    const pawnDir = byColor === 'w' ? -1 : 1;
    for (const df of [-1, 1]) {
      const sq = coordsToSq(t.f + df, t.r + pawnDir);
      if (sq && board[sq] === byColor + 'P') return true;
    }

    // Knights
    const nOff = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    for (const [df, dr] of nOff) {
      const sq = coordsToSq(t.f + df, t.r + dr);
      if (sq && board[sq] === byColor + 'N') return true;
    }

    // King
    for (let df = -1; df <= 1; df++) {
      for (let dr = -1; dr <= 1; dr++) {
        if (!df && !dr) continue;
        const sq = coordsToSq(t.f + df, t.r + dr);
        if (sq && board[sq] === byColor + 'K') return true;
      }
    }

    // Bishops / Queens (diagonals)
    const diag = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    for (const [df, dr] of diag) {
      let f = t.f + df, r = t.r + dr;
      while (f >= 0 && f < 8 && r >= 0 && r < 8) {
        const p = board[coordsToSq(f, r)];
        if (p) {
          if (p === byColor + 'B' || p === byColor + 'Q') return true;
          break;
        }
        f += df; r += dr;
      }
    }

    // Rooks / Queens (orthogonals)
    const ortho = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (const [df, dr] of ortho) {
      let f = t.f + df, r = t.r + dr;
      while (f >= 0 && f < 8 && r >= 0 && r < 8) {
        const p = board[coordsToSq(f, r)];
        if (p) {
          if (p === byColor + 'R' || p === byColor + 'Q') return true;
          break;
        }
        f += df; r += dr;
      }
    }

    return false;
  }

  function findKing(board, color) {
    const target = color + 'K';
    for (const sq in board) {
      if (board[sq] === target) return sq;
    }
    return null;
  }

  function applyMoveRaw(state, move) {
    const next = cloneState(state);
    const piece = next.board[move.from];
    const color = piece[0];
    const type = piece[1];
    const enemy = color === 'w' ? 'b' : 'w';

    delete next.board[move.from];

    // En passant capture
    if (move.isEp) {
      const toC = sqToCoords(move.to);
      const capSq = coordsToSq(toC.f, toC.r + (color === 'w' ? -1 : 1));
      delete next.board[capSq];
    }

    // Castling rook shift
    if (move.castle === 'K') {
      const rank = color === 'w' ? '1' : '8';
      next.board['f' + rank] = color + 'R';
      delete next.board['h' + rank];
    } else if (move.castle === 'Q') {
      const rank = color === 'w' ? '1' : '8';
      next.board['d' + rank] = color + 'R';
      delete next.board['a' + rank];
    }

    next.board[move.to] = move.promo ? color + move.promo : piece;

    // Update castling rights
    if (type === 'K') {
      if (color === 'w') { next.castling.K = false; next.castling.Q = false; }
      else { next.castling.k = false; next.castling.q = false; }
    }
    if (move.from === 'h1' || move.to === 'h1') next.castling.K = false;
    if (move.from === 'a1' || move.to === 'a1') next.castling.Q = false;
    if (move.from === 'h8' || move.to === 'h8') next.castling.k = false;
    if (move.from === 'a8' || move.to === 'a8') next.castling.q = false;

    // Update en passant target
    if (type === 'P') {
      const fromC = sqToCoords(move.from);
      const toC = sqToCoords(move.to);
      if (Math.abs(toC.r - fromC.r) === 2) {
        next.ep = coordsToSq(fromC.f, (fromC.r + toC.r) / 2);
      } else {
        next.ep = null;
      }
    } else {
      next.ep = null;
    }

    next.turn = enemy;
    if (type === 'P' || move.capture) next.halfmove = 0;
    else next.halfmove++;
    if (color === 'b') next.fullmove++;

    return next;
  }

  function getLegalMoves(state) {
    const color = state.turn;
    const enemy = color === 'w' ? 'b' : 'w';
    const pseudo = [];

    for (const sq in state.board) {
      const piece = state.board[sq];
      if (!piece || piece[0] !== color) continue;
      const type = piece[1];
      const { f, r } = sqToCoords(sq);

      if (type === 'P') {
        const dir = color === 'w' ? 1 : -1;
        const startRank = color === 'w' ? 1 : 6;
        const promoRank = color === 'w' ? 7 : 0;

        // Forward 1
        const f1 = coordsToSq(f, r + dir);
        if (f1 && !state.board[f1]) {
          if (r + dir === promoRank) {
            ['Q', 'R', 'B', 'N'].forEach(promo => pseudo.push({ from: sq, to: f1, piece: type, promo }));
          } else {
            pseudo.push({ from: sq, to: f1, piece: type });
            // Forward 2
            const f2 = coordsToSq(f, r + dir * 2);
            if (r === startRank && f2 && !state.board[f2]) {
              pseudo.push({ from: sq, to: f2, piece: type });
            }
          }
        }

        // Captures & En passant
        for (const df of [-1, 1]) {
          const cap = coordsToSq(f + df, r + dir);
          if (!cap) continue;
          if (state.board[cap] && state.board[cap][0] === enemy) {
            if (r + dir === promoRank) {
              ['Q', 'R', 'B', 'N'].forEach(promo => pseudo.push({ from: sq, to: cap, piece: type, capture: true, promo }));
            } else {
              pseudo.push({ from: sq, to: cap, piece: type, capture: true });
            }
          } else if (state.ep && cap === state.ep) {
            pseudo.push({ from: sq, to: cap, piece: type, capture: true, isEp: true });
          }
        }
      } else if (type === 'N') {
        const offs = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
        for (const [df, dr] of offs) {
          const to = coordsToSq(f + df, r + dr);
          if (!to) continue;
          const occ = state.board[to];
          if (!occ || occ[0] === enemy) {
            pseudo.push({ from: sq, to, piece: type, capture: !!occ });
          }
        }
      } else if (type === 'B' || type === 'R' || type === 'Q') {
        const dirs = [];
        if (type === 'B' || type === 'Q') dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
        if (type === 'R' || type === 'Q') dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
        for (const [df, dr] of dirs) {
          let nf = f + df, nr = r + dr;
          while (nf >= 0 && nf < 8 && nr >= 0 && nr < 8) {
            const to = coordsToSq(nf, nr);
            const occ = state.board[to];
            if (!occ) {
              pseudo.push({ from: sq, to, piece: type });
            } else {
              if (occ[0] === enemy) pseudo.push({ from: sq, to, piece: type, capture: true });
              break;
            }
            nf += df; nr += dr;
          }
        }
      } else if (type === 'K') {
        for (let df = -1; df <= 1; df++) {
          for (let dr = -1; dr <= 1; dr++) {
            if (!df && !dr) continue;
            const to = coordsToSq(f + df, r + dr);
            if (!to) continue;
            const occ = state.board[to];
            if (!occ || occ[0] === enemy) {
              pseudo.push({ from: sq, to, piece: type, capture: !!occ });
            }
          }
        }
        // Castling
        const rank = color === 'w' ? '1' : '8';
        const kingSq = 'e' + rank;
        if (sq === kingSq && !isSquareAttacked(state.board, kingSq, enemy)) {
          const canK = color === 'w' ? state.castling.K : state.castling.k;
          const canQ = color === 'w' ? state.castling.Q : state.castling.q;
          if (canK && !state.board['f' + rank] && !state.board['g' + rank] &&
              !isSquareAttacked(state.board, 'f' + rank, enemy) &&
              !isSquareAttacked(state.board, 'g' + rank, enemy)) {
            pseudo.push({ from: kingSq, to: 'g' + rank, piece: 'K', castle: 'K' });
          }
          if (canQ && !state.board['d' + rank] && !state.board['c' + rank] && !state.board['b' + rank] &&
              !isSquareAttacked(state.board, 'd' + rank, enemy) &&
              !isSquareAttacked(state.board, 'c' + rank, enemy)) {
            pseudo.push({ from: kingSq, to: 'c' + rank, piece: 'K', castle: 'Q' });
          }
        }
      }
    }

    return pseudo.filter(m => {
      const next = applyMoveRaw(state, m);
      const myKing = findKing(next.board, color);
      return myKing && !isSquareAttacked(next.board, myKing, enemy);
    });
  }

  function parseAndApplySan(state, rawSan) {
    const clean = rawSan.trim().replace(/[+#!?]+$/g, '').replace(/0/g, 'O');
    const legal = getLegalMoves(state);
    let candidates = [];

    if (clean === 'O-O') {
      candidates = legal.filter(m => m.castle === 'K');
    } else if (clean === 'O-O-O') {
      candidates = legal.filter(m => m.castle === 'Q');
    } else {
      const match = clean.match(/^([KQRBN])?([a-h])?([1-8])?(x)?([a-h][1-8])(=([QRBN]))?$/);
      if (!match) {
        throw new Error(`Invalid SAN syntax: "${rawSan}"`);
      }
      const pieceType = match[1] || 'P';
      const disambFile = match[2] || null;
      const disambRank = match[3] || null;
      const targetSq = match[5];
      const promo = match[7] || null;

      candidates = legal.filter(m => {
        if (m.piece !== pieceType) return false;
        if (m.to !== targetSq) return false;
        if (disambFile && m.from[0] !== disambFile) return false;
        if (disambRank && m.from[1] !== disambRank) return false;
        if (promo && m.promo !== promo) return false;
        if (!promo && m.promo) return false;
        return true;
      });
    }

    if (candidates.length !== 1) {
      throw new Error(`Could not resolve SAN "${rawSan}" (found ${candidates.length} legal matches at move ${state.fullmove} ${state.turn})`);
    }

    const move = candidates[0];
    const nextState = applyMoveRaw(state, move);
    return { nextState, move };
  }

  function compileLine(lineObj) {
    let state = createInitialState();
    const plies = [{
      ply: 0,
      state: cloneState(state),
      lastMove: null,
      san: 'Start',
      comment: lineObj.startComment || lineObj.description || 'Starting position. Step forward to explore the line, or toggle Drill Mode to practice.',
      tag: 'Start',
      arrows: lineObj.startArrows || [],
      highlights: lineObj.startHighlights || []
    }];

    lineObj.moves.forEach((m, idx) => {
      const { nextState, move } = parseAndApplySan(state, m.san);
      plies.push({
        ply: idx + 1,
        state: cloneState(nextState),
        lastMove: { from: move.from, to: move.to, side: state.turn },
        san: m.san,
        moveNumber: state.fullmove,
        side: state.turn,
        comment: m.comment || '',
        tag: m.tag || '',
        arrows: m.arrows || [],
        highlights: m.highlights || []
      });
      state = nextState;
    });

    return plies;
  }

  const ARROW_COLORS = {
    emerald: '#10b981',
    amber: '#f59e0b',
    rose: '#f43f5e',
    sky: '#38bdf8',
    violet: '#8b5cf6'
  };

  function squareCenter(sq, flipped) {
    const c = sqToCoords(sq);
    const col = flipped ? 7 - c.f : c.f;
    const row = flipped ? c.r : 7 - c.r;
    return { x: col * 100 + 50, y: row * 100 + 50 };
  }

  class ChessBoardWidget {
    constructor(containerEl, opts) {
      this.container = containerEl;
      this.opts = Object.assign({
        orientation: 'w',
        onPlyChange: () => {},
        onDrillEvent: () => {}
      }, opts || {});

      this.flipped = this.opts.orientation === 'b';
      this.plies = [];
      this.currentPly = 0;
      this.autoTimer = null;
      this.drillMode = false;
      this.userSide = 'w';
      this.selectedSq = null;
      this.hintArrow = null;
      this.shakeTimer = null;
      this.botTimer = null;

      this.buildShell();
    }

    buildShell() {
      this.container.innerHTML = `
        <div class="ts-board-wrap">
          <div class="ts-board-grid" role="grid" aria-label="Interactive chessboard"></div>
          <svg class="ts-board-overlay" viewBox="0 0 800 800" aria-hidden="true"></svg>
        </div>
      `;
      this.wrapEl = this.container.querySelector('.ts-board-wrap');
      this.gridEl = this.container.querySelector('.ts-board-grid');
      this.overlayEl = this.container.querySelector('.ts-board-overlay');
    }

    loadLine(compiledPlies, orientation) {
      this.stopAutoPlay();
      clearTimeout(this.botTimer);
      this.plies = compiledPlies;
      this.userSide = orientation || 'w';
      this.flipped = this.userSide === 'b';
      this.selectedSq = null;
      this.hintArrow = null;
      this.currentPly = 0;
      this.render();
      this.opts.onPlyChange(this.plies[0], 0, this.plies.length - 1);

      if (this.drillMode) {
        this.maybeTriggerBotMove();
      }
    }

    setDrillMode(enabled, userSide) {
      this.stopAutoPlay();
      clearTimeout(this.botTimer);
      this.drillMode = !!enabled;
      if (userSide) this.userSide = userSide;
      this.selectedSq = null;
      this.hintArrow = null;

      if (this.drillMode) {
        this.currentPly = 0;
        this.render();
        this.opts.onPlyChange(this.plies[0], 0, this.plies.length - 1);
        this.opts.onDrillEvent({ type: 'start', userSide: this.userSide });
        this.maybeTriggerBotMove();
      } else {
        this.render();
        this.opts.onDrillEvent({ type: 'stop' });
      }
    }

    maybeTriggerBotMove() {
      if (!this.drillMode || !this.plies.length) return;
      if (this.currentPly >= this.plies.length - 1) {
        this.opts.onDrillEvent({ type: 'complete' });
        return;
      }
      const nextPly = this.plies[this.currentPly + 1];
      if (nextPly.side !== this.userSide) {
        clearTimeout(this.botTimer);
        this.botTimer = setTimeout(() => {
          if (!this.drillMode) return;
          this.currentPly++;
          this.selectedSq = null;
          this.hintArrow = null;
          this.render();
          this.opts.onPlyChange(this.plies[this.currentPly], this.currentPly, this.plies.length - 1);
          if (this.currentPly >= this.plies.length - 1) {
            this.opts.onDrillEvent({ type: 'complete' });
          } else {
            this.opts.onDrillEvent({ type: 'your-turn', side: this.userSide });
          }
        }, 420);
      } else {
        this.opts.onDrillEvent({ type: 'your-turn', side: this.userSide });
      }
    }

    showHint() {
      if (!this.drillMode || this.currentPly >= this.plies.length - 1) return;
      const nextPly = this.plies[this.currentPly + 1];
      if (nextPly.side !== this.userSide) return;
      this.hintArrow = { from: nextPly.lastMove.from, to: nextPly.lastMove.to, color: 'sky' };
      this.renderOverlay();
      this.opts.onDrillEvent({ type: 'hint', from: nextPly.lastMove.from, to: nextPly.lastMove.to, san: nextPly.san });
    }

    handleSquareClick(sq) {
      if (!this.drillMode || this.currentPly >= this.plies.length - 1) return;
      const plyObj = this.plies[this.currentPly];
      const nextPly = this.plies[this.currentPly + 1];
      if (nextPly.side !== this.userSide) return;

      const piece = plyObj.state.board[sq];

      if (!this.selectedSq) {
        if (piece && piece[0] === this.userSide) {
          this.selectedSq = sq;
          this.render();
        }
        return;
      }

      if (sq === this.selectedSq) {
        this.selectedSq = null;
        this.render();
        return;
      }

      // Clicking another own piece re-selects
      if (piece && piece[0] === this.userSide) {
        this.selectedSq = sq;
        this.render();
        return;
      }

      // Check against expected move
      const expected = nextPly.lastMove;
      if (this.selectedSq === expected.from && sq === expected.to) {
        this.selectedSq = null;
        this.hintArrow = null;
        this.currentPly++;
        this.render();
        this.opts.onPlyChange(this.plies[this.currentPly], this.currentPly, this.plies.length - 1);
        this.opts.onDrillEvent({ type: 'correct', san: nextPly.san });
        this.maybeTriggerBotMove();
      } else {
        this.selectedSq = null;
        this.render();
        this.wrapEl.classList.remove('ts-board-shake');
        void this.wrapEl.offsetWidth;
        this.wrapEl.classList.add('ts-board-shake');
        this.opts.onDrillEvent({ type: 'wrong' });
      }
    }

    goTo(ply) {
      if (!this.plies.length) return;
      const clamped = Math.max(0, Math.min(this.plies.length - 1, ply));
      this.currentPly = clamped;
      this.selectedSq = null;
      this.hintArrow = null;
      this.render();
      this.opts.onPlyChange(this.plies[this.currentPly], this.currentPly, this.plies.length - 1);
    }

    next() {
      if (this.currentPly < this.plies.length - 1) this.goTo(this.currentPly + 1);
      else this.stopAutoPlay();
    }

    prev() { this.goTo(this.currentPly - 1); }
    start() { this.goTo(0); }
    end() { this.goTo(this.plies.length - 1); }

    flip() {
      this.flipped = !this.flipped;
      this.render();
    }

    toggleAutoPlay() {
      if (this.autoTimer) {
        this.stopAutoPlay();
        return false;
      }
      if (this.currentPly >= this.plies.length - 1) {
        this.goTo(0);
      }
      this.autoTimer = setInterval(() => {
        if (this.currentPly >= this.plies.length - 1) {
          this.stopAutoPlay();
          return;
        }
        this.next();
      }, 1350);
      return true;
    }

    stopAutoPlay() {
      if (this.autoTimer) {
        clearInterval(this.autoTimer);
        this.autoTimer = null;
      }
    }

    render() {
      if (!this.plies.length) return;
      const plyObj = this.plies[this.currentPly];
      const board = plyObj.state.board;
      const last = plyObj.lastMove;
      const highlightsMap = {};
      if (!this.drillMode && plyObj.highlights) {
        plyObj.highlights.forEach(h => {
          highlightsMap[h.sq] = h.color || 'rose';
        });
      }

      // Compute legal target dots if a piece is selected in Drill Mode
      const legalTargets = new Set();
      if (this.drillMode && this.selectedSq) {
        getLegalMoves(plyObj.state)
          .filter(m => m.from === this.selectedSq)
          .forEach(m => legalTargets.add(m.to));
      }

      const frag = document.createDocumentFragment();
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          const f = this.flipped ? 7 - col : col;
          const r = this.flipped ? row : 7 - row;
          const sq = coordsToSq(f, r);
          const isLight = (f + r) % 2 === 1;

          const sqEl = document.createElement('div');
          sqEl.className = `ts-sq ${isLight ? 'ts-sq-light' : 'ts-sq-dark'}`;
          sqEl.dataset.sq = sq;

          if (last && (sq === last.from || sq === last.to)) {
            sqEl.classList.add('ts-sq-last');
          }
          if (highlightsMap[sq]) {
            sqEl.classList.add(`ts-sq-hl-${highlightsMap[sq]}`);
          }
          if (this.selectedSq === sq) {
            sqEl.classList.add('ts-sq-selected');
          }
          if (legalTargets.has(sq)) {
            sqEl.classList.add(board[sq] ? 'ts-sq-capture' : 'ts-sq-dot');
          }

          if (col === 0) {
            const rankLbl = document.createElement('span');
            rankLbl.className = 'ts-coord ts-coord-rank';
            rankLbl.textContent = RANKS[r];
            sqEl.appendChild(rankLbl);
          }
          if (row === 7) {
            const fileLbl = document.createElement('span');
            fileLbl.className = 'ts-coord ts-coord-file';
            fileLbl.textContent = FILES[f];
            sqEl.appendChild(fileLbl);
          }

          const piece = board[sq];
          if (piece && PIECE_SVGS[piece]) {
            const pWrap = document.createElement('div');
            pWrap.className = 'ts-piece-wrap';
            pWrap.innerHTML = PIECE_SVGS[piece];
            sqEl.appendChild(pWrap);
          }

          sqEl.addEventListener('click', () => this.handleSquareClick(sq));
          frag.appendChild(sqEl);
        }
      }

      this.gridEl.innerHTML = '';
      this.gridEl.appendChild(frag);
      this.renderOverlay();
    }

    renderOverlay() {
      if (!this.plies.length) return;
      const plyObj = this.plies[this.currentPly];
      const arrows = [];
      if (!this.drillMode && plyObj.arrows) arrows.push(...plyObj.arrows);
      if (this.hintArrow) arrows.push(this.hintArrow);

      if (!arrows.length) {
        this.overlayEl.innerHTML = '';
        return;
      }

      const defs = Object.entries(ARROW_COLORS).map(([name, hex]) => `
        <marker id="ts-arrow-${name}" markerWidth="4.2" markerHeight="4.2" refX="2.8" refY="2.1" orient="auto">
          <path d="M0,0.4 L3.5,2.1 L0,3.8 Z" fill="${hex}" />
        </marker>
      `).join('');

      const lines = arrows.map(a => {
        const from = squareCenter(a.from, this.flipped);
        const to = squareCenter(a.to, this.flipped);
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const len = Math.hypot(dx, dy) || 1;
        const shortenStart = 18;
        const shortenEnd = 24;
        const x1 = from.x + (dx / len) * shortenStart;
        const y1 = from.y + (dy / len) * shortenStart;
        const x2 = to.x - (dx / len) * shortenEnd;
        const y2 = to.y - (dy / len) * shortenEnd;
        const cname = ARROW_COLORS[a.color] ? a.color : 'emerald';
        const hex = ARROW_COLORS[cname];
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${hex}" stroke-width="14" stroke-linecap="round" opacity="0.82" marker-end="url(#ts-arrow-${cname})" />`;
      }).join('');

      this.overlayEl.innerHTML = `<defs>${defs}</defs>${lines}`;
    }
  }

  global.ThreepscootChess = {
    createInitialState,
    getLegalMoves,
    parseAndApplySan,
    compileLine,
    ChessBoardWidget,
    sqToCoords
  };
})(typeof window !== 'undefined' ? window : globalThis);
