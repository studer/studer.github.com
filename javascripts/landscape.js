// Draw successive ridgelines from the horizon towards the viewer.
const ctx = document.querySelector('canvas').getContext('2d');
ctx.scale(2, 2);
ctx.fillStyle = '#e52d18';
ctx.beginPath();
ctx.arc(406, 105, 69, 0, 2 * Math.PI);
ctx.fill();

const paper = getComputedStyle(document.body).backgroundColor;
const {sin, exp, abs, pow} = Math;
function peak(x, width) {
  return exp(-pow(abs(x / width), 1.15));
}
for (let row = 0; row <= 58; row++) {
  const t = row / 58;
  ctx.beginPath();
  for (let x = 0; x <= 600; x++) {
    const u = x + 52*t + 13*sin(9*t + x/40);
    const roughness = 6*sin(u/11 + t*5) + 3*sin(u/4) + 1.5*sin(u*0.7);
    const height = 213*peak(u-280, 96) + 90*peak(u-488, 73)
      + 67*peak(u-126, 65) + roughness;
    const y = 245 + 90*t - height*(1-t)**2
      + 24*sin(x/87 + t*6)*sin(Math.PI*t) + 8*sin(x/46 + t*9);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(600, 360);
  ctx.lineTo(0, 360);
  ctx.fillStyle = paper;
  ctx.fill();
  ctx.strokeStyle = '#e52d18';
  ctx.lineWidth = 1.1;
  ctx.stroke();
}
// Feather the outer edges into the page.
ctx.globalCompositeOperation = 'destination-in';
for (const [dx, dy] of [[600, 0], [0, 352]]) {
  const fade = ctx.createLinearGradient(0, 0, dx, dy);
  fade.addColorStop(0, 'transparent');
  fade.addColorStop(.13, 'black');
  fade.addColorStop(.84, 'black');
  fade.addColorStop(1, 'transparent');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 600, 360);
}
