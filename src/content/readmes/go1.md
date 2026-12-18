A simulated Unitree Go1 robot dog that walks to a target. C++ implementation of [Whole-Body Model-Predictive Control of Legged Robots with MuJoCo](https://arxiv.org/abs/2503.04613).

## Method

![Diagram of how go1 fits together](/media/diagrams/go1.svg)

- The planner uses iLQR. It picks targets for 12 joints over the next 0.35 s, up to about 150 times a second on a laptop.
- Foot contact uses a custom Newton solver, and most derivatives are calculated directly through it.
- The controller turns the latest plan into joint commands 333 times a second, and corrects for drift from the plan.
- Position tracking uses a contact-aided invariant Kalman filter on motion sensors, joint angles and foot contacts.
- The planner, controller and simulator run at the same time on separate threads.

## Results

- Walks 4 m in about 9 seconds, at up to 0.5 m/s.
- Position estimate stays within 1.5 cm of the true position over the walk.
- Picks the same steps as the authors' code over 20 plans in a row.

## Next phase

- Push recovery
- Carrying a payload
- Rough ground
- More accurate position tracking while trotting
