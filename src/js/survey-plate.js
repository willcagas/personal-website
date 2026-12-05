// Row-major indices in the 16 × 9 SDSS plate. Qwen classified these galaxies
// correctly, and all three frontier models missed them.
let atlas;
const ringed = [2, 10, 21, 22, 23, 33, 34, 39, 50, 57, 72, 73, 74, 88, 89, 115, 118, 124, 127, 131, 135];
const TAU = Math.PI * 2;

function smooth(value) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

export function createSurveyPlate(w, h, dpr, { minimal, redraw }) {
  if (!atlas) {
    atlas = new Image();
    atlas.src = new URL('../../assets/blog/galaxy-morphology/plate-survey.webp', import.meta.url).href;
  }
  if (!atlas.complete) atlas.addEventListener('load', redraw, { once: true });

  let seconds = 3.6;
  function step(dt) {
    seconds += dt / 1000;
  }

  function draw(ctx) {
    ctx.save();
    // Layout units match an article title card, independent of device pixel ratio.
    ctx.scale(w / 680, h / 356);
    ctx.fillStyle = '#100f10';
    ctx.fillRect(0, 0, 680, 356);
    const cell = 86 + 2 * Math.sin(seconds / 19);
    const ox = -cell * (2.95 + .57 * Math.sin(seconds / 21));
    const oy = -cell * (1.48 + .20 * Math.sin(seconds / 17));
    if (atlas.complete && atlas.naturalWidth) {
      ctx.drawImage(atlas, ox, oy, cell * 16, cell * 9);
      for (const index of ringed) {
        const x = ox + (index % 16 + .5) * cell;
        const y = oy + (Math.floor(index / 16) + .5) * cell;
        if (x < -cell || x > 680 + cell || y < -cell || y > 356 + cell) continue;
        // Keep sites quiet between pencil strokes. In a still frame at least
        // some complete marks remain readable, including for reduced motion.
        const phase = (seconds + (index * 1.741) % 12) % 12;
        const progress = smooth(phase / 1.3);
        const opacity = (1 - smooth((phase - 8) / 2.6)) * .85;
        if (progress === 0 || opacity === 0) continue;
        const start = -.63 * Math.PI;
        ctx.beginPath();
        ctx.arc(x, y, .402 * cell, start, start + TAU * progress);
        ctx.lineWidth = 1.3;
        ctx.strokeStyle = 'rgba(255,121,147,' + opacity + ')';
        ctx.stroke();
      }
    }

    const veil = ctx.createLinearGradient(0, 0, 662, 85);
    veil.addColorStop(0, 'rgba(12,12,14,.91)');
    veil.addColorStop(.33, 'rgba(12,12,14,.70)');
    veil.addColorStop(.63, 'rgba(12,12,14,.16)');
    veil.addColorStop(1, 'rgba(12,12,14,.06)');
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, 680, 356);
    const foot = ctx.createLinearGradient(0, 292, 0, 356);
    foot.addColorStop(0, 'rgba(10,9,11,0)');
    foot.addColorStop(1, 'rgba(10,9,11,.65)');
    ctx.fillStyle = foot;
    ctx.fillRect(0, 292, 680, 64);

    if (!minimal && w >= 270) {
      // Keep the legend legible when the plate scales down to phone width.
      const legendScale = Math.max(1, 12 * 680 / (13 * w));
      ctx.translate(39, 320);
      ctx.scale(legendScale, legendScale);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.strokeStyle = '#ff8199';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(5.5, 0, 5.2, -.58 * Math.PI, 1.36 * Math.PI);
      ctx.stroke();
      ctx.fillStyle = '#e6e0da';
      ctx.font = 'italic 400 13px Newsreader, Georgia, serif';
      ctx.fillText('Qwen beat GPT, Claude & Gemini', 19, 4);
    }
    ctx.restore();
  }

  return { step, draw };
}
