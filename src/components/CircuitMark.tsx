import { motion, useReducedMotion } from "framer-motion";

type CircuitMarkProps = {
  className?: string;
  divider?: boolean;
};

const paths = [
  { d: "M40 150H370", tone: "light" },
  { d: "M30 250H90L190 60H290", tone: "light" },
  { d: "M130 250L220 205H370", tone: "blue" },
];

const nodes = [
  { cx: 40, cy: 150, r: 24, tone: "light" },
  { cx: 370, cy: 150, r: 18, tone: "light" },
  { cx: 310, cy: 60, r: 44, tone: "mustard" },
  { cx: 40, cy: 250, r: 30, tone: "mustard" },
];

export function CircuitMark({ className = "", divider = false }: CircuitMarkProps) {
  const reduceMotion = useReducedMotion();
  const visibilityProps = divider
    ? { whileInView: "visible", viewport: { once: true, amount: 0.5 } }
    : { animate: "visible" };

  return (
    <motion.svg
      className={`circuit-mark ${divider ? "circuit-mark--divider" : ""} ${className}`}
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      initial={reduceMotion ? false : "hidden"}
      {...visibilityProps}
    >
      {paths.map((path, index) => (
        <motion.path
          key={path.d}
          d={path.d}
          className={`circuit-mark__path circuit-mark__path--${path.tone}`}
          strokeWidth={12}
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            visible: {
              pathLength: 1,
              opacity: 1,
              transition: {
                pathLength: {
                  duration: reduceMotion ? 0 : 1.35,
                  delay: reduceMotion ? 0 : 0.25 + index * 0.2,
                  ease: [0.65, 0, 0.35, 1],
                },
                opacity: {
                  duration: reduceMotion ? 0 : 0.15,
                  delay: reduceMotion ? 0 : 0.25 + index * 0.2,
                },
              },
            },
          }}
        />
      ))}

      {nodes.map((node, index) => (
        <motion.g
          key={`${node.cx}-${node.cy}`}
          style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            visible: {
              scale: 1,
              opacity: 1,
              transition: {
                duration: reduceMotion ? 0 : 0.55,
                delay: reduceMotion ? 0 : 1 + index * 0.12,
                ease: [0.34, 1.56, 0.64, 1],
              },
            },
          }}
        >
          <motion.g
            style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
            animate={
              !reduceMotion && node.tone === "mustard"
                ? { scale: [1, 1.075, 1], opacity: [1, 0.86, 1] }
                : {}
            }
            transition={{
              duration: 3.4,
              delay: 2.1 + index * 0.25,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              className={`circuit-mark__node circuit-mark__node--${node.tone}`}
            />
          </motion.g>
        </motion.g>
      ))}
    </motion.svg>
  );
}
