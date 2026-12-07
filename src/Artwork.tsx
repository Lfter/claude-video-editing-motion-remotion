import React, { useId } from "react";

export type SceneKind = "city" | "ramen" | "cat" | "disco";

type ArtworkProps = { kind: SceneKind; t: number; final?: boolean };

const INK = "#302a28";
const hand: React.CSSProperties = { fontFamily: "Hand, cursive" };

const Star: React.FC<{
  x: number;
  y: number;
  size?: number;
  fill?: string;
  opacity?: number;
}> = ({ x, y, size = 4, fill = "#fff9db", opacity = 1 }) => (
  <path
    d={`M ${x} ${y - size} l ${size * 0.28} ${size * 0.72} l ${size * 0.72} ${size * 0.28} l ${-size * 0.72} ${size * 0.28} l ${-size * 0.28} ${size * 0.72} l ${-size * 0.28} ${-size * 0.72} l ${-size * 0.72} ${-size * 0.28} l ${size * 0.72} ${-size * 0.28} Z`}
    fill={fill}
    opacity={opacity}
  />
);

const Heart: React.FC<{
  x: number;
  y: number;
  scale?: number;
  fill?: string;
}> = ({ x, y, scale = 1, fill = "#ef9bab" }) => (
  <path
    d="M 0 5 C -12 -3 -10 -12 -4 -12 C -1 -12 0 -9 0 -8 C 4 -16 15 -9 9 -1 Z"
    transform={`translate(${x} ${y}) scale(${scale})`}
    fill={fill}
    stroke={INK}
    strokeWidth="1.5"
    strokeLinejoin="round"
  />
);

const City: React.FC<{ t: number; id: string }> = ({ t, id }) => {
  const buildings = [
    [0, 207, 31, 117],
    [24, 185, 31, 139],
    [48, 202, 28, 122],
    [71, 180, 37, 144],
    [103, 205, 31, 119],
    [128, 189, 26, 135],
    [150, 210, 33, 114],
    [177, 183, 29, 141],
    [200, 199, 32, 125],
  ];
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x2="0.15" y2="1">
          <stop stopColor="#303b70" />
          <stop offset=".65" stopColor="#565590" />
          <stop offset="1" stopColor="#7470a0" />
        </linearGradient>
      </defs>
      <rect width="220" height="320" fill={`url(#${id}-sky)`} />
      <ellipse cx="160" cy="74" rx="48" ry="44" fill="#ead078" opacity=".07" />
      <path
        d="M 164 48 C 139 55 136 84 154 96 C 166 104 182 98 190 89 C 165 93 150 70 164 48 Z"
        fill="#f2da71"
        stroke={INK}
        strokeWidth="2.2"
      />
      <path
        d="M 158 53 C 142 63 145 88 160 93"
        fill="none"
        stroke="#c7a950"
        opacity=".5"
      />
      {Array.from({ length: 27 }, (_, i) => (
        <Star
          key={i}
          x={13 + ((i * 47) % 198)}
          y={14 + ((i * 31) % 173)}
          size={i % 5 === 0 ? 3.7 : 1.4}
          opacity={0.48 + 0.35 * Math.sin(t * 1.8 + i) ** 2}
        />
      ))}
      <path
        d="M 0 203 L 17 203 L 17 181 L 39 181 L 39 202 L 54 202 L 54 169 L 82 169 L 82 203 L 95 203 L 95 189 L 125 189 L 125 207 L 145 207 L 145 176 L 168 176 L 168 200 L 184 200 L 184 165 L 204 165 L 204 196 L 220 196 L 220 320 L 0 320 Z"
        fill="#48466d"
        stroke="#302d4d"
        strokeWidth="1.8"
      />
      {buildings.map(([x, y, w, h], i) => (
        <g key={i}>
          <path
            d={`M ${x} 323 L ${x + 1} ${y} L ${x + w - 1} ${y + 1} L ${x + w} 323 Z`}
            fill={i % 3 === 0 ? "#292e53" : i % 3 === 1 ? "#35355f" : "#3d3d68"}
            stroke="#27283e"
            strokeWidth="1.5"
          />
          {Array.from({ length: 8 }, (_, r) =>
            Array.from({ length: 3 }, (_, c) => {
              const lit = (i * 11 + r * 7 + c * 3) % 5 < 3;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={x + 5 + (c * (w - 9)) / 3}
                  y={y + 13 + r * 13}
                  width="3.8"
                  height="6"
                  fill={
                    lit
                      ? (r + c) % 3 === 0
                        ? "#fff1a1"
                        : "#d3c267"
                      : "#505274"
                  }
                  opacity={lit ? 0.94 : 0.5}
                />
              );
            }),
          )}
          <path
            d={`M ${x + 3} ${y + 3} L ${x + 3} 320`}
            stroke="#7676a1"
            opacity=".3"
          />
        </g>
      ))}
      <path
        d="M 75 181 L 75 169 L 83 169 L 83 181 M 181 184 L 181 177 L 190 177"
        stroke="#282a43"
        fill="none"
        strokeWidth="1.4"
      />
      <path
        d="M 26 75 l 23 -7"
        stroke="#b8d6e5"
        strokeWidth="1.4"
        opacity=".75"
      />
      <path d="M 25 75 l 8 -2" stroke="white" strokeWidth="2" />
    </>
  );
};

