// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const logic = page.match(/<script>([\s\S]*?)\/\/ -+ State -+/)[1];
const { generate, countSolutions, findConflicts, isSolved, GIVENS } =
  new Function(logic + 'return { generate, countSolutions, findConflicts, isSolved, GIVENS };')();

// A separate, deliberately simple solver, so the game's own solver is not marking its own work.
function plainCount(board, limit = 2) {
  const i = board.indexOf(0);
  if (i < 0) return 1;
  let found = 0;
  for (let d = 1; d <= 9 && found < limit; d++) {
    const next = board.slice(); next[i] = d;
    if (!findConflicts(next).has(i)) found += plainCount(next, limit - found);
  }
  return found;
}
for (const level of Object.keys(GIVENS)) {
  test(`${level} puzzles have one solution and match their answer`, () => {
    for (let n = 0; n < 40; n++) {
      const { puzzle, solution } = generate(level);
      assert.ok(isSolved(solution));
      assert.ok(puzzle.every((v, i) => v === 0 || v === solution[i]));
      assert.equal(countSolutions(puzzle, 2), 1);
      assert.ok(puzzle.filter(Boolean).length >= GIVENS[level]);
    }
  });
}
test('a second solver agrees that easy puzzles have one solution', () => {
  for (let n = 0; n < 3; n++) assert.equal(plainCount(generate('easy').puzzle), 1);
});
test('an almost empty board has more than one solution', () => assert.equal(countSolutions(new Array(81).fill(0), 2), 2));
test('repeated digits are reported', () => {
  const board = new Array(81).fill(0); board[0] = board[8] = 5;
  assert.deepEqual([...findConflicts(board)], [0, 8]);
});
