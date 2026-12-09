/* ============================================================
   POLITICS 27 — renderizador de retratos 3x4 em pixel art
   Canvas 24x32 lógico, ampliado 4x (96x128) sem suavização.
   ============================================================ */

const PORTRAIT_CACHE = new Map();

function pShade(hex, amt) {
  const h = String(hex || '#888888').replace('#', '');
  const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  const n = parseInt(full, 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const target = amt < 0 ? 0 : 255;
  const p = Math.abs(amt);
  r = Math.round(r + (target - r) * p);
  g = Math.round(g + (target - g) * p);
  b = Math.round(b + (target - b) * p);
  return `rgb(${r},${g},${b})`;
}

function drawPortrait(ctx, spec, mood, scale) {
  const P = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x * scale), Math.round(y * scale), Math.round(w * scale), Math.round(h * scale));
  };
  if (spec.kind === 'floppy') return drawFloppy(P, spec, mood);
  if (spec.kind === 'silhouette') return drawSilhouette(P, spec, mood);
  drawHuman(P, spec, mood);
}

function drawHuman(P, spec, mood) {
  const bg = spec.bg || '#3a5a6a';
  const skin = spec.skin || '#d8a878';
  const skinDark = pShade(skin, -0.16);
  const skinMid = pShade(skin, -0.08);
  const hair = spec.hairColor || '#2a1e14';
  const hairLight = pShade(hair, 0.22);
  const outfit = spec.outfitColor || '#2a3550';
  const outfitDark = pShade(outfit, -0.28);
  const outfitLight = pShade(outfit, 0.16);

  /* fundo de estúdio */
  P(0, 0, 24, 32, bg);
  for (let x = 0; x < 24; x += 4) P(x, 0, 1, 32, pShade(bg, -0.07));
  P(0, 0, 24, 9, pShade(bg, 0.06));
  P(0, 25, 24, 7, pShade(bg, -0.12));
  P(0, 0, 24, 1, pShade(bg, -0.2));
  P(0, 31, 24, 1, pShade(bg, -0.2));

  /* corpo */
  P(5, 22, 14, 2, outfitDark);
  P(3, 24, 18, 8, outfit);
  P(2, 26, 20, 6, outfit);
  P(2, 24, 2, 8, outfitDark);
  P(20, 24, 2, 8, outfitDark);
  P(4, 24, 2, 1, outfitLight);
  P(18, 24, 2, 1, outfitLight);

  /* pescoço */
  P(10, 19, 4, 4, skin);
  P(10, 21, 4, 2, skinDark);

  /* orelhas */
  P(5, 13, 2, 3, skin);
  P(17, 13, 2, 3, skin);
  P(5, 13, 1, 1, skinMid);
  P(18, 13, 1, 1, skinMid);

  /* cabeça */
  P(10, 5, 4, 1, skin);
  P(8, 6, 8, 1, skin);
  P(7, 7, 10, 1, skin);
  P(7, 8, 10, 9, skin);
  P(8, 17, 8, 1, skin);
  P(9, 18, 6, 1, skin);
  P(10, 19, 4, 1, skin);
  P(16, 8, 1, 9, skinDark);
  P(15, 16, 2, 2, skinDark);
  P(9, 18, 6, 1, skinMid);
  P(7, 8, 1, 9, pShade(skin, 0.06));

  drawHair(P, spec, hair, hairLight);
  drawEyes(P, spec, mood, skinDark);
  P(12, 14, 1, 2, skinMid);
  P(11, 16, 3, 1, skinDark);
  drawMouth(P, spec, mood);
  drawFacial(P, spec, hair, hairLight);
  drawGlasses(P, spec);
  drawHeadwear(P, spec);
  drawOutfit(P, spec, outfit, outfitDark, outfitLight);
  drawAccessory(P, spec);
}

