import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  continueRender,
  delayRender,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { SceneArtwork, SceneKind } from "./Artwork";

const C = {
  paper: "#f7f4eb",
  ink: "#302d28",
  jade: "#82c8b7",
  yellow: "#f1d16c",
  coral: "#ce755f",
  purple: "#bfb3df",
};
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ramp = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const ease = Easing.inOut(Easing.cubic);
const anim = (t: number, times: number[], values: number[]) =>
  interpolate(t, times, values, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
const show = (t: number, a: number, b: number) => t >= a && t < b;

const Box: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  r?: number;
  stroke?: string;
  sw?: number;
  opacity?: number;
}> = ({
  x,
  y,
  w,
  h,
  fill = C.paper,
  r = 10,
  stroke = C.ink,
  sw = 2.3,
  opacity = 1,
}) => (
  <g opacity={opacity}>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={r}
      fill={fill}
      stroke={stroke}
      strokeWidth={sw}
    />
    <path
      d={`M${x + 7},${y + 1.3} Q${x + w / 2},${y - 1} ${x + w - 7},${y + 1} M${x + 1.5},${y + 8} L${x + 0.1},${y + h - 10} M${x + w - 1.5},${y + 12} L${x + w + 0.4},${y + h - 9} M${x + 8},${y + h - 1} Q${x + w / 2},${y + h + 1.3} ${x + w - 8},${y + h - 0.4}`}
      fill="none"
      stroke={stroke}
      strokeWidth=".65"
      opacity=".6"
    />
  </g>
);

const Txt: React.FC<{
  x: number;
  y: number;
  size?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  children: React.ReactNode;
  opacity?: number;
  weight?: number;
}> = ({
  x,
  y,
  size = 21,
  fill = C.ink,
  anchor = "start",
  children,
  opacity = 1,
  weight = 400,
}) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    textAnchor={anchor}
    fill={fill}
    opacity={opacity}
    fontFamily="Hand, cursive"
    fontWeight={weight}
    stroke={fill}
    strokeWidth=".18"
    paintOrder="stroke"
  >
    {children}
  </text>
);

