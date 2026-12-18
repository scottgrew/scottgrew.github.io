import { Arrowheads, Edge, Node } from "./parts";
import styles from "./Diagram.module.css";

// Go1's loop: the planner's plan goes to the controller, whose joint
// commands move the simulated robot; the robot's position and joint angles
// go back to the planner and the controller (the accent loop).
const ID = "dg-go1";
const ARROW = `${ID}-arrow`;
const ARROW_ACCENT = `${ID}-arrow-accent`;

export function Go1Diagram({ label }: { label: string }) {
  return (
    <div className={styles.scroll}>
      <svg viewBox="0 0 690 356" className={`${styles.svg} ${styles.wide}`} role="img" aria-label={label}>
        <Arrowheads id={ID} />

        <Node x={320} y={0} w={160} lines={["Target"]} />
        <Edge d="M 320 40 L 320 70" marker={ARROW} />
        <Node x={320} y={72} w={250} lines={["Planner", "iLQR over the next 0.35 s,", "about 55 times a second"]} />
        <Edge d="M 320 148 L 320 180" marker={ARROW} />
        <Node x={320} y={182} w={250} lines={["Controller", "joint commands", "333 times a second"]} />
        <Edge d="M 320 258 L 320 290" marker={ARROW} />
        <Node x={320} y={292} w={250} lines={["Simulated robot", "Unitree Go1"]} />

        {/* The robot's state feeds the planner and the controller. */}
        <Edge d="M 445 321 L 662 321 L 662 110 L 447 110" marker={ARROW_ACCENT} accent />
        <Edge d="M 662 220 L 447 220" marker={ARROW_ACCENT} accent />
        <text x={676} y={215} textAnchor="middle" transform="rotate(90 676 215)" className={styles.loopLabel}>
          position and joint angles
        </text>
      </svg>
    </div>
  );
}