const Ramen: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <>
    <defs>
      <linearGradient id={`${id}-ramen`} x2=".9" y2="1">
        <stop stopColor="#f7e7a4" />
        <stop offset="1" stopColor="#e8c477" />
      </linearGradient>
    </defs>
    <rect width="220" height="320" fill={`url(#${id}-ramen)`} />
    <rect y="218" width="220" height="102" fill="#e9b77e" />
    <path
      d="M 0 219 Q 110 217 220 219 M 10 247 L 80 247 M 119 274 L 199 274 M 21 291 L 76 291 M 155 236 L 216 236"
      fill="none"
      stroke="#bf915e"
      strokeWidth="1"
      opacity=".6"
    />
    <g stroke={INK} strokeWidth="1.8" strokeLinejoin="round">
      <path
        d="M 11 -2 L 14 31 L 57 31 L 56 0 M 60 0 L 61 33 L 104 32 L 102 0 M 107 0 L 108 31 L 150 32 L 152 0 M 156 0 L 155 31 L 200 32 L 203 0"
        fill="#3a4d89"
      />
      <path
        d="M 15 28 L 55 28 M 63 29 L 102 29 M 109 28 L 149 29 M 158 28 L 198 29"
        stroke="#d7d2b3"
        strokeWidth=".8"
      />
    </g>
    <g fill="#fffbe9" style={hand} fontSize="26" textAnchor="middle">
      <text x="83" y="25">
        拉
      </text>
      <text x="131" y="25">
        面
      </text>
      <circle cx="35" cy="14" r="5" />
      <circle cx="178" cy="14" r="5" />
    </g>
    <g
      transform={`translate(0 ${Math.sin(t * 2) * 0.65})`}
      stroke={INK}
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path
        d="M 31 176 C 35 201 44 239 72 247 Q 111 256 150 246 C 172 237 184 204 190 176 Z"
        fill="#fffcde"
      />
      <path
        d="M 34 185 Q 111 215 186 185 L 180 211 Q 111 232 42 209 Z"
        fill="#d97879"
      />
      <path
        d="M 40 190 L 48 190 L 48 202 L 57 204 L 57 195 L 68 198 L 68 211 L 78 213 L 78 203 L 89 205 L 89 216 L 100 217 L 100 207 L 111 207 L 111 218 L 122 217 L 122 207 L 133 206 L 133 216 L 144 213 L 144 202 L 155 200 L 155 210 L 166 207 L 166 195 L 177 192"
        stroke="#fff9e9"
        strokeWidth="2.6"
        fill="none"
      />
      <path d="M 78 250 L 78 254 L 147 254 L 148 248" fill="#fffce6" />
      <ellipse cx="110" cy="176" rx="80" ry="25" fill="#fcf5da" />
      <ellipse
        cx="110"
        cy="177"
        rx="71"
        ry="18"
        fill="#635b37"
        strokeWidth="1.4"
      />
      <g strokeWidth="1.2" fill="none" stroke="#dfc476">
        <path d="M 48 171 Q 92 161 158 171 Q 174 178 143 182 Q 91 191 51 180 Q 40 173 74 171 Q 123 166 162 176" />
        <path d="M 52 176 Q 111 167 163 179 M 60 183 Q 109 172 149 181" />
      </g>
      <path d="M 122 148 L 121 170 L 150 171 L 149 145 Z" fill="#314e3a" />
      <path
        d="M 124 153 L 147 153 M 123 160 L 149 160 M 133 148 L 134 168"
        stroke="#638262"
        strokeWidth="1"
      />
      <ellipse cx="84" cy="168" rx="17" ry="9" fill="#eaa0a0" />
      <ellipse
        cx="84"
        cy="168"
        rx="12"
        ry="5.5"
        fill="#be6973"
        stroke="#f6d0b3"
        strokeWidth="1.4"
      />
      <path
        d="M 54 181 C 52 168 70 165 79 175 C 85 187 64 190 54 181 Z"
        fill="#ffffea"
      />
      <ellipse
        cx="66"
        cy="179"
        rx="7.5"
        ry="5.5"
        fill="#e7b747"
        stroke="#cb9f3c"
        strokeWidth="1"
      />
      <ellipse cx="149" cy="183" rx="14" ry="10" fill="#fff3d2" />
      <path
        d="M 143 179 C 155 174 160 185 149 188 C 141 188 140 182 148 181 C 153 180 154 184 149 185"
        fill="none"
        stroke="#ce7692"
        strokeWidth="2"
      />
      <g fill="none" stroke="#e9d491" strokeWidth="2.4">
        <path d="M 110 111 Q 112 151 96 170 M 114 112 Q 116 153 104 173 M 117 111 Q 119 151 113 175 M 120 109 Q 123 149 123 171" />
        <path d="M 111 111 Q 105 145 102 164" />
      </g>
      <path d="M 211 44 L 112 111 L 111 107 L 214 38 Z" fill="#9b7542" />
      <path d="M 220 50 L 116 113 L 114 109 L 220 44 Z" fill="#c79c60" />
    </g>
    <g
      fill="none"
      stroke="#fff5da"
      strokeWidth="3"
      strokeLinecap="round"
      opacity=".73"
      transform={`translate(0 ${-3 * Math.sin(t * 1.6)})`}
    >
      <path d="M 78 119 C 67 110 86 101 78 89" />
      <path d="M 96 104 C 90 95 105 89 102 78" />
    </g>
  </>
);

