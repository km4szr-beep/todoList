// The 13 phases of the Duender 3D printer build, in order
export const phases = [
  "1. Test the donors (before buying anything)",
  "2. Strip and count",
  "3. Buy",
  "4. Print (ABS/ASA, enclosed Ender 3 Max, ventilated)",
  "5. Frame (p. 6–16)",
  "6. Z axis and bed (p. 17–21)",
  "7. XY gantry (p. 22–33)",
  "8. Belts and toolhead (p. 40–44; toolhead from our README)",
  "9. Electronics",
  "10. Klipper",
  "11. First power and checks (p. 70–85; stay with it, extinguisher in reach)",
  "12. First prints and tuning",
  "13. Later, none of it needed to print",
];

// Every build task. isGate marks a check that must pass before moving on
export const buildTasks = [
  // 1. Test the donors (before buying anything)
  {
    id: 1,
    phase: "1. Test the donors (before buying anything)",
    text:
      "Power each of the 4 Enders. Record: PSU gives 24 V, bed heats, all motors turn, board version, lead screws straight.",
    isGate: false,
    done: false,
  },
  {
    id: 2,
    phase: "1. Test the donors (before buying anything)",
    text: "Do not open the PSUs. Check the mains selector says 115 V.",
    isGate: false,
    done: false,
  },
  {
    id: 3,
    phase: "1. Test the donors (before buying anything)",
    text:
      "Pick the best two as donors. Keep the other two whole until this printer runs.",
    isGate: false,
    done: false,
  },
  {
    id: 4,
    phase: "1. Test the donors (before buying anything)",
    text:
      "Bench-test two v1.1.4 boards: USB connects, all 4 drivers move a motor, thermistor reads room temperature, heater and fan outputs switch.",
    isGate: false,
    done: false,
  },
  {
    id: 5,
    phase: "1. Test the donors (before buying anything)",
    text:
      "Power off before plugging or unplugging anything, fans included. That is what killed the SKR.",
    isGate: false,
    done: false,
  },
  {
    id: 6,
    phase: "1. Test the donors (before buying anything)",
    text:
      "Meter the ET4 probe signal wire on 24 V, metal near and away. Above 5 V = needs the blocking diode.",
    isGate: false,
    done: false,
  },
  {
    id: 7,
    phase: "1. Test the donors (before buying anything)",
    text:
      "Check the H2 V2S: heater and thermistor resistance, motor turns, heatsink fan runs, heater marked 24 V.",
    isGate: false,
    done: false,
  },
  {
    id: 8,
    phase: "1. Test the donors (before buying anything)",
    text:
      "Read the 5015 label (24 V). Measure lug spacing, outlet size and depth.",
    isGate: false,
    done: false,
  },
  {
    id: 9,
    phase: "1. Test the donors (before buying anything)",
    text:
      "GATE: two good boards, one good PSU, one good bed, two good 42-34 motors, two good 42-40 motors, H2 and probe alive.",
    isGate: true,
    done: false,
  },
  // 2. Strip and count
  {
    id: 10,
    phase: "2. Strip and count",
    text: "Photograph wiring, then strip the two donors.",
    isGate: false,
    done: false,
  },
  {
    id: 11,
    phase: "2. Strip and count",
    text:
      "Sort extrusions (p. 7): 4× 4040 290, 4× 2040 400, 2× 2040 330, 2× 2020 345, 2× 2020 330.",
    isGate: false,
    done: false,
  },
  {
    id: 12,
    phase: "2. Strip and count",
    text:
      "Pull a fifth 2020 for the 300 mm X beam from a spare donor. Cut ends square.",
    isGate: false,
    done: false,
  },
  {
    id: 13,
    phase: "2. Strip and count",
    text:
      "Set aside a 2020 piece of 350 mm or more if one exists (Medusa front brace, later).",
    isGate: false,
    done: false,
  },
  {
    id: 14,
    phase: "2. Strip and count",
    text:
      "Count wheels (17), eccentrics (7), wheel spacers (~10), M5×30 + nylocks (17 each), brackets, M5×8, M5 T-nuts.",
    isGate: false,
    done: false,
  },
  {
    id: 15,
    phase: "2. Strip and count",
    text:
      "Remove old motor pulleys. Keep the lead screws, nuts, couplers, Y plate, springs and one printhead plate.",
    isGate: false,
    done: false,
  },
  {
    id: 16,
    phase: "2. Strip and count",
    text: "Replace any flat-spotted or cracked wheel.",
    isGate: false,
    done: false,
  },
  // 3. Buy
  {
    id: 17,
    phase: "3. Buy",
    text:
      "Subtract what the donors gave. FB Marketplace first, then order the rest.",
    isGate: false,
    done: false,
  },
  {
    id: 18,
    phase: "3. Buy",
    text: "Motion set: belt, pulleys, idlers, pins, shims, spacers (~$30–45).",
    isGate: false,
    done: false,
  },
  {
    id: 19,
    phase: "3. Buy",
    text:
      "Frame hardware: brackets, M5×8, M5 T-nuts, M3 assortment, heat-set inserts (~$30–45). Skip most M3 T-nuts (rails only).",
    isGate: false,
    done: false,
  },
  {
    id: 20,
    phase: "3. Buy",
    text:
      "If not on hand: ABS/ASA 1–1.5 kg, M5 tap, diode, wire, 2 USB cables, Pi supply, Ethernet or Wi-Fi dongle.",
    isGate: false,
    done: false,
  },
  // 4. Print (ABS/ASA, enclosed Ender 3 Max, ventilated)
  // Note: Settings: 0.2 mm, 5 walls/top/bottom, 60% gyroid. MGN9H set, never mix in MGN12H.
  {
    id: 21,
    phase: "4. Print (ABS/ASA, enclosed Ender 3 Max, ventilated)",
    text:
      "H2 V2S mount first, as the fit check. Try it on the H2 and a printhead plate.",
    isGate: false,
    done: false,
  },
  {
    id: 22,
    phase: "4. Print (ABS/ASA, enclosed Ender 3 Max, ventilated)",
    text:
      "GATE: mount fits. If not, redesign the mount before printing the rest of the toolhead.",
    isGate: true,
    done: false,
  },
  {
    id: 23,
    phase: "4. Print (ABS/ASA, enclosed Ender 3 Max, ventilated)",
    text: "Z: Z Mount L/R, Z Top Mount L/R, Bed Hold L/R.",
    isGate: false,
    done: false,
  },
  {
    id: 24,
    phase: "4. Print (ABS/ASA, enclosed Ender 3 Max, ventilated)",
    text: "AB: Y Back 1 and 2 L/R, Y Front L/R, Tensioner 1 and 2 L/R.",
    isGate: false,
    done: false,
  },
  {
    id: 25,
    phase: "4. Print (ABS/ASA, enclosed Ender 3 Max, ventilated)",
    text: "X: X 1 and X 2 L/R.",
    isGate: false,
    done: false,
  },
  {
    id: 26,
    phase: "4. Print (ABS/ASA, enclosed Ender 3 Max, ventilated)",
    text: "Wheel plates: X Wheel Adapter L/R, Z Wheel Adapter L/R.",
    isGate: false,
    done: false,
  },
  {
    id: 27,
    phase: "4. Print (ABS/ASA, enclosed Ender 3 Max, ventilated)",
    text:
      "97 mm spacer for Z alignment. 9.5 mm spacers only if not using metal 10 mm ones.",
    isGate: false,
    done: false,
  },
  {
    id: 28,
    phase: "4. Print (ABS/ASA, enclosed Ender 3 Max, ventilated)",
    text: "Toolhead: 4 belt keys, probe arm.",
    isGate: false,
    done: false,
  },
  {
    id: 29,
    phase: "4. Print (ABS/ASA, enclosed Ender 3 Max, ventilated)",
    text:
      "Blower bracket and duct, only after the 5015 is measured and the script updated.",
    isGate: false,
    done: false,
  },
  {
    id: 30,
    phase: "4. Print (ABS/ASA, enclosed Ender 3 Max, ventilated)",
    text:
      "X/Y endstop mounts, toolhead cable strain relief, case for 2× v1.1.4 + Pi 2, ADXL345 mount. None exist yet. First check whether the donors' own board housings can be reused.",
    isGate: false,
    done: false,
  },
  {
    id: 31,
    phase: "4. Print (ABS/ASA, enclosed Ender 3 Max, ventilated)",
    text: "Set heat-set inserts: AB mounts 8, tensioners 4, X carriages 6.",
    isGate: false,
    done: false,
  },
  // 5. Frame (p. 6–16)
  {
    id: 32,
    phase: "5. Frame (p. 6–16)",
    text:
      "Tap M5: 2040 330 ×2 (both ends), 2020 345 ×2 (both ends), back 2020 330 ×1 (both ends). 14 holes.",
    isGate: false,
    done: false,
  },
  {
    id: 33,
    phase: "5. Frame (p. 6–16)",
    text:
      "Load T-nuts before closing each joint. PSU holes in the rear 2040s face inward.",
    isGate: false,
    done: false,
  },
  {
    id: 34,
    phase: "5. Frame (p. 6–16)",
    text: "Build base and four posts. Diagonals equal, then tighten gradually.",
    isGate: false,
    done: false,
  },
  {
    id: 35,
    phase: "5. Frame (p. 6–16)",
    text:
      "Fit Z motor mounts and Z posts, 97 mm from the front post top to bottom. Leave loose enough to shift.",
    isGate: false,
    done: false,
  },
  {
    id: 36,
    phase: "5. Frame (p. 6–16)",
    text: "Fit the 2040 Y extrusions, then the back and front braces.",
    isGate: false,
    done: false,
  },
  {
    id: 37,
    phase: "5. Frame (p. 6–16)",
    text:
      "GATE: square, no rock on a flat surface, diagonals equal. Print quality lives or dies here.",
    isGate: true,
    done: false,
  },
  // 6. Z axis and bed (p. 17–21)
  // Note: Skip the rail steps. The wheel carriages take their place.
  {
    id: 38,
    phase: "6. Z axis and bed (p. 17–21)",
    text:
      "Assemble the two Z wheel carriages, 3 wheels each. Eccentrics: no wobble, wheel still turns by finger.",
    isGate: false,
    done: false,
  },
  {
    id: 39,
    phase: "6. Z axis and bed (p. 17–21)",
    text: "Put carriages on the Z posts before anything blocks the ends.",
    isGate: false,
    done: false,
  },
  {
    id: 40,
    phase: "6. Z axis and bed (p. 17–21)",
    text:
      "Fit Z motors (42-34), plugs to the rear. Couplers: tighten lower screw only.",
    isGate: false,
    done: false,
  },
  {
    id: 41,
    phase: "6. Z axis and bed (p. 17–21)",
    text:
      "Fit brass nuts to the bed holders, holders to the carriages (long arm forward), then lead screws and upper coupler screws.",
    isGate: false,
    done: false,
  },
  {
    id: 42,
    phase: "6. Z axis and bed (p. 17–21)",
    text:
      "Fit Y plate, springs, heatbed. Bed wires to the rear, slack for full Z travel.",
    isGate: false,
    done: false,
  },
  {
    id: 43,
    phase: "6. Z axis and bed (p. 17–21)",
    text:
      "GATE: bed moves full height by hand-turning both screws, no binding. Then finish tightening the Z posts.",
    isGate: true,
    done: false,
  },
  // 7. XY gantry (p. 22–33)
  {
    id: 44,
    phase: "7. XY gantry (p. 22–33)",
    text: "Fit 42-40 motors under the AB plates, pulleys on loosely.",
    isGate: false,
    done: false,
  },
  {
    id: 45,
    phase: "7. XY gantry (p. 22–33)",
    text:
      "Press in pins square, stack shims and idlers exactly as p. 24, close the top halves.",
    isGate: false,
    done: false,
  },
  {
    id: 46,
    phase: "7. XY gantry (p. 22–33)",
    text:
      "Assemble the two X gantry wheel carriages, 4 wheels each. Get them onto the Y extrusions before both ends are closed.",
    isGate: false,
    done: false,
  },
  {
    id: 47,
    phase: "7. XY gantry (p. 22–33)",
    text:
      "Fit AB holders (rear) and front holders. Assemble the tensioners, keep them aside.",
    isGate: false,
    done: false,
  },
  {
    id: 48,
    phase: "7. XY gantry (p. 22–33)",
    text: "Stack the X carriage idlers as p. 31. Left and right differ.",
    isGate: false,
    done: false,
  },
  {
    id: 49,
    phase: "7. XY gantry (p. 22–33)",
    text: "Fit the 300 mm X beam with 6 M5 T-nuts loaded.",
    isGate: false,
    done: false,
  },
  {
    id: 50,
    phase: "7. XY gantry (p. 22–33)",
    text: "Put the printhead plate and its 3 wheels on the X beam.",
    isGate: false,
    done: false,
  },
  {
    id: 51,
    phase: "7. XY gantry (p. 22–33)",
    text:
      "GATE: X beam square to Y, all axes roll freely by hand. Measure real X travel (CAD says ~200 mm).",
    isGate: true,
    done: false,
  },
  // 8. Belts and toolhead (p. 40–44; toolhead from our README)
  {
    id: 52,
    phase: "8. Belts and toolhead (p. 40–44; toolhead from our README)",
    text:
      "On the printhead plate, file the right hotend boss flush and drill the 3.4 mm hole using the mount as guide. Do this off the printer.",
    isGate: false,
    done: false,
  },
  {
    id: 53,
    phase: "8. Belts and toolhead (p. 40–44; toolhead from our README)",
    text:
      "Set the toolhead eccentric now. The H2 blocks the mount screws later.",
    isGate: false,
    done: false,
  },
  {
    id: 54,
    phase: "8. Belts and toolhead (p. 40–44; toolhead from our README)",
    text:
      "Route belt A (p. 41–42), cut, cut belt B to the same tooth count, route B (p. 43–44).",
    isGate: false,
    done: false,
  },
  {
    id: 55,
    phase: "8. Belts and toolhead (p. 40–44; toolhead from our README)",
    text:
      "Belt ends in the mount's rear pockets, teeth forward, key behind each. Then mount to plate.",
    isGate: false,
    done: false,
  },
  {
    id: 56,
    phase: "8. Belts and toolhead (p. 40–44; toolhead from our README)",
    text:
      "Belts level and straight the whole way. Adjust shims and pulley height, threadlock the pulley set screws.",
    isGate: false,
    done: false,
  },
  {
    id: 57,
    phase: "8. Belts and toolhead (p. 40–44; toolhead from our README)",
    text:
      "H2 into the mount, probe arm and probe. Probe tip ~1.5 mm above the nozzle tip.",
    isGate: false,
    done: false,
  },
  {
    id: 58,
    phase: "8. Belts and toolhead (p. 40–44; toolhead from our README)",
    text:
      "Blower, bracket, duct. Duct floor 3 mm above the nozzle tip. Screws into the H2 no longer than M3×8.",
    isGate: false,
    done: false,
  },
  {
    id: 59,
    phase: "8. Belts and toolhead (p. 40–44; toolhead from our README)",
    text:
      "GATE: push the toolhead through full X and Y by hand. Nothing touches belts, frame, gantry or bed.",
    isGate: true,
    done: false,
  },
  // 9. Electronics
  {
    id: 60,
    phase: "9. Electronics",
    text:
      "Mount the PSU on the back left post with 2× M4×20, cover on. Clamp the mains lead so it cannot pull.",
    isGate: false,
    done: false,
  },
  {
    id: 61,
    phase: "9. Electronics",
    text: "Mount both boards and the Pi in the case, away from belts and bed.",
    isGate: false,
    done: false,
  },
  {
    id: 62,
    phase: "9. Electronics",
    text:
      "Board #1: A, B, extruder, hotend, bed, both thermistors, part fan, hotend fan (always-on), X and Y switches.",
    isGate: false,
    done: false,
  },
  {
    id: 63,
    phase: "9. Electronics",
    text:
      "Board #2: Z1, Z2, probe. Both Z motors on this one board, or Klipper refuses to home Z.",
    isGate: false,
    done: false,
  },
  {
    id: 64,
    phase: "9. Electronics",
    text:
      "24 V to both boards, common ground. Bed wire 16 AWG or thicker, on the bed output, not the 24 V input.",
    isGate: false,
    done: false,
  },
  {
    id: 65,
    phase: "9. Electronics",
    text:
      "Probe: 24 V supply, diode if section 1 said so (cathode toward the sensor).",
    isGate: false,
    done: false,
  },
  {
    id: 66,
    phase: "9. Electronics",
    text:
      "Set driver Vref for each motor from its rating and the resistor value printed on the board. H2 motor max 0.8 A.",
    isGate: false,
    done: false,
  },
  {
    id: 67,
    phase: "9. Electronics",
    text:
      "Uncross the middle motor wires if a motor buzzes instead of turning.",
    isGate: false,
    done: false,
  },
  {
    id: 68,
    phase: "9. Electronics",
    text:
      "GATE: power off, meter for shorts on 24 V, heaters and fans. Check polarity. Tug every crimp.",
    isGate: true,
    done: false,
  },
  // 10. Klipper
  {
    id: 69,
    phase: "10. Klipper",
    text:
      "32-bit Raspberry Pi OS Lite on the Pi 2, then Klipper, Moonraker, Mainsail.",
    isGate: false,
    done: false,
  },
  {
    id: 70,
    phase: "10. Klipper",
    text:
      "Build firmware for the ATmega1284P and flash both boards. If a board has no bootloader, use an Uno as ISP programmer.",
    isGate: false,
    done: false,
  },
  {
    id: 71,
    phase: "10. Klipper",
    text:
      "Find the two serial paths. If the boards show the same ID, use /dev/serial/by-path/ and never swap USB ports.",
    isGate: false,
    done: false,
  },
  {
    id: 72,
    phase: "10. Klipper",
    text:
      "Write printer.cfg: CoreXY, 2 MCUs, [probe] pin ^!, [z_tilt], [safe_z_home], H2 values (rotation_distance 3.433 to start, 270 °C max), real X travel. The manual's config is for the Manta; do not copy its pins.",
    isGate: false,
    done: false,
  },
  {
    id: 73,
    phase: "10. Klipper",
    text: "Probe offset to start: x +31.9, y −24.5. Measure the real one.",
    isGate: false,
    done: false,
  },
  // 11. First power and checks (p. 70–85; stay with it, extinguisher in reach)
  {
    id: 74,
    phase: "11. First power and checks (p. 70–85; stay with it, extinguisher in reach)",
    text:
      "Temperatures read room temperature and hold steady. Nothing heats by itself.",
    isGate: false,
    done: false,
  },
  {
    id: 75,
    phase: "11. First power and checks (p. 70–85; stay with it, extinguisher in reach)",
    text: "Hotend to 50 °C, then off. Bed the same. Short and watched.",
    isGate: false,
    done: false,
  },
  {
    id: 76,
    phase: "11. First power and checks (p. 70–85; stay with it, extinguisher in reach)",
    text: "Hotend fan and part fan both run, right way round.",
    isGate: false,
    done: false,
  },
  {
    id: 77,
    phase: "11. First power and checks (p. 70–85; stay with it, extinguisher in reach)",
    text:
      "STEPPER_BUZZ on x, y, z, z1, extruder. Right motor, right direction.",
    isGate: false,
    done: false,
  },
  {
    id: 78,
    phase: "11. First power and checks (p. 70–85; stay with it, extinguisher in reach)",
    text:
      "QUERY_ENDSTOPS and QUERY_PROBE change when triggered by hand. Probe reads open with the duct fitted.",
    isGate: false,
    done: false,
  },
  {
    id: 79,
    phase: "11. First power and checks (p. 70–85; stay with it, extinguisher in reach)",
    text: "Belt tension: ~110 Hz on a 150 mm span, both equal.",
    isGate: false,
    done: false,
  },
  {
    id: 80,
    phase: "11. First power and checks (p. 70–85; stay with it, extinguisher in reach)",
    text:
      "Home X, then Y, hand on the power switch. Set the origin and travel limits.",
    isGate: false,
    done: false,
  },
  {
    id: 81,
    phase: "11. First power and checks (p. 70–85; stay with it, extinguisher in reach)",
    text: "Probe by hand first, then home Z near bed centre.",
    isGate: false,
    done: false,
  },
  {
    id: 82,
    phase: "11. First power and checks (p. 70–85; stay with it, extinguisher in reach)",
    text: "Z_TILT_ADJUST three times. Third needs almost no correction.",
    isGate: false,
    done: false,
  },
  {
    id: 83,
    phase: "11. First power and checks (p. 70–85; stay with it, extinguisher in reach)",
    text:
      "PROBE_ACCURACY cold, then hot. If it will not repeat, switch to the KlackEnder backup.",
    isGate: false,
    done: false,
  },
  {
    id: 84,
    phase: "11. First power and checks (p. 70–85; stay with it, extinguisher in reach)",
    text: "PROBE_CALIBRATE at print temperature.",
    isGate: false,
    done: false,
  },
  {
    id: 85,
    phase: "11. First power and checks (p. 70–85; stay with it, extinguisher in reach)",
    text:
      "PID bed 60 °C and hotend 210 °C. Then extrude 100 mm and correct rotation_distance.",
    isGate: false,
    done: false,
  },
  {
    id: 86,
    phase: "11. First power and checks (p. 70–85; stay with it, extinguisher in reach)",
    text:
      "Bed mesh. The probe cannot reach about the left 36 mm of the bed; keep first prints off it.",
    isGate: false,
    done: false,
  },
  {
    id: 87,
    phase: "11. First power and checks (p. 70–85; stay with it, extinguisher in reach)",
    text:
      "GATE: homes 10 times without a fault. Unplug a thermistor with power off, boot, and confirm Klipper refuses to run.",
    isGate: true,
    done: false,
  },
  // 12. First prints and tuning
  {
    id: 88,
    phase: "12. First prints and tuning",
    text:
      "Slicer profile: bed width set to the real nozzle reach (CAD: ~113 left, ~87 right of centre).",
    isGate: false,
    done: false,
  },
  {
    id: 89,
    phase: "12. First prints and tuning",
    text:
      "First-layer square, then a 20 mm cube, then a cooling test. Watch both sides of the duct; the right may blow weaker.",
    isGate: false,
    done: false,
  },
  {
    id: 90,
    phase: "12. First prints and tuning",
    text:
      "Part dimensions and squareness. Out of square = fix the gantry, not the slicer.",
    isGate: false,
    done: false,
  },
  {
    id: 91,
    phase: "12. First prints and tuning",
    text: "Pressure advance, flow, temperature tower.",
    isGate: false,
    done: false,
  },
  {
    id: 92,
    phase: "12. First prints and tuning",
    text: "Input shaper with the ADXL345. Slow on a Pi 2.",
    isGate: false,
    done: false,
  },
  {
    id: 93,
    phase: "12. First prints and tuning",
    text:
      "Raise speed in steps. Do not chase the 12K accel figure on A4988 drivers.",
    isGate: false,
    done: false,
  },
  {
    id: 94,
    phase: "12. First prints and tuning",
    text: "Recheck wheels, belts and screws after ~10 print hours.",
    isGate: false,
    done: false,
  },
  {
    id: 95,
    phase: "12. First prints and tuning",
    text:
      "DONE: one multi-hour print finishes cleanly with you watching, then repeats a second time.",
    isGate: false,
    done: false,
  },
  {
    id: 96,
    phase: "12. First prints and tuning",
    text: "Back up printer.cfg. Record results in knowledge/project-status.md.",
    isGate: false,
    done: false,
  },
  // 13. Later, none of it needed to print
  {
    id: 97,
    phase: "13. Later, none of it needed to print",
    text:
      "MGN9H rails ×5 (~$50–80): higher accel. X travel may change; recheck it.",
    isGate: false,
    done: false,
  },
  {
    id: 98,
    phase: "13. Later, none of it needed to print",
    text: "Aluminium wheel plates if the printed ones flex.",
    isGate: false,
    done: false,
  },
  {
    id: 99,
    phase: "13. Later, none of it needed to print",
    text: "Kalico firmware ($0), after stable standard Klipper.",
    isGate: false,
    done: false,
  },
  {
    id: 100,
    phase: "13. Later, none of it needed to print",
    text: "Enclosure for ABS/ASA. Screen. Filament runout and chamber sensors.",
    isGate: false,
    done: false,
  },
  {
    id: 101,
    phase: "13. Later, none of it needed to print",
    text:
      "Medusa HC: new board (Manta M8P V2.0 + CB2 + 8× TMC2209), different toolhead, 350 mm front brace.",
    isGate: false,
    done: false,
  },
];
