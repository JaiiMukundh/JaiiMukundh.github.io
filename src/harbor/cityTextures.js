import * as T from 'three';

// Baked facade and storefront textures for the Visakhapatnam-style waterfront.
// Upper facades use a pale neutral canvas tinted per building by vertex colour;
// the companion emissive map keeps lit windows warm and sparse.

function canvasOf(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function randomFrom(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

function finishTexture(canvas) {
  const t = new T.CanvasTexture(canvas);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function drawWindow(g, ge, x, y, w, h, rnd, o = {}) {
  const litChance = o.litChance ?? 0.15;
  const frame = o.frame ?? '#4b4f52';
  const fw = o.frameW ?? 2.5;
  const lit = rnd() < litChance;
  const cool = rnd() < 0.26;

  g.fillStyle = 'rgba(50,44,40,.22)';
  g.fillRect(x - fw - 1.5, y - fw - 1.5, w + fw * 2 + 3, h + fw * 2 + 3);
  g.fillStyle = frame;
  g.fillRect(x - fw, y - fw, w + fw * 2, h + fw * 2);
  g.fillStyle = 'rgba(238,232,220,.55)';
  g.fillRect(x - fw - 2, y + h + fw, w + fw * 2 + 4, 2);

  const grad = g.createLinearGradient(x, y, x + w * 0.35, y + h);
  if (lit) {
    if (cool) {
      grad.addColorStop(0, '#eef4ef');
      grad.addColorStop(0.55, '#c3d8d8');
      grad.addColorStop(1, '#8ba6ab');
    } else {
      grad.addColorStop(0, '#ffe7b6');
      grad.addColorStop(0.55, '#f1be7a');
      grad.addColorStop(1, '#b67f4b');
    }
  } else {
    grad.addColorStop(0, '#8299ac');
    grad.addColorStop(0.45, '#566d83');
    grad.addColorStop(1, '#334a60');
  }
  g.fillStyle = grad;
  g.fillRect(x, y, w, h);

  // Soft diagonal sky reflection.
  g.save();
  g.beginPath();
  g.rect(x, y, w, h);
  g.clip();
  g.fillStyle = 'rgba(205,225,242,.14)';
  g.beginPath();
  g.moveTo(x + w * 0.12, y);
  g.lineTo(x + w * 0.44, y);
  g.lineTo(x + w * 0.12, y + h);
  g.lineTo(x - w * 0.1, y + h);
  g.closePath();
  g.fill();
  if (!lit) {
    g.fillStyle = 'rgba(18,26,38,.35)';
    g.fillRect(x, y + h * 0.62, w, h * 0.38);
  }
  // Curtains / interior shapes.
  if (lit && rnd() < 0.65) {
    g.fillStyle = 'rgba(72,48,30,.30)';
    g.fillRect(x, y, w * 0.2, h);
    g.fillRect(x + w * 0.82, y, w * 0.18, h);
    if (rnd() < 0.4) g.fillRect(x + w * 0.42, y + h * 0.55, w * 0.16, h * 0.45);
  } else if (!lit && rnd() < 0.4) {
    g.fillStyle = 'rgba(210,214,200,.12)';
    g.fillRect(x, y, w * 0.28, h);
  }
  g.restore();

  // Mullions.
  if (o.mullion !== false) {
    g.fillStyle = frame;
    g.fillRect(x + w * 0.5 - (w > 44 ? 2 : 1), y, w > 44 ? 4 : 2, h);
    if (o.cross !== false) g.fillRect(x, y + h * 0.4 - 1, w, 2);
  }

  // Wooden shutters.
  if (o.shutters && rnd() < 0.5) {
    const sw = w * 0.3;
    g.fillStyle = 'rgba(112,94,74,.88)';
    g.fillRect(x - fw - sw, y - fw, sw, h + fw * 2);
    g.fillRect(x + w + fw, y - fw, sw, h + fw * 2);
    g.fillStyle = 'rgba(60,48,36,.4)';
    for (let yy = y + 3; yy < y + h; yy += 5) {
      g.fillRect(x - fw - sw + 2, yy, sw - 4, 1.5);
      g.fillRect(x + w + fw + 2, yy, sw - 4, 1.5);
    }
  }

  // Window AC unit.
  if (o.ac && rnd() < 0.35) {
    const aw = Math.min(w * 0.62, 34), ah = 15;
    const ax = x + (w - aw) * 0.5, ay = y + h + 7;
    g.fillStyle = 'rgba(40,36,32,.3)';
    g.fillRect(ax + 2, ay + ah, aw, 3);
    g.fillStyle = '#c9c8c2';
    g.fillRect(ax, ay, aw, ah);
    g.fillStyle = 'rgba(70,74,78,.55)';
    for (let k = 3; k < aw - 3; k += 4) g.fillRect(ax + k, ay + 3, 2, ah - 6);
    g.fillStyle = 'rgba(60,62,64,.5)';
    g.fillRect(ax, ay, aw, 2);
  }

  if (lit) {
    const eg = ge.createLinearGradient(x, y, x, y + h);
    const a = cool ? 0.5 : 0.82;
    eg.addColorStop(0, cool ? `rgba(200,224,226,${a})` : `rgba(255,206,140,${a})`);
    eg.addColorStop(0.6, cool ? `rgba(150,185,192,${a * 0.8})` : `rgba(232,164,92,${a * 0.8})`);
    eg.addColorStop(1, cool ? 'rgba(70,96,104,.35)' : 'rgba(128,80,40,.32)');
    ge.fillStyle = eg;
    ge.fillRect(x, y, w, h);
    if (rnd() < 0.6) {
      ge.fillStyle = 'rgba(0,0,0,.55)';
      ge.fillRect(x, y, w * 0.18, h);
      ge.fillRect(x + w * 0.84, y, w * 0.16, h);
    }
    ge.fillStyle = 'rgba(0,0,0,.5)';
    ge.fillRect(x + w * 0.5 - 2, y, 4, h);
  }
}

function wallNoise(g, W, H, rnd, strength = 0.06) {
  for (let i = 0; i < 70; i++) {
    const x = rnd() * W, w = 4 + rnd() * 26, h = 20 + rnd() * 140;
    const y = rnd() * H;
    g.fillStyle = rnd() < 0.5
      ? `rgba(82,74,62,${rnd() * strength})`
      : `rgba(255,252,244,${rnd() * strength})`;
    g.fillRect(x, y, w, h);
  }
  const grime = g.createLinearGradient(0, H * 0.78, 0, H);
  grime.addColorStop(0, 'rgba(70,62,52,0)');
  grime.addColorStop(1, `rgba(70,62,52,${strength * 1.8})`);
  g.fillStyle = grime;
  g.fillRect(0, H * 0.78, W, H * 0.22);
}

function drawPlaster(g, ge, W, H, rnd) {
  g.fillStyle = '#f0ece3';
  g.fillRect(0, 0, W, H);
  wallNoise(g, W, H, rnd, 0.065);
  const bay = W / 4, fl = H / 4;

  for (let f = 0; f < 4; f++) {
    const top = H - (f + 1) * fl;
    const baseY = top + fl;
    // Floor slab band and its shadow.
    g.fillStyle = 'rgba(72,64,56,.22)';
    g.fillRect(0, baseY - 6, W, 3);
    g.fillStyle = 'rgba(248,244,236,.4)';
    g.fillRect(0, baseY - 3, W, 4);

    for (let i = 0; i < 4; i++) {
      const x = i * bay;
      const balcony = rnd() < 0.62;
      if (balcony) {
        // Recessed balcony strip.
        g.fillStyle = 'rgba(58,52,46,.16)';
        g.fillRect(x + 5, top + fl * 0.34, bay - 10, fl * 0.62);
        // Railing.
        g.fillStyle = 'rgba(58,54,50,.55)';
        g.fillRect(x + 5, top + fl * 0.66, bay - 10, 2.5);
        for (let k = 10; k < bay - 8; k += 7) {
          g.fillRect(x + k, top + fl * 0.66, 1.6, fl * 0.3);
        }
        // Side privacy wall.
        g.fillStyle = 'rgba(255,250,240,.3)';
        g.fillRect(x + 1, top + fl * 0.22, bay * 0.16, fl * 0.76);
        const ww = bay * 0.46, wh = fl * 0.38;
        drawWindow(g, ge, x + bay * 0.38, top + fl * 0.29, ww, wh, rnd, {
          litChance: 0.15, cross: rnd() < 0.5, shutters: rnd() < 0.35, ac: false,
        });
        // Potted plants on some balconies.
        if (rnd() < 0.35) {
          const px = x + 12 + rnd() * (bay - 34);
          g.fillStyle = 'rgba(104,68,48,.8)';
          g.fillRect(px, top + fl * 0.84, 12, 9);
          g.fillStyle = 'rgba(64,104,66,.85)';
          g.beginPath();
          g.ellipse(px + 6, top + fl * 0.78, 11, 9, 0, 0, 7);
          g.fill();
        }
        // Laundry line on a few.
        if (rnd() < 0.16) {
          g.strokeStyle = 'rgba(70,62,56,.45)';
          g.lineWidth = 1.5;
          g.beginPath();
          g.moveTo(x + 8, top + fl * 0.44);
          g.lineTo(x + bay - 8, top + fl * 0.48);
          g.stroke();
          const colors = ['rgba(176,84,72,.8)', 'rgba(72,116,158,.8)', 'rgba(232,208,150,.85)', 'rgba(92,140,120,.8)'];
          for (let k = 0; k < 4; k++) {
            g.fillStyle = colors[Math.floor(rnd() * colors.length)];
            g.fillRect(x + 18 + k * (bay - 40) / 4, top + fl * 0.46, 12, 24 + rnd() * 10);
          }
        }
      } else {
        const ww = bay * 0.48, wh = fl * 0.42;
        drawWindow(g, ge, x + bay * 0.26, top + fl * 0.27, ww, wh, rnd, {
          litChance: 0.17, cross: true, shutters: rnd() < 0.4, ac: true,
        });
        // Small sunshade chajja above window.
        g.fillStyle = 'rgba(70,62,54,.3)';
        g.fillRect(x + bay * 0.16, top + fl * 0.2, bay * 0.68, 4);
        g.fillStyle = 'rgba(250,246,238,.35)';
        g.fillRect(x + bay * 0.16, top + fl * 0.2 - 2, bay * 0.68, 2);
      }
      // Vertical staining near bay edge.
      g.fillStyle = `rgba(80,72,62,${0.03 + rnd() * 0.05})`;
      g.fillRect(x + bay - 3, top, 3, fl);
    }
  }
  // Roof cornice at the top edge.
  g.fillStyle = 'rgba(70,62,54,.35)';
  g.fillRect(0, 0, W, 5);
  g.fillStyle = 'rgba(252,248,240,.4)';
  g.fillRect(0, 5, W, 5);
}

function drawModern(g, ge, W, H, rnd) {
  g.fillStyle = '#f2efe8';
  g.fillRect(0, 0, W, H);
  wallNoise(g, W, H, rnd, 0.035);
  const bay = W / 4, fl = H / 4;

  for (let f = 0; f < 4; f++) {
    const top = H - (f + 1) * fl;
    const baseY = top + fl;
    // Slab edge.
    g.fillStyle = 'rgba(66,64,62,.28)';
    g.fillRect(0, baseY - 8, W, 8);
    g.fillStyle = 'rgba(255,253,248,.5)';
    g.fillRect(0, baseY - 10, W, 3);

    for (let i = 0; i < 4; i++) {
      const x = i * bay;
      // Alternating solid accent pier and glazed bay.
      if ((i + f) % 4 === 0) {
        g.fillStyle = 'rgba(52,56,62,.24)';
        g.fillRect(x, top, bay * 0.2, fl);
        g.fillStyle = 'rgba(255,252,244,.28)';
        g.fillRect(x + bay * 0.2 - 4, top, 4, fl);
      }
      // Full-height sliding door + glass balustrade.
      const ww = bay * 0.6, wh = fl * 0.56;
      drawWindow(g, ge, x + bay * 0.24, top + fl * 0.18, ww, wh, rnd, {
        litChance: 0.19, frame: '#454b50', frameW: 2.2, cross: false, mullion: true,
      });
      // Glass balustrade.
      const gy = top + fl * 0.78;
      g.fillStyle = 'rgba(152,186,204,.34)';
      g.fillRect(x + 5, gy, bay - 10, fl * 0.2);
      g.fillStyle = 'rgba(240,248,252,.4)';
      g.fillRect(x + 5, gy, bay - 10, 2);
      g.fillStyle = 'rgba(44,50,56,.55)';
      for (let k = 4; k <= bay - 4; k += bay / 4) g.fillRect(x + k - 1, gy, 2, fl * 0.2);
      g.fillStyle = 'rgba(52,58,64,.45)';
      g.fillRect(x + 4, top + fl * 0.34, 3, fl * 0.46);
      g.fillRect(x + bay - 7, top + fl * 0.34, 3, fl * 0.46);
      // LED strip / fascia detail.
      if (rnd() < 0.3) {
        g.fillStyle = 'rgba(255,224,170,.55)';
        g.fillRect(x + bay * 0.22, top + fl * 0.13, bay * 0.56, 2);
      }
    }
  }
  g.fillStyle = 'rgba(64,62,60,.32)';
  g.fillRect(0, 0, W, 4);
  g.fillStyle = 'rgba(255,253,248,.45)';
  g.fillRect(0, 4, W, 5);
}

function drawStone(g, ge, W, H, rnd) {
  g.fillStyle = '#ebe7de';
  g.fillRect(0, 0, W, H);
  wallNoise(g, W, H, rnd, 0.05);
  const bay = W / 4, fl = H / 4;

  // Faint ashlar courses.
  g.strokeStyle = 'rgba(90,84,74,.10)';
  g.lineWidth = 1;
  for (let y = 8; y < H; y += 16) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(W, y);
    g.stroke();
  }
  for (let f = 0; f < 4; f++) {
    const top = H - (f + 1) * fl;
    const baseY = top + fl;
    // Cornice band.
    g.fillStyle = 'rgba(68,62,54,.36)';
    g.fillRect(0, baseY - 9, W, 6);
    g.fillStyle = 'rgba(252,248,240,.5)';
    g.fillRect(0, baseY - 12, W, 3);
    for (let i = 0; i < 4; i++) {
      const x = i * bay;
      // Pilasters.
      g.fillStyle = 'rgba(255,252,244,.35)';
      g.fillRect(x, top + 4, 11, fl - 12);
      g.fillStyle = 'rgba(60,54,48,.28)';
      g.fillRect(x + 11, top + 4, 4, fl - 12);
      // Tall twin windows.
      const ww = bay * 0.24, wh = fl * 0.52, wy = top + fl * 0.24;
      drawWindow(g, ge, x + bay * 0.26, wy, ww, wh, rnd, {
        litChance: 0.14, frame: '#36383d', frameW: 3, cross: false,
      });
      drawWindow(g, ge, x + bay * 0.52, wy, ww, wh, rnd, {
        litChance: 0.14, frame: '#36383d', frameW: 3, cross: false,
      });
      // Stone sill + lintel.
      g.fillStyle = 'rgba(62,56,50,.4)';
      g.fillRect(x + bay * 0.2, wy + wh + 6, bay * 0.6, 4);
      g.fillStyle = 'rgba(252,248,240,.4)';
      g.fillRect(x + bay * 0.2, wy - 8, bay * 0.6, 4);
    }
  }
  g.fillStyle = 'rgba(64,58,52,.35)';
  g.fillRect(0, 0, W, 6);
}

function drawGlass(g, ge, W, H, rnd) {
  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#cdd9e2');
  bg.addColorStop(0.45, '#a9bdcc');
  bg.addColorStop(1, '#8ba3b6');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  const bay = W / 4, fl = H / 4;

  // Broad sky reflection bands across the curtain wall.
  g.fillStyle = 'rgba(238,246,252,.16)';
  g.beginPath();
  g.moveTo(0, H * 0.1);
  g.lineTo(W, 0);
  g.lineTo(W, H * 0.16);
  g.lineTo(0, H * 0.34);
  g.closePath();
  g.fill();
  g.fillStyle = 'rgba(24,40,58,.12)';
  g.beginPath();
  g.moveTo(0, H * 0.58);
  g.lineTo(W, H * 0.4);
  g.lineTo(W, H * 0.62);
  g.lineTo(0, H * 0.82);
  g.closePath();
  g.fill();

  for (let f = 0; f < 4; f++) {
    const top = H - (f + 1) * fl;
    // Spandrel band.
    g.fillStyle = 'rgba(30,44,60,.42)';
    g.fillRect(0, top + fl * 0.76, W, fl * 0.24);
    g.fillStyle = 'rgba(224,236,244,.2)';
    g.fillRect(0, top + fl * 0.76, W, 2);
    // Occasional lit office bands.
    const floorLit = rnd() < 0.12;
    for (let i = 0; i < 4; i++) {
      const x = i * bay;
      const tint = rnd();
      g.fillStyle = tint < 0.5
        ? `rgba(235,245,252,${0.05 + tint * 0.12})`
        : `rgba(18,32,48,${(tint - 0.5) * 0.22})`;
      g.fillRect(x + 3, top + 3, bay - 6, fl * 0.72);
      if (rnd() < 0.32) {
        // Half-drawn blind.
        g.fillStyle = 'rgba(228,222,206,.28)';
        g.fillRect(x + 3, top + 3, bay - 6, fl * (0.12 + rnd() * 0.18));
      }
      if (floorLit || rnd() < 0.09) {
        const cool = rnd() < 0.55;
        const a = floorLit ? 0.55 : 0.42;
        g.fillStyle = cool ? `rgba(196,222,232,${a})` : `rgba(255,214,152,${a})`;
        g.fillRect(x + 4, top + 4, bay - 8, fl * 0.7);
        ge.fillStyle = cool ? `rgba(148,190,206,${a * 0.8})` : `rgba(232,170,96,${a * 0.85})`;
        ge.fillRect(x + 4, top + 4, bay - 8, fl * 0.7);
        g.fillStyle = 'rgba(40,54,68,.32)';
        g.fillRect(x + 4, top + fl * 0.34, bay - 8, 3);
      }
      // Vertical mullion.
      g.fillStyle = 'rgba(24,36,50,.55)';
      g.fillRect(x - 1.5, top, 3, fl);
    }
  }
  // Horizontal floor lines.
  for (let f = 0; f <= 4; f++) {
    const y = H - f * fl;
    g.fillStyle = 'rgba(20,32,46,.6)';
    g.fillRect(0, y - 3, W, 4);
    g.fillStyle = 'rgba(216,232,242,.22)';
    g.fillRect(0, y - 5, W, 2);
  }
  g.fillStyle = 'rgba(22,34,48,.55)';
  g.fillRect(0, 0, 5, H);
}

const STYLE_DRAW = {
  plaster: drawPlaster,
  modern: drawModern,
  stone: drawStone,
  glass: drawGlass,
};

const SHOPS = [
  ['SAGAR TEA', '#1b46e0', '#f7eede', 'CHAI · SNACKS · SINCE 1978'],
  ['VIJAYA BAKERY', '#7c2d2a', '#f7eede', 'BREAD · BISCUITS · CAKES'],
  ['COASTAL BOOKS', '#0b6353', '#f7eede', 'STATIONERY · NOVELS · MAPS'],
  ['KRISHNA MASALA', '#b06b24', '#fff4de', 'SPICES · PICKLES · DHALL'],
  ['BLUE WAVE', '#12234f', '#8fd3ff', 'FISH · RICE · HOMESTYLE'],
  ['FRESH FRUITS', '#2f6b3f', '#f7eede', 'MANGOES · COCONUTS · JUICE'],
  ['CITY PHARMA', '#f7eede', '#7c2d2a', 'MEDICINES · 24 HOURS'],
  ['SRI CAFE', '#8f5a16', '#fff4de', 'FILTER COFFEE · TIFFINS'],
  ['PALM TAILORS', '#5a3b6e', '#f7eede', 'STITCHING · ALTERATIONS'],
  ['SEA BREEZE', '#1e5f7a', '#f7eede', 'FISH CURRY · BIRYANI'],
  ['GOPI STORES', '#a33b2c', '#fff4de', 'PROVISIONS · GENERAL STORE'],
  ['LOTUS SWEETS', '#7a5a12', '#fff4de', 'LADDU · HALWA · JALEBI'],
];

function drawShop(g, ge, x, bay, W, rnd, spec) {
  const [name, bg, fg, sub] = spec;
  // Bay wall + pilasters.
  g.fillStyle = rnd() < 0.5 ? '#d9d0bf' : '#cfc4b0';
  g.fillRect(x, 0, bay, 256);
  g.fillStyle = 'rgba(40,34,28,.24)';
  g.fillRect(x, 0, 7, 256);
  g.fillRect(x + bay - 5, 0, 5, 256);
  g.fillStyle = 'rgba(255,250,240,.28)';
  g.fillRect(x + 7, 0, 4, 240);

  // Signboard.
  const sx = x + 15, sy = 8, sw = bay - 30, sh = 52;
  g.fillStyle = 'rgba(24,20,16,.4)';
  g.fillRect(sx + 3, sy + 4, sw, sh);
  g.fillStyle = bg;
  g.fillRect(sx, sy, sw, sh);
  g.strokeStyle = 'rgba(255,236,196,.55)';
  g.lineWidth = 2;
  g.strokeRect(sx + 3, sy + 3, sw - 6, sh - 6);
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  let fs = 26;
  g.font = `800 ${fs}px "Arial Narrow", Arial, sans-serif`;
  while (g.measureText(name).width > sw - 26 && fs > 14) {
    fs -= 1;
    g.font = `800 ${fs}px "Arial Narrow", Arial, sans-serif`;
  }
  g.fillText(name, x + bay * 0.5, sy + 23);
  g.globalAlpha = 0.85;
  g.font = '600 10px Arial, sans-serif';
  g.fillText(sub, x + bay * 0.5, sy + 42);
  g.globalAlpha = 1;
  // Sign backlight in the emissive map.
  ge.fillStyle = 'rgba(255,226,178,.16)';
  ge.fillRect(sx + 4, sy + 4, sw - 8, sh - 8);
  ge.fillStyle = 'rgba(255,228,186,.5)';
  ge.textAlign = 'center';
  ge.textBaseline = 'middle';
  ge.font = `800 ${fs}px "Arial Narrow", Arial, sans-serif`;
  ge.fillText(name, x + bay * 0.5, sy + 23);

  // Lamp over the board.
  g.fillStyle = 'rgba(30,26,22,.5)';
  g.fillRect(x + 10, sy + sh + 2, bay - 20, 4);

  // Shopfront opening.
  const ox = x + 22, oy = 96, ow = bay - 44, oh = 138;
  const kind = rnd();
  g.save();
  g.beginPath();
  g.rect(ox, oy, ow, oh);
  g.clip();
  if (kind < 0.42) {
    // Open shop with a glowing interior.
    const grad = g.createLinearGradient(0, oy, 0, oy + oh);
    grad.addColorStop(0, '#241d18');
    grad.addColorStop(0.35, '#5a3d26');
    grad.addColorStop(0.8, '#c98a45');
    grad.addColorStop(1, '#8a5a2e');
    g.fillStyle = grad;
    g.fillRect(ox, oy, ow, oh);
    // Shelves with colourful goods.
    const goods = ['#c6543c', '#d9a441', '#4e8f74', '#3f6f9e', '#e7d9b8', '#8b5a9a', '#d17b4a'];
    for (let row = 0; row < 3; row++) {
      const sy2 = oy + 28 + row * 34;
      g.fillStyle = 'rgba(40,28,18,.75)';
      g.fillRect(ox + 6, sy2 + 18, ow - 12, 4);
      for (let k = 0; k < 9; k++) {
        g.fillStyle = goods[Math.floor(rnd() * goods.length)];
        const bw = 8 + rnd() * 12, bh = 8 + rnd() * 14;
        g.fillRect(ox + 10 + k * (ow - 20) / 9, sy2 + 18 - bh, bw, bh);
      }
    }
    // Counter silhouette.
    g.fillStyle = 'rgba(26,20,16,.85)';
    g.fillRect(ox + ow * 0.08, oy + oh - 26, ow * 0.84, 26);
    // Hanging bulbs.
    for (let k = 0; k < 3; k++) {
      const bx = ox + ow * (0.25 + k * 0.25), by = oy + 18 + (k % 2) * 6;
      g.fillStyle = '#ffe2ae';
      g.beginPath();
      g.arc(bx, by, 4, 0, 7);
      g.fill();
      ge.fillStyle = 'rgba(255,208,140,.95)';
      ge.beginPath();
      ge.arc(bx, by, 5, 0, 7);
      ge.fill();
    }
    const eg = ge.createLinearGradient(0, oy, 0, oy + oh);
    eg.addColorStop(0, 'rgba(150,90,40,.25)');
    eg.addColorStop(0.6, 'rgba(255,184,104,.85)');
    eg.addColorStop(1, 'rgba(210,130,66,.6)');
    ge.fillStyle = eg;
    ge.fillRect(ox, oy, ow, oh);
    for (const c of goods.slice(0, 4)) {
      ge.fillStyle = 'rgba(0,0,0,.45)';
      ge.fillRect(ox + rnd() * ow * 0.7, oy + 50 + rnd() * 40, 20 + rnd() * 20, 24);
    }
  } else if (kind < 0.7) {
    // Half-open shutter.
    const grad = g.createLinearGradient(0, oy, 0, oy + oh);
    grad.addColorStop(0, '#4a4e52');
    grad.addColorStop(0.48, '#7c8184');
    grad.addColorStop(0.5, '#3a2a1e');
    grad.addColorStop(0.75, '#b57c44');
    grad.addColorStop(1, '#6c4a2a');
    g.fillStyle = grad;
    g.fillRect(ox, oy, ow, oh);
    g.fillStyle = 'rgba(30,32,34,.4)';
    for (let y = oy + 4; y < oy + oh * 0.48; y += 7) g.fillRect(ox, y, ow, 2);
    g.fillStyle = 'rgba(240,236,224,.25)';
    g.fillRect(ox, oy + oh * 0.48, ow, 3);
    ge.fillStyle = 'rgba(236,160,86,.55)';
    ge.fillRect(ox, oy + oh * 0.52, ow, oh * 0.48);
    ge.fillStyle = 'rgba(0,0,0,.35)';
    ge.fillRect(ox, oy + oh * 0.52, ow, oh * 0.12);
  } else if (kind < 0.88) {
    // Closed rolling shutter.
    const grad = g.createLinearGradient(ox, oy, ox + ow, oy + oh);
    grad.addColorStop(0, '#8b9094');
    grad.addColorStop(0.5, '#6e7479');
    grad.addColorStop(1, '#8d9294');
    g.fillStyle = grad;
    g.fillRect(ox, oy, ow, oh);
    g.fillStyle = 'rgba(34,38,42,.36)';
    for (let y = oy + 3; y < oy + oh; y += 7) g.fillRect(ox, y, ow, 2);
    g.fillStyle = 'rgba(255,250,236,.2)';
    for (let y = oy + 6; y < oy + oh; y += 14) g.fillRect(ox, y, ow, 1.5);
    // Faded poster.
    g.fillStyle = 'rgba(214,176,78,.75)';
    g.fillRect(ox + ow * 0.2, oy + oh * 0.3, ow * 0.24, oh * 0.34);
    g.fillStyle = 'rgba(150,68,48,.8)';
    g.fillRect(ox + ow * 0.22, oy + oh * 0.34, ow * 0.2, oh * 0.1);
    ge.fillStyle = 'rgba(255,232,196,.06)';
    ge.fillRect(ox, oy, ow, oh);
  } else {
    // Glass showroom.
    const grad = g.createLinearGradient(ox, oy, ox + ow, oy + oh);
    grad.addColorStop(0, '#a9c4d2');
    grad.addColorStop(0.45, '#5d7a8c');
    grad.addColorStop(1, '#354c5e');
    g.fillStyle = grad;
    g.fillRect(ox, oy, ow, oh);
    g.fillStyle = 'rgba(228,240,248,.28)';
    g.beginPath();
    g.moveTo(ox + ow * 0.1, oy);
    g.lineTo(ox + ow * 0.36, oy);
    g.lineTo(ox + ow * 0.14, oy + oh);
    g.lineTo(ox - ow * 0.08, oy + oh);
    g.closePath();
    g.fill();
    // Display stands.
    g.fillStyle = 'rgba(32,40,48,.72)';
    g.fillRect(ox + ow * 0.18, oy + oh * 0.66, ow * 0.16, oh * 0.34);
    g.fillRect(ox + ow * 0.58, oy + oh * 0.58, ow * 0.2, oh * 0.42);
    g.fillStyle = '#d9b36c';
    g.beginPath();
    g.arc(ox + ow * 0.26, oy + oh * 0.5, 8, 0, 7);
    g.fill();
    g.fillStyle = '#b34e3c';
    g.fillRect(ox + ow * 0.62, oy + oh * 0.36, ow * 0.1, oh * 0.2);
    g.fillStyle = '#2a3038';
    g.fillRect(ox + ow * 0.5 - 2, oy, 4, oh);
    ge.fillStyle = 'rgba(150,196,214,.36)';
    ge.fillRect(ox + ow * 0.1, oy + oh * 0.12, ow * 0.8, oh * 0.8);
  }
  g.restore();

  // Frame + threshold.
  g.strokeStyle = 'rgba(44,36,30,.75)';
  g.lineWidth = 5;
  g.strokeRect(ox, oy, ow, oh);
  g.fillStyle = 'rgba(40,36,32,.5)';
  g.fillRect(ox - 4, oy + oh, ow + 8, 5);

  // Striped awning on some shops.
  if (rnd() < 0.5) {
    const ax = x + 14, aw = bay - 28, ay = 66, ah = 24;
    const cols = [['#f7eede', '#c2513a'], ['#f7eede', '#1b46e0'], ['#f2d089', '#8f5a16'],
      ['#e9e4d6', '#0b6353'], ['#f7eede', '#2f6b3f']][Math.floor(rnd() * 5)];
    const stripes = 10;
    for (let k = 0; k < stripes; k++) {
      g.fillStyle = cols[k % 2];
      g.fillRect(ax + k * aw / stripes, ay, aw / stripes + 1, ah);
    }
    g.fillStyle = 'rgba(30,24,18,.3)';
    g.fillRect(ax, ay + ah, aw, 5);
    // Scalloped hem.
    for (let k = 0; k < stripes; k++) {
      g.fillStyle = cols[k % 2];
      g.beginPath();
      g.arc(ax + (k + 0.5) * aw / stripes, ay + ah, aw / stripes * 0.5, 0, Math.PI);
      g.fill();
    }
  }
  // Plinth.
  g.fillStyle = 'rgba(48,44,40,.5)';
  g.fillRect(x, 240, bay, 16);
  g.fillStyle = 'rgba(255,250,240,.12)';
  g.fillRect(x, 240, bay, 2);
}

export function createStorefrontTexture() {
  const W = 1024, H = 256;
  const cm = canvasOf(W, H), ce = canvasOf(W, H);
  const g = cm.getContext('2d'), ge = ce.getContext('2d');
  g.fillStyle = '#d6cdbc';
  g.fillRect(0, 0, W, H);
  ge.fillStyle = '#000';
  ge.fillRect(0, 0, W, H);
  const rnd = randomFrom(8801);
  const order = SHOPS.map((s, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  for (let i = 0; i < 4; i++) {
    drawShop(g, ge, i * 256, 256, W, rnd, SHOPS[order[i]]);
  }
  return { map: finishTexture(cm), emissiveMap: finishTexture(ce) };
}

export function createFacadeSet() {
  const specs = [
    ['plasterA', 'plaster', 101],
    ['plasterB', 'plaster', 207],
    ['modernA', 'modern', 311],
    ['modernB', 'modern', 419],
    ['stone', 'stone', 631],
    ['glass', 'glass', 523],
  ];
  const set = {};
  for (const [key, style, seed] of specs) {
    const W = 512, H = 512;
    const cm = canvasOf(W, H), ce = canvasOf(W, H);
    const g = cm.getContext('2d'), ge = ce.getContext('2d');
    ge.fillStyle = '#000';
    ge.fillRect(0, 0, W, H);
    STYLE_DRAW[style](g, ge, W, H, randomFrom(seed));
    set[key] = { map: finishTexture(cm), emissiveMap: finishTexture(ce) };
  }
  return set;
}
