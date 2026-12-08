// Neon Orbit Pinball: launch, flippers, scoring, balls and game over.
import { stepBall } from './physics.js';
import { drawTable, drawBall, drawHud } from './render.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const keys = {};
let state;

function newBall() {
  state.ball = { x: 495, y: 665, vx: 0, vy: 0 };
  state.launched = false;
  state.power = 0;
  state.message = '';
}
function reset() {
  state = {
    score: 0, balls: 3, over: false, flash: null, message: '',
    leftFlipper: { x: 185, y: 680, angle: 0.55, active: false },
    rightFlipper: { x: 375, y: 680, angle: Math.PI - 0.55, active: false }
  };
  newBall();
}
addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; });
addEventListener('keyup', e => {
  keys[e.key.toLowerCase()] = false;
  if (e.key === ' ' && !state.launched && !state.over) {
    state.launched = true;
    state.ball.vy = -(11 + state.power * 0.09);
    state.ball.vx = -1.2;
    state.message = 'LAUNCHED!';
  }
});
canvas.addEventListener('mousedown', e => {
  const rect = canvas.getBoundingClientRect();
  if (e.clientX - rect.left < 280) keys['z'] = true;
  else keys['/'] = true;
});
addEventListener('mouseup', () => { keys['z'] = false; keys['/'] = false; });
document.getElementById('restart').onclick = reset;

function frame() {
  if (!state.over) {
    if (!state.launched && keys[' ']) state.power = Math.min(100, state.power + 2);
    state.leftFlipper.active = Boolean(keys['z'] || keys['arrowleft']);
    state.rightFlipper.active = Boolean(keys['/'] || keys['arrowright']);
    state.leftFlipper.angle += ((state.leftFlipper.active ? -0.55 : 0.55) - state.leftFlipper.angle) * 0.45;
    state.rightFlipper.angle += ((state.rightFlipper.active ? Math.PI + 0.55 : Math.PI - 0.55) - state.rightFlipper.angle) * 0.45;
    if (state.launched && state.ball.x > 465 && state.ball.y < 150) {
      state.ball.vx = -4.5;
      state.ball.x = 460;
    }
    if (stepBall(state) === 'drain') {
      state.balls--;
      if (state.balls <= 0) { state.over = true; state.message = ''; }
      else { newBall(); state.message = 'BALL LOST'; }
    }
  }
  drawTable(ctx, state);
  if (!state.over) drawBall(ctx, state.ball);
  drawHud(ctx, state);
  requestAnimationFrame(frame);
}
reset();
frame();
