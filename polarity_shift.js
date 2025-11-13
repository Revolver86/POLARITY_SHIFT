// POLARITY_SHIFT: Fear to Faith
// A Strudel composition encoding transformation from fear to faith
// Tempo: 138 BPM | Key: D Major/Lydian | Duration: ~2:30

setcps(138/60/4)

// ============================================
// MUSICAL CONSTANTS
// ============================================

// D Major scale (solar, confident)
const dMajor = "d3 e3 fs3 g3 a3 b3 cs4 d4"
const dMajorHigh = "d4 e4 fs4 g4 a4 b4 cs5 d5"

// D Lydian (mystical uplift with raised 4th)
const dLydian = "d3 e3 fs3 gs3 a3 b3 cs4 d4"
const dLydianHigh = "d4 e4 fs4 gs4 a4 b4 cs5 d5"

// Chord voicings in D major
const chordProg = "<d3'maj7 a3'maj7 b3'm7 g3'maj7>"

// ============================================
// PART 1: GROUNDED BEGINNING (0:00 - 0:30)
// Stable foundation, rooted presence, establishing trust
// ============================================

const groundedBass = s("square")
  .note("d2 d2 ~ d2")
  .lpf(800)
  .gain(0.6)
  .room(0.2)

const gentlePad = s("sawtooth")
  .note(chordProg)
  .slow(4)
  .lpf(1200)
  .gain(0.3)
  .room(0.4)
  .delay(0.5)

const minimalKick = s("bd")
  .euclid(3, 8)
  .gain(0.5)

const grounded = stack(
  groundedBass,
  gentlePad,
  minimalKick
).slow(8) // 8 bars = ~30 seconds

// ============================================
// PART 2: GRADUAL ASCENSION (0:30 - 1:15)
// Building power, shedding fear, momentum increasing
// ============================================

const risingBass = s("square")
  .note("d2 a2 b2 g2")
  .lpf(1000)
  .gain(0.65)
  .room(0.2)

const risingPad = s("sawtooth")
  .note(chordProg)
  .slow(2)
  .lpf(sine.range(1200, 2400).slow(8))
  .gain(0.35)
  .room(0.5)
  .delay(0.4)

const buildingLead = s("triangle")
  .note("<d4 e4 fs4 a4> <e4 fs4 gs4 b4>")
  .lpf(2000)
  .gain(0.4)
  .delay(0.3)
  .room(0.3)

const growingDrums = stack(
  s("bd").euclid(5, 8).gain(0.6),
  s("sd").euclid(3, 8, 2).gain(0.5),
  s("hh").euclid(7, 8).gain(0.25)
)

const ascension = stack(
  risingBass,
  risingPad,
  buildingLead.late(8), // Introduce lead after first section
  growingDrums
).slow(12) // 12 bars = ~45 seconds

// ============================================
// PART 3: PEAK EMBODIMENT (1:15 - 1:45)
// Full power without hesitation, climactic arrival
// ============================================

const powerBass = s("square")
  .note("d2 d2 a2 a2 b2 b2 g2 g2")
  .lpf(1200)
  .resonance(2)
  .gain(0.7)
  .room(0.2)

const fullPad = s("sawtooth")
  .note(chordProg)
  .lpf(2800)
  .gain(0.4)
  .room(0.6)
  .delay(0.3)

const peakLead = s("triangle")
  .note(cat(
    "d5 fs5 a5 d6", // Ascending power
    "cs5 e5 a5 cs6", // Lydian lift
    "b4 d5 fs5 b5", // Harmonic strength
    "g4 b4 d5 g5"  // Resolution preparation
  ))
  .lpf(3500)
  .gain(0.5)
  .delay(0.25)
  .room(0.4)
  .pan(sine.slow(4)) // Spatial movement

const crystallineHigh = s("sine")
  .note(cat("d6 a6 fs6 b6"))
  .gain(0.25)
  .room(0.7)
  .delay(0.5)
  .hpf(2000) // Keep it crystalline and high

const fullDrums = stack(
  s("bd").euclid(7, 8).gain(0.7),
  s("sd").euclid(4, 8, 2).gain(0.6),
  s("hh").euclid(11, 16).gain(0.3),
  s("oh").euclid(5, 16, 3).gain(0.35)
)

const peak = stack(
  powerBass,
  fullPad,
  peakLead,
  crystallineHigh,
  fullDrums
).slow(8) // 8 bars = ~30 seconds

// ============================================
// PART 4: INTEGRATION/RESOLUTION (1:45 - end)
// New state becomes natural, confident landing
// ============================================

const integrationBass = s("square")
  .note("d2 ~ a2 ~ d2 ~ g2 ~")
  .lpf(1000)
  .gain(0.65)
  .room(0.3)

const resolvedPad = s("sawtooth")
  .note("d3'maj7")
  .slow(2)
  .lpf(sine.range(1500, 2200).slow(8))
  .gain(0.4)
  .room(0.7)
  .delay(0.6)

const peacefulLead = s("sine")
  .note("<d5 fs5 a5 d6>")
  .slow(2)
  .gain(0.4)
  .room(0.6)
  .delay(0.4)

const simplifiedDrums = stack(
  s("bd").euclid(5, 8).gain(0.55),
  s("hh").euclid(8, 16).gain(0.25)
)

const integration = stack(
  integrationBass,
  resolvedPad,
  peacefulLead,
  simplifiedDrums,
  // Final crystalline affirmation
  s("sine").note("d6").slow(8).gain(0.2).room(0.9)
).slow(8) // 8 bars = ~30 seconds

// ============================================
// COMPLETE COMPOSITION
// Assembled in sequence to create the full arc
// ============================================

cat(
  grounded,      // Part 1: Grounded Beginning
  ascension,     // Part 2: Gradual Ascension
  peak,          // Part 3: Peak Embodiment
  integration    // Part 4: Integration/Resolution
).pianoroll()
