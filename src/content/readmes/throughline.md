A C++ lidar tracker for the Waymo Open Dataset. The input is a detector's 3D boxes for cars, pedestrians and cyclists. The output is a track for each object: one ID across scans, a speed, and a predicted path for the next 3 seconds.

## Results

MOTA on 152 Waymo validation scenes that were not used for tuning, with CasA's published detections, measured with Waymo's evaluator. MOTA is 1 minus the rate of missed objects, false objects and ID swaps.

| cars | pedestrians | cyclists |
|---|---|---|
| 0.594 | 0.623 | 0.605 |

## Method

![Diagram of how throughline fits together](/media/diagrams/throughline.svg)

Position and speed are estimated with one Kalman filter per track. In every scan, boxes are matched to the closest predicted track of the same class, high-scoring boxes first. Low-scoring boxes are only used to continue existing tracks. Tracks without a box in the current scan are not reported, and are deleted after five scans in a row without one.
