/** Practice questions aligned with common Nevada Driver Handbook topics (study the official PDF). */

export interface DrivingQuizQuestion {
  id: string;
  prompt: string;
  choices: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  handbookHint?: string;
}

export const drivingQuizQuestions: DrivingQuizQuestion[] = [
  {
    id: "q1",
    prompt: "In Nevada, when must you dim your high beams for oncoming traffic?",
    choices: [
      "Within 200 feet",
      "Within 500 feet",
      "Within 1,000 feet",
      "Only in city limits",
    ],
    correctIndex: 1,
    handbookHint: "Headlight use around other drivers",
  },
  {
    id: "q2",
    prompt: "A solid yellow traffic light means you should:",
    choices: [
      "Speed up to clear the intersection",
      "Stop if you can do so safely",
      "Treat it like a four-way stop",
      "Honk and proceed",
    ],
    correctIndex: 1,
  },
  {
    id: "q3",
    prompt: "The minimum following distance in ideal conditions is often taught as:",
    choices: [
      "One car length at any speed",
      "Two seconds behind the vehicle ahead",
      "Ten car lengths always",
      "Half a second in traffic",
    ],
    correctIndex: 1,
  },
  {
    id: "q4",
    prompt: "When a school bus displays flashing red lights and the stop arm, you must:",
    choices: [
      "Pass slowly if no children are visible",
      "Stop and remain stopped until lights are off",
      "Only stop if you are on the same side",
      "Flash your headlights and continue",
    ],
    correctIndex: 1,
  },
  {
    id: "q5",
    prompt: "At a four-way stop, if two vehicles arrive at the same time, who goes first?",
    choices: [
      "The larger vehicle",
      "The vehicle on the right",
      "The vehicle on the left",
      "Whoever honks first",
    ],
    correctIndex: 1,
  },
  {
    id: "q6",
    prompt: "A broken yellow center line on a two-lane road means:",
    choices: [
      "No passing allowed",
      "Passing permitted when safe",
      "Road is one-way only",
      "Construction zone ahead",
    ],
    correctIndex: 1,
  },
  {
    id: "q7",
    prompt: "Before changing lanes, you should:",
    choices: [
      "Signal, check mirrors, and check blind spots",
      "Only use your mirror quickly",
      "Speed up and merge without signaling",
      "Rely on other drivers to move",
    ],
    correctIndex: 0,
  },
  {
    id: "q8",
    prompt: "If your vehicle begins to hydroplane, you should:",
    choices: [
      "Brake hard immediately",
      "Ease off the accelerator and steer straight",
      "Accelerate to regain traction",
      "Turn sharply toward the shoulder",
    ],
    correctIndex: 1,
  },
  {
    id: "q9",
    prompt: "When parking uphill with a curb, turn your front wheels:",
    choices: [
      "Toward the curb",
      "Away from the curb",
      "Straight ahead",
      "It does not matter",
    ],
    correctIndex: 1,
  },
  {
    id: "q10",
    prompt: "A red octagonal sign always means:",
    choices: ["Yield", "Stop", "Merge", "Detour"],
    correctIndex: 1,
  },
  {
    id: "q11",
    prompt: "The legal BAC limit for drivers under 21 in Nevada is:",
    choices: ["0.08%", "0.02%", "0.10%", "0.05%"],
    correctIndex: 1,
  },
  {
    id: "q12",
    prompt: "When entering a freeway, use the acceleration lane to:",
    choices: [
      "Stop and wait for a gap",
      "Match the speed of traffic and merge safely",
      "Drive slower than freeway traffic",
      "Back up if you miss the ramp",
    ],
    correctIndex: 1,
  },
  {
    id: "q13",
    prompt: "If you miss your exit on a freeway, you should:",
    choices: [
      "Stop and reverse carefully",
      "Take the next exit",
      "Cross the median",
      "Pull onto the shoulder and wait",
    ],
    correctIndex: 1,
  },
  {
    id: "q14",
    prompt: "A flashing red light at an intersection is treated like:",
    choices: ["A yield sign", "A stop sign", "A green light", "A merge sign"],
    correctIndex: 1,
  },
  {
    id: "q15",
    prompt: "When driving in fog, you should use:",
    choices: [
      "High beams",
      "Low beams or fog lights",
      "Parking lights only",
      "No lights",
    ],
    correctIndex: 1,
  },
  {
    id: "q16",
    prompt: "Pedestrians in a marked crosswalk have:",
    choices: [
      "No special rights if traffic is heavy",
      "The right of way",
      "To yield to all vehicles",
      "To wave before crossing",
    ],
    correctIndex: 1,
  },
  {
    id: "q17",
    prompt: "If you are involved in a crash with injuries, you should:",
    choices: [
      "Leave immediately to avoid traffic",
      "Call for help and provide reasonable assistance",
      "Only exchange insurance if damage is minor",
      "Move injured people without caution always",
    ],
    correctIndex: 1,
  },
  {
    id: "q18",
    prompt: "A green arrow displayed with a red light means:",
    choices: [
      "Stop and wait",
      "You may turn in the direction of the arrow if clear",
      "All directions have a green light",
      "U-turns only",
    ],
    correctIndex: 1,
  },
  {
    id: "q19",
    prompt: "Seat belts are important because they:",
    choices: [
      "Are optional on short trips",
      "Reduce injury risk in a crash",
      "Only help the driver",
      "Are required only on highways",
    ],
    correctIndex: 1,
  },
  {
    id: "q20",
    prompt: "When a tire blows out, you should:",
    choices: [
      "Slam the brakes",
      "Hold the wheel firmly and ease off the gas",
      "Steer sharply off the road immediately",
      "Shift into park while moving",
    ],
    correctIndex: 1,
  },
  {
    id: "q21",
    prompt: "Double solid yellow lines in the center mean:",
    choices: [
      "Passing allowed both ways",
      "Passing is not allowed",
      "Center turn lane only",
      "One-way street",
    ],
    correctIndex: 1,
  },
  {
    id: "q22",
    prompt: "At night, you should increase following distance because:",
    choices: [
      "Visibility and reaction time are reduced",
      "Other drivers expect it",
      "Headlights shorten stopping distance",
      "It is only required in rain",
    ],
    correctIndex: 0,
  },
  {
    id: "q23",
    prompt: "A diamond-shaped sign usually warns of:",
    choices: ["Services ahead", "Hazards or road conditions", "Speed limits", "Routes"],
    correctIndex: 1,
  },
  {
    id: "q24",
    prompt: "When backing up, you should:",
    choices: [
      "Rely only on backup cameras",
      "Look over your shoulder and go slowly",
      "Back quickly to reduce exposure",
      "Keep your seatbelt unbuckled",
    ],
    correctIndex: 1,
  },
  {
    id: "q25",
    prompt: "If an emergency vehicle approaches with lights and siren, you should:",
    choices: [
      "Speed up to get out of the way",
      "Pull to the right and stop when safe",
      "Stop in the middle of the lane",
      "Follow it closely",
    ],
    correctIndex: 1,
  },
];

export const NEVADA_DRIVER_HANDBOOK_URL =
  "https://dmv.nv.gov/pdfforms/dlbook.pdf";

export const QUIZ_QUESTIONS_PER_ROUND = 10;

export function pickRandomQuizQuestions(
  count: number = QUIZ_QUESTIONS_PER_ROUND,
): DrivingQuizQuestion[] {
  const pool = [...drivingQuizQuestions];
  const picked: DrivingQuizQuestion[] = [];
  while (picked.length < count && pool.length > 0) {
    const i = Math.floor(Math.random() * pool.length);
    picked.push(pool.splice(i, 1)[0]!);
  }
  return picked;
}