const Sticker: React.FC<{
  x: number;
  y: number;
  text: string;
  color?: string;
  size?: number;
  rotate?: number;
  scale?: number;
}> = ({ x, y, text, color = C.yellow, size = 42, rotate = -8, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <text
      x="3"
      y="4"
      textAnchor="middle"
      fontFamily="Hand, cursive"
      fontSize={size}
      fill={C.ink}
      stroke={C.ink}
      strokeWidth="10"
      strokeLinejoin="round"
    >
      {text}
    </text>
    <text
      textAnchor="middle"
      fontFamily="Hand, cursive"
      fontSize={size}
      fontWeight="bold"
      fill={color}
      stroke={C.ink}
      strokeWidth="5"
      paintOrder="stroke"
      strokeLinejoin="round"
    >
      {text}
    </text>
  </g>
);

const Robot: React.FC<{
  x: number;
  y: number;
  t: number;
  scale?: number;
  target?: [number, number];
  cool?: boolean;
  angry?: boolean;
  celebrate?: boolean;
}> = ({
  x,
  y,
  t,
  scale = 1,
  target,
  cool = false,
  angry = false,
  celebrate = false,
}) => {
  const bob = Math.sin(t * 8) * 1.6;
  const armX = x + 36 * scale,
    armY = y - 17 * scale + bob;
  return (
    <g>
      {target && (
        <g>
          <path
            d={`M${armX},${armY} Q${mix(armX, target[0], 0.6)},${mix(armY, target[1], 0.6) + 8} ${target[0]},${target[1]}`}
            stroke={C.ink}
            strokeWidth={10 * scale}
            fill="none"
            strokeLinecap="round"
          />
          <path
            d={`M${armX},${armY} Q${mix(armX, target[0], 0.6)},${mix(armY, target[1], 0.6) + 8} ${target[0]},${target[1]}`}
            stroke={C.coral}
            strokeWidth={6 * scale}
            fill="none"
            strokeLinecap="round"
          />
          <circle
            cx={target[0]}
            cy={target[1]}
            r={7 * scale}
            fill={C.paper}
            stroke={C.ink}
            strokeWidth="2"
          />
        </g>
      )}
      <g transform={`translate(${x} ${y + bob}) scale(${scale})`}>
        <ellipse cy="37" rx="53" ry="5" fill="#695a43" opacity=".12" />
        <path
          d="M-28 17 L-28 38 L-18 39 L-17 16 M17 16 L18 38 L29 38 L30 15"
          fill={C.coral}
          stroke={C.ink}
          strokeWidth="2.6"
        />
        <path
          d={
            celebrate
              ? "M-40 -8 L-56 -42 L-48 -47 L-29 -9 M39 -8 L54 -42 L64 -43 L48 1"
              : "M-41 -14 L-52 -14 L-52 -3 L-39 -3 M40 -13 L51 -13 L51 -2 L40 -2"
          }
          fill={C.coral}
          stroke={C.ink}
          strokeWidth="2.4"
        />
        <Box
          x={-42}
          y={-38}
          w={84}
          h={62}
          r={2}
          fill={angry ? "#e34d41" : C.coral}
        />
        <path
          d="M-40 -36 L-9 -37 L18 -35 L40 -37"
          fill="none"
          stroke="#e39c87"
          strokeWidth="2"
        />
        {angry ? (
          <path
            d="M-20 -13 L-9 -5 M20 -13 L9 -5"
            stroke={C.ink}
            strokeWidth="4"
          />
        ) : (
          <path
            d="M-23 -7 Q-18 -19 -12 -7 M13 -7 Q18 -19 23 -7"
            stroke={C.ink}
            strokeWidth="3.7"
            fill="none"
            strokeLinecap="round"
          />
        )}
        <ellipse cx="-27" cy="0" rx="7" ry="3" fill="#ef9a89" opacity=".7" />
        <ellipse cx="27" cy="0" rx="7" ry="3" fill="#ef9a89" opacity=".7" />
        {cool && (
          <g transform="rotate(-7 0 -38)">
            <path
              d="M-29 -40 L29 -40 L22 -31 L6 -31 L1 -36 L-5 -31 L-22 -31 Z"
              fill="#242326"
            />
            <path
              d="M-20 -38 L-15 -33 M12 -38 L17 -33"
              stroke="#d0d5ce"
              strokeWidth="1.5"
            />
          </g>
        )}
      </g>
    </g>
  );
};

const Phone: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  kind: SceneKind;
  t: number;
  final?: boolean;
  blank?: boolean;
  flip?: number;
  saturation?: number;
  caption?: string;
}> = ({
  x,
  y,
  w,
  h,
  kind,
  t,
  final = false,
  blank = false,
  flip = 0,
  saturation = 1,
  caption,
}) => {
  const id = final ? "hero-clip" : "phone-clip";
  return (
    <g
      transform={`translate(${x + w / 2} ${y + h / 2}) scale(${Math.max(0.08, Math.abs(Math.cos(flip)))} 1) rotate(${Math.sin(flip) * 6}) translate(${-w / 2} ${-h / 2})`}
    >
      <defs>
        <clipPath id={id}>
          <rect x="9" y="10" width={w - 18} height={h - 20} rx={w * 0.095} />
        </clipPath>
      </defs>
      <rect
        x="-3"
        y={h * 0.27}
        width="5"
        height={h * 0.07}
        rx="2"
        fill="#2b2929"
      />
      <rect
        x="-3"
        y={h * 0.38}
        width="5"
        height={h * 0.09}
        rx="2"
        fill="#2b2929"
      />
      <rect
        x="4"
        y="5"
        width={w}
        height={h}
        rx={w * 0.13}
        fill="#4f4940"
        opacity=".16"
      />
      <Box x={0} y={0} w={w} h={h} r={w * 0.13} fill="#29262a" sw={3.4} />
      <g clipPath={`url(#${id})`} style={{ filter: `saturate(${saturation})` }}>
        <svg
          x="9"
          y="10"
          width={w - 18}
          height={h - 20}
          viewBox="0 0 220 320"
          preserveAspectRatio="none"
        >
          {blank ? (
            <rect width="220" height="320" fill="#222020" />
          ) : (
            <SceneArtwork kind={kind} t={t} final={final} />
          )}
        </svg>
        {caption && (
          <text
            x={w / 2}
            y={h * 0.63}
            textAnchor="middle"
            fontFamily="Hand, cursive"
            fontSize={w * 0.105}
            fontWeight="bold"
            fill={C.yellow}
            stroke={C.ink}
            strokeWidth="4"
            paintOrder="stroke"
          >
            {caption}
          </text>
        )}
        {show(t, 5.3, 6.4) && !final && (
          <g>
            <rect
              x="8"
              y="8"
              width={w - 16}
              height={h - 16}
              fill="#b9b7a9"
              opacity=".73"
            />
            <Txt x={w / 2} y={h / 2 + 5} size={25} anchor="middle">
              对焦中…
            </Txt>
            <circle
              cx={w / 2}
              cy={h / 2 - 35}
              r="19"
              stroke="white"
              strokeWidth="2"
              fill="none"
            />
          </g>
        )}
        {show(t, 9.4, 10.2) && !final && (
          <path
            d={`M${w - 9},25 L${w * 0.28},${h * 0.76} L${w - 9},${h - 11} Z`}
            fill="#f2ead6"
            stroke={C.ink}
            strokeWidth="1.6"
          />
        )}
      </g>
      <rect
        x={w * 0.39}
        y="10"
        width={w * 0.22}
        height="10"
        rx="5"
        fill="#211f24"
      />
      <path
        d={`M11 ${h * 0.22} L11 ${h * 0.72} M${w - 6} ${h * 0.3} L${w - 6} ${h * 0.83}`}
        stroke="#645858"
        opacity=".55"
        fill="none"
      />
      {!final && (
        <g transform={`translate(${w / 2} ${h + 15})`}>
          <Txt x={-31} y={5} size={18} anchor="middle">
            Ⅰ◀
          </Txt>
          <circle r="10" fill="none" stroke="#645f54" strokeWidth="1.5" />
          <path d="M-2 -5 L5 0 L-2 5Z" fill="#6a6b5b" />
          <Txt x={33} y={5} size={18} anchor="middle">
            ▶Ⅰ
          </Txt>
        </g>
      )}
    </g>
  );
};

