const STARS = Array.from({ length: 60 }, (_, i) => ({
  left: (i * 37.7) % 100,
  top: (i * 23.3) % 58,
  size: i % 7 === 0 ? 3 : i % 3 === 0 ? 2 : 1.5,
  delay: (i % 9) * 0.5,
}));

const LANTERNS = [
  { left: 6, size: 22, duration: 26, delay: -4 },
  { left: 17, size: 14, duration: 34, delay: -20 },
  { left: 31, size: 11, duration: 40, delay: -11 },
  { left: 46, size: 13, duration: 37, delay: -30 },
  { left: 63, size: 12, duration: 42, delay: -17 },
  { left: 78, size: 16, duration: 32, delay: -8 },
  { left: 92, size: 24, duration: 25, delay: -15 },
];

const FORT_WINDOWS = [
  [905, 150], [945, 128], [985, 150], [1040, 100], [1062, 100], [1040, 135], [1110, 150],
  [1150, 118], [1172, 118], [1150, 150], [1215, 95], [1238, 95], [1215, 132], [1290, 150], [1325, 150],
];

/** Decorative desert night behind every screen. Animations live in app/globals.css. */
export function StoryScene({ garland }: { garland: boolean }) {
  return (
    <div className="scene" aria-hidden="true">
      {STARS.map((star, i) => (
        <i
          key={i}
          className="scene-star"
          style={{ left: `${star.left}%`, top: `${star.top}%`, width: star.size, height: star.size, animationDelay: `${star.delay}s` }}
        />
      ))}
      <i className="scene-shooting-star" />
      <i className="scene-shooting-star scene-shooting-star-2" />
      <div className="scene-moon" />

      {LANTERNS.map((lantern) => (
        <i
          key={lantern.left}
          className="scene-lantern"
          style={{ left: `${lantern.left}%`, width: lantern.size, height: lantern.size * 1.3, animationDuration: `${lantern.duration}s`, animationDelay: `${lantern.delay}s` }}
        />
      ))}

      {/* Far hills and the fort. */}
      <svg className="scene-land" viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice">
        <path d="M0 250Q200 170 420 225T820 205T1200 190T1600 230V400H0Z" fill="#33285f" />
        {/* Left of centre, clear of Nani's window. Hidden on phones, where it sits behind text. */}
        <g className="hidden lg:block" transform="translate(118 100) scale(.58)">
        <path d="M840 230L880 190V135H890V125H905V135H925V108H935V98H955V108H965V135H1020V80H1030Q1050 45 1070 80H1080V135H1130V98H1140V88H1185V98H1195V76H1205Q1227 38 1249 76H1259V135H1275V125H1290V135H1310V125H1325V135H1345V190L1400 235Z" fill="#221b4a" />
        {FORT_WINDOWS.map(([x, y], i) => (
          <path key={i} className="scene-window" style={{ animationDelay: `${(i % 5) * 0.9}s` }} d={`M${x} ${y + 12}V${y + 4}Q${x + 4} ${y - 2} ${x + 8} ${y + 4}V${y + 12}Z`} fill="#ffc65c" />
        ))}
        </g>
        <path d="M0 285Q260 215 560 270T1080 245T1600 275V400H0Z" fill="#5b2f63" />
      </svg>

      {/* The caravan walks between the two dunes. */}
      <div className="scene-caravan">
        {['🐪', '🐪', '🐪', '🐪'].map((camel, i) => (
          <span key={i} style={{ animationDelay: `${i * -0.35}s` }}>{camel}</span>
        ))}
      </div>

      <svg className="scene-land" viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="scene-dune" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a3d5c" />
            <stop offset="1" stopColor="#2a1640" />
          </linearGradient>
        </defs>
        <path d="M0 330Q330 265 700 318T1290 300T1600 322V400H0Z" fill="url(#scene-dune)" />
      </svg>

      {garland && (
        <svg className="scene-garland" height="96" width="100%">
          <defs>
            <pattern id="scene-toran" width="120" height="96" patternUnits="userSpaceOnUse">
              <path d="M0 8Q60 62 120 8" fill="none" stroke="#2f7d4f" strokeWidth="3" />
              {[[0, 8], [14, 19], [29, 28], [45, 34], [60, 36], [75, 34], [91, 28], [106, 19], [120, 8]].map(([x, y], i) => (
                <g key={x}>
                  <circle cx={x} cy={y} r="9" fill={i % 2 ? '#ffb52e' : '#f4731c'} />
                  <circle cx={x} cy={y} r="4.5" fill={i % 2 ? '#f4931c' : '#d9480f'} />
                </g>
              ))}
              <path d="M60 44Q48 62 60 84Q72 62 60 44Z" fill="#2f7d4f" />
              <path d="M60 48V78" stroke="#8fd19e" strokeWidth="1.5" />
            </pattern>
          </defs>
          <rect width="100%" height="90" fill="url(#scene-toran)" />
        </svg>
      )}
    </div>
  );
}
