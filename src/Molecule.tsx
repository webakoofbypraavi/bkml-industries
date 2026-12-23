import { motion, useReducedMotion } from "framer-motion";

// Decorative glass model, independent of the catalogue's chemical identities.
const atoms = [
  [235, 247, 72],
  [130, 128, 44],
  [376, 164, 54],
  [148, 370, 48],
  [358, 360, 30],
  [61, 186, 20],
  [196, 55, 22],
  [436, 238, 24],
  [68, 320, 21],
  [267, 435, 18],
] as const;
const bonds = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 5],
  [1, 6],
  [2, 7],
  [3, 8],
  [3, 9],
] as const;
export function Molecule({ scene, paused }: { scene: number; paused: boolean }) {
  const reduce = useReducedMotion();
  return (
    <div className="model" aria-hidden="true">
      <motion.svg
        viewBox="0 0 500 500"
        animate={{ rotate: reduce ? 0 : [0, 42, -32][scene]!, scale: scene === 1 ? 0.92 : 1 }}
        transition={{ duration: reduce ? 0 : 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <defs>
          {["#00c2c6", "#ff9213", "#8bccff"].map((color, i) => (
            <radialGradient id={"glass" + i} key={color} cx="39%" cy="32%" r="70%">
              <stop stopColor="#e6ffff" stopOpacity=".58" />
              <stop offset=".25" stopColor={color} stopOpacity=".62" />
              <stop offset=".62" stopColor="#021c32" stopOpacity=".87" />
              <stop offset=".83" stopColor={color} stopOpacity=".88" />
              <stop offset=".95" stopColor="#fff" />
              <stop offset="1" stopColor={color} />
            </radialGradient>
          ))}
          <radialGradient id="shine">
            <stop stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="drift" style={{ animationPlayState: paused ? "paused" : "running" }}>
          <circle
            cx="250"
            cy="250"
            r="226"
            fill="none"
            stroke="white"
            strokeOpacity=".42"
            strokeDasharray="1 7"
            strokeWidth="2"
          />
          {bonds.map(([a, b]) => (
            <g key={b}>
              {[16, 12, 4].map((width, k) => (
                <line
                  key={width}
                  x1={atoms[a][0]}
                  y1={atoms[a][1]}
                  x2={atoms[b][0]}
                  y2={atoms[b][1]}
                  stroke={["#eaffff99", "#04263bda", "#b9edff"][k]}
                  strokeWidth={width}
                />
              ))}
            </g>
          ))}
          {atoms.map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${r / 100})`}>
              <circle
                r="99"
                stroke="#f0ffff"
                strokeWidth="2"
                fill={"url(#glass" + ((i + scene) % 3) + ")"}
              />
              <ellipse
                cx="-40"
                cy="-56"
                rx="43"
                ry="17"
                transform="rotate(-35 -40 -56)"
                fill="url(#shine)"
              />
              <path
                d="M-76 -33 Q-60 -76 -14 -82 M32 77 Q72 64 81 25"
                stroke="white"
                strokeOpacity=".8"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              />
              <circle cx="53" cy="-62" r="6" fill="white" />
            </g>
          ))}
        </g>
      </motion.svg>
    </div>
  );
}
