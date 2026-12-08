// Canvas rendering: neon table, bumpers, ramps, flippers, ball and score.
import { BUMPERS, TARGETS, RAMPS } from './table.js';

export function drawTable(ctx, state) {
  const grad = ctx.createLinearGradient(0, 0, 0, 760);
  grad.addColorStop(0, '#24105e');
  grad.addColorStop(1, '#0e2a5e');
  ctx.fillStyle = grad;
  ctx.fillRect(40, 40, 480, 700);
  ctx.strokeStyle = '#7df9ff'; ctx.lineWidth = 5;
  ctx.strokeRect(40, 40, 480, 700);
  ctx.beginPath(); ctx.arc(280, 300, 150, 0, 7);
  ctx.strokeStyle = 'rgba(125,249,255,.35)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#ffd94d'; ctx.font = 'bold 30px Arial'; ctx.textAlign = 'center';
  ctx.fillText('NEON ORBIT', 280, 92);
  ctx.fillStyle = 'rgba(255,255,255,.18)';
  ctx.fillRect(478, 120, 34, 560);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 15px Arial';
  ctx.fillText('LAUNCH', 495, 110);
  for (const ramp of RAMPS) {
    ctx.strokeStyle = '#ff3d7f'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ramp.x1, ramp.y1); ctx.lineTo(ramp.x2, ramp.y2); ctx.stroke();
  }
  for (const bumper of BUMPERS) {
    const lit = state.flash === bumper;
    ctx.fillStyle = lit ? '#ffffff' : bumper.color;
    ctx.beginPath(); ctx.arc(bumper.x, bumper.y, bumper.r, 0, 7); ctx.fill();
    ctx.fillStyle = '#160b38';
    ctx.beginPath(); ctx.arc(bumper.x, bumper.y, bumper.r * 0.55, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 17px Arial';
    ctx.fillText(String(bumper.points), bumper.x, bumper.y + 6);
  }
  for (const target of TARGETS) {
    ctx.fillStyle = '#8dff3d';
    ctx.beginPath(); ctx.arc(target.x, target.y, 17, 0, 7); ctx.fill();
    ctx.fillStyle = '#160b38'; ctx.font = 'bold 13px Arial';
    ctx.fillText('★', target.x, target.y + 5);
  }
  drawFlipper(ctx, state.leftFlipper);
  drawFlipper(ctx, state.rightFlipper);
  ctx.fillStyle = '#ff3d7f'; ctx.font = 'bold 18px Arial';
  ctx.fillText('▼ DRAIN ▼', 280, 728);
}

function drawFlipper(ctx, flipper) {
  const tipX = flipper.x + Math.cos(flipper.angle) * 78;
  const tipY = flipper.y + Math.sin(flipper.angle) * 78;
  ctx.strokeStyle = flipper.active ? '#ffd94d' : '#ffffff';
  ctx.lineWidth = 17; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(flipper.x, flipper.y); ctx.lineTo(tipX, tipY); ctx.stroke();
  ctx.fillStyle = '#ff3d7f';
  ctx.beginPath(); ctx.arc(flipper.x, flipper.y, 11, 0, 7); ctx.fill();
}

export function drawBall(ctx, ball) {
  ctx.fillStyle = 'rgba(0,0,0,.35)';
  ctx.beginPath(); ctx.ellipse(ball.x, ball.y + 12, 13, 5, 0, 0, 7); ctx.fill();
  const grad = ctx.createRadialGradient(ball.x - 4, ball.y - 5, 2, ball.x, ball.y, 14);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(1, '#9fb7c9');
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.arc(ball.x, ball.y, 12, 0, 7); ctx.fill();
}

export function drawHud(ctx, state) {
  ctx.fillStyle = 'rgba(0,0,0,.72)';
  ctx.fillRect(105, 6, 350, 40);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 24px Arial'; ctx.textAlign = 'center';
  ctx.fillText(`SCORE ${state.score}   BALLS ${state.balls}`, 280, 34);
  if (state.message) {
    ctx.fillStyle = '#ffd94d'; ctx.font = 'bold 34px Arial';
    ctx.fillText(state.message, 280, 545);
  }
  if (!state.launched && !state.over) {
    ctx.fillStyle = '#7df9ff'; ctx.font = 'bold 24px Arial';
    ctx.fillText('HOLD SPACE TO LAUNCH', 280, 600);
  }
  if (state.over) {
    ctx.fillStyle = 'rgba(0,0,0,.68)'; ctx.fillRect(90, 300, 380, 150);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 40px Arial';
    ctx.fillText('GAME OVER', 280, 360);
    ctx.font = 'bold 28px Arial';
    ctx.fillText(`FINAL SCORE ${state.score}`, 280, 410);
  }
}
