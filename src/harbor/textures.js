import * as T from 'three';

function hash2(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function sobelNormalFromHeight(heightCanvas, strength = 2.4, tilePeriodic = false) {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const src = heightCanvas.getContext('2d').getImageData(0, 0, w, h).data;
  const outC = makeCanvas(w, h);
  const outCtx = outC.getContext('2d');
  const out = outCtx.createImageData(w, h);
  const dst = out.data;

  const sample = (x, y) => {
    const sx = tilePeriodic ? ((x % w) + w) % w : Math.max(0, Math.min(w - 1, x));
    const sy = tilePeriodic ? ((y % h) + h) % h : Math.max(0, Math.min(h - 1, y));
    return src[(sy * w + sx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sample(x - 1, y - 1), t = sample(x, y - 1), tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y), r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1), b = sample(x, y + 1), br = sample(x + 1, y + 1);
      const dx = (tr + 2 * r + br) - (tl + 2 * l + bl);
      const dy = -((bl + 2 * b + br) - (tl + 2 * t + tr));
      let nx = -dx * strength, ny = -dy * strength, nz = 1.0;
      const len = Math.hypot(nx, ny, nz);
      nx /= len; ny /= len; nz /= len;
      const idx = (y * w + x) * 4;
      dst[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      dst[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      dst[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      dst[idx + 3] = 255;
    }
  }
  outCtx.putImageData(out, 0, 0);
  const tex = new T.CanvasTexture(outC);
  tex.colorSpace = T.NoColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createHullTextures() {
  // The two atlas rows share plating, with separate lettering for each broadside.
  const width = 3072, rowHeight = 384;
  const colorCanvas = makeCanvas(width, rowHeight * 2);
  const heightCanvas = makeCanvas(width, rowHeight * 2);
  const roughCanvas = makeCanvas(width, rowHeight * 2);
  const paint = colorCanvas.getContext('2d');
  const relief = heightCanvas.getContext('2d');
  const rough = roughCanvas.getContext('2d');
  const yAt = y => (0.82 - y) / 1.42 * rowHeight;

  const enamel = paint.createLinearGradient(0, 0, 0, yAt(0));
  enamel.addColorStop(0, '#3d6c9f');
  enamel.addColorStop(0.48, '#1d4a7b');
  enamel.addColorStop(1, '#0b2340');
  paint.fillStyle = enamel;
  paint.fillRect(0, 0, width, rowHeight);
  paint.fillStyle = '#b06b24';
  paint.fillRect(0, yAt(0.075), width, rowHeight);
  paint.fillStyle = '#081a36';
  paint.fillRect(0, yAt(0.11), width, yAt(0.075) - yAt(0.11));

  const wet = rough.createLinearGradient(0, yAt(0.45), 0, yAt(-0.17));
  wet.addColorStop(0, '#bebebe');
  wet.addColorStop(.58, '#979797');
  wet.addColorStop(.8, '#525252');
  wet.addColorStop(1, '#747474');
  rough.fillStyle = wet;
  rough.fillRect(0, 0, width, rowHeight);
  relief.fillStyle = '#808080';
  relief.fillRect(0, 0, width, rowHeight);

  // Staggered welded plates. Each course gets its own sheen and oxide runs.
  for (let row = 0; row < 9; row++) {
    const y = row * 48;
    for (let column = -1; column < 22; column++) {
      const x = column * 148 + (row % 2) * 74;
      const shade = hash2(column, row + 8);
      paint.fillStyle = shade < .45 ? 'rgba(4,17,26,.055)' : 'rgba(210,226,223,.034)';
      paint.fillRect(x + 1, y + 1, 147, 47);
      relief.fillStyle = '#959595';
      relief.fillRect(x, y, 2, 48);
      relief.fillRect(x, y, 148, 1);
      paint.fillStyle = 'rgba(8,17,22,.22)';
      paint.fillRect(x, y + 1, 147, 1);
      paint.fillRect(x + 1, y + 1, 1, 47);
    }
  }

  // Rubbing damage concentrates along the berth contact band. Scupper
  // stains originate at the actual sheer line and taper towards the water.
  for (let i = 0; i < 1800; i++) {
    const x = hash2(i, 19) * width;
    const y = yAt(.17) + (hash2(i, 20) - .5) * 72;
    paint.fillStyle = i % 4 ? 'rgba(194,186,159,.13)' : 'rgba(44,29,23,.27)';
    paint.fillRect(x, y, 1 + 20 * hash2(i, 21) ** 4, .5 + hash2(i, 22));
  }
  for (let i = 0; i < 50; i++) {
    const u = .025 + i * .019;
    const y = yAt(.475 + .28 * T.MathUtils.smoothstep(u, .78, .98));
    const x = u * width;
    const length = 18 + hash2(i, 9) * 74;
    const spread = 1.3 + hash2(i, 13) * 5;
    const stain = paint.createLinearGradient(x, y, x, y + length);
    stain.addColorStop(0, 'rgba(102,52,33,.65)');
    stain.addColorStop(.22, 'rgba(133,81,47,.39)');
    stain.addColorStop(1, 'rgba(155,100,65,0)');
    paint.fillStyle = stain;
    paint.beginPath();
    paint.moveTo(x - spread, y);
    paint.lineTo(x + spread * 1.4, y);
    paint.lineTo(x + 1, y + length);
    paint.closePath();
    paint.fill();
    paint.fillStyle = '#192f3a';
    paint.fillRect(x - spread, y, spread * 2, 2.4);
  }

  // Forward sheer stripe follows the curve of the forecastle.
  paint.lineWidth = 3;
  paint.strokeStyle = '#d3b985';
  paint.beginPath();
  for (let i = 0; i <= 100; i++) {
    const u = i / 100;
    const y = yAt(.39 + .048 * (1 - T.MathUtils.smoothstep(u, 0, .16)) + .28 * T.MathUtils.smoothstep(u, .78, .98));
    if (i === 0) paint.moveTo(0, y);
    else paint.lineTo(u * width, y);
  }
  paint.stroke();
  for (const canvas of [colorCanvas, heightCanvas, roughCanvas]) {
    canvas.getContext('2d').drawImage(canvas, 0, 0, width, rowHeight, 0, rowHeight, width, rowHeight);
  }

  for (let row = 0; row < 2; row++) {
    const print = (u, y, draw) => {
      paint.save();
      paint.translate(width * u, row * rowHeight + yAt(y));
      paint.scale(row ? -1 : 1, 1);
      draw();
      paint.restore();
    };
    print(.166, .225, () => {
      paint.textAlign = 'center';
      paint.font = 'bold 19px monospace';
      paint.fillStyle = '#c5ceca';
      paint.fillText('IMO 9482710', 0, 0);
    });
    print(.52, .155, () => {
      paint.strokeStyle = '#e0ddca';
      paint.lineWidth = 2.4;
      paint.beginPath();
      paint.arc(0, 0, 9, 0, 2 * Math.PI);
      paint.moveTo(-18, 0); paint.lineTo(20, 0);
      paint.moveTo(20, -8); paint.lineTo(20, 6);
      paint.moveTo(20, -6); paint.lineTo(31, -6);
      paint.moveTo(20, 5); paint.lineTo(31, 5);
      paint.stroke();
    });
    for (const u of [.065, .90]) {
      print(u, .345, () => {
        paint.fillStyle = '#e0ddca';
        paint.font = 'bold 10px monospace';
        for (let j = 0; j < 6; j++) {
          paint.fillRect(0, j * 13, 5, 1.4);
          paint.fillText(String(12 - j), 7, j * 13 + 2);
        }
      });
    }
  }
  const map = new T.CanvasTexture(colorCanvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  return {
    map,
    roughnessMap: new T.CanvasTexture(roughCanvas),
    normalMap: sobelNormalFromHeight(heightCanvas, 1.25),
  };
}

export function createContainerAtlas(texLoader) {
  const W = 1024;
  const H = 1024;
  const rows = 8;
  const rowH = H / rows;

  // One strip per livery: side wall, doors, roof, zinc hardware, corner castings.
  const fleet = [
    ['#78acb8', '#245c79', '#f7f4e8', 'MAERSK', 'MSKU 482761 4'],
    ['#424957', '#172131', '#f2d21d', 'MSC', 'MSCU 638751 2'],
    ['#142d70', '#091a45', '#f7f4e8', 'CMA CGM', 'CMAU 947261 5'],
    ['#a6494d', '#592731', '#f7f4e8', 'HAPAG-LLOYD', 'HLXU 482715 6'],
    ['#13806b', '#0a473e', '#f7f4e8', 'EVERGREEN', 'EISU 631452 8'],
    ['#a53964', '#6c113d', '#f7f4e8', 'ONE', 'ONEU 729104 1'],
    ['#414663', '#091c41', '#f7f4e8', 'COSCO SHIPPING', 'COSU 381264 9'],
    ['#0d2a6b', '#061538', '#8fd3ff', 'FORMCEPT', 'FCPT 347820 1'],
  ];
  const mapC = makeCanvas(W, H);
  const roughC = makeCanvas(W, H);
  const mCtx = mapC.getContext('2d');
  const rCtx = roughC.getContext('2d');

  fleet.forEach(([base, shadow, ink, name, serial], i) => {
    const y = i * rowH;
    mCtx.save();
    mCtx.translate(0, y);
    mCtx.fillStyle = base;
    mCtx.fillRect(0, 0, W, rowH);
    rCtx.fillStyle = '#bababa';
    rCtx.fillRect(0, y, W, rowH);

    // Rolled top and bottom channels catch highlights. The panels between them
    // have sun-faded crowns and oxide runs under the top return.
    const enamel = mCtx.createLinearGradient(0, 0, 0, rowH);
    enamel.addColorStop(0, 'rgba(17,22,22,.38)');
    enamel.addColorStop(.085, 'rgba(240,231,205,.14)');
    enamel.addColorStop(.65, 'rgba(237,216,187,.02)');
    enamel.addColorStop(1, 'rgba(28,24,21,.29)');
    mCtx.fillStyle = enamel;
    mCtx.fillRect(0, 0, 1000, rowH);

    // Stencil sizes account for the non-square texels on the long wall.
    mCtx.save();
    mCtx.translate(30, 38);
    mCtx.scale(1.63, 1);
    mCtx.fillStyle = ink;
    mCtx.beginPath();
    mCtx.moveTo(0, 27); mCtx.lineTo(14, 0); mCtx.lineTo(22, 0);
    mCtx.lineTo(8, 27); mCtx.closePath();
    mCtx.moveTo(13, 27); mCtx.lineTo(26, 2); mCtx.lineTo(29, 11);
    mCtx.lineTo(21, 27); mCtx.closePath(); mCtx.fill();
    mCtx.font = name.length > 9 ? 'bold 25px Arial' : 'bold 30px Arial';
    mCtx.fillText(name, 36, 26, 212);
    mCtx.restore();
    mCtx.fillStyle = ink;
    mCtx.font = 'bold 11px monospace';
    mCtx.fillText(serial, 476, 30, 112);
    mCtx.fillText('45G1', 476, 43);
    mCtx.fillRect(477, 50, 27, 1.5);
    mCtx.font = '8px monospace';
    mCtx.fillText('MAX GR. 30 480 KG', 464, 97);
    for (const x of [14, 587]) {
      mCtx.fillStyle = shadow;
      mCtx.fillRect(x, 11, 12, 16);
      for (let y = 13; y < 26; y += 3) {
        mCtx.fillStyle = base; mCtx.fillRect(x + 1, y, 10, 1);
      }
    }

    // Double doors, recessed panels, identification plates and cam bars.
    mCtx.fillStyle = shadow;
    mCtx.fillRect(705, 3, 3, 122);
    for (const x of [622, 716]) {
      mCtx.strokeStyle = shadow;
      mCtx.lineWidth = 2;
      for (const sy of [14, 40, 66, 92]) mCtx.strokeRect(x, sy, 77, 17);
    }
    mCtx.fillStyle = ink;
    mCtx.font = 'bold 10px monospace';
    mCtx.fillText(serial.slice(0, 4), 732, 34);
    mCtx.fillText(serial.slice(5), 732, 46);
    mCtx.fillRect(636, 91, 18, 15);
    mCtx.fillStyle = shadow;
    for (let n = 0; n < 4; n++) mCtx.fillRect(638, 94 + n * 3, 13, 1);
    mCtx.fillStyle = '#aab0a7';
    for (const bx of [634, 684, 724, 777]) {
      mCtx.fillRect(bx, 5, 3, 118);
      for (const py of [8, 35, 87, 119]) mCtx.fillRect(bx - 3, py, 9, 2);
    }

    for (let n = 0; n < 1150; n++) {
      const x = hash2(n, i + 1) * 999;
      const edge = hash2(n, i + 43) ** 2 * 29;
      const py = n % 2 ? edge : rowH - edge;
      mCtx.fillStyle = n % 4 ? 'rgba(70,44,30,.38)' : 'rgba(235,220,193,.5)';
      mCtx.fillRect(x, py, .6 + hash2(n, 30) * 5, 1);
      if (n % 9 === 0) {
        mCtx.fillStyle = 'rgba(74,40,24,.15)';
        mCtx.fillRect(x, py, 1.4, 3 + hash2(n, 51) * 23);
      }
    }
    mCtx.fillStyle = '#9ea8a5';
    mCtx.fillRect(1000, 0, 14, rowH);
    rCtx.fillStyle = '#757575';
    rCtx.fillRect(1000, y, 14, rowH);
    mCtx.fillStyle = shadow;
    mCtx.fillRect(1014, 0, 10, rowH);
    mCtx.restore();
  });

  const map = new T.CanvasTexture(mapC);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;

  const roughnessMap = new T.CanvasTexture(roughC);
  roughnessMap.anisotropy = 8;
  const normalMap = texLoader.load('assets/corrugated_nor.jpg');
  normalMap.wrapS = normalMap.wrapT = T.RepeatWrapping;
  normalMap.repeat.set(3, 8);
  normalMap.anisotropy = 8;

  return { map, roughnessMap, normalMap };
}

export function createSteelPanelTexture(baseHex = '#cfd8e3', repeatX = 2, repeatY = 2) {
  const S = 512;
  const mapC = makeCanvas(S, S);
  const hC = makeCanvas(S, S);
  const mCtx = mapC.getContext('2d');
  const hCtx = hC.getContext('2d');

  mCtx.fillStyle = baseHex;
  mCtx.fillRect(0, 0, S, S);
  hCtx.fillStyle = '#808080';
  hCtx.fillRect(0, 0, S, S);

  const cols = 4, rows = 4;
  const pw = S / cols, ph = S / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const shade = (hash2(c + 7, r + 13) - 0.5) * 14;
      mCtx.fillStyle = shade >= 0
        ? `rgba(255, 255, 255, ${(shade / 255).toFixed(3)})`
        : `rgba(16, 24, 38, ${(-shade / 140).toFixed(3)})`;
      mCtx.fillRect(c * pw + 2, r * ph + 2, pw - 4, ph - 4);

      // Subtle top highlight / bottom seam crease for panel depth
      mCtx.fillStyle = 'rgba(20, 28, 42, 0.14)';
      mCtx.fillRect(c * pw, r * ph, pw, 2);
      mCtx.fillRect(c * pw, r * ph, 2, ph);

      hCtx.strokeStyle = '#3c3c3c';
      hCtx.lineWidth = 3;
      hCtx.strokeRect(c * pw + 1.5, r * ph + 1.5, pw - 3, ph - 3);
    }
  }

  // Subtle vertical streak weathering
  for (let i = 0; i < 36; i++) {
    const sx = hash2(i, 9) * S;
    const sy = hash2(i, 21) * S;
    const sh = 18 + hash2(i, 31) * 48;
    const g = mCtx.createLinearGradient(0, sy, 0, sy + sh);
    g.addColorStop(0, 'rgba(22, 32, 48, 0.08)');
    g.addColorStop(1, 'rgba(22, 32, 48, 0)');
    mCtx.fillStyle = g;
    mCtx.fillRect(sx, sy, 2, sh);
  }

  const map = new T.CanvasTexture(mapC);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 4;

  const normalMap = sobelNormalFromHeight(hC, 1.9, true);
  normalMap.wrapS = normalMap.wrapT = T.RepeatWrapping;
  normalMap.repeat.set(repeatX, repeatY);

  return { map, normalMap };
}

function createYardDecalTexture() {
  const W = 2048, H = 1024;
  const c = makeCanvas(W, H), g = c.getContext('2d');
  // Canvas spans x -28..28, z -14.3..-1.3 in world metres.
  g.setTransform(W / 56, 0, 0, H / 13, 0, 0);
  const X = x => x + 28;
  const Z = z => z + 14.3;
  const line = (x0, z0, x1, z1, w = 0.06, color = 'rgba(232,228,212,.62)') => {
    g.strokeStyle = color; g.lineWidth = w;
    g.beginPath(); g.moveTo(X(x0), Z(z0)); g.lineTo(X(x1), Z(z1)); g.stroke();
  };
  const rect = (x0, z0, x1, z1, color) => {
    g.fillStyle = color; g.fillRect(X(x0), Z(z0), x1 - x0, z1 - z0);
  };

  // Weathered concrete repair patches and broad wash streaks.
  rect(-19, -12.5, -13.5, -10.8, 'rgba(210,214,220,.07)');
  rect(6.5, -13.2, 14, -11.1, 'rgba(12,18,26,.08)');
  rect(-27, -8.9, -14, -8.1, 'rgba(220,220,212,.05)');
  rect(15, -5.9, 27, -5.2, 'rgba(10,16,24,.07)');

  // Slot grid for the yard blocks.
  for (let col = -9; col <= 9; col++) {
    const x = col * 1.55 - 0.775;
    line(x, -4.83, x, -9.55, 0.03, 'rgba(226,224,208,.34)');
  }
  for (let row = 0; row <= 6; row++) {
    const z = -4.83 - row * 0.78;
    line(-13.18, z, 13.18, z, 0.03, 'rgba(226,224,208,.34)');
  }
  // Bay indices beside the blocks.
  g.fillStyle = 'rgba(216,178,74,.58)';
  g.font = '700 0.46px "Martian Mono", monospace';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let row = 0; row < 6; row++) {
    g.fillText(String.fromCharCode(65 + row), X(-14.0), Z(-5.2 - row * 0.78));
    g.fillText(String(row + 1).padStart(2, '0'), X(14.0), Z(-5.2 - row * 0.78));
  }

  // Truck lanes, centre dashes and edge safety line.
  line(-28, -3.56, 28, -3.56, 0.07, 'rgba(234,230,214,.6)');
  line(-28, -4.88, 28, -4.88, 0.07, 'rgba(234,230,214,.52)');
  line(-28, -1.80, 28, -1.80, 0.075, 'rgba(216,178,74,.62)');
  for (let x = -27; x < 28; x += 2.6) {
    line(x, -4.22, x + 1.35, -4.22, 0.075, 'rgba(216,178,74,.66)');
  }
  // Crosswalk by the main berth.
  for (let z = -3.68; z > -4.82; z -= 0.25) {
    rect(8.1, z - 0.12, 9.5, z, 'rgba(236,232,218,.52)');
  }
  // Direction arrows in the lanes.
  const arrow = (cx, cz, dir = 1) => {
    g.fillStyle = 'rgba(216,178,74,.72)';
    g.beginPath();
    g.moveTo(X(cx + dir * 0.55), Z(cz));
    g.lineTo(X(cx + dir * 0.08), Z(cz - 0.26));
    g.lineTo(X(cx + dir * 0.08), Z(cz - 0.10));
    g.lineTo(X(cx - dir * 0.48), Z(cz - 0.10));
    g.lineTo(X(cx - dir * 0.48), Z(cz + 0.10));
    g.lineTo(X(cx + dir * 0.08), Z(cz + 0.10));
    g.lineTo(X(cx + dir * 0.08), Z(cz + 0.26));
    g.closePath(); g.fill();
  };
  for (const x of [-24.5, -16.5, -2.6, 3.6, 15.2, 23.4]) arrow(x, -4.22, 1);
  for (const x of [-20.5, 10.8, 19.4]) arrow(x, -3.86, 1);

  // Big painted berth markings.
  g.save();
  g.fillStyle = 'rgba(234,230,216,.58)';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '800 0.58px "Bricolage Grotesque", Arial, sans-serif';
  g.fillText('BERTH 04', X(5.6), Z(-2.64));
  g.fillStyle = 'rgba(232,228,214,.4)';
  g.font = '800 1.02px "Bricolage Grotesque", Arial, sans-serif';
  g.fillText('FORMCEPT TERMINAL', X(-1.4), Z(-10.45));
  g.fillStyle = 'rgba(216,178,74,.55)';
  g.font = '700 0.4px "Martian Mono", monospace';
  g.fillText('KEEP CLEAR', X(-8.4), Z(-2.64));
  g.restore();
  line(3.0, -2.98, 8.2, -2.98, 0.045, 'rgba(234,230,216,.45)');
  line(-10.4, -2.86, -6.4, -2.86, 0.04, 'rgba(216,178,74,.45)');

  // Drain grates along the quay edge.
  for (let x = -24.5; x <= 24.5; x += 5.45) {
    g.fillStyle = 'rgba(11,16,22,.7)';
    g.fillRect(X(x - 0.22), Z(-1.53), 0.44, 0.17);
    g.fillStyle = 'rgba(150,160,170,.35)';
    for (let k = 0; k < 4; k++) g.fillRect(X(x - 0.17 + k * 0.1), Z(-1.51), 0.035, 0.13);
  }

  // Manhole covers.
  for (const [mx, mz] of [[-22, -2.55], [-15.2, -11.6], [-6.4, -2.42], [1.9, -11.7], [11.4, -2.5], [19.2, -6.2], [24.8, -10.9]]) {
    g.strokeStyle = 'rgba(14,20,28,.55)'; g.lineWidth = 0.045;
    g.beginPath(); g.arc(X(mx), Z(mz), 0.3, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = 'rgba(14,20,28,.32)'; g.lineWidth = 0.025;
    g.beginPath(); g.arc(X(mx), Z(mz), 0.2, 0, Math.PI * 2); g.stroke();
    line(mx - 0.2, mz, mx + 0.2, mz, 0.02, 'rgba(14,20,28,.3)');
    line(mx, mz - 0.2, mx, mz + 0.2, 0.02, 'rgba(14,20,28,.3)');
  }

  // Oil stains, rubber marks and hairline cracks.
  const rnd = (() => { let s = 1729; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  for (let i = 0; i < 46; i++) {
    const x = -27 + rnd() * 54, z = -13.6 + rnd() * 12;
    const rx = 0.3 + rnd() ** 2 * 1.5, rz = 0.12 + rnd() ** 2 * 0.6;
    g.save();
    g.translate(X(x), Z(z)); g.rotate(rnd() * 3.1);
    g.fillStyle = `rgba(8,12,18,${(0.04 + rnd() * 0.09).toFixed(3)})`;
    g.beginPath(); g.ellipse(0, 0, rx, rz, 0, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  for (let i = 0; i < 26; i++) {
    const z = -3.78 - rnd() * 0.8, x = -27 + rnd() * 50, len = 1.2 + rnd() * 3.2;
    g.strokeStyle = `rgba(8,10,14,${(0.04 + rnd() * 0.05).toFixed(3)})`;
    g.lineWidth = 0.03 + rnd() * 0.03;
    g.beginPath(); g.moveTo(X(x), Z(z)); g.lineTo(X(x + len), Z(z + (rnd() - 0.5) * 0.06)); g.stroke();
  }
  for (let i = 0; i < 18; i++) {
    let x = -27 + rnd() * 54, z = -13.5 + rnd() * 11.5;
    g.strokeStyle = 'rgba(8,12,18,.22)'; g.lineWidth = 0.018;
    g.beginPath(); g.moveTo(X(x), Z(z));
    for (let k = 0; k < 5; k++) {
      x += (rnd() - 0.5) * 1.3; z += (rnd() - 0.5) * 0.7;
      g.lineTo(X(x), Z(z));
    }
    g.stroke();
  }

  // Chipped and worn paint.
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 900; i++) {
    const x = -28 + rnd() * 56, z = -14.3 + rnd() * 13;
    g.fillStyle = `rgba(0,0,0,${(0.15 + rnd() * 0.55).toFixed(3)})`;
    g.beginPath();
    g.ellipse(X(x), Z(z), 0.02 + rnd() ** 2 * 0.16, 0.012 + rnd() ** 2 * 0.06, rnd() * 3, 0, Math.PI * 2);
    g.fill();
  }
  g.globalCompositeOperation = 'source-over';

  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createQuayWallTexture() {
  const W = 1024, H = 256;
  const c = makeCanvas(W, H), g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#a3abb4');
  grad.addColorStop(.28, '#7d8892');
  grad.addColorStop(.4, '#55635f');
  grad.addColorStop(.58, '#2c3b3a');
  grad.addColorStop(1, '#0e1a1d');
  g.fillStyle = grad; g.fillRect(0, 0, W, H);
  const rnd = (() => { let s = 99; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  // Mottling and concrete bloom.
  for (let i = 0; i < 260; i++) {
    const x = rnd() * W, y = rnd() * H * .55, w = 10 + rnd() * 70, h = 2 + rnd() * 18;
    g.fillStyle = rnd() > .5 ? `rgba(228,234,240,${(rnd() * .07).toFixed(3)})` : `rgba(20,30,40,${(rnd() * .12).toFixed(3)})`;
    g.fillRect(x, y, w, h);
  }
  // Expansion joints and tie holes.
  for (let x = 0; x < W; x += 128) {
    g.fillStyle = 'rgba(10,16,22,.42)'; g.fillRect(x, 0, 2, H);
    g.fillStyle = 'rgba(235,240,245,.16)'; g.fillRect(x + 2, 0, 1, H);
  }
  g.fillStyle = 'rgba(10,16,22,.32)'; g.fillRect(0, 86, W, 2);
  for (let x = 32; x < W; x += 64) {
    for (const y of [22, 56]) {
      g.fillStyle = 'rgba(14,22,30,.5)';
      g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(210,96,60,.34)';
      g.fillRect(x - 1, y, 2, 12 + rnd() * 26);
    }
  }
  // Algae bloom and damp tide staining around the waterline.
  for (let i = 0; i < 150; i++) {
    const x = rnd() * W, y = 78 + rnd() * 70;
    g.fillStyle = rnd() > .45 ? `rgba(38,62,48,${(rnd() * .34).toFixed(3)})` : `rgba(96,96,68,${(rnd() * .26).toFixed(3)})`;
    g.beginPath(); g.ellipse(x, y, 6 + rnd() * 30, 2 + rnd() * 12, 0, 0, Math.PI * 2); g.fill();
  }
  const tide = g.createLinearGradient(0, 62, 0, 110);
  tide.addColorStop(0, 'rgba(26,42,36,0)');
  tide.addColorStop(1, 'rgba(18,30,28,.62)');
  g.fillStyle = tide; g.fillRect(0, 62, W, 50);
  // Rust runs from drainage points.
  for (let i = 0; i < 22; i++) {
    const x = rnd() * W, y = 6 + rnd() * 26, len = 26 + rnd() * 56;
    const st = g.createLinearGradient(x, y, x, y + len);
    st.addColorStop(0, `rgba(128,66,38,${(0.26 + rnd() * .3).toFixed(3)})`);
    st.addColorStop(1, 'rgba(128,66,38,0)');
    g.fillStyle = st; g.fillRect(x, y, 2 + rnd() * 3, len);
  }
  // Faded white berth numbering stencilled on each panel run.
  g.save();
  g.globalAlpha = .32;
  g.fillStyle = '#eef2f4';
  g.font = '800 66px "Bricolage Grotesque", Arial, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('04', 310, 46);
  g.fillText('04', 822, 46);
  g.restore();
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.wrapS = T.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

function createPuddleMask() {
  const S = 256;
  const c = makeCanvas(S, S), g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, S, S);
  const blob = (cx, cy, rx, ry, a = 1) => {
    g.save();
    g.translate(cx, cy); g.scale(rx / 128, ry / 128);
    const grd = g.createRadialGradient(0, 0, 12, 0, 0, 128);
    grd.addColorStop(0, `rgba(255,255,255,${a})`);
    grd.addColorStop(.72, `rgba(255,255,255,${a * .86})`);
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.beginPath(); g.arc(0, 0, 128, 0, Math.PI * 2); g.fill();
    g.restore();
  };
  blob(128, 132, 108, 62);
  blob(82, 116, 62, 42, .9);
  blob(176, 148, 68, 40, .8);
  blob(134, 100, 52, 28, .7);
  const tex = new T.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

function createGlowTexture() {
  const S = 128;
  const c = makeCanvas(S, S), g = c.getContext('2d');
  const grd = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grd.addColorStop(0, 'rgba(255,255,255,.9)');
  grd.addColorStop(.35, 'rgba(255,255,255,.32)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, S, S);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}

export function createQuayTextures(texLoader) {
  const map = texLoader.load('assets/concrete_diff.jpg');
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.set(24, 10);
  map.anisotropy = 8;

  const normalMap = texLoader.load('assets/concrete_nor.jpg');
  normalMap.wrapS = normalMap.wrapT = T.RepeatWrapping;
  normalMap.repeat.set(24, 10);
  normalMap.anisotropy = 4;

  const corrDiff = texLoader.load('assets/corrugated_diff.jpg');
  corrDiff.colorSpace = T.SRGBColorSpace;
  corrDiff.wrapS = corrDiff.wrapT = T.RepeatWrapping;
  corrDiff.repeat.set(4, 2);

  const corrNor = texLoader.load('assets/corrugated_nor.jpg');
  corrNor.wrapS = corrNor.wrapT = T.RepeatWrapping;
  corrNor.repeat.set(4, 2);

  const steel = createSteelPanelTexture('#bcc7d4', 2, 2);

  const wallMap = createQuayWallTexture();
  wallMap.repeat.set(12, 1);
  wallMap.wrapS = T.RepeatWrapping;

  return {
    map,
    normalMap,
    corrDiff,
    corrNor,
    steelMap: steel.map,
    steelNor: steel.normalMap,
    wallMap,
    yardDecal: createYardDecalTexture(),
    puddleMask: createPuddleMask(),
    glowTex: createGlowTexture(),
  };
}

export function createCapillaryNormalMap() {
  const S = 256;
  const heightC = makeCanvas(S, S);
  const hCtx = heightC.getContext('2d');
  const img = hCtx.createImageData(S, S);
  const d = img.data;
  const waves = [
    [2, 3, 0.30, 0.4],
    [-4, 2, 0.24, 1.7],
    [5, -6, 0.18, 2.8],
    [-7, -5, 0.14, 0.9],
    [9, 4, 0.10, 4.1],
    [-11, 8, 0.08, 2.2],
  ];
  const TWO_PI = Math.PI * 2;
  for (let y = 0; y < S; y++) {
    const v = y / S;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      let val = 0.5;
      for (const [fx, fy, amp, phase] of waves) {
        val += Math.sin(TWO_PI * (fx * u + fy * v) + phase) * amp * 0.45;
      }
      const c = Math.max(0, Math.min(255, Math.round(val * 255)));
      const idx = (y * S + x) * 4;
      d[idx] = d[idx + 1] = d[idx + 2] = c;
      d[idx + 3] = 255;
    }
  }
  hCtx.putImageData(img, 0, 0);
  const tex = sobelNormalFromHeight(heightC, 2.3, true);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  return tex;
}