const kinds: SceneKind[] = ["city", "ramen", "cat", "disco"];
const names = ["夜景.mp4", "拉面.mp4", "柴犬.mov", "小克蹦迪.mp4"];
const Library: React.FC<{ t: number }> = ({ t }) => {
  const tab = t < 8.4 ? 0 : t < 11.7 ? 1 : 2;
  return (
    <g>
      <Box x={26} y={65} w={255} h={317} />
      {["素材", "转场", "文字"].map((label, i) => (
        <g key={label}>
          <Box
            x={37 + i * 79}
            y={76}
            w={73}
            h={27}
            r={4}
            fill={tab === i ? C.yellow : "#faf8f2"}
            sw={1.8}
          />
          <Txt x={73 + i * 79} y={96} anchor="middle" size={20}>
            {label}
          </Txt>
        </g>
      ))}
      {tab === 0 && (
        <g>
          {kinds.map((kind, i) => (
            <g key={kind}>
              <svg
                x={40 + (i % 2) * 118}
                y={114 + Math.floor(i / 2) * 90}
                width="108"
                height="63"
                viewBox="0 0 220 320"
                preserveAspectRatio="none"
              >
                <SceneArtwork kind={kind} t={t} />
              </svg>
              <rect
                x={40 + (i % 2) * 118}
                y={114 + Math.floor(i / 2) * 90}
                width="108"
                height="63"
                rx="5"
                fill="none"
                stroke={C.ink}
                strokeWidth="2"
              />
              <Txt
                x={93 + (i % 2) * 118}
                y={191 + Math.floor(i / 2) * 90}
                size={17}
                anchor="middle"
              >
                {names[i]}
              </Txt>
              <text
                x={142 + (i % 2) * 118}
                y={170 + Math.floor(i / 2) * 90}
                fill="white"
                fontSize="12"
                textAnchor="end"
                fontFamily="Hand"
              >
                {["2.4s", "4.6s", "2.4s", "2.8s"][i]}
              </text>
            </g>
          ))}
          {[0, 1].map((i) => (
            <g key={i}>
              <rect
                x={41 + i * 118}
                y="294"
                width="106"
                height="60"
                rx="6"
                fill="none"
                stroke="#aaa496"
                strokeWidth="1.2"
                strokeDasharray="4 5"
              />
              <Txt
                x={94 + i * 118}
                y={337}
                size={41}
                fill="#aaa496"
                anchor="middle"
              >
                +
              </Txt>
              <Txt
                x={94 + i * 118}
                y={371}
                size={17}
                fill="#a6a296"
                anchor="middle"
              >
                导入素材
              </Txt>
            </g>
          ))}
        </g>
      )}
      {tab === 1 &&
        ["旋转", "翻页", "故障", "缩放", "滑动", "溶解"].map((label, i) => (
          <g key={label}>
            <Box
              x={43 + (i % 2) * 116}
              y={119 + Math.floor(i / 2) * 79}
              w={98}
              h={55}
              r={4}
              fill={
                [
                  "#d2d4f0",
                  "#cde5d6",
                  "#edc5d4",
                  "#d9e8ef",
                  "#f4e9b3",
                  "#e2ddf2",
                ][i]
              }
              sw={1.6}
            />
            <Txt
              x={92 + (i % 2) * 116}
              y={157 + Math.floor(i / 2) * 79}
              size={34}
              anchor="middle"
            >
              {["◎", "▱", "↯", "⊕", "▣", "◫"][i]}
            </Txt>
            <Txt
              x={92 + (i % 2) * 116}
              y={191 + Math.floor(i / 2) * 79}
              size={17}
              anchor="middle"
            >
              {label}
            </Txt>
          </g>
        ))}
      {tab === 2 && (
        <g>
          <Box x={40} y={118} w={226} h={69} r={4} fill="#faf0cd" />
          <Sticker x={153} y={163} text="前方高能" size={32} rotate={0} />
          <Box x={40} y={204} w={226} h={62} r={4} fill="#fff0f3" />
          <Txt x={153} y={247} size={32} fill="#c87697" anchor="middle">
            好耶～
          </Txt>
          <Box x={40} y={282} w={226} h={68} r={4} fill="#30253f" />
          <Txt x={153} y={326} size={29} fill="#e4c7f5" anchor="middle">
            霓虹 NEON
          </Txt>
        </g>
      )}
    </g>
  );
};

