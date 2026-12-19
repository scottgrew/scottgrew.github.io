C++ motion planner for a self-driving car, tested on recorded Waymo Open Motion Dataset scenes. Every 0.1 s it plans the next 8 s: a route over the lane map, a speed plan around the other road users' predicted paths, and a sideways shift when something sits in the lane. The car then drives the first 0.1 s of that plan and plans again.

## Results

Closed loop over 287 scenes of 8 s each: the planner drives, and every other road user replays the recording. The rows differ only in where the planner gets the other road users' future paths.

| predicted paths from | collisions | at fault | mean progress |
|---|---|---|---|
| the recording itself (perfect) | 10 | 2 | 0.90 |
| MotionNet | 24 | 3 | 0.82 |
| constant velocity | 20 | 4 | 0.87 |

A collision is at fault when the planner's car runs into another road user with its front or side, or into one that is standing still. The rest are contacts from behind or while the planner's car is stopped; replayed road users cannot react to it. Progress is the share of the human driver's distance that the planner's car covers, over the 224 scenes where the human moved at least 1 m.

In every row the car runs 1 red light and leaves the road in 4 scenes. One planning cycle takes 0.3 ms at the median and 0.8 ms at the 99th percentile on a laptop.

MotionNet's predictions do no better here than assuming everyone keeps their current velocity. With either, most collisions are contacts from behind: 16 of 24 and 11 of 20, against 4 of 10 with perfect predictions.

## Method

![Diagram of how the planner fits together](/media/diagrams/planner.svg)

### Route

The lane map is a graph of lane pieces joined by successors and lane changes. Dijkstra's algorithm finds the cheapest path from the lane under the car to the lane where the human driver ended, with a lane change costing 20 m. The route is resampled every 0.5 m into a reference line.

### Obstacles

Each predicted path of each road user is projected onto the reference line as a box per 0.1 s step. The boxes that enter the car's corridor become blocked stretches of the line at that time step. A red light is a wall at its stop line.

### Speed

The speed plan is one polynomial in time. The search tries 7 end speeds and 8 durations for cruising, plus targets that follow the car ahead, and drops every candidate that enters a blocked stretch, comes within 2 m of another road user, or brakes harder than 8 m/s². The cheapest remaining candidate wins, by a cost on speed below the limit, acceleration, jerk and closeness to the car ahead. When nothing is feasible the plan is a full stop.

### Sideways shift

The same search runs for 7 end offsets from the lane centre, up to 1.5 m either side, each over two lengths. Offsets that put the same boxes in the corridor share one speed plan. A shift costs by its size, is dropped when its sideways acceleration would pass 3 m/s², and leaving the road costs by how early it happens.

### Closing the loop

Each cycle continues the previous plan's speed, acceleration, path and route instead of starting from the measured state. Before this the car pulled away at 0.05 m/s² because every cycle restarted from a lagging acceleration. Without it the car collides in 57 of the 287 scenes with perfect predictions; with it, in 10.

## Limitations

- The other road users replay the recording, so they do not react to the planner's car. Most collisions in the table are a replayed car driving into it from behind.
- The MotionNet rows need MotionNet's predictions at every step for every road user within 60 m of the car. The public [MotionNet](https://github.com/scottgrew/MotionNet-avPrediction) repository does not write those files yet.
- The 287 scenes are one validation shard. The cost weights were set once and not tuned on it, but the fixes that closed the loop were found on these same scenes.
