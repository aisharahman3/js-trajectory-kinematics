# trajectory-kinematics

Small, dependency-free helpers for **drag-free (ideal) projectile motion**.

If you need aerodynamic drag, spin or wind this is not the library for you —
these are the textbook parabolic-trajectory equations. They are fast, exact and
good enough for games, teaching material and back-of-the-envelope estimates.

All quantities are SI: metres, seconds, m/s and **radians**. Every function
takes an optional trailing `g` argument so you can model other bodies (the Moon
is `1.62`, Mars is `3.72`).

## Install

```
npm install trajectory-kinematics
```

## Usage

```js
import { range, apex, timeOfFlight, positionAt, degToRad } from 'trajectory-kinematics';

const speed = 30;                 // m/s
const angle = degToRad(45);

range(speed, angle);              // ~91.74 m
apex(speed, angle);               // ~22.94 m
timeOfFlight(speed, angle);       // ~4.33 s
positionAt(speed, angle, 1.0);    // { x: 21.2, y: 16.3 }
```

### Firing to hit a range

```js
import { angleForRange, radToDeg } from 'trajectory-kinematics';

const a = angleForRange(50, 100); // low-angle solution, radians
radToDeg(a);                      // ~11.3 deg
```

`angleForRange` returns `NaN` if the target is beyond the projectile's maximum
reach (`v^2 / g`).

## API

| Function | Returns |
| --- | --- |
| `timeOfFlight(v, θ, g?)` | seconds until it returns to launch height |
| `range(v, θ, g?)` | horizontal distance on flat ground |
| `apex(v, θ, g?)` | maximum height above launch |
| `positionAt(v, θ, t, g?)` | `{ x, y }` |
| `velocityAt(v, θ, t, g?)` | `{ vx, vy }` |
| `angleForRange(v, R, g?)` | low launch angle, or `NaN` |
| `degToRad` / `radToDeg` | angle conversion |

`G` (9.80665) is exported for convenience.

## License

MIT