function drawHair(P, spec, hair, hairLight) {
  const style = spec.hair || 'short';
  if (style === 'bald') {
    P(6, 9, 1, 4, hair); P(17, 9, 1, 4, hair);
    P(8, 7, 1, 2, hair); P(15, 7, 1, 2, hair);
    P(6, 9, 1, 1, hairLight);
    return;
  }
  if (style === 'bun') {
    P(11, 1, 3, 2, hair); P(10, 2, 5, 2, hair); P(11, 2, 1, 1, hairLight);
    P(9, 3, 6, 1, hair); P(7, 4, 10, 1, hair); P(7, 5, 10, 2, hair);
    P(6, 7, 2, 5, hair); P(16, 7, 2, 5, hair); P(8, 7, 8, 1, hair);
    P(9, 4, 4, 1, hairLight);
    return;
  }
  if (style === 'curly') {
    P(8, 3, 2, 1, hair); P(11, 2, 3, 1, hair); P(15, 3, 2, 1, hair);
    P(7, 4, 10, 2, hair); P(6, 6, 2, 5, hair); P(16, 6, 2, 5, hair);
    P(7, 7, 10, 1, hair);
    P(8, 4, 2, 1, hairLight); P(14, 3, 2, 1, hairLight);
    return;
  }
  if (style === 'long') {
    P(9, 3, 6, 1, hair); P(7, 4, 10, 1, hair); P(7, 5, 10, 2, hair);
    P(6, 6, 2, 13, hair); P(16, 6, 2, 13, hair);
    P(7, 7, 10, 1, hair);
    P(8, 4, 4, 1, hairLight);
    return;
  }
  if (style === 'bob') {
    P(9, 3, 6, 1, hair); P(7, 4, 10, 2, hair);
    P(6, 6, 2, 10, hair); P(16, 6, 2, 10, hair);
    P(7, 7, 10, 1, hair);
    P(8, 4, 4, 1, hairLight);
    return;
  }
  if (style === 'military') {
    P(8, 4, 8, 1, hair); P(7, 5, 10, 2, hair);
    P(6, 7, 1, 3, hair); P(17, 7, 1, 3, hair);
    P(9, 4, 5, 1, hairLight);
    return;
  }
  if (style === 'slick') {
    P(8, 3, 8, 1, hair); P(7, 4, 10, 2, hair);
    P(6, 6, 1, 3, hair); P(17, 6, 1, 3, hair);
    P(8, 6, 7, 1, hairLight);
    return;
  }
  P(9, 3, 6, 1, hair); P(7, 4, 10, 1, hair); P(7, 5, 10, 2, hair);
  P(6, 7, 2, 5, hair); P(16, 7, 2, 5, hair); P(8, 7, 8, 1, hair);
  P(9, 4, 4, 1, hairLight);
}

function drawEyes(P, spec, mood, skinDark) {
  const white = '#f2eee4';
  const pupil = '#1a1410';
  const brow = spec.hairColor || '#2a1e14';

  if (spec.eyes === 'tired' || mood === 'worried') {
    P(9, 13, 2, 1, skinDark); P(14, 13, 2, 1, skinDark);
  }
  P(9, 12, 2, 1, white); P(14, 12, 2, 1, white);
  P(10, 12, 1, 1, pupil); P(15, 12, 1, 1, pupil);
  P(9, 12, 1, 1, '#ffffff'); P(14, 12, 1, 1, '#ffffff');

  if (mood === 'angry') {
    P(9, 10, 1, 1, brow); P(10, 11, 1, 1, brow);
    P(14, 11, 1, 1, brow); P(15, 10, 1, 1, brow);
  } else if (mood === 'worried') {
    P(9, 11, 1, 1, brow); P(10, 10, 1, 1, brow);
    P(14, 10, 1, 1, brow); P(15, 11, 1, 1, brow);
  } else if (mood === 'happy') {
    P(9, 9, 2, 1, brow); P(14, 9, 2, 1, brow);
  } else if (spec.brows === 'thick') {
    P(9, 10, 2, 1, brow); P(14, 10, 2, 1, brow);
    P(9, 11, 1, 1, brow); P(15, 11, 1, 1, brow);
  } else if (spec.brows === 'worried') {
    P(9, 11, 1, 1, brow); P(10, 10, 1, 1, brow);
    P(14, 10, 1, 1, brow); P(15, 11, 1, 1, brow);
  } else {
    P(9, 10, 2, 1, brow); P(14, 10, 2, 1, brow);
  }
}