const sliderValues = (t: number) => [
  anim(t, [15, 16.1], [0, 0.7]),
  anim(t, [16.3, 17.3, 17.9, 18.8], [0.33, 1, 1, 0.38]),
  anim(t, [18.9, 19.8], [0, 0.6]),
  0.5,
];
const Inspector: React.FC<{ t: number }> = ({ t }) => {
  const values = sliderValues(t);
  const valueText = [
    `${Math.round(values[0] * 100)}%`,
    show(t, 17.1, 18.2)
      ? "爆表!!"
      : `${Math.round(100 + (values[1] - 0.33) * 200)}%`,
    `${Math.round(values[2] * 100)}%`,
    "1.0x",
  ];
  return (
    <g>
      <Box x={998} y={65} w={256} h={317} />
      <Txt x={1015} y={98} size={27}>
        调整 ✧
      </Txt>
      <path d="M1015 112 L1237 112" stroke="#9b9589" />
      {["闪光", "饱和度", "缩放冲击", "速度"].map((label, i) => (
        <g key={label}>
          <Txt x={1015} y={139 + i * 64} size={22}>
            {label}
          </Txt>
          <Txt x={1234} y={139 + i * 64} size={20} anchor="end">
            {valueText[i]}
          </Txt>
          <rect
            x="1019"
            y={153 + i * 64}
            width="215"
            height="8"
            rx="4"
            fill="#fcfaf4"
            stroke={C.ink}
            strokeWidth="1.8"
          />
          <rect
            x="1019"
            y={153 + i * 64}
            width={215 * values[i]}
            height="8"
            rx="4"
            fill={C.jade}
          />
          <circle
            cx={1019 + 215 * values[i]}
            cy={157 + i * 64}
            r="10"
            fill="#fcfaf4"
            stroke={C.ink}
            strokeWidth="1.8"
          />
          <circle
            cx={1019 + 215 * values[i] - 2}
            cy={155 + i * 64}
            r="1"
            fill={C.ink}
          />
        </g>
      ))}
    </g>
  );
};

