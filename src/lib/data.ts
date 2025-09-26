export type FirstAidTopic = {
  id: string;
  title: string;
  icon: string; // Not used, but in proposal
  content: string[];
};

export const firstAidTopics: FirstAidTopic[] = [
  {
    id: 'heart-attack',
    title: 'Heart Attack',
    icon: 'Heart',
    content: [
      "Call emergency services immediately.",
      "Help the person to sit down, rest, and try to keep calm.",
      "Loosen any tight clothing.",
      "If the person takes any chest pain medicine, such as nitroglycerin, for a known heart condition, help them take it.",
      "If the person is unconscious and unresponsive, begin CPR."
    ],
  },
  {
    id: 'stroke',
    title: 'Stroke',
    icon: 'Brain',
    content: [
      "Remember the F.A.S.T. acronym: Face drooping, Arm weakness, Speech difficulty, Time to call emergency services.",
      "Call emergency services immediately.",
      "Note the time when the first symptoms appeared.",
      "Do not give the person anything to eat or drink.",
      "If the person is unconscious, turn them onto their side."
    ],
  },
  {
    id: 'choking',
    title: 'Choking',
    icon: 'Wind',
    content: [
      "Encourage the person to cough forcefully.",
      "If they can't cough, speak, or breathe, perform the Heimlich maneuver (abdominal thrusts).",
      "Stand behind the person, wrap your arms around their waist.",
      "Make a fist with one hand and place it slightly above their navel.",
      "Grasp the fist with the other hand and press hard into the abdomen with a quick, upward thrust — as if trying to lift the person up.",
      "Repeat until the object is expelled."
    ],
  },
  {
    id: 'fall',
    title: 'Fall or Serious Injury',
    icon: 'Bandage',
    content: [
      "If the person is unconscious or you suspect a head, neck, or back injury, do not move them. Call emergency services.",
      "Check for breathing and a pulse. If absent, start CPR.",
      "If there is bleeding, apply firm, direct pressure to the wound with a clean cloth.",
      "Try to keep the person warm and comfortable.",
      "Do not give them anything to eat or drink."
    ],
  },
  {
    id: 'burn',
    title: 'Minor Burn',
    icon: 'Flame',
    content: [
      "Cool the burn. Hold the burned area under cool (not cold) running water for about 10 minutes.",
      "Remove rings or other tight items from the burned area.",
      "After cooling, cover the burn with a sterile gauze bandage (not fluffy cotton).",
      "Take an over-the-counter pain reliever.",
      "Do not use ice, and do not apply ointments or butter to the burn."
    ]
  }
];

export type AlertHistoryItem = {
  id: string;
  date: string;
  time: string;
  location: string;
};

export const alertHistory: AlertHistoryItem[] = [
    {
        id: '1',
        date: '2024-07-20',
        time: '14:35',
        location: '40.7128° N, 74.0060° W'
    },
    {
        id: '2',
        date: '2024-06-15',
        time: '09:12',
        location: '34.0522° N, 118.2437° W'
    },
    {
        id: '3',
        date: '2024-05-01',
        time: '18:50',
        location: '41.8781° N, 87.6298° W'
    }
];