function drawMouth(P, spec, mood) {
  const lip = '#7a3a3a';
  if (mood === 'happy' || spec.mouth === 'smile') {
    P(10, 17, 1, 1, lip); P(11, 18, 3, 1, lip); P(14, 17, 1, 1, lip);
    return;
  }
  if (mood === 'angry' || spec.mouth === 'frown') {
    P(10, 18, 1, 1, lip); P(11, 17, 3, 1, lip); P(14, 18, 1, 1, lip);
    return;
  }
  if (spec.mouth === 'smirk') {
    P(11, 17, 4, 1, lip); P(14, 16, 1, 1, lip);
    return;
  }
  P(11, 17, 3, 1, lip);
}

function drawFacial(P, spec, hair, hairLight) {
  if (spec.facial === 'mustache') {
    P(9, 16, 7, 1, hair); P(10, 15, 5, 1, hair);
    P(10, 15, 2, 1, hairLight);
  } else if (spec.facial === 'beard') {
    P(9, 16, 7, 1, hair); P(8, 17, 1, 2, hair); P(9, 19, 6, 1, hair);
    P(15, 17, 1, 2, hair); P(10, 18, 4, 1, hair);
    P(9, 16, 2, 1, hairLight);
  } else if (spec.facial === 'goatee') {
    P(11, 18, 3, 2, hair); P(11, 18, 1, 1, hairLight);
  }
}

function drawGlasses(P, spec) {
  const style = spec.glasses || 'none';
  if (style === 'none') return;
  const gc = '#24201c';
  if (style === 'square' || style === 'thin') {
    P(8, 11, 4, 1, gc); P(8, 11, 1, 3, gc); P(11, 11, 1, 3, gc); P(8, 14, 4, 1, gc);
    P(12, 11, 4, 1, gc); P(12, 11, 1, 3, gc); P(15, 11, 1, 3, gc); P(12, 14, 4, 1, gc);
    P(11, 12, 2, 1, gc);
    P(6, 12, 2, 1, gc); P(16, 12, 2, 1, gc);
    return;
  }
  P(9, 11, 2, 1, gc); P(8, 12, 1, 2, gc); P(9, 14, 2, 1, gc); P(11, 12, 1, 2, gc);
  P(13, 11, 2, 1, gc); P(12, 12, 1, 2, gc); P(13, 14, 2, 1, gc); P(15, 12, 1, 2, gc);
  P(11, 12, 1, 1, gc); P(6, 12, 2, 1, gc); P(16, 12, 2, 1, gc);
}

function drawHeadwear(P, spec) {
  const style = spec.headwear || 'none';
  if (style === 'none') return;
  const c = spec.hatColor || '#2a3a2a';
  if (style === 'cap') {
    P(6, 6, 12, 2, c);
    P(6, 5, 12, 1, pShade(c, 0.16));
    P(5, 8, 14, 1, pShade(c, -0.3));
    P(11, 6, 2, 2, '#c8a830');
    P(11, 6, 1, 1, '#f0d060');
    return;
  }
  if (style === 'hardhat' || style === 'helmet') {
    P(8, 3, 8, 1, c); P(7, 4, 10, 3, c); P(6, 7, 12, 1, pShade(c, -0.25));
    P(10, 4, 2, 2, pShade(c, 0.35)); P(14, 4, 1, 1, pShade(c, 0.2));
    return;
  }
  if (style === 'beret') {
    P(8, 4, 9, 2, c); P(7, 5, 11, 1, c); P(11, 3, 2, 1, c);
    P(9, 4, 4, 1, pShade(c, 0.2));
    return;
  }
  if (style === 'panama') {
    P(7, 4, 10, 1, c); P(6, 5, 12, 2, c); P(4, 7, 16, 1, pShade(c, -0.18));
    P(6, 5, 12, 1, pShade(c, 0.15));
    P(9, 5, 6, 1, '#6a5a3a');
    return;
  }
  if (style === 'beanie') {
    P(7, 4, 10, 3, c); P(6, 6, 12, 1, pShade(c, -0.2));
    P(7, 7, 10, 1, pShade(c, -0.1));
    P(8, 4, 2, 1, pShade(c, 0.2));
  }
}