const Timeline: React.FC<{ t: number }> = ({ t }) => {
  const trimmed = ramp(t, 7.2, 7.6);
  const widths = [172, mix(280, 204, trimmed), 170, 196];
  let endX = 100;
  const positions = widths.map((w) => {
    const p = endX;
    endX += w + 3;
    return p;
  });
  const head = anim(
    t,
    [0, 4.8, 7.1, 8, 12, 15, 20, 24, 26],
    [100, 100, 390, 410, 570, 670, 760, 900, 900],
  );
  return (
    <g>
      <Box x={26} y={392} w={1228} h={309} />
      <path
        d="M89 435 Q650 437 1243 435"
        stroke={C.ink}
        strokeWidth="1.8"
        fill="none"
      />
      {Array.from({ length: 17 }, (_, i) => (
        <g key={i}>
          <path
            d={`M${100 + i * 70.5} 435 v-14`}
            stroke={C.ink}
            strokeWidth="1.2"
          />
          <Txt x={100 + i * 70.5} y={417} size={17} anchor="middle">
            0:{String(i).padStart(2, "0")}
          </Txt>
          {i < 16 && <path d={`M${135 + i * 70.5} 435 v-7`} stroke="#9d978c" />}
        </g>
      ))}
      {[
        ["T", C.yellow, 447, 30],
        ["▶", "#d0e8dd", 482, 65],
        ["♪", "#dfd6ef", 559, 40],
      ].map(([s, c, y, h]) => (
        <g key={s}>
          <Box
            x={36}
            y={Number(y)}
            w={41}
            h={Number(h)}
            fill={String(c)}
            r={5}
            sw={1.8}
          />
          <Txt
            x={56}
            y={Number(y) + Number(h) * 0.69}
            size={s === "♪" ? 31 : 23}
            anchor="middle"
          >
            {s}
          </Txt>
        </g>
      ))}
      {[455, 481, 553, 605].map((y) => (
        <path
          key={y}
          d={`M90 ${y} H1241`}
          stroke="#e4dfd4"
          strokeWidth=".7"
          strokeDasharray="2 7"
        />
      ))}
      {kinds.map(
        (kind, i) =>
          t > 2.7 + i * 0.52 && (
            <g key={kind}>
              <clipPath id={`clip-${i}`}>
                <rect
                  x={positions[i]}
                  y="483"
                  width={widths[i]}
                  height="65"
                  rx="5"
                />
              </clipPath>
              <g clipPath={`url(#clip-${i})`}>
                {Array.from({ length: 5 }, (_, j) => (
                  <svg
                    key={j}
                    x={positions[i] + j * 63}
                    y="483"
                    width="65"
                    height="65"
                    viewBox="0 0 220 320"
                    preserveAspectRatio="none"
                  >
                    <SceneArtwork kind={kind} t={t + j * 0.2} />
                  </svg>
                ))}
              </g>
              <Box
                x={positions[i]}
                y={483}
                w={widths[i]}
                h={65}
                r={5}
                fill="none"
                stroke={i === 1 && show(t, 5, 7.3) ? "#c6a328" : C.ink}
                sw={i === 1 ? 2.4 : 1.7}
              />
              <rect
                x={positions[i] + 5}
                y="487"
                width={i === 3 ? 92 : 60}
                height="17"
                rx="6"
                fill="#fffdf4"
                opacity=".93"
              />
              <Txt x={positions[i] + 9} y={501} size={15}>
                {names[i]}
              </Txt>
              {i === 1 && show(t, 4.7, 7.45) && (
                <g opacity={1 - trimmed}>
                  <rect
                    x={positions[i] + 104}
                    y="485"
                    width="100"
                    height="61"
                    fill="#8d8b7d"
                    opacity=".9"
                  />
                  {Array.from({ length: 16 }, (_, n) => (
                    <path
                      key={n}
                      d={`M${positions[i] + 104 + n * 8} 486 l-50 59`}
                      stroke="#c3bfb0"
                      strokeWidth="2"
                    />
                  ))}
                  <Txt
                    x={positions[i] + 155}
                    y={521}
                    size={22}
                    anchor="middle"
                    fill="#e6e3d4"
                  >
                    多余片段
                  </Txt>
                </g>
              )}
            </g>
          ),
      )}
      {t > 4.6 && (
        <g opacity={ramp(t, 4.6, 4.9)}>
          <Box x={100} y={562} w={1127} h={37} r={4} fill="#dfd7ef" sw={1.4} />
          <Txt x={109} y={575} size={13}>
            ♪ bgm_小克.wav
          </Txt>
          {Array.from({ length: 560 }, (_, i) => {
            const h =
              5 +
              19 * Math.abs(Math.sin(i * 1.371) * Math.sin(i * 0.137)) +
              5 * Math.sin(i * 0.047) ** 2;
            return (
              <path
                key={i}
                d={`M${103 + i * 2} ${585 - h / 2} v${h}`}
                stroke="#9585bb"
                strokeWidth={i % 3 === 0 ? 1.3 : 0.7}
                opacity=".83"
              />
            );
          })}
        </g>
      )}
      {t > 9 &&
        positions.slice(1).map((x, i) => (
          <g key={i} opacity={ramp(t, 9 + i * 0.35, 9.3 + i * 0.35)}>
            <circle
              cx={x}
              cy="516"
              r="13"
              fill="#f8f9ef"
              stroke={C.ink}
              strokeWidth="1.3"
            />
            <Txt x={x} y={522} size={20} anchor="middle" fill="#8697a0">
              {["◎", "▤", "▱"][i]}
            </Txt>
          </g>
        ))}
      {t > 12.2 && (
        <g>
          <Box
            x={positions[2] + 3}
            y={449}
            w={177}
            h={26}
            r={4}
            fill={C.yellow}
            sw={1.5}
          />
          <Txt x={positions[2] + 11} y={469} size={18}>
            T 前方高能预警
          </Txt>
        </g>
      )}
      {t > 20.3 &&
        Array.from(
          { length: 55 },
          (_, i) =>
            t > 20.3 + i * 0.022 && (
              <path
                key={i}
                d={`M${100 + i * 20.7} 614 l11 0 l-5.5 12 Z`}
                fill={C.yellow}
                stroke="#81795c"
                strokeWidth=".9"
              />
            ),
        )}
      {t > 20.5 && (
        <g>
          <Box x={1167} y={608} w={73} h={26} r={4} fill={C.yellow} sw={1.3} />
          <Txt x={1203} y={627} size={19} anchor="middle">
            ✦ 卡点
          </Txt>
        </g>
      )}
      <path
        d={`M${head} 413 L${head} 632`}
        stroke="#d36779"
        strokeWidth="2.3"
      />
      <path
        d={`M${head - 8} 401 h16 v11 l-8 9 l-8 -9 Z`}
        fill="#cf6575"
        stroke={C.ink}
        strokeWidth="1.3"
      />
      <path d="M52 678 h122" stroke="#bdb7aa" strokeWidth="1.3" />
      <circle cx="106" cy="678" r="4" fill={C.paper} stroke="#a29d90" />
      <Txt x={50} y={684} size={17} fill="#aaa494">
        −
      </Txt>
      <Txt x={178} y={684} size={17} fill="#aaa494">
        +
      </Txt>
      <Txt x={1239} y={680} anchor="end" size={15} fill="#b6b0a4">
        草稿 · 时长 0:30
      </Txt>
    </g>
  );
};

