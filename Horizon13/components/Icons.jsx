/* Icon set — minimal, single-stroke, 16px viewbox */
window.Icons = (() => {
  const I = (d, extra) => ({ width = 16, height = 16, ...rest } = {}) => (
    <svg width={width} height={height} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" {...rest}>
      {extra}
      {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
    </svg>
  );
  return {
    Settings: I(['M8 1.5v2', 'M8 12.5v2', 'M14.5 8h-2', 'M3.5 8h-2', 'M12.6 3.4l-1.4 1.4', 'M4.8 11.2l-1.4 1.4', 'M12.6 12.6l-1.4-1.4', 'M4.8 4.8L3.4 3.4'], <circle cx="8" cy="8" r="2.6" />),
    Journal: I(['M3.5 2.5h7a2 2 0 0 1 2 2v9l-2-1.4-2 1.4-2-1.4-2 1.4V4.5a2 2 0 0 1 -1 -2z', 'M5.5 6h5', 'M5.5 8.5h3']),
    Print: I(['M4 6V2.5h8V6', 'M4 12H2.5V6.5h11V12H12', 'M4 9.5h8v4H4z']),
    Sound: I(['M2 6.5v3h2l3 2.5v-8L4 6.5H2z', 'M10 5.5a3 3 0 0 1 0 5', 'M12 3.5a6 6 0 0 1 0 9']),
    Mute: I(['M2 6.5v3h2l3 2.5v-8L4 6.5H2z', 'M10.5 6l3 4', 'M13.5 6l-3 4']),
    Close: I(['M3.5 3.5l9 9', 'M12.5 3.5l-9 9']),
    Plus: I(['M8 3.5v9', 'M3.5 8h9']),
    Minus: I('M3.5 8h9'),
    Arrow: I(['M3 8h10', 'M9 4l4 4-4 4']),
    Pause: I(['M5 3.5v9', 'M11 3.5v9']),
    Play: I(['M5 3l8 5-8 5z']),
    Reduce: I(['M2.5 8h11', 'M5 5l-2.5 3L5 11', 'M11 5l2.5 3L11 11']),
  };
})();