function drawOutfit(P, spec, outfit, outfitDark, outfitLight) {
  const type = spec.outfit || 'suit';
  const shirt = spec.blouse || '#f0eee4';
  const tie = spec.tie || '#6a2a2a';
  if (type === 'suit') {
    P(10, 22, 4, 3, shirt);
    P(9, 24, 2, 5, shirt); P(13, 24, 2, 5, shirt);
    P(8, 22, 2, 8, outfitLight); P(14, 22, 2, 8, outfitLight);
    P(11, 23, 2, 1, tie); P(11, 24, 2, 5, tie); P(10, 29, 4, 1, pShade(tie, -0.2));
    return;
  }
  if (type === 'blazer') {
    P(10, 22, 4, 3, shirt);
    P(9, 24, 2, 5, shirt); P(13, 24, 2, 5, shirt);
    P(8, 22, 2, 8, outfitLight); P(14, 22, 2, 8, outfitLight);
    P(11, 24, 2, 1, '#d8c060');
    return;
  }
  if (type === 'uniform') {
    P(10, 22, 4, 2, pShade(outfit, -0.15));
    P(11, 23, 2, 8, pShade(outfit, -0.3));
    P(9, 23, 1, 1, '#c8a830'); P(14, 23, 1, 1, '#c8a830');
    P(9, 26, 1, 1, '#c8a830'); P(14, 26, 1, 1, '#c8a830');
    P(3, 23, 3, 1, '#c8a830'); P(18, 23, 3, 1, '#c8a830');
    P(6, 25, 2, 2, '#c8a830'); P(6, 25, 2, 1, '#f0d060');
    return;
  }
  if (type === 'labcoat') {
    P(10, 22, 4, 3, '#f8f8f8');
    P(9, 24, 2, 6, '#f8f8f8'); P(13, 24, 2, 6, '#f8f8f8');
    P(8, 22, 2, 8, '#dcdcdc'); P(14, 22, 2, 8, '#dcdcdc');
    P(9, 24, 1, 6, '#333'); P(14, 24, 1, 4, '#333'); P(13, 28, 2, 1, '#333');
    P(13, 28, 2, 1, '#888');
    return;
  }
  if (type === 'field') {
    P(10, 22, 4, 2, pShade(outfit, 0.1));
    P(8, 23, 2, 7, pShade(outfit, -0.1)); P(14, 23, 2, 7, pShade(outfit, -0.1));
    P(6, 26, 3, 3, pShade(outfit, 0.18)); P(15, 26, 3, 3, pShade(outfit, 0.18));
    P(11, 23, 2, 7, pShade(outfit, -0.2));
    return;
  }
  if (type === 'tee') {
    P(10, 22, 4, 1, '#d8d8d8');
    P(9, 23, 6, 6, outfit);
    P(11, 23, 2, 1, pShade(outfit, -0.2));
    return;
  }
  if (type === 'flannel') {
    P(10, 22, 4, 2, '#8a3a3a');
    P(8, 23, 8, 7, '#8a3a3a');
    for (let y = 24; y < 30; y += 2) P(8, y, 8, 1, '#5a2020');
    for (let x = 9; x < 16; x += 3) P(x, 23, 1, 7, '#5a2020');
    P(10, 22, 4, 1, '#6a2a2a');
  }
}

function drawAccessory(P, spec) {
  const acc = spec.accessory || 'none';
  const c = spec.accessoryColor || '#c8a830';
  if (acc === 'pin') { P(7, 25, 1, 1, c); return; }
  if (acc === 'badge') {
    P(6, 25, 2, 2, '#e8e8e8'); P(6, 25, 2, 1, c);
    return;
  }
  if (acc === 'headset') {
    const hc = spec.accessoryColor || '#222222';
    P(6, 6, 1, 1, hc); P(7, 5, 1, 1, hc); P(8, 4, 1, 1, hc);
    P(15, 4, 1, 1, hc); P(16, 5, 1, 1, hc); P(17, 6, 1, 1, hc);
    P(5, 12, 1, 3, hc); P(18, 12, 1, 3, hc);
    P(17, 15, 1, 3, hc); P(16, 18, 2, 1, hc);
  }
}

