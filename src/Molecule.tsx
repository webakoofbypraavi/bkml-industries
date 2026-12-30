import { motion, useReducedMotion } from "framer-motion";

// Abstract chemical network, intentionally decorative rather than a real molecule.
const nodes = [
  { x: 248, y: 246, r: 25, tone: "teal" },
  { x: 151, y: 190, r: 14, tone: "white" },
  { x: 342, y: 180, r: 17, tone: "gold" },
  { x: 358, y: 286, r: 12, tone: "white" },
  { x: 256, y: 354, r: 16, tone: "teal" },
  { x: 135, y: 310, r: 10, tone: "gold" },
  { x: 80, y: 128, r: 8, tone: "teal" },
  { x: 419, y: 112, r: 9, tone: "teal" },
  { x: 434, y: 354, r: 8, tone: "gold" },
  { x: 190, y: 430, r: 9, tone: "white" },
  { x: 62, y: 408, r: 7, tone: "teal" },
] as const;

const bonds = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 6], [2, 7], [3, 8], [4, 9], [5, 10],
  [1, 5], [2, 3], [3, 4], [4, 5],
] as const;

const tone = {
  teal: { stroke: "#43e4d4", fill: "#35d3c322" },
  gold: { stroke: "#F7A317", fill: "#F7A31722" },
  white: { stroke: "#f4fbff", fill: "#f4fbff20" },
};

export function Molecule({ scene, paused }: { scene: number; paused: boolean }) {
  const reduce = useReducedMotion();
  return (
    <div className="model" aria-hidden="true">
      <motion.svg
        viewBox="0 0 500 500"
        animate={{ rotate: reduce ? 0 : [0, 5, -4][scene]!, scale: scene === 1 ? 0.94 : 1 }}
        transition={{ duration: reduce ? 0 : 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <g className={`drift ${paused || reduce ? "is-paused" : ""}`} style={{ animationPlayState: paused || reduce ? "paused" : "running" }}>
          <path
            d="M250 51 414 145 414 334 250 429 86 334 86 145Z"
            fill="none"
            stroke="#eafaff"
            strokeOpacity=".14"
            strokeWidth="1.5"
            strokeDasharray="3 9"
          />
          <circle cx="248" cy="246" r="72" fill="none" stroke="#43e4d4" strokeOpacity=".14" strokeWidth="1" />
          <circle cx="248" cy="246" r="108" fill="none" stroke="#eafaff" strokeOpacity=".1" strokeWidth="1" strokeDasharray="2 10" />
          {bonds.map(([a, b], index) => (
            <line
              key={`${a}-${b}`}
              className="bond-line"
              style={{ animationDelay: `${index * 90}ms` }}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
              stroke={index % 4 === 0 ? "#43e4d4" : "#eafaff"}
              strokeOpacity={index < 5 ? ".72" : ".38"}
              strokeWidth={index < 5 ? "2" : "1.5"}
              strokeLinecap="round"
            />
          ))}
          {nodes.map((node, index) => {
            const colors = tone[node.tone];
            return (
              <g className={index === 0 ? "atom-node atom-core" : "atom-node"} key={`${node.x}-${node.y}`}>
                <circle cx={node.x} cy={node.y} r={node.r + (index === 0 ? 8 : 5)} fill="none" stroke={colors.stroke} strokeOpacity={index === 0 ? ".3" : ".2"} strokeWidth="1" />
                <circle cx={node.x} cy={node.y} r={node.r} fill={colors.fill} stroke={colors.stroke} strokeOpacity={index === 0 ? ".96" : ".78"} strokeWidth={index === 0 ? "2.5" : "1.75"} />
                {index === 0 && <circle cx={node.x} cy={node.y} r="5" fill="#e8fffb" fillOpacity=".92" />}
              </g>
            );
          })}
        </g>
      </motion.svg>
    </div>
  );
}
