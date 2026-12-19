// shots.js — deterministic screenshot setups (?shot=cover|cockpit|mission|landing&seed=1).
// Each one places the real aircraft in a real gameplay state — same physics values, same
// renderer, same HUD — then freezes the clock so the four screenshots are reproducible.
// Nothing here draws anything; it only deals the pilot a good hand. v2 deals better hands:
// a hard bank toward the gold ring over the coast for the cover, the parcel already away
// under its parachute for the mail drop, and short final down the approach lights.

export function applyShot(g, name) {
  const f = g.f;
  g.menu = false;
  g.paused = false;
  g.frozen = true;
  g.now = 10;
  f.crashed = false;
  f.airborne = true;
  f.propAngle = 0.7;
  f.message = '';
  f.messageUntil = 0;

  if (name === 'cover') {
    // Chase view banked hard toward gold Ring 1: sea and lighthouse to port, harbour
    // town and runway to starboard, the ring dead ahead, instruments lit below.
    Object.assign(f, { x: -305, y: 278, z: -455, heading: 0.40, pitch: 0.05, roll: 0.44,
      speed: 48, throttle: 0.80, fuel: 82, damage: 6, flaps: false, vy: 2.4 });
    startMissionAt(g, 0, 0);
  } else if (name === 'cockpit') {
    // From the pilot's seat: full dashboard, yoke, cowl and prop arc, ring centred
    // in the windshield with the town sliding past to starboard.
    Object.assign(f, { x: -125, y: 302, z: -265, heading: 0.42, pitch: 0.03, roll: 0.20,
      speed: 46, throttle: 0.76, fuel: 76, damage: 4, flaps: false, vy: 1.6 });
    g.mode = 'cockpit';
    startMissionAt(g, 0, 0);
  } else if (name === 'mission') {
    // Mail Drop, parcel away: the parachute drifts east of the bullseye while the
    // tanks sit at 17% — the drop and the fuel decision in one frame.
    Object.assign(f, { x: 1740, y: 322, z: 700, heading: 0.50, pitch: -0.02, roll: -0.34,
      speed: 44, throttle: 0.70, fuel: 17, damage: 12, flaps: false, vy: 0.2 });
    startMissionAt(g, 1, 0);
    g.mission.parcel = 'falling';
    g.mission.parcelPos = { x: 2190, y: 252, z: 1190 };
    g.mission.parcelVel = { x: 12, y: -8, z: 14 };
    f.message = 'Parcel away — now nurse 17% fuel home to Arunika Field.';
    f.messageUntil = 999;
  } else if (name === 'landing') {
    // Short final for runway 36 down the lead-in lights: flaps down, 66 kt,
    // threshold stripes, touchdown marks and PAPI ahead, town to starboard.
    Object.assign(f, { x: -195, y: 74, z: -725, heading: 0.22, pitch: -0.045, roll: 0.14,
      speed: 34, throttle: 0.32, fuel: 58, damage: 9, flaps: true, vy: -1.7 });
    startMissionAt(g, 2, 0);
    f.message = 'Final — flaps down, 66 kt, aim past the numbers.';
    f.messageUntil = 999;
  }
  g.mission.score = name === 'cover' ? 0 : name === 'cockpit' ? 250 : name === 'mission' ? 700 : 1450;
}

function startMissionAt(g, index, ring) {
  g.mission.index = index;
  g.mission.ring = ring;
  g.mission.ringsDone = ring;
  g.mission.startedAt = g.now - 42;
  g.mission.done = false;
  g.mission.result = '';
}
