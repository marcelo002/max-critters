/* World games: the 24 landmarks, drawn for this game. Each one is the inside of a 240 by 180 svg.
   at: the spot that Landmark Spotter zooms in on. */
window.WORLDART = (() => {
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const rect = (x, y, w, h, c, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${r ? ` rx="${r}"` : ''}/>`;
  const path = (d, c, more = '') => `<path d="${d}" fill="${c}" ${more}/>`;
  const line = (d, c, w, more = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const oval = (x, y, a, b, c) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
  const cloud = (x, y, s = 1, c = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity=".9"><ellipse rx="22" ry="8"/><circle cx="-8" cy="-5" r="9"/><circle cx="6" cy="-8" r="11"/></g>`;
  const tree = (x, y, s = 1, c = '#3f9a56') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 0h4v-10h-4z" fill="#7a5236"/><circle cy="-17" r="10" fill="${c}"/><circle cx="-4" cy="-20" r="4" fill="#fff" opacity=".18"/></g>`;
  const sky = (a, b) => rect(0, 0, 240, 180, a) + `<rect y="70" width="240" height="110" fill="${b}" opacity=".55"/>`;

  const art = {};

  // Statue of Liberty
  art.us = { at: [120, 44], svg: sky('#8fd0f2', '#c9ecfb') + cloud(45, 40) + cloud(200, 60, .8) +
    rect(0, 150, 240, 30, '#3d93c4') + path('M50 158Q120 136 190 158z', '#6fae62') +
    path('M88 156h64l-6-12H94z', '#c9b48c') + path('M98 144h44l-4-34h-36z', '#dcc9a3') + rect(94, 106, 52, 6, '#c9b48c') + rect(112, 120, 16, 18, '#a98f66', 2) +
    path('M104 106Q102 78 111 62h18Q140 80 137 106z', '#7cc0a4') + line('M112 104Q111 84 116 70M121 104Q121 86 123 72M130 104Q131 88 128 74', '#569a80', 2.5) +
    path('M126 66 144 34l7 4-13 34z', '#7cc0a4') + path('M143 34h12l-2 6h-8z', '#569a80') + path('M149 34c-7-6-2-11 0-17 3 6 8 11 0 17z', '#ffc93c') +
    path('M103 72 92 86l9 9 10-12z', '#8fd0b5') + rect(90, 80, 12, 18, '#a7dcc6', 1) +
    dot(120, 54, 10, '#8fd0b5') + path('M109 50Q120 40 131 50l-2 4Q120 47 111 54z', '#569a80') + line('M110 47l-7-6M114 44l-4-9M120 42V32M126 44l4-9M130 47l7-6', '#7cc0a4', 3) +
    dot(116.5, 55, 1.2, '#2d5a49') + dot(123.5, 55, 1.2, '#2d5a49') + line('M117 59q3 2 6 0', '#2d5a49', 1.2) };

  // Christ the Redeemer
  art.br = { at: [120, 62], svg: sky('#ffb27a', '#ffe0a8') + dot(188, 46, 18, '#fff1b8') + cloud(44, 44, .9, '#ffe9d2') +
    path('M0 180V150Q40 120 84 140L120 108l40 34q40-24 80 4v34z', '#3f8d57') + path('M92 180 120 108l34 72z', '#2f7446') + path('M0 180v-18q60-16 120 0t120-2v20z', '#58a86b') +
    rect(106, 104, 28, 10, '#b9ae9c') + path('M110 104 113 60h14l3 44z', '#f3eee2') + path('M56 56q30-6 57 2h14q27-8 57-2l-2 8q-24 2-50 6h-24q-26-4-50-6z', '#fbf7ec') +
    path('M84 63l2 10 24-3v-6zM156 63l-2 10-24-3v-6z', '#e3dccb') + line('M116 102l1-34M124 102l-1-34', '#d6cebb', 2) + dot(120, 48, 8, '#fbf7ec') + path('M112 47q1-9 8-9t8 9l1 7q-3-9-9-9t-9 9z', '#d6cebb') };

  // CN Tower
  art.ca = { at: [120, 62], svg: sky('#6fb6e8', '#c4e4f7') + cloud(50, 52) + cloud(196, 40, .8) +
    rect(20, 108, 26, 48, '#6d86a8') + rect(48, 92, 20, 64, '#8aa3c4') + rect(72, 116, 28, 40, '#5b7496') + rect(146, 100, 24, 56, '#7f98ba') + rect(174, 84, 20, 72, '#6d86a8') + rect(198, 112, 26, 44, '#8aa3c4') +
    rep(4, r => rep(3, c => rect(177 + c * 5, 90 + r * 12, 3, 6, '#ffe9a0') + rect(51 + c * 5, 98 + r * 12, 3, 6, '#ffe9a0'))) +
    path('M106 156q10-30 11-84h6q1 54 11 84z', '#e2e6ee') + path('M120 72h3q1 54 11 84h-14z', '#c3cad8') +
    rect(118.5, 12, 3, 30, '#d94a4a') + rect(117, 34, 6, 28, '#e2e6ee') + oval(120, 40, 6, 4, '#aab3c5') +
    path('M100 66q0-10 20-10t20 10l-6 8h-28z', '#f4f6fa') + rect(100, 64, 40, 5, '#3f5f86', 2) + path('M106 74h28l-4 5h-20z', '#c3cad8') +
    rect(0, 154, 240, 26, '#3d93c4') + line('M20 166h40M90 172h50M170 165h44', '#8fd0f2', 2) };

  // Chichén Itzá
  art.mx = { at: [120, 62], svg: sky('#7cc8f0', '#d3eefb') + dot(200, 38, 15, '#ffe27a') + cloud(48, 38) + rect(0, 140, 240, 40, '#8cc46a') + tree(16, 144, 1.3) + tree(226, 146, 1.4) + tree(36, 142, .9, '#58ad66') +
    rep(7, i => rect(40 + i * 9, 138 - i * 11, 160 - i * 18, 12, i % 2 ? '#d9c08a' : '#e6d09c') + rect(40 + i * 9, 147 - i * 11, 160 - i * 18, 3, '#b89b62')) +
    path('M104 150 111 72h18l7 78z', '#f2e2b8') + rep(12, i => rect(105 + i * .5, 143 - i * 6, 30 - i, 1.8, '#c4a970')) +
    rect(103, 52, 34, 20, '#e6d09c') + rect(100, 48, 40, 6, '#c9ad74') + rect(114, 58, 12, 14, '#6b4d2c') + rect(0, 150, 240, 30, '#7ab65b') };

  // Eiffel Tower
  art.fr = { at: [120, 100], svg: sky('#ffc3a0', '#ffe7c7') + cloud(44, 46, 1, '#fff3e6') + cloud(200, 70, .8, '#fff3e6') + rect(0, 152, 240, 28, '#7fbf6c') + tree(24, 156, 1.3) + tree(52, 154, 1) + tree(192, 154, 1.1) + tree(220, 157, 1.4) +
    line('M120 22V10', '#6e4d3a', 2.5) + path('M116 24h8l3 50h-14z', '#8c6248') + path('M113 74h14l8 38h-30z', '#8c6248') +
    path('M104 112h32q4 24 22 44h-20q-4-22-18-22t-18 22H82q18-20 22-44z', '#8c6248') +
    rect(110, 70, 20, 5, '#6e4d3a', 1) + rect(100, 108, 40, 7, '#6e4d3a', 1) + rect(116, 22, 8, 4, '#6e4d3a') +
    line('M117 30l7 9-8 9 9 10-10 11M123 30l-7 9 8 9-9 10 10 11M112 79l15 13-19 15M128 79l-15 13 19 15M104 120l-6 12 6 2-12 16M136 120l6 12-6 2 12 16', '#c89a78', 1.6) };

  // Colosseum
  art.it = { at: [78, 96], svg: sky('#8fd0f2', '#dff3fb') + dot(36, 36, 14, '#ffe27a') + cloud(188, 34) + rect(0, 146, 240, 34, '#b9c97a') +
    path('M28 150V74q20-16 70-18l0 0q30-2 44 4l6 22 24 4 6 18 28 6 6 40q-90 16-184 0z', '#e8c793') + path('M98 56q30-2 44 4l6 22 24 4 6 18 28 6v6l-32-6-6-18-24-4-6-20q-20-6-40-6z', '#c49a62') +
    rep(8, i => path(`M${36 + i * 13} 98V${88 - Math.min(i, 4)}q4-8 8 0v10z`, '#8a5f3a')) + rep(12, i => path(`M${36 + i * 13.5} 121v-10q4-8 8.5 0v10z`, '#8a5f3a')) + rep(13, i => path(`M${36 + i * 13} 146v-12q4-9 8.5 0v12z`, '#8a5f3a')) +
    line('M28 103q60 6 118 0M28 126q90 8 180 0', '#c49a62', 3) + rep(6, i => rect(38 + i * 15, 70 - i, 4, 6, '#a87b4b')) };

  // Mount Fuji
  art.jp = { at: [120, 62], svg: sky('#8ecbf0', '#ffd9de') + dot(194, 42, 17, '#ff6b5c') + cloud(40, 74, 1.1) + cloud(206, 92, .9) +
    path('M8 146Q70 112 102 46q8-5 18-2t18 2q32 66 94 100z', '#5a78b0') + path('M85 78Q95 62 102 46q8-5 18-2t18 2q7 16 17 32l-10-6-8 12-9-10-8 14-9-13-8 9-7-11z', '#fff') +
    rect(0, 144, 240, 36, '#5aa6c9') + path('M60 146q60 26 120 0z', '#4b78a8', 'opacity=".5"') + line('M0 24Q50 30 84 12', '#6b4a3a', 5) + line('M40 27l10 14M62 21l8 12', '#6b4a3a', 3) +
    [[14, 22], [30, 32], [44, 22], [52, 42], [60, 16], [72, 34], [78, 14], [22, 34], [66, 26], [38, 16]].map(([x, y]) => dot(x, y, 6, '#ff9fc0') + dot(x, y, 2, '#fff')).join('') };

  // Pyramids of Giza
  art.eg = { at: [116, 74], svg: sky('#ffd27a', '#ffe9b8') + dot(206, 36, 17, '#fff3c0') + path('M0 180v-44q120-14 240 0v44z', '#ecc070') +
    path('M10 142 58 78l48 64z', '#e0b05c') + path('M58 78l48 64H74z', '#b98639') + path('M56 146 122 44l66 102z', '#ecbf6b') + path('M122 44l66 102h-46z', '#c08d3f') + path('M166 144l34-44 34 44z', '#e0b05c') + path('M200 100l34 44h-22z', '#b98639') +
    line('M108 66h22M98 82h36M88 98h50M77 114h63M66 130h76', '#cf9f4f', 1.6) + path('M112 60 122 44l10 16-6 3-5-4-4 4z', '#f7dfa3') +
    path('M22 164q6-18 14-6 4-10 12-2l6 8v8h-4v-7H30v7h-4z', '#8d5a34') + line('M54 162l4-14h5', '#8d5a34', 3.5) + path('M0 170q60-12 130 0t110-4v14H0z', '#f5d28c') };

  // Big Ben
  art.gb = { at: [120, 62], svg: sky('#a9c6da', '#dbe8ef') + cloud(44, 36) + cloud(204, 52, .9) + rect(140, 110, 100, 44, '#d2ab68') + rep(6, i => rect(148 + i * 15, 120, 7, 26, '#8a6432', 3) + path(`M${145 + i * 15} 110l6.5-14 6.5 14z`, '#b98f4c')) +
    rect(104, 48, 32, 106, '#dcb673') + line('M112 86v66M120 86v66M128 86v66', '#b98f4c', 2.5) + rect(100, 44, 40, 5, '#b98f4c') + rect(100, 82, 40, 5, '#b98f4c') +
    dot(120, 65, 14, '#3a4a63') + dot(120, 65, 11.5, '#fffbe8') + line('M120 65V57M120 65l6 3', '#1f2a3d', 2) + rep(12, i => dot(120 + 9.5 * Math.sin(i * Math.PI / 6), 65 - 9.5 * Math.cos(i * Math.PI / 6), .9, '#1f2a3d')) +
    path('M102 44 109 26h22l7 18z', '#4d6480') + rect(109, 20, 22, 7, '#dcb673') + path('M108 20 120 0l12 20z', '#4d6480') +
    rect(0, 154, 240, 26, '#5a8fb0') + `<g transform="translate(24 128)">${rect(0, 0, 52, 27, '#d8343f', 4)}${rect(4, 4, 44, 7, '#d9f0fa', 1)}${rect(4, 14, 34, 6, '#d9f0fa', 1)}${dot(12, 27, 5, '#222')}${dot(40, 27, 5, '#222')}</g>` + rect(0, 158, 90, 5, '#8a94a3') };

  // Sagrada Família
  art.es = { at: [120, 92], svg: sky('#7cc4ee', '#d8f0fb') + cloud(36, 40) + cloud(210, 36, .8) + rect(0, 152, 240, 28, '#8cc46a') +
    [[70, 40, 16], [94, 20, 17], [146, 20, 17], [170, 40, 16]].map(([x, y, w]) => path(`M${x - w / 2} 152 ${x - w / 2 + 1} ${y + 46}Q${x - 4} ${y + 12} ${x} ${y}Q${x + 4} ${y + 12} ${x + w / 2 - 1} ${y + 46}L${x + w / 2} 152z`, '#d8b482') + rep(6, i => rect(x - 3, y + 34 + i * 9, 6, 4, '#94683c', 2)) + dot(x, y, 4, '#ff8c42') + dot(x, y - 5, 2.5, '#ffd23f')).join('') +
    path('M108 152V60q4-26 12-46 8 20 12 46v92z', '#e6c797') + rep(4, i => rect(116.5, 48 + i * 11, 7, 6, '#94683c', 3)) + line('M120 14V4M115.5 8h9', '#c79a4e', 2.5) +
    path('M62 152v-28l58-32 58 32v28z', '#c99f69') + path('M74 152v-18q8-14 16 0v18zM150 152v-18q8-14 16 0v18z', '#7a5230') + path('M104 152v-26q16-26 32 0v26z', '#7a5230') + dot(120, 108, 7, '#4cc9f0') + dot(120, 108, 3.5, '#ffd23f') + tree(24, 156, 1.5) + tree(216, 156, 1.5) };

  // Belém Tower
  art.pt = { at: [128, 70], svg: sky('#8fd3f4', '#e2f5fc') + dot(38, 38, 15, '#ffe27a') + cloud(196, 36) + rect(0, 138, 240, 42, '#3d93c4') +
    path('M52 148V112h118v36z', '#efe3c8') + rep(9, i => rect(52 + i * 13.5, 104, 9, 9, '#efe3c8')) + rep(5, i => rect(62 + i * 17, 122, 7, 9, '#8a7452', 3)) + rect(48, 146, 126, 6, '#cdbb95') +
    rect(100, 42, 54, 70, '#f7eed8') + rect(96, 72, 62, 6, '#cdbb95') + rep(4, i => path(`M${103 + i * 13} 72v-10q4.5-7 9 0v10z`, '#a48c63')) + rep(5, i => rect(100 + i * 11.5, 35, 7, 8, '#f7eed8')) + rect(112, 24, 30, 18, '#efe3c8') + rep(3, i => rect(112 + i * 11.5, 18, 7, 7, '#efe3c8')) +
    [[100, 72], [154, 72], [52, 112], [170, 112]].map(([x, y]) => rect(x - 6, y - 8, 12, 16, '#efe3c8') + path(`M${x - 7} ${y - 8}q7-15 14 0z`, '#c9b48c')).join('') + rect(120, 88, 14, 18, '#8a7452', 6) + rep(3, i => rect(106 + i * 16, 50, 8, 11, '#8a7452', 4)) +
    line('M12 162h40M80 168h60M176 160h50', '#8fd0f2', 2.5) + path('M196 146h34l-6 9h-22z', '#c0563a') + path('M212 144v-26l16 22z', '#fff') };

  // Brandenburg Gate
  art.de = { at: [120, 46], svg: sky('#8ec6ea', '#e0f1fa') + cloud(40, 40) + cloud(204, 36, .9) + rect(0, 150, 240, 30, '#b9b4a6') + path('M100 180l12-30h16l12 30z', '#d8d3c4') +
    rect(40, 76, 160, 18, '#e2cfa0') + rect(36, 70, 168, 7, '#c9b27c') + rect(36, 93, 168, 5, '#c9b27c') + rect(76, 56, 88, 15, '#e2cfa0') + rect(72, 52, 96, 5, '#c9b27c') +
    rep(6, i => rect(44 + i * 28, 98, 12, 50, '#efe0b8') + line(`M${48 + i * 28} 100v46M${52 + i * 28} 100v46`, '#cdb884', 1.5) + rect(41 + i * 28, 146, 18, 6, '#c9b27c')) + rep(9, i => rect(50 + i * 16, 80, 8, 10, '#cdb884')) +
    `<g fill="#4f8f7c">${rep(4, i => `<path d="M${88 + i * 11} 52v-9l-3-1 1-6 5-4 3 4-1 4 9 1v11h-2.5v-7h-6v7z"/>`)}<path d="M136 52V38h14v14z"/><circle cx="143" cy="22" r="4"/><path d="M138 38q0-12 5-12t5 12z"/></g>` + line('M150 40V16', '#4f8f7c', 2) + dot(150, 14, 3.5, '#ffd23f') + tree(14, 154, 1.4) + tree(226, 154, 1.4) };

  // Parthenon
  art.gr = { at: [120, 58], svg: sky('#5fb4ea', '#cbe9fa') + dot(204, 34, 15, '#ffe27a') + cloud(44, 36) + path('M0 180v-32q40-20 90-18h70q50 0 80 20v30z', '#cbb68a') + path('M0 180v-14q60-14 120-10t120 6v18z', '#a9b56d') +
    rect(40, 134, 160, 6, '#e9dfc6') + rect(34, 140, 172, 7, '#d8ccad') + path('M40 68 120 38l80 30z', '#f6efdc') + path('M58 65 120 42l62 23z', '#d8ccad') + rect(40, 68, 160, 12, '#efe5cb') + rep(12, i => rect(46 + i * 13, 70, 5, 8, '#cdbf98')) +
    rep(8, i => rect(44 + i * 20.5, 84, 10, 50, '#fbf6e8') + line(`M${47.5 + i * 20.5} 86v46M${51 + i * 20.5} 86v46`, '#d8ccad', 1.4) + rect(42 + i * 20.5, 80, 14, 5, '#e3d8bb')) + dot(100, 60, 3, '#f6efdc') + dot(120, 55, 4.5, '#f6efdc') + dot(140, 60, 3, '#f6efdc') + tree(18, 156, 1.1, '#7d9a4e') + tree(224, 160, 1.2, '#7d9a4e') };

  // Kinderdijk windmills
  const mill = (x, y, s, a) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17 0-11-46h22L17 0z" fill="#8a5a3c"/><path d="M2-46h9L17 0H4z" fill="#6f4530"/><path d="M-13-46q13-20 26 0z" fill="#4a3427"/><rect x="-4" y="-13" width="8" height="13" fill="#f0dfc0"/><rect x="-3" y="-32" width="6" height="7" fill="#f0dfc0"/><g transform="translate(0 -48) rotate(${a})">${rep(4, i => `<g transform="rotate(${i * 90})"><path d="M0 0V-42" stroke="#3b2a20" stroke-width="2.5"/><path d="M1-10h9v-31H1z" fill="#fff6e2" stroke="#3b2a20" stroke-width="1.2"/><path d="M1-20h9M1-30h9" stroke="#3b2a20" stroke-width="1"/></g>`)}<circle r="3.5" fill="#3b2a20"/></g></g>`;
  art.nl = { at: [70, 64], svg: sky('#8fd0f2', '#e4f5fc') + cloud(130, 30) + cloud(214, 46, .8) + rect(0, 128, 240, 52, '#7dc06a') + mill(206, 130, .62, 20) + mill(150, 132, .85, 35) + mill(70, 138, 1.3, 12) + path('M0 150q120-16 240-6v24q-120-8-240 6z', '#5aa9d2') + line('M20 158h40M100 153h44M176 156h40', '#c4e8f7', 2) +
    rep(14, i => line(`M${8 + i * 17} 180v-8`, '#3f8a45', 2) + path(`M${4 + i * 17} 172v-7l2.5 2.5 1.5-3 1.5 3 2.5-2.5v7q-4 4-8 0z`, ['#ff5d6c', '#ffd23f', '#ff9fc0'][i % 3])) };

  // Machu Picchu
  art.pe = { at: [128, 60], svg: sky('#a9d7ee', '#eef7f4') + path('M0 180V96q30-40 56-20l24 26 40 30v48z', '#6f9c72') + path('M84 180Q110 100 134 34q6-10 14 0 20 52 52 80l40 20v46z', '#4c8a54') + path('M134 34q6-10 14 0 14 36 32 60-16-6-22-20-6 8-12-8z', '#76b06a') + cloud(48, 70, 1.2) + cloud(208, 84, 1.1) + cloud(196, 32, .7) +
    rep(6, i => path(`M${20 + i * 9} ${180 - i * 10}q${90 - i * 8}-14 ${188 - i * 18} 0v-9q-${94 - i * 9}-14-${188 - i * 18} 0z`, i % 2 ? '#8cc46a' : '#74b356') + line(`M${20 + i * 9} ${171 - i * 10}q${90 - i * 8}-14 ${188 - i * 18} 0`, '#b7ab93', 3)) +
    [[72, 122, 20], [98, 114, 22], [128, 116, 20], [150, 122, 18], [112, 132, 24], [84, 138, 18]].map(([x, y, w]) => rect(x, y, w, 13, '#c2b79f') + path(`M${x} ${y}l${w / 2}-9 ${w / 2} 9z`, '#a99d84') + rect(x + w / 2 - 2.5, y + 4, 5, 9, '#5d5442')).join('') +
    `<g transform="translate(200 172)"><path d="M-14 0v-14q0-8 10-8h10l3-14q1-5 6-3l3 3-3 5-2 15q-1 6-5 7V0h-4v-8H-9V0z" fill="#fff3dc"/><path d="M11-38l1-5 3 4z" fill="#fff3dc"/><circle cx="14" cy="-34" r="1" fill="#222"/><path d="M-10-22h12v7h-12z" fill="#e5484d"/></g>` };

  // Easter Island statues
  const moai = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 0-17-34h34L20 0z" fill="#7d7a78"/><path d="M-15-30-17-78q0-8 17-8t17 8l-2 48q-15 8-30 0z" fill="#95918e"/><path d="M4-86q13 1 13 8l-2 48q-5 3-9 4z" fill="#7d7a78"/><path d="M-16-68h32v6h-32z" fill="#6a6766"/><path d="M-4-64h8l4 22q-8 6-16 0z" fill="#aca8a4"/><path d="M-13-61h8v5h-8zM5-61h8v5H5z" fill="#4c4a4a"/><path d="M-7-35h14" stroke="#5b5857" stroke-width="3" stroke-linecap="round"/><path d="M-19-64h4v22h-4zM15-64h4v22h-4z" fill="#8a8683"/></g>`;
  art.cl = { at: [120, 88], svg: sky('#7fc6ee', '#d6effb') + cloud(50, 32) + cloud(196, 44, .9) + rect(0, 100, 240, 40, '#3d93c4') + path('M0 180v-46q120-22 240 0v46z', '#8cbd62') + moai(38, 154, .85) + moai(202, 154, .85) + moai(80, 160, 1) + moai(160, 160, 1) + moai(120, 166, 1.2) + path('M0 180v-12q120 8 240 0v12z', '#74a94e') };

  // Great Wall
  const tower = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17 0v-32h34V0z" fill="#d6bd93"/><path d="M5-32h12V0H5z" fill="#b99b6c"/><path d="M-20-38h40v7h-40z" fill="#c4a878"/>${rep(4, i => rect(-20 + i * 11, -44, 7, 7, '#c4a878'))}<path d="M-11-10v-9q4-6 8 0v9zM4-10v-9q4-6 8 0v9z" fill="#5e4526"/></g>`;
  art.cn = { at: [62, 100], svg: sky('#a6d8f0', '#f1f7e4') + dot(196, 34, 14, '#ffd98a') + cloud(110, 32, .9) + path('M0 180V96q36-40 70-14t60-18 60 0 50 12v104z', '#8fbf7a') + path('M0 180v-52q40-22 80 0t80-20 80 6v66z', '#6da65c') +
    line('M-6 168Q40 150 62 118T128 118 176 82 246 70', '#b99b6c', 20) + line('M-6 164Q40 146 62 114T128 114 176 78 246 66', '#ead6ae', 12) + line('M-6 154Q38 138 56 108T126 106 172 70 246 58', '#c4a878', 4, 'stroke-dasharray="6 6" stroke-linecap="butt"') +
    tower(62, 126, 1.150) + tower(130, 122, .85) + tower(180, 88, .65) + tower(224, 76, .5) + path('M90 180q60-30 150-24v24z', '#4f8c48') + tree(204, 166, 1) + tree(222, 170, 1.3) + tree(186, 170, .9, '#58ad66') };

  // Taj Mahal
  const dome = (x, y, w, h, c = '#fff') => path(`M${x - w / 2} ${y}q-${w * .16}-${h * .5} ${w * .28}-${h * .8}Q${x - 1} ${y - h * .95} ${x} ${y - h * 1.150}q1 ${h * .2} ${w * .22} ${h * .35}q${w * .44} ${h * .3} ${w * .28} ${h * .8}z`, c);
  const minar = (x, y, h) => rect(x - 3.5, y - h, 7, h, '#fbf5ec') + rect(x - 5.5, y - h * .66, 11, 3, '#d9cdbd') + rect(x - 5.5, y - h * .33, 11, 3, '#d9cdbd') + rect(x - 5.5, y - h, 11, 3, '#d9cdbd') + path(`M${x - 4.5} ${y - h}q4.5-12 9 0z`, '#fff');
  art.in = { at: [120, 62], svg: sky('#ffc9b0', '#ffe9d0') + dot(36, 40, 14, '#fff3c0') + rect(0, 132, 240, 48, '#79b562') + minar(40, 132, 84) + minar(200, 132, 84) + minar(64, 130, 70) + minar(176, 130, 70) + rect(30, 128, 180, 8, '#ece0d0') +
    rect(76, 86, 88, 42, '#fffaf2') + dome(120, 74, 40, 40) + rect(104, 72, 32, 8, '#ece0d0') + line('M120 28V20', '#d9a441', 2) + dome(90, 82, 17, 17, '#f7efe4') + dome(150, 82, 17, 17, '#f7efe4') + rect(104, 78, 32, 50, '#f7efe4') +
    path('M108 128v-24q0-12 12-18 12 6 12 18v24z', '#cbb8a4') + path('M113 128v-20q0-7 7-11 7 4 7 11v20z', '#8b7462') + [82, 93, 140, 151].map(x => path(`M${x} 103v-7q3.5-6 7 0v7zM${x} 122v-8q3.5-6 7 0v8z`, '#cbb8a4')).join('') + path('M108 180l5-44h14l5 44z', '#6ec1e4') + line('M120 140v36', '#e3f6fd', 2) + rep(4, i => tree(92 - i * 20, 150 + i * 7, .7 + i * .12, '#3f8f52') + tree(148 + i * 20, 150 + i * 7, .7 + i * .12, '#3f8f52')) };

  // Hagia Sophia
  const minar2 = (x, y, h) => rect(x - 4, y - h, 8, h, '#ead9c4') + rect(x - 6, y - h * .72, 12, 4, '#c9b094') + path(`M${x - 4.5} ${y - h}L${x} ${y - h - 22}l4.5 22z`, '#6f86a0');
  art.tr = { at: [120, 74], svg: sky('#8ecbee', '#fbe6d4') + cloud(38, 34) + cloud(206, 30, .8) + minar2(28, 142, 90) + minar2(212, 142, 90) + minar2(62, 134, 84) + minar2(178, 134, 84) +
    rect(44, 104, 152, 42, '#dc9a82') + path('M66 104q4-26 30-26v26zM174 104q-4-26-30-26v26z', '#93a9bd') + rect(84, 74, 72, 32, '#e6ab93') + path('M80 74q4-36 40-36t40 36z', '#93a9bd') + path('M120 38q36 0 40 36h-16q-4-30-24-36z', '#7990a6') + rect(80, 71, 80, 6, '#f2dccb') + rep(9, i => rect(84 + i * 8.5, 64, 4, 7, '#fff1c4', 2)) + line('M120 38V28', '#d9a441', 2.5) + path('M116 24a5 5 0 1 0 8 0 6 6 0 0 1-8 0z', '#d9a441') +
    path('M96 104v-8q24-26 48 0v8z', '#f2dccb') + rep(5, i => path(`M${100 + i * 8.5} 103v-6q3-4 6 0v6z`, '#8b5f50')) + path('M106 146v-20q14-20 28 0v20z', '#8b5f50') + [54, 72, 90, 142, 160, 178].map(x => path(`M${x} 132v-10q4-7 8 0v10z`, '#8b5f50')).join('') + rect(0, 144, 240, 36, '#8cc46a') + tree(20, 160, 1.2) + tree(220, 160, 1.2) + oval(120, 162, 44, 9, '#d8d3c4') + oval(120, 160, 34, 6, '#6ec1e4') + line('M120 158v-12M114 158q1-9 6-11M126 158q-1-9-6-11', '#e3f6fd', 2) };

  // Burj Khalifa
  art.ae = { at: [120, 84], svg: sky('#7fb9e6', '#ffe6c0') + dot(48, 40, 16, '#fff0b0') + rect(16, 116, 22, 40, '#a9b9cf') + rect(42, 100, 18, 56, '#8fa4c0') + rect(64, 122, 24, 34, '#b7c5d8') + rect(154, 112, 22, 44, '#8fa4c0') + rect(180, 94, 16, 62, '#a9b9cf') + rect(200, 120, 26, 36, '#b7c5d8') +
    path('M119 4h2l1 26h-4z', '#dfe7f0') + rect(116, 28, 8, 128, '#e9f0f7') + rect(110, 54, 7, 102, '#c8d6e6') + rect(123, 46, 7, 110, '#b3c5da') + rect(103, 82, 8, 74, '#dbe5ef') + rect(129, 72, 8, 84, '#9fb4cd') + rect(95, 110, 9, 46, '#c8d6e6') + rect(136, 100, 9, 56, '#b3c5da') +
    rep(13, i => line(`M${i > 7 ? 97 : i > 4 ? 105 : 112} ${40 + i * 9}h${i > 7 ? 46 : i > 4 ? 30 : 16}`, '#7d95b3', 1.2)) + rect(0, 154, 240, 26, '#ecd09a') + oval(120, 166, 70, 9, '#5fb6d8') + line('M96 164v-9M108 164v-13M120 164v-16M132 164v-13M144 164v-9', '#e3f6fd', 2.5) +
    [[20, 172], [220, 172]].map(([x, y]) => line(`M${x} ${y}v-22`, '#8a5f3a', 4) + line(`M${x} ${y - 22}q-10-6-14 4M${x} ${y - 22}q10-6 14 4M${x} ${y - 22}q-5-10-12-8M${x} ${y - 22}q5-10 12-8`, '#3f9a56', 3.5)).join('') };

  // Table Mountain
  art.za = { at: [120, 66], svg: sky('#6fbdee', '#d6effb') + dot(208, 30, 14, '#ffe27a') + path('M-10 140 14 96l16 2 22-38h136l18 34 14-4 34 50z', '#8a8f86') + path('M52 60h136l6 11-10 6-14-5-12 8-16-7-14 7-16-8-14 8-16-7-18 7-20-6z', '#a9aea2') + path('M-10 140q40-30 80-26t60-6 60 6 60 26z', '#6f9f62') +
    line('M70 80v24M92 82v28M116 80v26M140 82v26M164 80v26', '#6d7269', 3) + path('M44 60q20-15 50-10 26-9 54 0 30-6 46 10-18 7-36 2-26 7-54 1-30 6-60-3z', '#fff', 'opacity=".94"') +
    rep(11, i => rect(8 + i * 21, 132 - (i * 7 % 13), 15, 24 + (i * 7 % 13), ['#ffd98a', '#ff9f8a', '#fff', '#9fd0f0', '#ffb7cf'][i % 5]) + rep(2, j => rect(11 + i * 21 + j * 6, 138 - (i * 7 % 13), 3.5, 5, '#54617a'))) + rect(0, 154, 240, 26, '#3d93c4') + path('M100 162h36l-6 9h-24z', '#e5484d') + path('M118 160v-26l18 24z', '#fff') + path('M115 160v-20l-12 18z', '#ffe9a0') };

  // Avenue of the Baobabs
  const baobab = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 0q4-40-1-92h28q-5 52 0 92z" fill="#a8684a"/><path d="M4-92h10q-5 52 0 92H5z" fill="#84492f"/><path d="M-10-90q-10-8-24-8M-6-91q-6-14-18-18M0-91v-20M6-91q6-14 18-18M10-90q10-8 24-8" stroke="#84492f" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#5d9a4c"><ellipse cx="-34" cy="-101" rx="13" ry="6"/><ellipse cx="-22" cy="-112" rx="13" ry="7"/><ellipse cx="0" cy="-116" rx="15" ry="7"/><ellipse cx="22" cy="-112" rx="13" ry="7"/><ellipse cx="34" cy="-101" rx="13" ry="6"/></g></g>`;
  art.mg = { at: [48, 60], svg: sky('#ff9e6b', '#ffd98f') + dot(120, 104, 22, '#fff0b0') + path('M0 180v-52q120-10 240 0v52z', '#c9824f') + path('M84 180q30-26 32-54h8q2 28 32 54z', '#eebf8a') + baobab(94, 132, .5) + baobab(148, 132, .5) + baobab(178, 146, .85) + baobab(52, 156, 1.150) + baobab(216, 168, 1.2) + path('M0 180v-10q40-8 70 0v10zM180 180v-8q30-8 60 0v8z', '#8f9e4c') };

  // Mount Kilimanjaro
  art.tz = { at: [120, 62], svg: sky('#86c6ee', '#ffe8c4') + dot(38, 36, 14, '#ffe27a') + path('M-6 126Q60 104 92 54q28-12 58 2 30 48 96 70z', '#7b7fa6') + path('M78 74 92 54q28-12 58 2l13 19-10-3-9 10-10-10-12 12-12-13-10 11-10-11z', '#fff') + cloud(56, 94, 1.3) + cloud(178, 92, 1.4) + cloud(120, 100, 1) + rect(0, 120, 240, 60, '#dcb85e') + path('M0 134q120-14 240 0v-14H0z', '#a9b35c') +
    `<g><path d="M196 164v-34" stroke="#6b4a2b" stroke-width="5"/><path d="M196 140l-16-14M196 138l18-12" stroke="#6b4a2b" stroke-width="3"/><ellipse cx="196" cy="122" rx="34" ry="8" fill="#5d8f45"/><ellipse cx="190" cy="116" rx="22" ry="6" fill="#78ad58"/></g>` +
    `<g transform="translate(66 168)"><g fill="#f0b04a"><path d="M-14 0v-26q0-8 12-8h8l10-36h7l-9 42q-1 5-4 6V0H6v-16h-15V0z"/><path d="M17-76l14 5-1 6-12 1z"/></g><g fill="#a5632a"><circle cx="-8" cy="-26" r="3"/><circle cx="1" cy="-22" r="3"/><circle cx="6" cy="-30" r="2.5"/><circle cx="-7" cy="-17" r="2.5"/><circle cx="14" cy="-46" r="2.5"/><circle cx="17" cy="-58" r="2.5"/></g><path d="M18-76v-6M22-75v-6" stroke="#a5632a" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="-71" r="1.3" fill="#222"/></g>` };

  // Sydney Opera House
  const sail = (x, y, w, h) => path(`M${x} ${y}Q${x + w * .1} ${y - h * .8} ${x + w} ${y - h}Q${x + w * .82} ${y - h * .4} ${x + w * .9} ${y}z`, '#fff') + path(`M${x + w} ${y - h}Q${x + w * .82} ${y - h * .4} ${x + w * .9} ${y}h${w * .16}Q${x + w * 1.050} ${y - h * .5} ${x + w} ${y - h}z`, '#cfd6e2') + line(`M${x + w * .22} ${y - 2}Q${x + w * .35} ${y - h * .6} ${x + w * .92} ${y - h * .9}M${x + w * .5} ${y - 2}Q${x + w * .55} ${y - h * .45} ${x + w * .86} ${y - h * .7}`, '#dfe4ec', 1.6);
  art.au = { at: [112, 84], svg: sky('#5fb4ea', '#cfeafa') + dot(36, 34, 14, '#ffe27a') + cloud(196, 30) + line('M-10 124Q60 62 130 124', '#66758c', 5) + line('M-10 112Q60 40 130 112', '#66758c', 3) + rep(8, i => line(`M${8 + i * 14} 126V${[98, 86, 80, 77, 77, 80, 86, 98][i]}`, '#66758c', 1.8)) + rect(-2, 122, 134, 4, '#66758c') +
    sail(48, 136, 44, 50) + sail(76, 136, 54, 74) + sail(112, 136, 48, 58) + sail(150, 136, 34, 38) + sail(180, 136, 24, 24) + path('M36 136h178l-6 14H44z', '#d9b48c') + rect(40, 147, 170, 5, '#b98f66') + rect(0, 150, 240, 30, '#2f86bd') + line('M14 162h44M92 168h54M176 161h48', '#9bd6f2', 2.5) + path('M18 156h30l-5 8H23z', '#ffd23f') + path('M33 154v-20l13 18z', '#fff') };

  return art;
})();
