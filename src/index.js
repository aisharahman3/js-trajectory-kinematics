// trajectory-kinematics
// Ballistic (drag-free) projectile motion helpers.
//
// Everything works in SI units unless noted:
//   distances in metres, speeds in m/s, angles in radians, time in seconds.
// Standard gravity is used by default but every function lets you override it,
// which is handy for lunar / Martian scenarios.

export const G = 9.80665; // standard gravity, m/s^2 (CODATA / ISO 80000-3)

const TAU = Math.PI * 2;

function assertFinite(name, v) {
  if (typeof v !== 'number' || !Number.isFinite(v)) {
    throw new TypeError(`${name} must be a finite number, got ${v}`);
  }
}

/**
 * Time the projectile spends in the air before returning to launch height.
 * Derived from v_y = v0*sin(theta) and t = 2*v_y/g.
 */
export function timeOfFlight(speed, angle, g = G) {
  assertFinite('speed', speed);
  assertFinite('angle', angle);
  return (2 * speed * Math.sin(angle)) / g;
}

/** Horizontal range over flat ground: R = v0^2 * sin(2*theta) / g. */
export function range(speed, angle, g = G) {
  assertFinite('speed', speed);
  assertFinite('angle', angle);
  return (speed * speed * Math.sin(2 * angle)) / g;
}

/** Peak height above the launch point: H = (v0*sin(theta))^2 / (2*g). */
export function apex(speed, angle, g = G) {
  const vy = speed * Math.sin(angle);
  return (vy * vy) / (2 * g);
}

/**
 * Position at time t, measured from the launch point.
 * Returns { x, y }. y can go negative once the projectile passes the
 * launch height (useful when firing off a cliff).
 */
export function positionAt(speed, angle, t, g = G) {
  assertFinite('t', t);
  const x = speed * Math.cos(angle) * t;
  const y = speed * Math.sin(angle) * t - 0.5 * g * t * t;
  return { x, y };
}

/** Velocity vector at time t. Returns { vx, vy }. */
export function velocityAt(speed, angle, t, g = G) {
  assertFinite('t', t);
  return {
    vx: speed * Math.cos(angle),
    vy: speed * Math.sin(angle) - g * t,
  };
}

/**
 * The launch angle that maximises range for a given speed is always 45 deg
 * (pi/4) on flat ground — but if you want to *hit* a target range you
 * generally have two solutions. This returns the low (direct-fire) one.
 * Returns NaN when the target is out of reach.
 */
export function angleForRange(speed, targetRange, g = G) {
  assertFinite('speed', speed);
  assertFinite('targetRange', targetRange);
  const s = (targetRange * g) / (speed * speed);
  if (s < -1 || s > 1) return NaN;
  return 0.5 * Math.asin(s);
}

export function degToRad(deg) {
  return (deg / 360) * TAU;
}

export function radToDeg(rad) {
  return (rad / TAU) * 360;
}
