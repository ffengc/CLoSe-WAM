// Data of the CLoSe-WAM project page: the numbers of the paper's tables and the facts of the scenario videos.

// Closed-loop scenarios of the gallery (16B models, seed 0), in the order of the gallery.
// end_s: time at which the benchmark ends the drive of the base WAM; goal_s: time at which CLoSe-WAM reaches the goal (s since the start).
window.SCENARIOS = [
  { token: "918b6721bcf75d38", city: "Singapore",  what: "Left turn at an intersection",                          base: "Off road",  end_s: 6.4, base_ds: 18.4, goal_s: 25.1, note: "The base WAM drives onto a traffic island." },
  { token: "0536ffc8d9555b0f", city: "Las Vegas",  what: "Curved road through a pick-up area",                    base: "Collision", end_s: 5.3, base_ds: 7.2,  goal_s: 27.1, note: "The base WAM runs into a standing shuttle bus; CLoSe-WAM passes it on the left." },
  { token: "a67c6744e6c45edb", city: "Pittsburgh", what: "Left turn at an intersection",                          base: "Off road",  end_s: 6.8, base_ds: 10.7, goal_s: 38.3, note: "The base WAM ends on the sidewalk." },
  { token: "2391f12d7e6a5e7f", city: "Singapore",  what: "Right turn at an intersection",                         base: "Off road",  end_s: 5.1, base_ds: 10.1, goal_s: 22.6, note: "" },
  { token: "58f3f43098985e77", city: "Las Vegas",  what: "Right turn at a signalized intersection",               base: "Off road",  end_s: 5.9, base_ds: 23.9, goal_s: 28.2, note: "" },
  { token: "3862c9ed94ab5f90", city: "Boston",     what: "Right turn at a signalized intersection",               base: "Off road",  end_s: 7.1, base_ds: 13.9, goal_s: 31.4, note: "" },
  { token: "7956fe13f69e53dc", city: "Las Vegas",  what: "Right turn at an all-way stop",                         base: "Off road",  end_s: 8.1, base_ds: 24.4, goal_s: 23.6, note: "" },
  { token: "8c6c4c4b507c5eb1", city: "Boston",     what: "Left turn at an intersection",                          base: "Off road",  end_s: 5.2, base_ds: 12.4, goal_s: 29.0, note: "" },
  { token: "3067f3d3d5a75989", city: "Boston",     what: "Right turn at a signalized intersection with traffic cones", base: "Off road", end_s: 6.1, base_ds: 17.5, goal_s: 27.6, note: "" },
];

