import { Arrowheads, Edge, Node } from "./parts";
import styles from "./Diagram.module.css";

// The planner's cycle: a route over the lane map, the predicted paths turned
// into blocked stretches of it, and a search for the cheapest speed plan and
// sideways shift. The car drives the first 0.1 s and the cycle starts again
// from where it now is (the accent loop).
const ID = "dg-planner";
const ARROW = `${ID}-arrow`;
const ARROW_ACCENT = `${ID}-arrow-accent`;

export function PlannerDiagram({ label }: { label: string }) {
  return (
    <div className={styles.scroll}>
      <svg viewBox="0 0 690 466" className={`${styles.svg} ${styles.wide}`} role="img" aria-label={label}>
        <Arrowheads id={ID} />

        <Node x={320} y={0} w={260} lines={["Recorded scene", "lane map, road users, signals"]} />
        <Edge d="M 320 58 L 320 88" marker={ARROW} />
        <Node x={320} y={90} w={260} lines={["Route", "Dijkstra over the lane graph"]} />
        <Edge d="M 320 148 L 320 178" marker={ARROW} />
        <Node x={320} y={180} w={260} lines={["Obstacles", "predicted paths become blocked", "stretches of the route"]} />
        <Edge d="M 320 256 L 320 286" marker={ARROW} />
        <Node x={320} y={288} w={260} lines={["Speed and sideways shift", "cheapest feasible candidate", "over the next 8 s"]} />
        <Edge d="M 320 364 L 320 394" marker={ARROW} />
        <Node x={320} y={396} w={260} lines={["Drive", "the first 0.1 s of the plan"]} />

        {/* The car's new position starts the next cycle. */}
        <Edge d="M 450 425 L 662 425 L 662 119 L 452 119" marker={ARROW_ACCENT} accent />
        <text x={676} y={272} textAnchor="middle" transform="rotate(90 676 272)" className={styles.loopLabel}>
          new position, every 0.1 s
        </text>
      </svg>
    </div>
  );
}
