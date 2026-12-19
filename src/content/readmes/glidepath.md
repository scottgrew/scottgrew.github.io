Flight software in C++ that takes off, flies and lands a simulated Cessna 172.

It lands itself on runway 31 at Palo Alto airport in crosswinds up to 10 knots, within 1.5 m of the centerline.

## Method

![Diagram of how glidepath fits together](/media/diagrams/glidepath.svg)

- **Position tracking:** Kalman filter for position and speed, Mahony filter for attitude.
- **Guidance:** follows the flight plan, then the glideslope, flare and braking.
- **Autopilot:** PI loops that move the controls 40 times a second.

The aircraft is simulated in [JSBSim](https://github.com/JSBSim-Team/jsbsim).
