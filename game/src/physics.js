// Ball physics: gravity, wall, bumper, target and flipper collisions.
import { BUMPERS, TARGETS } from './table.js';

export function stepBall(state) {
  const ball = state.ball;
  if (state.launched) ball.vy += 0.22;
  ball.x += ball.vx;
  ball.y += ball.vy;
  ball.vx *= 0.999;
  if (ball.x < 58) { ball.x = 58; ball.vx = Math.abs(ball.vx) * 0.85; }
  if (ball.x > 502) { ball.x = 502; ball.vx = -Math.abs(ball.vx) * 0.85; }
  if (ball.y < 58) { ball.y = 58; ball.vy = Math.abs(ball.vy) * 0.85; }
  for (const bumper of BUMPERS) {
    const dx = ball.x - bumper.x, dy = ball.y - bumper.y;
    const dist = Math.hypot(dx, dy);
    if (dist < bumper.r + 12 && dist > 0) {
      ball.x = bumper.x + dx / dist * (bumper.r + 12);
      ball.y = bumper.y + dy / dist * (bumper.r + 12);
      ball.vx = dx / dist * 8;
      ball.vy = dy / dist * 8;
      state.score += bumper.points;
      state.flash = bumper;
      state.message = `+${bumper.points}`;
    }
  }
  for (const target of TARGETS) {
    if (Math.hypot(ball.x - target.x, ball.y - target.y) < 26) {
      state.score += target.points;
      state.message = `TARGET +${target.points}`;
      ball.vy = -Math.abs(ball.vy) - 3;
      ball.y = target.y - 28;
    }
  }
  flipperHit(state, state.leftFlipper, -1);
  flipperHit(state, state.rightFlipper, 1);
  if (ball.y > 735) return 'drain';
  return null;
}

function flipperHit(state, flipper, side) {
  const ball = state.ball;
  const tipX = flipper.x + Math.cos(flipper.angle) * 78;
  const tipY = flipper.y + Math.sin(flipper.angle) * 78;
  const dx = tipX - flipper.x, dy = tipY - flipper.y;
  const t = Math.max(0, Math.min(1,
    ((ball.x - flipper.x) * dx + (ball.y - flipper.y) * dy) / (dx * dx + dy * dy)));
  const px = flipper.x + dx * t, py = flipper.y + dy * t;
  if (Math.hypot(ball.x - px, ball.y - py) < 20 && ball.vy > -2) {
    ball.y = py - 20;
    ball.vy = flipper.active ? -13 : -4;
    ball.vx = side * (flipper.active ? 4.5 : 1.5) + (t - 0.5) * 5;
    if (flipper.active) state.score += 10;
  }
}
