/* ============================================================
   Valence-Arousal mood model + color field generation
   x: -1 (negative valence) → +1 (positive valence)
   y: -1 (low arousal) → +1 (high arousal)
   ============================================================ */

window.MoodLib = (() => {

  // Quadrant base hues (HSL)
  // TR: positive + energetic → warm amber/coral (joy)
  // BR: positive + calm → mint/teal (serenity)
  // TL: negative + energetic → rose/red (tension)
  // BL: negative + calm → indigo/blue (melancholy)
  const QUAD = {
    TR: { h: 38,  s: 78, l: 64 },  // joy
    BR: { h: 165, s: 52, l: 60 },  // calm
    TL: { h: 350, s: 70, l: 62 },  // tense
    BL: { h: 235, s: 58, l: 52 },  // low
  };

  const LABELS = [
    // [vMin, vMax, aMin, aMax, label]
    [ 0.55,  1.0,  0.55,  1.0, 'Elated'    ],
    [ 0.15, 0.55,  0.55,  1.0, 'Excited'   ],
    [-0.15, 0.15,  0.55,  1.0, 'Alert'     ],
    [-0.55,-0.15,  0.55,  1.0, 'Anxious'   ],
    [-1.0, -0.55,  0.55,  1.0, 'Stressed'  ],

    [ 0.55,  1.0,  0.15,  0.55, 'Happy'    ],
    [ 0.15, 0.55,  0.15,  0.55, 'Pleased'  ],
    [-0.15, 0.15,  0.15,  0.55, 'Engaged'  ],
    [-0.55,-0.15,  0.15,  0.55, 'Tense'    ],
    [-1.0, -0.55,  0.15,  0.55, 'Angry'    ],

    [ 0.55,  1.0, -0.15,  0.15, 'Content'  ],
    [ 0.15, 0.55, -0.15,  0.15, 'Neutral+' ],
    [-0.15, 0.15, -0.15,  0.15, 'Neutral'  ],
    [-0.55,-0.15, -0.15,  0.15, 'Uneasy'   ],
    [-1.0, -0.55, -0.15,  0.15, 'Upset'    ],

    [ 0.55,  1.0, -0.55, -0.15, 'Calm'     ],
    [ 0.15, 0.55, -0.55, -0.15, 'Relaxed'  ],
    [-0.15, 0.15, -0.55, -0.15, 'Quiet'    ],
    [-0.55,-0.15, -0.55, -0.15, 'Tired'    ],
    [-1.0, -0.55, -0.55, -0.15, 'Sad'      ],

    [ 0.55,  1.0, -1.0,  -0.55, 'Serene'   ],
    [ 0.15, 0.55, -1.0,  -0.55, 'Peaceful' ],
    [-0.15, 0.15, -1.0,  -0.55, 'Still'    ],
    [-0.55,-0.15, -1.0,  -0.55, 'Drained'  ],
    [-1.0, -0.55, -1.0,  -0.55, 'Depleted' ],
  ];

  function label(x, y) {
    for (const [v1,v2,a1,a2,l] of LABELS) {
      if (x >= v1 && x <= v2 && y >= a1 && y <= a2) return l;
    }
    return '—';
  }

  // shortest-path hue interpolation
  function lerpHue(a, b, t) {
    const d = ((b - a + 540) % 360) - 180;
    return (a + d * t + 360) % 360;
  }
  function lerp(a, b, t) { return a + (b - a) * t; }

  // Bilinear interpolation across the four quadrant hubs
  // Returns { h, s, l } at point (x, y) in [-1, 1]
  function colorAt(x, y) {
    // map to [0,1] for x and y
    const u = (x + 1) / 2; // 0 = left (negative), 1 = right (positive)
    const v = (y + 1) / 2; // 0 = bottom (calm), 1 = top (energetic)

    // Top row: lerp TL → TR by u
    const topH = lerpHue(QUAD.TL.h, QUAD.TR.h, u);
    const topS = lerp(QUAD.TL.s, QUAD.TR.s, u);
    const topL = lerp(QUAD.TL.l, QUAD.TR.l, u);

    // Bottom row: lerp BL → BR by u
    const botH = lerpHue(QUAD.BL.h, QUAD.BR.h, u);
    const botS = lerp(QUAD.BL.s, QUAD.BR.s, u);
    const botL = lerp(QUAD.BL.l, QUAD.BR.l, u);

    // Then lerp bottom → top by v
    const h = lerpHue(botH, topH, v);
    const s = lerp(botS, topS, v);
    const l = lerp(botL, topL, v);
    return { h, s, l };
  }

  function colorAtCss(x, y, alpha = 1) {
    const c = colorAt(x, y);
    return `hsla(${c.h.toFixed(1)}, ${c.s.toFixed(1)}%, ${c.l.toFixed(1)}%, ${alpha})`;
  }

  // Generate a multi-stop CSS gradient string for the mood field.
  // Three stacked radial gradients keyed to the marker position give
  // a smooth, banding-free continuous color field.
  function fieldGradient(x, y) {
    const u = (x + 1) / 2;
    const v = (y + 1) / 2;
    const px = (u * 100).toFixed(1);
    const py = ((1 - v) * 100).toFixed(1);
    const c = colorAt(x, y);
    const c2 = colorAt(-x * 0.6, -y * 0.6);
    return `
      radial-gradient(circle at ${px}% ${py}%,
        hsla(${c.h.toFixed(1)}, ${c.s}%, ${(c.l + 12).toFixed(1)}%, 0.95) 0%,
        hsla(${c.h.toFixed(1)}, ${c.s}%, ${c.l.toFixed(1)}%, 0.6) 40%,
        hsla(${c2.h.toFixed(1)}, ${c2.s}%, ${(c2.l - 8).toFixed(1)}%, 0.4) 100%)
    `;
  }

  // Ambient (background-of-app) gradient — softer and larger
  function ambientGradient(x, y) {
    const c = colorAt(x, y);
    const c2 = colorAt(x * -0.8, y * 0.4);
    const c3 = colorAt(x * 0.3, y * -0.6);
    return `
      radial-gradient(60% 80% at 25% 30%, hsla(${c.h.toFixed(1)}, ${c.s}%, ${c.l}%, 0.42), transparent 70%),
      radial-gradient(70% 70% at 80% 20%, hsla(${c2.h.toFixed(1)}, ${c2.s}%, ${c2.l}%, 0.35), transparent 70%),
      radial-gradient(80% 60% at 60% 90%, hsla(${c3.h.toFixed(1)}, ${c3.s}%, ${c3.l}%, 0.38), transparent 70%),
      linear-gradient(180deg, #0e0d12, #16151c)
    `;
  }

  return { colorAt, colorAtCss, fieldGradient, ambientGradient, label };
})();