// Table 1: closed-loop results on NavSafe (DS; mean of three seeds, dagger = single seed).
window.NAVSAFE = [
  { group: "End-to-end planners" },
  { name: "LTF", venue: "NeurIPS 2024", ds: 53.04, m: [163.71, 97.81, 31.67, 25.00, 28.48, 15.56] },
  { name: "DiffusionDrive", venue: "CVPR 2025", ds: 44.77, m: [165.08, 97.68, 21.33, 11.67, 23.64, 22.22] },
  { name: "DrivoR", venue: "CVPR 2026", ds: 64.74, m: [188.02, 87.92, 58.67, 31.67, 52.42, 43.33] },
  { name: "SparseDriveV2", venue: "ECCV 2026", ds: 65.26, m: [167.99, 93.41, 54.00, 43.33, 48.18, 41.11] },
  { name: "MTDrive-mtGRPO", venue: "arXiv 2026", ds: 55.86, m: [277.62, 93.94, 40.33, 16.67, 46.36, 52.22] },
  { name: "GTRS-Dense-V2-99", venue: "arXiv 2025", ds: 64.27, m: [163.88, 95.90, 52.00, 40.00, 54.24, 36.67] },
  { name: "GTRS-Dense-V2-99 (SimScale)", venue: "CVPR 2026", ds: 73.54, m: [141.50, 87.69, 69.33, 50.00, 64.24, 43.33] },
  { group: "WAM-style methods" },
  { name: "DriveLaW", venue: "CVPR 2026", ds: 34.68, m: [175.50, 95.27, 1.00, 2.50, 2.12, 3.33] },
  { name: "DriveVLA-W0", venue: "ICLR 2026", ds: 45.06, m: [256.31, 62.74, 26.67, 7.50, 33.94, 37.78] },
  { name: "SimWAM-RL", venue: "arXiv 2026", ds: 55.41, m: [173.08, 78.62, 35.67, 22.50, 28.48, 24.44] },
  { name: "SimWAM", venue: "arXiv 2026", ds: 57.53, m: [160.54, 97.19, 41.33, 26.67, 40.61, 27.78] },
  { group: "Ours" },
  { name: "Base WAM (4B)", venue: "", ds: 43.67, m: [171.67, 92.75, 17.00, 15.00, 16.36, 6.67], kind: "base", single: true },
  { name: "CLoSe-WAM (4B)", venue: "", ds: 70.99, m: [188.84, 90.65, 59.33, 51.67, 58.48, 37.78], kind: "ours", gain: "+27.3" },
  { name: "Base WAM (16B)", venue: "", ds: 50.05, m: [173.02, 92.48, 24.00, 17.50, 39.09, 16.67], kind: "base", single: true },
  { name: "CLoSe-WAM (16B)", venue: "", ds: 75.78, m: [190.19, 94.28, 65.67, 51.67, 64.24, 43.33], kind: "ours", gain: "+25.7" },
];
window.NAVSAFE_COLS = ["DE", "Comf.", "TC", "VRUC", "TV", "TI"];

// Table 2: Navhard-Base set of Navhard-CL (single seed; CLoSe-WAM without the fast loop).
window.NAVHARD = [
  { name: "LTF", v: [53.28, 67.84, 77.93] },
  { name: "DiffusionDrive", v: [59.68, 72.98, 81.37] },
  { name: "DiffusionDriveV2", v: [58.35, 67.52, 85.48] },
  { name: "DrivoR", v: [46.21, 68.64, 66.28] },
  { name: "Base WAM (16B)", v: [62.16, 73.50, 85.51], kind: "base" },
  { name: "CLoSe-WAM (16B)", v: [64.58, 74.81, 86.70], kind: "ours" },
];

// Table 3: first training round, 4B, without calibration (single seed).
window.ROUND1 = [
  { name: "None (base WAM)", ds: 43.7, sr: 15.4, kind: "base" },
  { name: "Teacher-driven episodes only", ds: 42.6, sr: 14.3 },
  { name: "Fixed offline recovery data", ds: 41.7, sr: 12.5 },
  { name: "Plan supervision only", ds: 52.5, sr: 32.1 },
  { name: "Closed-loop recovery demonstrations", ds: 55.5, sr: 37.1, kind: "ours" },
];

// Table 4: second training round, DS on the three NavSafe sets for inserted actors (single seed).
window.ROUND2 = {
  sets: ["Event", "No event", "Intervened"],
  rows: [
    { name: "No event data", v: [44.8, 67.7, 42.2] },
    { name: "Events without twin scenes", v: [45.3, 68.8, 44.7] },
    { name: "Events with twin scenes", v: [53.0, 71.5, 46.4], kind: "ours" },
  ],
};

// Table 5: NavSafe DS without and with execution calibration (single seed). added = not in the arXiv version (v1).
window.CALIB = [
  { group: "Our WAM (4B)" },
  { name: "Base WAM", wo: 43.7, wi: 47.7 },
  { name: "+ closed-loop recovery demonstrations", wo: 55.5, wi: 72.4 },
  { name: "+ counterfactual event pairs", wo: 58.4, wi: 72.7 },
  { group: "Other planners" },
  { name: "LTF", wo: 51.5, wi: 56.5 },
  { name: "DrivoR", wo: 62.8, wi: 69.3 },
  { name: "SparseDriveV2", wo: 61.4, wi: 74.6, added: true },
  { name: "SimWAM", wo: 55.6, wi: 69.8 },
];