function drawFloppy(P, spec, mood) {
  P(0, 0, 24, 32, '#14141e');
  P(0, 0, 24, 9, '#1c1c2a');
  P(2, 2, 20, 28, '#0e0e14');
  P(4, 3, 16, 26, '#202020');
  P(5, 4, 14, 24, '#2a2a2a');
  P(8, 4, 8, 10, '#c8c8c8');
  P(10, 6, 4, 6, '#8a8a8a');
  P(6, 15, 12, 11, '#d8d8d8');
  P(7, 16, 10, 1, '#777777');
  P(7, 17, 10, 1, '#aaaaaa');
  P(9, 18, 2, 2, '#ffffff'); P(13, 18, 2, 2, '#ffffff');
  P(10, 19, 1, 1, '#000000'); P(14, 19, 1, 1, '#000000');
  if (mood === 'happy') {
    P(10, 22, 1, 1, '#555555'); P(11, 23, 2, 1, '#555555'); P(13, 22, 1, 1, '#555555');
  } else if (mood === 'worried') {
    P(10, 23, 4, 1, '#555555'); P(11, 22, 1, 1, '#555555'); P(13, 22, 1, 1, '#555555');
  } else {
    P(10, 22, 4, 1, '#555555');
  }
  P(16, 24, 3, 2, '#c00000');
  P(16, 27, 3, 1, '#888888');
  P(7, 24, 5, 1, '#888888'); P(7, 26, 4, 1, '#888888');
}

function drawSilhouette(P, spec, mood) {
  P(0, 0, 24, 32, '#1a1a22');
  P(0, 0, 24, 10, '#20202a');
  P(0, 25, 24, 7, '#14141a');
  P(10, 5, 4, 1, '#0e0e14'); P(8, 6, 8, 1, '#0e0e14'); P(7, 7, 10, 11, '#0e0e14');
  P(8, 18, 8, 1, '#0e0e14'); P(9, 19, 6, 1, '#0e0e14');
  P(5, 22, 14, 2, '#0c0c12'); P(3, 24, 18, 8, '#101018'); P(2, 26, 20, 6, '#101018');
  P(6, 11, 12, 3, '#000000');
  P(17, 8, 1, 9, '#2a2a3a');
  P(20, 25, 1, 6, '#22222e');
  P(11, 26, 2, 1, '#555555'); P(12, 25, 1, 1, '#555555'); P(11, 27, 1, 1, '#555555'); P(11, 28, 1, 1, '#555555');
}

function portraitDataURL(id, mood = 'neutral') {
  const key = id + ':' + mood;
  if (PORTRAIT_CACHE.has(key)) return PORTRAIT_CACHE.get(key);
  const spec = PORTRAITS[id] || PORTRAITS.fazenda;
  const scale = 4;
  const canvas = document.createElement('canvas');
  canvas.width = 24 * scale;
  canvas.height = 32 * scale;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  drawPortrait(ctx, spec, mood, scale);
  const url = canvas.toDataURL('image/png');
  PORTRAIT_CACHE.set(key, url);
  return url;
}

function portraitImg(id, mood = 'neutral', cls = '') {
  const spec = PORTRAITS[id] || PORTRAITS.fazenda;
  return `<img class="portrait-img ${cls}" src="${portraitDataURL(id, mood)}" alt="Retrato de ${escapeHtml(spec.name)}" draggable="false">`;
}

function portraitFrame(id, mood = 'neutral', w = 96, h = 128, cls = '') {
  return `<span class="portrait-frame ${cls}" style="width:${w}px;height:${h}px">${portraitImg(id, mood)}</span>`;
}

function portraitIdFor(who, from) {
  return SENDER_PORTRAITS[who] || SENDER_PORTRAITS[from] || 'fazenda';
}

function personDisplayName(id) {
  if (G && id === G.avatar) return G.playerName || 'Governador';
  return PORTRAITS[id]?.name || 'Servidor';
}