const Toolbar: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Box x={26} y={14} w={1228} h={43} />
    {["#cf786f", "#e3ca76", "#91af88"].map((c, i) => (
      <circle
        key={i}
        cx={43 + i * 15}
        cy="35"
        r="4"
        fill={c}
        stroke={C.ink}
        strokeWidth="1"
      />
    ))}
    <g transform="translate(105 35) scale(.19)">
      <Robot x={0} y={0} t={0} />
    </g>
    <Txt x={127} y={42} size={23}>
      小克剪辑_最终版_打死不改(3).mp4
    </Txt>
    <Box x={565} y={20} w={148} h={31} r={5} fill="#35312e" sw={1} />
    <Txt x={639} y={42} size={23} fill="#fffbee" anchor="middle">
      00:00:{String(Math.floor(t)).padStart(2, "0")}:
      {String(Math.floor(t * 30) % 30).padStart(2, "0")}
    </Txt>
    <Txt x={736} y={40} size={17} fill="#a29a8d">
      · 已自动保存
    </Txt>
    <Box x={990} y={22} w={61} h={28} r={6} sw={1.7} />
    <Txt x={1020} y={43} size={19} anchor="middle">
      1080p
    </Txt>
    <Box
      x={1063}
      y={20}
      w={177}
      h={32}
      r={7}
      fill={t > 24 && t < 26 ? C.yellow : t >= 26 ? "#b2c5a9" : C.jade}
      sw={2.1}
    />
    <Txt
      x={1152}
      y={44}
      size={23}
      anchor="middle"
      fill={t > 24 ? C.ink : "#fffef1"}
    >
      {t >= 26
        ? "完成 ✓"
        : t > 25.2
          ? "渲染中 100%"
          : t > 24
            ? "渲染中 99%"
            : "↥ 导出"}
    </Txt>
  </g>
);

const Trash: React.FC<{ t: number }> = ({ t }) => (
  <g
    transform={`translate(490 ${610 - 35 * Math.sin(ramp(t, 7.2, 8) * Math.PI)}) rotate(${Math.sin(t * 30) * 2})`}
  >
    <path
      d="M-35 -43 L-25 45 L28 45 L38 -43 Z"
      fill="#c6ccc4"
      stroke={C.ink}
      strokeWidth="2.5"
    />
    <path
      d="M-21 -34 L-15 37 M0 -34 V37 M22 -34 L17 37"
      stroke="#939d95"
      strokeWidth="4"
    />
    <ellipse
      cy="-43"
      rx="46"
      ry="9"
      fill="#dedfd3"
      stroke={C.ink}
      strokeWidth="2.6"
    />
    <path
      d="M-45 -50 Q2 -76 46 -50"
      fill="#d5d8cf"
      stroke={C.ink}
      strokeWidth="2.7"
    />
    <Sticker x={130} y={37} text="哐当!" size={44} />
    <Txt x={63} y={-21} size={23}>
      拜拜～
    </Txt>
  </g>
);

const actionRobot = (
  t: number,
): { x: number; y: number; target?: [number, number] } => {
  const x = anim(
    t,
    [0, 1.6, 2.1, 5, 8, 11, 13, 14, 15, 20, 22.5, 24, 25.6],
    [200, 200, 200, 210, 210, 245, 150, 380, 530, 500, 820, 1050, 1060],
  );
  let target: [number, number] | undefined;
  if (show(t, 2.15, 4.5)) {
    const n = Math.min(3, Math.floor((t - 2.15) / 0.56)),
      p = ramp(t, 2.15 + n * 0.56, 2.6 + n * 0.56);
    target = [
      mix(94 + (n % 2) * 118, 180 + n * 180, ease(p)),
      mix(145 + Math.floor(n / 2) * 90, 506, ease(p)),
    ];
  } else if (show(t, 5.5, 7.1))
    target = [mix(480, 400, ramp(t, 5.5, 7.1)), 520];
  else if (show(t, 8.65, 10.85))
    target = [
      90 + (Math.floor((t - 8.65) * 1.5) % 2) * 116,
      144 + (Math.floor((t - 8.65) * 1.2) % 3) * 79,
    ];
  else if (show(t, 11.8, 12.65)) target = [150, 154];
  else if (show(t, 15.05, 16.2))
    target = [1019 + 215 * sliderValues(t)[0], 157];
  else if (show(t, 16.4, 18.7)) target = [1019 + 215 * sliderValues(t)[1], 221];
  else if (show(t, 18.9, 19.9)) target = [1019 + 215 * sliderValues(t)[2], 285];
  else if (show(t, 23, 24.3)) target = [1150, 36];
  return {
    x,
    y:
      440 -
      (show(t, 13.3, 14.5) ? Math.abs(Math.sin((t - 13.3) * 5)) * 44 : 0) -
      (show(t, 20, 22.6) ? Math.abs(Math.sin(t * 7)) * 20 : 0),
    target,
  };
};