const Cat: React.FC<{ t: number }> = ({ t }) => {
  const sway = Math.sin(t * 2.5) * 1.7;
  return (
    <>
      <rect width="220" height="320" fill="#b6ddd3" />
      <path
        d="M 0 250 Q 100 235 220 253 L 220 320 L 0 320 Z"
        fill="#abd0c5"
        opacity=".45"
      />
      <g
        transform={`translate(${sway} 0)`}
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      >
        <path
          d="M 53 320 L 50 252 C 48 210 74 188 109 188 C 148 187 178 214 175 253 L 172 320 Z"
          fill="#c58d53"
        />
        <path
          d="M 83 320 L 80 253 Q 87 220 109 221 Q 136 219 143 251 L 144 320"
          fill="#fff4dc"
          stroke="none"
        />
        <path
          d="M 62 158 L 68 92 L 96 115 M 126 115 L 157 91 L 165 156"
          fill="#c58d53"
        />
        <path
          d="M 72 119 L 75 101 L 88 119 M 139 119 L 153 101 L 155 123"
          fill="#e3b1a4"
          strokeWidth="1"
        />
        <path
          d="M 55 156 C 57 117 84 109 111 109 C 146 109 168 124 169 158 C 175 188 151 211 112 212 C 75 211 49 191 55 156 Z"
          fill="#cc955c"
        />
        <path
          d="M 56 165 C 73 157 87 161 99 176 Q 111 184 124 174 Q 149 151 169 167 C 167 193 144 210 112 212 C 81 211 61 197 56 181 Z"
          fill="#fff7e2"
          stroke="none"
        />
        <path
          d="M 76 150 Q 83 142 90 150 M 132 149 Q 140 142 146 150"
          fill="none"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M 103 171 Q 111 165 119 171 Q 114 178 111 177 Q 107 178 103 171"
          fill="#352c29"
          strokeWidth="1"
        />
        <path
          d="M 111 177 L 111 184 Q 104 190 98 184 M 111 184 Q 118 190 124 184"
          fill="none"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <ellipse
          cx="74"
          cy="174"
          rx="10"
          ry="5"
          fill="#e99b87"
          stroke="none"
          opacity=".7"
        />
        <ellipse
          cx="148"
          cy="174"
          rx="10"
          ry="5"
          fill="#e99b87"
          stroke="none"
          opacity=".7"
        />
        <path
          d="M 86 130 l 9 -2 M 126 128 l 9 2"
          stroke="#fff4db"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M 79 216 Q 112 231 146 214 L 143 226 Q 111 240 81 227 Z"
          fill="#bd6658"
        />
        <circle cx="112" cy="231" r="6" fill="#efd58c" strokeWidth="1.5" />
        <path d="M 111 227 L 112 231 L 114 233" fill="none" strokeWidth="1" />
        <path
          d="M 67 267 Q 71 249 80 255 L 85 320 M 158 268 Q 150 248 142 256 L 139 320"
          fill="none"
          stroke="#976536"
          strokeWidth="1.2"
        />
      </g>
      <Heart x={41} y={117 + Math.sin(t * 2) * 4} scale={0.77} />
      <Heart x={181} y={85 + Math.sin(t * 2 + 1) * 4} scale={0.72} />
      <Heart x={171} y={215 + Math.sin(t * 1.8 + 2) * 3} scale={0.4} />
      <path
        d="M 28 205 l 5 -5 M 184 147 l 5 4"
        stroke="#fff5da"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  );
};