function getMoodFor(id, G) {
  if (!G) return 'neutral';
  const t = G.trust?.[id] ?? 50;
  switch (id) {
    case 'braga': return G.seg < 28 ? 'angry' : G.seg < 45 ? 'worried' : 'neutral';
    case 'otavio': return G.caixa < -3 ? 'angry' : G.caixa < 0 ? 'worried' : (G.caixa > 3 ? 'happy' : 'neutral');
    case 'vilela': return G.alerj < 28 ? 'worried' : G.alerj > 50 ? 'happy' : 'neutral';
    case 'caio': return G.chains.baia >= 2 ? 'happy' : (G.turn > 8 && G.chains.baia === 0 ? 'worried' : 'neutral');
    case 'beatriz': return (G.esc > 55 || (G.turn > 9 && !G.flags.saude_ok)) ? 'worried' : 'neutral';
    case 'mauro': return (G.turn > 9 && G.chains.trens < 2) ? 'angry' : 'neutral';
    case 'marta': return G.salariosAtrasados > 0 ? 'angry' : 'neutral';
    case 'vania': return G.approval < 38 ? 'worried' : G.approval > 55 ? 'happy' : 'neutral';
    case 'bruno': return G.approval < 45 ? 'happy' : 'neutral';
    case 'nelson': return G.chains.acu >= 2 ? 'happy' : 'neutral';
    case 'assessor': return G.esc > 60 ? 'worried' : 'neutral';
    case 'vidal': return G.esc > 60 ? 'angry' : 'neutral';
    case 'reis': return G.esc > 60 ? 'angry' : 'neutral';
    default: return t < 30 ? 'worried' : t > 70 ? 'happy' : 'neutral';
  }
}

function moodLabel(mood) {
  return { neutral: 'Neutro', worried: 'Preocupado', angry: 'Irritado', happy: 'Satisfeito' }[mood] || 'Neutro';
}

function trustFor(id, G) {
  if (!G || !G.trust) return 50;
  if (id === G.avatar) return 100;
  return G.trust[id] ?? 50;
}

function openPersonCard(id) {
  if (!PORTRAITS[id]) return;
  const spec = PORTRAITS[id];
  const mood = getMoodFor(id, G);
  const trust = trustFor(id, G);
  const name = personDisplayName(id);
  const isPlayer = G && id === G.avatar;
  const party = getPartyCfg(G);
  const ter = getTerritoryCfg(G);
  const palace = typeof getPalaceName === 'function' ? getPalaceName(G) : ter.palace;
  const roleText = isPlayer ? `${getGovTitle(G)} · ${ter.name}` : (typeof adaptTextToContext === 'function' ? adaptTextToContext(spec.role, G) : spec.role);
  const orgText = isPlayer ? `${party.short} (${party.number}) · ${palace}` : (typeof adaptTextToContext === 'function' ? adaptTextToContext(spec.org, G) : spec.org);
  const bioText = typeof adaptTextToContext === 'function' ? adaptTextToContext(spec.bio || '', G) : (spec.bio || '');
  const trustLabel = trust >= 75 ? 'Aliado' : trust >= 55 ? 'Leal' : trust >= 40 ? 'Neutro' : trust >= 25 ? 'Desconfiado' : 'Hostil';
  const trustColor = trust >= 55 ? '#006000' : trust >= 40 ? '#8a6a00' : '#a00000';
  const body = `
    <div class="person-card">
      <div class="person-hero">
        ${portraitFrame(id, mood, 120, 160, 'person-portrait')}
        <div class="person-id">
          <div class="person-name">${escapeHtml(name)}</div>
          <div class="person-role">${escapeHtml(roleText)}</div>
          <div class="person-org">${escapeHtml(orgText)}</div>
          <div class="mood-tag">Humor: <b>${escapeHtml(moodLabel(mood))}</b></div>
          <div class="person-file">ARQUIVO 97 · FICHA ${escapeHtml(spec.file || '—')}</div>
        </div>
      </div>
      <blockquote class="person-quote">${escapeHtml(spec.quote || '')}</blockquote>
      <p class="person-bio">${escapeHtml(bioText)}</p>
      <div class="trust-block">
        <div class="trust-head"><span>Confiança no governo</span><b style="color:${trustColor}">${Math.round(trust)}/100 · ${trustLabel}</b></div>
        <div class="trust-bar"><div class="trust-fill" style="width:${trust}%;background:${trustColor}"></div></div>
      </div>
    </div>
  `;
  createModal({ title: 'Ficha funcional — ' + name, body, className: 'narrow person-modal' });
}