const Hero: React.FC<{ t: number }> = ({ t }) => {
  const p = ease(ramp(t, 26, 26.65));
  const kind: SceneKind =
    t < 26.8 ? "city" : t < 27.35 ? "ramen" : t < 27.9 ? "cat" : "disco";
  return (
    <g opacity={p}>
      <rect width="1280" height="720" fill={C.paper} opacity=".73" />
      <g
        transform={`translate(${mix(-430, 0, p)} ${Math.sin((1 - p) * 2) * 20}) rotate(-1.6 225 330)`}
      >
        <Box x={44} y={166} w={364} h={324} r={9} fill="#fffef6" sw={2.5} />
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M62 ${216 + i * 29} H391`}
            stroke="#e8e3d8"
            opacity=".6"
            strokeWidth=".8"
          />
        ))}
        <path
          d="M177 156 L272 158 L271 180 L178 178Z"
          fill="#e5bf45"
          opacity=".75"
        />
        <Txt x={73} y={247} size={37}>
          30 秒剪完，
        </Txt>
        <text
          x="73"
          y="360"
          fontSize="77"
          fontFamily="Hand"
          fill={C.ink}
          transform="rotate(-2 73 360)"
        >
          Opus 5.5
        </text>
        <path
          d="M68 384 Q219 356 375 378"
          stroke={C.coral}
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="310"
          strokeDashoffset={310 * (1 - ramp(t, 27, 27.6))}
        />
        {t > 29.25 && (
          <Txt
            x={369}
            y={457}
            size={25}
            anchor="end"
            opacity={ramp(t, 29.25, 29.6)}
          >
            — 小克收工 ✦
          </Txt>
        )}
      </g>
      <Phone
        x={mix(542, 449, p)}
        y={mix(65, 129, p)}
        w={mix(198, 302, p)}
        h={mix(299, 465, p)}
        kind={kind}
        t={t}
        final
      />
      <Robot
        x={1035}
        y={543 + mix(150, 0, p)}
        scale={1.4}
        t={t}
        cool
        celebrate={show(t, 28.2, 28.8)}
      />
      {Array.from({ length: 38 }, (_, i) => {
        const x = 50 + ((i * 127.3) % 1180),
          y = (i * 61.7 + (t - 26) * 50) % 650;
        return (
          <g
            key={i}
            opacity={t < 28.7 ? 0.8 : 0.35}
            transform={`translate(${x} ${y}) rotate(${i * 43 + t * 30})`}
          >
            <path
              d="M-3 -2 h6 v4 h-6Z"
              fill={[C.coral, C.yellow, C.jade, "#9f94bc"][i % 4]}
              stroke={C.ink}
              strokeWidth=".5"
            />
          </g>
        );
      })}
    </g>
  );
};

export const ClaudeEditing: React.FC<{ audio?: boolean }> = ({
  audio = true,
}) => {
  const frame = useCurrentFrame(),
    t = frame / 30;
  const [handle] = useState(() =>
    delayRender("Loading bundled handwriting font"),
  );
  useEffect(() => {
    const face = new FontFace(
      "Hand",
      `url(${staticFile("fonts/LongCang-Regular.ttf")})`,
    );
    face
      .load()
      .then((font) => {
        (document.fonts as FontFaceSet & { add: (face: FontFace) => void }).add(
          font,
        );
        continueRender(handle);
      })
      .catch(() => continueRender(handle));
  }, [handle]);
  const scale = anim(
    t,
    [
      0, 3.1, 4.4, 7.9, 9.3, 11.3, 12, 14.7, 15.5, 19.8, 20.7, 22.8, 23.8, 25.5,
      26,
    ],
    [1, 1, 1.14, 1.14, 1.08, 1.08, 1.32, 1.32, 1.23, 1.23, 1, 1, 1.18, 1.18, 1],
  );
  const focusX = anim(
    t,
    [0, 4.4, 8, 11.3, 12, 14.7, 15.5, 19.8, 20.7, 22.8, 23.8, 25.5, 26],
    [640, 590, 590, 640, 645, 645, 810, 810, 640, 640, 770, 770, 640],
  );
  const focusY = anim(
    t,
    [0, 4.4, 8, 11.3, 12, 14.7, 15.5, 20.7, 23.8, 26],
    [360, 360, 360, 350, 345, 345, 335, 360, 310, 360],
  );
  const kind: SceneKind =
    t < 5.1 ? "city" : t < 10.3 ? "ramen" : t < 14.9 ? "cat" : "disco";
  const actor = actionRobot(t);
  const saturated = show(t, 17.15, 18.2);
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      {audio && <Audio src={staticFile("soundtrack.wav")} />}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="paper">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".72"
              numOctaves="3"
              seed="12"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <clipPath id="draw-on">
            <rect
              width="1280"
              height={anim(t, [0, 0.2, 1.45], [25, 70, 720])}
            />
          </clipPath>
        </defs>
        <rect width="1280" height="720" fill={C.paper} />
        <g
          transform={`translate(640 360) scale(${scale}) translate(${-focusX} ${-focusY})`}
          clipPath="url(#draw-on)"
        >
          <Box x={14} y={5} w={1253} h={708} r={12} />
          <Toolbar t={t} />
          {t > 0.35 && <Library t={t} />}
          {t > 0.65 && t < 26 && (
            <Phone
              x={542}
              y={65}
              w={198}
              h={299}
              kind={kind}
              t={t}
              blank={t < 2.6}
              flip={show(t, 10.2, 11.25) ? Math.PI * ramp(t, 10.2, 11.25) : 0}
              saturation={saturated ? 3 : 1}
              caption={
                show(t, 12.2, 14.9)
                  ? t < 12.75
                    ? "前方"
                    : "前方高能预警"
                  : undefined
              }
            />
          )}
          {t > 0.5 && <Inspector t={t} />}
          {t > 0.9 && <Timeline t={t} />}
          {t > 1.55 && t < 26 && (
            <Robot {...actor} t={t} cool={t > 18.25} angry={saturated} />
          )}
          {show(t, 2.15, 4.5) &&
            Array.from({ length: 4 }, (_, i) => {
              const p = ramp(t, 2.15 + i * 0.56, 2.6 + i * 0.56);
              return (
                p > 0 &&
                p < 1 && (
                  <g
                    key={i}
                    opacity=".92"
                    transform={`translate(${mix(40 + (i % 2) * 118, 135 + i * 180, ease(p))} ${mix(114 + Math.floor(i / 2) * 90, 482, ease(p))}) rotate(${mix(-10, 0, p)})`}
                  >
                    <svg
                      width="108"
                      height="65"
                      viewBox="0 0 220 320"
                      preserveAspectRatio="xMidYMid slice"
                    >
                      <SceneArtwork kind={kinds[i]} t={t} />
                    </svg>
                    <rect
                      width="108"
                      height="65"
                      rx="5"
                      stroke={C.ink}
                      fill="none"
                      strokeWidth="2"
                    />
                  </g>
                )
              );
            })}
          {show(t, 6, 6.9) && (
            <Sticker
              x={450}
              y={455}
              text="刷!"
              size={42}
              color="#eba9bd"
              rotate={-12}
            />
          )}
          {show(t, 7.25, 8.2) && <Trash t={t} />}
          {show(t, 10.8, 11.65) && (
            <Sticker
              x={450}
              y={352}
              text="丝滑入场!"
              size={35}
              color="#9cc6a3"
            />
          )}
          {show(t, 13.25, 14.3) && (
            <g transform={`translate(340 ${568 + Math.sin(t * 20) * 2})`}>
              <Box x={-53} y={-37} w={106} h={73} r={6} fill="#e2ded2" />
              <Box x={-53} y={-44} w={106} h={65} r={6} fill="#fffff7" />
              <text
                x="0"
                y="-4"
                textAnchor="middle"
                fontFamily="sans-serif"
                fontWeight="bold"
                fontSize="25"
              >
                Ctrl+Z
              </text>
            </g>
          )}
          {show(t, 13.45, 14.85) && (
            <g transform="rotate(-9 812 238)">
              <Box
                x={756}
                y={210}
                w={115}
                h={43}
                r={2}
                stroke="#80a488"
                fill="none"
                sw={3}
              />
              <Txt x={813} y={242} size={29} fill="#80a488" anchor="middle">
                已修正
              </Txt>
            </g>
          )}
          {saturated && (
            <g>
              <rect width="1280" height="720" fill="#e34d99" opacity=".13" />
              <Sticker
                x={707}
                y={278}
                text="饱和度:拉满!!"
                color="#f09bba"
                size={56}
                rotate={-6}
              />
            </g>
          )}
          {show(t, 19.2, 20.5) && (
            <g>
              <path
                d="M477 343 Q461 343 461 360 V384 Q461 399 479 399 H500 L511 417 L519 398 H548 Q561 398 561 383 V360 Q561 343 546 343 Z"
                fill="#fffff7"
                stroke={C.ink}
                strokeWidth="2.5"
              />
              <Txt x={511} y={382} size={31} anchor="middle">
                稳了
              </Txt>
            </g>
          )}
          {show(t, 21, 22.5) && (
            <Sticker x={835} y={436} text="卡点!" color="#a2c7a0" size={40} />
          )}
          {show(t, 25.1, 25.9) && (
            <Sticker x={1025} y={390} text="BONK!" size={43} />
          )}
        </g>
        {t >= 26 && <Hero t={t} />}
        <rect
          width="1280"
          height="720"
          filter="url(#paper)"
          opacity=".035"
          style={{ mixBlendMode: "multiply" }}
        />
      </svg>
    </AbsoluteFill>
  );
};