const Disco: React.FC<{ t: number; id: string; final: boolean }> = ({
  t,
  id,
  final,
}) => {
  const bounce = Math.sin(t * Math.PI * 3.2) * 4;
  const floorRows = [
    { y: 219, w: 7 },
    { y: 230, w: 14 },
    { y: 245, w: 24 },
    { y: 265, w: 38 },
    { y: 290, w: 57 },
    { y: 325, w: 82 },
  ];
  const tileColors = [
    "#6f74a5",
    "#8d96b7",
    "#2f426c",
    "#9b85a0",
    "#d6c376",
    "#537c9b",
    "#575d93",
  ];
  const robotY = final ? 208 : 235;
  return (
    <>
      <defs>
        <linearGradient id={`${id}-disco`} x2=".3" y2="1">
          <stop stopColor="#7766ad" />
          <stop offset="1" stopColor="#c591b5" />
        </linearGradient>
        <linearGradient id={`${id}-light`} x2="0" y2="1">
          <stop stopColor="#ded7f5" stopOpacity=".22" />
          <stop offset="1" stopColor="#d7bcdc" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}-ball`}>
          <circle cx="110" cy="38" r="19" />
        </clipPath>
      </defs>
      <rect width="220" height="320" fill={`url(#${id}-disco)`} />
      <g transform={`rotate(${Math.sin(t * 1.1) * 9} 110 38)`}>
        <path d="M 110 36 L -40 179 L 58 220 Z" fill={`url(#${id}-light)`} />
        <path d="M 110 36 L 263 176 L 165 220 Z" fill={`url(#${id}-light)`} />
        <path d="M 110 36 L 81 224 L 144 224 Z" fill="#d6b8da" opacity=".11" />
      </g>
      <rect y="219" width="220" height="101" fill="#253453" />
      <path d="M 0 220 Q 110 218 220 220" stroke="#444568" strokeWidth="2" />
      {floorRows.slice(0, -1).map((row, r) =>
        Array.from({ length: 14 }, (_, c) => {
          const next = floorRows[r + 1];
          const left = c - 7;
          return (
            <path
              key={`${r}-${c}`}
              d={`M ${110 + left * row.w} ${row.y} L ${110 + (left + 1) * row.w} ${row.y} L ${110 + (left + 1) * next.w} ${next.y} L ${110 + left * next.w} ${next.y} Z`}
              fill={
                tileColors[
                  (c * 3 + r * 2 + Math.floor(t * 1.6)) % tileColors.length
                ]
              }
              stroke="#42456c"
              strokeWidth=".65"
              opacity={0.8}
            />
          );
        }),
      )}
      <path d="M 110 0 L 110 18" stroke={INK} strokeWidth="1.5" />
      <g transform={`rotate(${Math.sin(t * 1.4) * 6} 110 38)`}>
        <circle
          cx="110"
          cy="38"
          r="19.7"
          fill="#dfd9f1"
          stroke={INK}
          strokeWidth="2"
        />
        <g clipPath={`url(#${id}-ball)`}>
          {Array.from({ length: 5 }, (_, r) =>
            Array.from({ length: 5 }, (_, c) => (
              <rect
                key={`${r}-${c}`}
                x={89 + c * 8.4}
                y={17 + r * 8.4}
                width="8.4"
                height="8.4"
                fill={
                  ["#e3ddf4", "#f9f6d6", "#a8a0d2", "#c1bfdc", "#e9d786"][
                    (r * 3 + c + Math.floor(t * 1.5)) % 5
                  ]
                }
                stroke="#9f97bc"
                strokeWidth=".65"
              />
            )),
          )}
          <path
            d="M 97 18 Q 90 40 99 59 M 123 18 Q 132 40 122 59"
            fill="none"
            stroke="#8f89b0"
            strokeWidth="1"
          />
        </g>
        <path
          d="M 100 22 Q 109 18 120 23"
          stroke="white"
          strokeWidth="2"
          fill="none"
        />
      </g>
      {Array.from({ length: 11 }, (_, i) => (
        <Star
          key={i}
          x={24 + ((i * 47) % 177)}
          y={61 + ((i * 43) % 141)}
          size={i % 3 === 0 ? 4 : 2}
          fill={i % 2 === 0 ? "#f5d469" : "#fff0ff"}
          opacity={0.5 + 0.5 * Math.sin(t * 2 + i) ** 2}
        />
      ))}
      <g
        transform={`translate(${110 + Math.sin(t * 2.5) * 3} ${robotY + bounce}) rotate(${Math.sin(t * 3.5) * 4})`}
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M -42 -7 Q -62 -28 -66 -45 L -59 -48 Q -51 -31 -35 -23 M 42 -8 Q 60 -27 64 -46 L 56 -49 Q 51 -32 35 -24"
          fill="#c4775a"
        />
        <path
          d="M -68 -45 L -67 -55 L -57 -56 L -55 -47 Z M 55 -48 L 55 -58 L 65 -57 L 68 -48 Z"
          fill="#cc7b61"
        />
        <path
          d="M -31 30 L -32 49 L -22 49 L -18 29 M 22 30 L 25 48 L 36 47 L 34 29"
          fill="#c67759"
        />
        <path d="M -43 -31 L 41 -30 L 43 29 L -42 30 Z" fill="#c87860" />
        <path
          d="M -39 -26 L 37 -26 M -37 26 L 37 25"
          fill="none"
          stroke="#e29378"
          strokeWidth="1.3"
          opacity=".55"
        />
        <path
          d="M -21 -9 Q -16 -20 -10 -9 M 10 -9 Q 16 -20 22 -9"
          fill="none"
          strokeWidth="2.7"
        />
        <ellipse
          cx="-25"
          cy="4"
          rx="7"
          ry="3.2"
          fill="#e69a91"
          stroke="none"
          opacity=".8"
        />
        <ellipse
          cx="25"
          cy="4"
          rx="7"
          ry="3.2"
          fill="#e69a91"
          stroke="none"
          opacity=".8"
        />
      </g>
      {final && (
        <>
          <g
            transform="rotate(-4 105 112)"
            style={hand}
            textAnchor="middle"
            paintOrder="stroke fill"
            strokeLinejoin="round"
          >
            <text
              x="104"
              y="124"
              fill="#2e2630"
              stroke="#2e2630"
              strokeWidth="8"
              fontSize="39"
            >
              拿捏了!
            </text>
            <text
              x="103"
              y="120"
              fill="#f4d66d"
              stroke="#473332"
              strokeWidth="2.3"
              fontSize="39"
            >
              拿捏了!
            </text>
          </g>
          <g transform="translate(194 75)" stroke={INK} strokeWidth="1.5">
            <circle
              cy="-3"
              r="12"
              fill="#c87760"
              stroke="#fff5dd"
              strokeWidth="1.8"
            />
            <path d="M -4 -6 L -4 -2 M 4 -6 L 4 -2" strokeWidth="2.5" />
            <circle cy="9" r="4" fill="#ed8793" stroke="none" />
            <path
              d="M -2 9 L 2 9 M 0 7 L 0 11"
              stroke="white"
              strokeWidth="1"
            />
            <Heart x={0} y={42} scale={0.82} />
            <path
              d="M -9 74 Q -11 67 -5 66 L 7 66 Q 12 67 11 76 Q 11 82 5 81 L -2 81 L -7 86 L -6 80 Q -10 79 -9 74 Z"
              fill="#fffce9"
            />
            <path
              d="M -5 73 L -5 74 M 0 73 L 0 74 M 5 73 L 5 74"
              strokeWidth="2"
            />
            <path
              d="M -10 115 Q -5 104 4 105 L 3 100 L 13 109 L 3 118 L 3 113 Q -5 111 -10 115 Z"
              fill="#fffce9"
            />
          </g>
          <g
            fill="#fff9f0"
            stroke="#3f3554"
            strokeWidth="1.7"
            paintOrder="stroke"
            style={hand}
            fontSize="10"
            textAnchor="middle"
          >
            <text x="194" y="135">
              10.2w
            </text>
            <text x="194" y="172">
              2333
            </text>
            <text x="194" y="205">
              分享
            </text>
          </g>
          <g
            fill="#fff9ee"
            stroke="#34354f"
            strokeWidth="1.8"
            paintOrder="stroke"
            style={hand}
          >
            <text x="12" y="284" fontSize="13">
              @小克 · Opus 5.5
            </text>
            <text x="12" y="302" fontSize="9.8">
              #AI剪辑 #卡点 #code2video
            </text>
          </g>
        </>
      )}
    </>
  );
};

/** Editable illustrations: no embedded reference frames or prerecorded footage. */
export const SceneArtwork: React.FC<ArtworkProps> = ({
  kind,
  t,
  final = false,
}) => {
  const id = `art${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      viewBox="0 0 220 320"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", overflow: "hidden" }}
    >
      {kind === "city" && <City t={t} id={id} />}
      {kind === "ramen" && <Ramen t={t} id={id} />}
      {kind === "cat" && <Cat t={t} />}
      {kind === "disco" && <Disco t={t} id={id} final={final} />}
      <rect
        x=".5"
        y=".5"
        width="219"
        height="319"
        fill="none"
        stroke="#fff8db"
        strokeOpacity=".08"
        strokeWidth="1"
      />
    </svg>
  );
};
