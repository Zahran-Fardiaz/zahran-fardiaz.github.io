import { motion } from 'framer-motion';

/**
 * Reusable MAX3232EIDR RS-232 Schematic Visual
 * mode: 'all' | 'signal' | 'power'
 */
export function Max3232SchematicVisual({
  shouldReduceMotion = false,
  mode = 'all',
  className = 'folding-plate-svg',
}) {
  const gndPoints = [
    [45, 88],
    [22, 146],
    [78, 182],
    [220, 178],
    [278, 178],
    [276, 64],
  ];
  const ncPoints = [
    [102, 101],
    [215, 88],
    [215, 101],
  ];
  const leftPins = [
    { y: 56, name: 'DIN1', num: '11', dir: 'in', group: 'signal', accent: true },
    { y: 70, name: 'ROUT1', num: '12', dir: 'out', group: 'signal', accent: false },
    { y: 88, name: 'DIN2', num: '10', dir: 'in', group: 'other', accent: false },
    { y: 101, name: 'ROUT2', num: '9', dir: 'out', group: 'other', accent: false },
    { y: 119, name: 'C1+', num: '1', group: 'power' },
    { y: 133, name: 'C1-', num: '3', group: 'power' },
    { y: 148, name: 'V+', num: '2', group: 'power' },
    { y: 163, name: 'VCC', num: '16', group: 'power', accent: true },
  ];
  const rightPins = [
    { y: 56, name: 'DOUT1', num: '14', dir: 'out', group: 'signal', accent: true },
    { y: 70, name: 'RIN1', num: '13', dir: 'in', group: 'signal', accent: false },
    { y: 88, name: 'DOUT2', num: '7', dir: 'out', group: 'other', accent: false },
    { y: 101, name: 'RIN2', num: '8', dir: 'in', group: 'other', accent: false },
    { y: 119, name: 'C2+', num: '4', group: 'power' },
    { y: 133, name: 'C2-', num: '5', group: 'power' },
    { y: 148, name: 'V-', num: '6', group: 'power' },
    { y: 163, name: 'GND', num: '15', group: 'power' },
  ];
  const j4Terminals = [
    { cx: 241, pin: '1', accent: true },
    { cx: 253, pin: '2', accent: false },
    { cx: 265, pin: '3', accent: false },
  ];

  const sigOpacity = mode === 'power' ? 0.25 : 1;
  const pwrOpacity = mode === 'signal' ? 0.28 : 1;
  const pwrStroke = mode === 'power' ? '#E26D5A' : 'rgba(245,244,240,0.44)';

  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect width="320" height="200" fill="#0d0e11" />
      <rect
        x="10"
        y="8"
        width="300"
        height="184"
        rx="8"
        fill="#121418"
        stroke="rgba(245,244,240,0.16)"
        strokeWidth="1.2"
      />

      <g stroke="rgba(245,244,240,0.032)" strokeWidth="0.8">
        <path d="M10 56H310M10 101H310M10 148H310" strokeDasharray="2 6" />
        <path d="M83 8V192M158 8V192M245 8V192" strokeDasharray="2 6" />
      </g>

      {/* Signal nets */}
      <g
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        style={{ opacity: sigOpacity, transition: 'opacity 0.35s ease' }}
      >
        <path d="M95 56H116" stroke="rgba(226,109,90,0.72)" strokeWidth="1.35" />
        <path d="M200 56H241V38" stroke="rgba(226,109,90,0.72)" strokeWidth="1.35" />
        <path d="M253 38V70H200" stroke="rgba(245,244,240,0.52)" strokeWidth="1.25" />
        <path d="M116 70H95" stroke="rgba(245,244,240,0.52)" strokeWidth="1.25" />
        <path d="M116 88H98V81H45V88" stroke="rgba(245,244,240,0.38)" strokeWidth="1.15" />
        <path d="M116 101H102M200 88H215M200 101H215" stroke="rgba(245,244,240,0.34)" strokeWidth="1.1" />
        <path d="M265 38V53H276V64" stroke="rgba(245,244,240,0.38)" strokeWidth="1.15" />
      </g>

      {/* Power & charge-pump nets */}
      <g
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        style={{ opacity: pwrOpacity, transition: 'opacity 0.35s ease' }}
      >
        <path d="M116 163H98V168H56V162" stroke="#E26D5A" strokeWidth="1.25" />
        <path d="M50 162H62" stroke="#E26D5A" strokeWidth="1.4" />
        <path d="M78 168V173M78 178V182" stroke={pwrStroke} strokeWidth="1.15" />
        <path d="M116 119H86M80 119H64V133H116" stroke={pwrStroke} strokeWidth="1.2" />
        <path d="M116 148H38V136M38 130V117H22V146" stroke={pwrStroke} strokeWidth="1.2" />
        <path d="M200 119H242M248 119H278V133H200" stroke={pwrStroke} strokeWidth="1.2" />
        <path d="M200 148H242M248 148H278V178" stroke={pwrStroke} strokeWidth="1.2" />
        <path d="M200 163H220V178" stroke="rgba(245,244,240,0.38)" strokeWidth="1.15" />
      </g>

      {/* Animated RS-232 TX & RX signal pulses */}
      {!shouldReduceMotion && mode !== 'power' && (
        <g strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M95 56H116" stroke="#E26D5A" strokeWidth="1.8" className="schem-tx-pulse" />
          <path d="M200 56H241V38" stroke="#E26D5A" strokeWidth="1.8" className="schem-tx-pulse" />
          <path d="M253 38V70H200" stroke="#f5f4f0" strokeWidth="1.5" className="schem-rx-pulse" />
          <path d="M116 70H95" stroke="#f5f4f0" strokeWidth="1.5" className="schem-rx-pulse" />
        </g>
      )}

      {/* Animated charge-pump pulses in power inspection mode */}
      {!shouldReduceMotion && mode === 'power' && (
        <g strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M116 119H86M80 119H64V133H116" stroke="#E26D5A" strokeWidth="1.65" className="schem-tx-pulse" />
          <path d="M200 119H242M248 119H278V133H200" stroke="#E26D5A" strokeWidth="1.65" className="schem-tx-pulse" />
          <path d="M116 148H38V136" stroke="#f5f4f0" strokeWidth="1.4" className="schem-rx-pulse" />
          <path d="M200 148H242" stroke="#f5f4f0" strokeWidth="1.4" className="schem-rx-pulse" />
        </g>
      )}

      <circle cx="78" cy="168" r="1.9" fill="#E26D5A" style={{ opacity: pwrOpacity }} />

      {/* Capacitors */}
      <g
        stroke={mode === 'power' ? '#f5f4f0' : 'rgba(245,244,240,0.82)'}
        strokeWidth="1.45"
        strokeLinecap="round"
        style={{ opacity: pwrOpacity, transition: 'opacity 0.35s ease' }}
      >
        <line x1="80" y1="112" x2="80" y2="126" />
        <line x1="86" y1="112" x2="86" y2="126" />
        <line x1="32" y1="130" x2="44" y2="130" />
        <line x1="32" y1="136" x2="44" y2="136" />
        <line x1="72" y1="173" x2="84" y2="173" />
        <line x1="72" y1="178" x2="84" y2="178" />
        <line x1="242" y1="112" x2="242" y2="126" />
        <line x1="248" y1="112" x2="248" y2="126" />
        <line x1="242" y1="141" x2="242" y2="155" />
        <line x1="248" y1="141" x2="248" y2="155" />
      </g>

      {/* GND symbols */}
      {gndPoints.map(([gx, gy]) => (
        <g
          key={`gnd-${gx}-${gy}`}
          stroke="rgba(245,244,240,0.46)"
          strokeWidth="1.15"
          strokeLinecap="round"
        >
          <line x1={gx - 5.5} y1={gy} x2={gx + 5.5} y2={gy} />
          <line x1={gx - 3.4} y1={gy + 2.5} x2={gx + 3.4} y2={gy + 2.5} />
          <line x1={gx - 1.4} y1={gy + 5} x2={gx + 1.4} y2={gy + 5} />
        </g>
      ))}

      {/* No-connect X marks */}
      {ncPoints.map(([nx, ny]) => (
        <g
          key={`nc-${nx}-${ny}`}
          stroke="rgba(226,109,90,0.68)"
          strokeWidth="1.1"
          strokeLinecap="round"
          style={{ opacity: sigOpacity }}
        >
          <line x1={nx - 2.6} y1={ny - 2.6} x2={nx + 2.6} y2={ny + 2.6} />
          <line x1={nx + 2.6} y1={ny - 2.6} x2={nx - 2.6} y2={ny + 2.6} />
        </g>
      ))}

      {/* RS232_TX & RS232_RX port chevron flags */}
      <g style={{ opacity: sigOpacity, transition: 'opacity 0.35s ease' }}>
        <path
          d="M39 50.5H90L95 56L90 61.5H39L34 56Z"
          fill="#1b1d22"
          stroke="#E26D5A"
          strokeWidth="1.05"
        />
        <path
          d="M39 64.5H90L95 70L90 75.5H39L34 70Z"
          fill="#1b1d22"
          stroke="rgba(245,244,240,0.44)"
          strokeWidth="1.05"
        />
      </g>

      {/* J4 terminal block */}
      <g style={{ opacity: sigOpacity, transition: 'opacity 0.35s ease' }}>
        <rect
          x="231"
          y="19"
          width="44"
          height="19"
          rx="2.5"
          fill="#1b1d22"
          stroke="rgba(245,244,240,0.48)"
          strokeWidth="1.15"
        />
        {j4Terminals.map(({ cx, pin, accent }) => (
          <g key={`j4-${pin}`}>
            <circle
              cx={cx}
              cy="28.5"
              r="3.4"
              fill="#121418"
              stroke={accent ? '#E26D5A' : 'rgba(245,244,240,0.58)'}
              strokeWidth="1.1"
            />
            <line
              x1={cx - 2}
              y1="26.5"
              x2={cx + 2}
              y2="30.5"
              stroke={accent ? '#E26D5A' : 'rgba(245,244,240,0.48)'}
              strokeWidth="0.9"
            />
          </g>
        ))}
      </g>

      {/* U11 MAX3232EIDR package */}
      <rect
        x="116"
        y="42"
        width="84"
        height="130"
        rx="3"
        fill="#1b1d22"
        stroke="rgba(245,244,240,0.46)"
        strokeWidth="1.2"
      />
      <circle cx="123" cy="48" r="1.7" fill="#E26D5A" />

      {leftPins.map((p) =>
        p.dir ? (
          <polygon
            key={`ldir-${p.num}`}
            points={
              p.dir === 'in'
                ? `112,${p.y - 2} 116,${p.y} 112,${p.y + 2}`
                : `116,${p.y - 2} 112,${p.y} 116,${p.y + 2}`
            }
            fill={p.accent ? '#E26D5A' : 'rgba(245,244,240,0.55)'}
          />
        ) : null
      )}
      {rightPins.map((p) =>
        p.dir ? (
          <polygon
            key={`rdir-${p.num}`}
            points={
              p.dir === 'out'
                ? `200,${p.y - 2} 204,${p.y} 200,${p.y + 2}`
                : `204,${p.y - 2} 200,${p.y} 204,${p.y + 2}`
            }
            fill={p.accent ? '#E26D5A' : 'rgba(245,244,240,0.55)'}
          />
        ) : null
      )}

      {/* Monospace labels */}
      <g fontFamily="JetBrains Mono, monospace">
        <text
          x="64.5"
          y="58.1"
          textAnchor="middle"
          fontSize="6"
          fill="#E26D5A"
          fontWeight="600"
          style={{ opacity: sigOpacity }}
        >
          RS232_TX
        </text>
        <text
          x="64.5"
          y="72.1"
          textAnchor="middle"
          fontSize="6"
          fill="rgba(245,244,240,0.88)"
          fontWeight="600"
          style={{ opacity: sigOpacity }}
        >
          RS232_RX
        </text>
        <text
          x="56"
          y="158.5"
          textAnchor="middle"
          fontSize="5.8"
          fill="#E26D5A"
          fontWeight="600"
          style={{ opacity: pwrOpacity }}
        >
          +3V3
        </text>

        <text x="116" y="37" fontSize="7.4" fill="rgba(245,244,240,0.82)" fontWeight="600">
          U11
        </text>
        <text x="158" y="183" textAnchor="middle" fontSize="7" fill="rgba(245,244,240,0.68)" fontWeight="500">
          MAX3232EIDR
        </text>
        <text
          x="231"
          y="15.5"
          fontSize="7.4"
          fill="rgba(245,244,240,0.82)"
          fontWeight="600"
          style={{ opacity: sigOpacity }}
        >
          J4
        </text>

        <g fill="rgba(245,244,240,0.62)" fontSize="6.2" style={{ opacity: pwrOpacity }}>
          <text x="83" y="108.5" textAnchor="middle">C71</text>
          <text x="47" y="135.2">C76</text>
          <text x="87" y="177.5">C79</text>
          <text x="245" y="108.5" textAnchor="middle">C72</text>
          <text x="245" y="164" textAnchor="middle">C77</text>
        </g>

        {leftPins.map((p) => (
          <text
            key={`lp-${p.num}`}
            x="121"
            y={p.y + 2.1}
            fontSize="6"
            fill={
              (mode === 'power' && p.group === 'power') || (mode !== 'power' && p.accent)
                ? '#E26D5A'
                : 'rgba(245,244,240,0.72)'
            }
          >
            {p.name}
          </text>
        ))}
        {rightPins.map((p) => (
          <text
            key={`rp-${p.num}`}
            x="195"
            y={p.y + 2.1}
            textAnchor="end"
            fontSize="6"
            fill={
              (mode === 'power' && p.group === 'power') || (mode !== 'power' && p.accent)
                ? '#E26D5A'
                : 'rgba(245,244,240,0.72)'
            }
          >
            {p.name}
          </text>
        ))}
      </g>
    </svg>
  );
}

/**
 * RuralLink RF Uplink Coverage & Outage Curve Visual
 * mode: '900' | '1800'
 */
export function RuralLinkVisual({
  shouldReduceMotion = false,
  mode = '900',
  className = 'folding-plate-svg',
}) {
  const is900 = mode !== '1800';
  const baselinePath = is900
    ? 'M184 146 C 210 144, 232 128, 256 106 C 272 92, 286 84, 298 78'
    : 'M184 146 C 204 138, 224 114, 252 84 C 268 68, 284 58, 298 52';
  const adaptivePath = is900
    ? 'M184 148 C 214 148, 240 146, 264 142 C 278 139, 288 136, 298 133'
    : 'M184 148 C 210 147, 236 142, 262 132 C 276 127, 288 122, 298 118';

  const constellation = [
    [-12, -12], [-4, -12], [4, -12], [12, -12],
    [-12, -4],  [-4, -4],  [4, -4],  [12, -4],
    [-12, 4],   [-4, 4],   [4, 4],   [12, 4],
    [-12, 12],  [-4, 12],  [4, 12],  [12, 12],
  ];

  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect width="320" height="200" fill="#0d0e11" />
      <rect
        x="10"
        y="8"
        width="300"
        height="184"
        rx="8"
        fill="#121418"
        stroke="rgba(245,244,240,0.16)"
        strokeWidth="1.2"
      />

      {/* Left panel: 2D BTS Radial Coverage Map */}
      <rect
        x="20"
        y="22"
        width="144"
        height="156"
        rx="5"
        fill="#0f1014"
        stroke="rgba(245,244,240,0.1)"
        strokeWidth="1"
      />
      <g stroke="rgba(245,244,240,0.06)" strokeWidth="0.8">
        <line x1="92" y1="22" x2="92" y2="178" strokeDasharray="2 4" />
        <line x1="20" y1="100" x2="164" y2="100" strokeDasharray="2 4" />
      </g>

      {/* Concentric RF coverage rings */}
      <circle cx="92" cy="100" r={is900 ? 58 : 48} stroke="rgba(226,109,90,0.22)" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="92" cy="100" r={is900 ? 40 : 32} stroke="rgba(226,109,90,0.4)" strokeWidth="1.1" fill="rgba(226,109,90,0.05)" />
      <circle cx="92" cy="100" r={is900 ? 22 : 18} stroke="#E26D5A" strokeWidth="1.2" fill="rgba(226,109,90,0.11)" />

      {/* Expanding RF beacon wave */}
      {!shouldReduceMotion && (
        <motion.circle
          cx="92"
          cy="100"
          r="14"
          stroke="#E26D5A"
          strokeWidth="1.2"
          fill="none"
          animate={{ r: [12, is900 ? 60 : 50], opacity: [0.65, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
        />
      )}

      {/* BTS Tower marker */}
      <circle cx="92" cy="100" r="3.2" fill="#E26D5A" />
      <path d="M88 109L92 100L96 109" stroke="#f5f4f0" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />

      {/* Rural UE nodes with uplink vectors */}
      {[
        [52, 68],
        [134, 78],
        [124, 138],
        [58, 134],
      ].map(([ux, uy], i) => (
        <g key={`ue-${i}`}>
          <line
            x1={ux}
            y1={uy}
            x2="92"
            y2="100"
            stroke="rgba(245,244,240,0.28)"
            strokeWidth="0.9"
            className={!shouldReduceMotion ? 'schem-rx-pulse' : undefined}
          />
          <circle cx={ux} cy={uy} r="2.2" fill="#f5f4f0" />
        </g>
      ))}

      {/* Right top: Outage Probability vs Distance Plot */}
      <rect
        x="174"
        y="22"
        width="128"
        height="136"
        rx="5"
        fill="#0f1014"
        stroke="rgba(245,244,240,0.1)"
        strokeWidth="1"
      />
      <g stroke="rgba(245,244,240,0.06)" strokeWidth="0.8">
        <line x1="184" y1="62" x2="296" y2="62" />
        <line x1="184" y1="92" x2="296" y2="92" />
        <line x1="184" y1="122" x2="296" y2="122" />
        <line x1="184" y1="148" x2="296" y2="148" stroke="rgba(245,244,240,0.22)" />
      </g>

      {/* Baseline fixed-MCS outage curve (dashed muted) */}
      <path
        d={baselinePath}
        stroke="rgba(245,244,240,0.42)"
        strokeWidth="1.25"
        strokeDasharray="3 3"
        fill="none"
      />
      {/* Adaptive RB + MCS outage curve (solid terracotta) */}
      <path d={adaptivePath} stroke="#E26D5A" strokeWidth="1.9" fill="none" strokeLinecap="round" />
      <circle cx="298" cy={is900 ? 133 : 118} r="2.6" fill="#E26D5A" />

      {/* Mini I/Q Constellation inset */}
      <g transform="translate(212, 68)">
        <rect x="-19" y="-19" width="38" height="38" rx="3" fill="#14161b" stroke="rgba(245,244,240,0.12)" strokeWidth="0.8" />
        <line x1="-16" y1="0" x2="16" y2="0" stroke="rgba(245,244,240,0.12)" strokeWidth="0.6" />
        <line x1="0" y1="-16" x2="0" y2="16" stroke="rgba(245,244,240,0.12)" strokeWidth="0.6" />
        {constellation.map(([cx, cy], idx) => (
          <circle
            key={`iq-${idx}`}
            cx={cx}
            cy={cy}
            r="1.15"
            fill={idx % 5 === 0 ? '#E26D5A' : 'rgba(245,244,240,0.72)'}
          />
        ))}
      </g>

      {/* Labels */}
      <g fontFamily="JetBrains Mono, monospace">
        <text x="27" y="34" fontSize="6.4" fill="#E26D5A" fontWeight="600">
          {is900 ? '900 MHz NLOS' : '1800 MHz NLOS'}
        </text>
        <text x="27" y="170" fontSize="5.8" fill="rgba(245,244,240,0.52)">
          R = 2.0 km · RAYLEIGH
        </text>
        <text x="182" y="34" fontSize="6.2" fill="rgba(245,244,240,0.76)" fontWeight="600">
          OUTAGE PROBABILITY
        </text>
        <text x="294" y={is900 ? 74 : 48} textAnchor="end" fontSize="5.8" fill="rgba(245,244,240,0.52)">
          {is900 ? '38.9%' : '57.8%'}
        </text>
        <text x="294" y={is900 ? 127 : 112} textAnchor="end" fontSize="6.4" fill="#E26D5A" fontWeight="600">
          {is900 ? '5.7%' : '12.0%'}
        </text>
        <text x="174" y="176" fontSize="5.8" fill="rgba(245,244,240,0.48)">
          ADAPTIVE RB · 5 STRATEGIES
        </text>
      </g>
    </svg>
  );
}

/**
 * VEX U Fusion 360 Chassis CAD + Closed-Loop PID Step Response Visual
 * mode: 'cad' | 'pid'
 */
export function VexURoboticsVisual({
  shouldReduceMotion = false,
  mode = 'cad',
  className = 'folding-plate-svg',
}) {
  const focusPid = mode === 'pid';

  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect width="320" height="200" fill="#0d0e11" />
      <rect
        x="10"
        y="8"
        width="300"
        height="184"
        rx="8"
        fill="#121418"
        stroke="rgba(245,244,240,0.16)"
        strokeWidth="1.2"
      />

      {/* Left: Top-Down Fusion 360 Drivetrain & Intake Blueprint */}
      <g style={{ opacity: focusPid ? 0.35 : 1, transition: 'opacity 0.35s ease' }}>
        <rect
          x="20"
          y="22"
          width="136"
          height="156"
          rx="5"
          fill="#0f1014"
          stroke="rgba(245,244,240,0.1)"
          strokeWidth="1"
        />
        {/* Dimension crosshair */}
        <line x1="88" y1="30" x2="88" y2="170" stroke="rgba(245,244,240,0.08)" strokeDasharray="2 4" />
        <line x1="28" y1="100" x2="148" y2="100" stroke="rgba(245,244,240,0.08)" strokeDasharray="2 4" />

        {/* C-Channel chassis rails */}
        <rect x="44" y="54" width="88" height="92" rx="4" fill="#181a20" stroke="rgba(245,244,240,0.46)" strokeWidth="1.2" />
        <rect x="54" y="64" width="68" height="72" rx="2" fill="#121418" stroke="rgba(245,244,240,0.22)" strokeWidth="1" />

        {/* 4 Omni / Traction drive wheels */}
        {[
          [37, 62],
          [37, 114],
          [132, 62],
          [132, 114],
        ].map(([wx, wy], i) => (
          <rect
            key={`wheel-${i}`}
            x={wx}
            y={wy}
            width="7"
            height="24"
            rx="2"
            fill="#23252d"
            stroke="#E26D5A"
            strokeWidth="1"
          />
        ))}

        {/* Front active intake assembly */}
        <rect x="58" y="42" width="60" height="10" rx="2" fill="rgba(226,109,90,0.18)" stroke="#E26D5A" strokeWidth="1.15" />
        <line x1="66" y1="42" x2="66" y2="52" stroke="#E26D5A" strokeWidth="0.9" />
        <line x1="88" y1="42" x2="88" y2="52" stroke="#E26D5A" strokeWidth="0.9" />
        <line x1="110" y1="42" x2="110" y2="52" stroke="#E26D5A" strokeWidth="0.9" />

        {/* Lift tower + Brain / IMU core */}
        <rect x="72" y="84" width="32" height="32" rx="3" fill="#1f2128" stroke="rgba(245,244,240,0.52)" strokeWidth="1.1" />
        <circle cx="88" cy="100" r="4" fill="none" stroke="#E26D5A" strokeWidth="1.2" />
        <circle cx="88" cy="100" r="1.5" fill="#E26D5A" />

        {/* Heading vector */}
        <path d="M88 80V64M84 68L88 64L92 68" stroke="#E26D5A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

        <text x="27" y="34" fontFamily="JetBrains Mono, monospace" fontSize="6" fill="rgba(245,244,240,0.74)" fontWeight="600">
          CAD · CHASSIS REV3
        </text>
        <text x="88" y="168" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="5.6" fill="rgba(245,244,240,0.48)">
          18&quot; × 18&quot; CONSTRAINED
        </text>
      </g>

      {/* Right: Closed-Loop PID Step Response & HIL Diagnostics */}
      <g style={{ opacity: focusPid ? 1 : 0.85, transition: 'opacity 0.35s ease' }}>
        <rect
          x="166"
          y="22"
          width="136"
          height="156"
          rx="5"
          fill="#0f1014"
          stroke={focusPid ? 'rgba(226,109,90,0.45)' : 'rgba(245,244,240,0.1)'}
          strokeWidth="1"
        />

        {/* Target setpoint hairline */}
        <line x1="176" y1="68" x2="292" y2="68" stroke="rgba(226,109,90,0.45)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="176" y1="138" x2="292" y2="138" stroke="rgba(245,244,240,0.2)" strokeWidth="0.9" />
        <line x1="176" y1="48" x2="176" y2="138" stroke="rgba(245,244,240,0.2)" strokeWidth="0.9" />

        {/* Open-loop / untuned oscillation (faint dashed) */}
        <path
          d="M176 138 C 192 50, 204 44, 216 82 C 228 106, 240 54, 256 76 C 270 86, 282 64, 292 72"
          stroke="rgba(245,244,240,0.28)"
          strokeWidth="1.1"
          strokeDasharray="2 3"
          fill="none"
        />

        {/* Tuned Closed-Loop PID convergence curve */}
        <path
          d="M176 138 C 194 138, 200 66, 218 64 C 232 63, 242 69, 256 68 L 292 68"
          stroke="#E26D5A"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        {!shouldReduceMotion && (
          <path
            d="M176 138 C 194 138, 200 66, 218 64 C 232 63, 242 69, 256 68 L 292 68"
            stroke="#f5f4f0"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
            className="schem-tx-pulse"
          />
        )}
        <circle cx="292" cy="68" r="2.6" fill="#E26D5A" />

        <g fontFamily="JetBrains Mono, monospace">
          <text x="174" y="34" fontSize="6" fill="#E26D5A" fontWeight="600">
            PID · CLOSED-LOOP
          </text>
          <text x="292" y="61" textAnchor="end" fontSize="5.5" fill="rgba(245,244,240,0.6)">
            SETPOINT
          </text>
          <text x="176" y="154" fontSize="5.8" fill="rgba(245,244,240,0.72)">
            Kp 0.84 · Ki 0.02 · Kd 0.16
          </text>
          <text x="176" y="168" fontSize="5.6" fill="rgba(245,244,240,0.48)">
            HIL LATENCY VERIFIED
          </text>
        </g>
      </g>
    </svg>
  );
}

export function EngineeringProjectVisual({ visualType, shouldReduceMotion = false, mode, className }) {
  if (visualType === 'rurallink') {
    return (
      <RuralLinkVisual
        shouldReduceMotion={shouldReduceMotion}
        mode={mode || '900'}
        className={className}
      />
    );
  }
  if (visualType === 'vex-u') {
    return (
      <VexURoboticsVisual
        shouldReduceMotion={shouldReduceMotion}
        mode={mode || 'cad'}
        className={className}
      />
    );
  }
  return (
    <Max3232SchematicVisual
      shouldReduceMotion={shouldReduceMotion}
      mode={mode || 'all'}
      className={className}
    />
  );
}
