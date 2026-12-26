export interface EraSpec {
  id: "1950" | "1990" | "2025";
  code: string;
  name: string;
  subtitle: string;
  accentHex: string;
  accentClass: string;
  badgeClass: string;
  summary: string;
  audioPath: string;
  audioLabel: string;
  cars: {
    name: string;
    role: string;
    image: string;
  }[];
  highlights: {
    label: string;
    value: string;
    detail: string;
  }[];
  engineeringBreakthroughs: {
    title: string;
    description: string;
  }[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
}

export const projectMeta = {
  badge: "FINAL YEAR PROJECT · META QUEST 3 VR",
  title: "Virtual Reality Formula 1",
  titleAccent: "Technology Evolution Museum",
  tagline:
    "Step inside a 1:1 interactive Virtual Reality museum to dissect 75 years of Formula 1 engineering — from 1950s front-engine V12 racers to 1990s ground-effect V10s and 2025 turbo-hybrid machines.",
  author: "FYP Developer",
  institution: "Universiti Teknologi MARA (UiTM)",
  program: "Final Year Project — Multimedia & VR Computing",
  platformSpecs: [
    { label: "VR HEADSET", value: "Meta Quest 3" },
    { label: "ENGINE", value: "Unity 6 · URP" },
    { label: "EXHIBITS", value: "3 Eras · 6 F1 Cars" },
    { label: "MODULES", value: "4 Connected Scenes" },
  ],
};

export const problemStatements = [
  {
    code: "PROB-01",
    title: "Hidden Internal Engineering Structure",
    description:
      "Vital Formula 1 systems — hybrid power units, transmissions, suspension, cooling, and underfloor aerodynamics — sit hidden beneath carbon bodywork. Textbooks, slides, and 2D diagrams create high cognitive load and make 3D spatial relationships hard to grasp.",
  },
  {
    code: "PROB-02",
    title: "Zero Hands-On Access in Traditional Learning",
    description:
      "Real Formula 1 cars are ultra-expensive, tightly guarded by racing teams, and impossible to disassemble in classrooms. Physical museums only allow passive exterior viewing behind barriers.",
  },
];

export const projectObjectives = [
  {
    code: "OBJ-01",
    title: "Immersive 3-Era VR Museum",
    description:
      "Design and construct an immersive 3D Virtual Reality museum environment featuring accurate 1:1 Formula One vehicle models across three distinct engineering eras: 1950 Early, 1990 Aerodynamic, and 2025 Modern Hybrid.",
    deliverable: "Sepang Courtyard · Lobby Holograms · 3 Era Exhibition Rooms",
  },
  {
    code: "OBJ-02",
    title: "Interactive Engineering Learning Modules",
    description:
      "Develop interactive exploded-view animations, outer body cloak toggle, 3D spatial audio, interactive component Info Cards, a hands-on Engineering Workshop, and an Assessment Garage module.",
    deliverable: "Exploded View · Wind Tunnel · Car Assembly · Cockpit Rev · Quiz",
  },
  {
    code: "OBJ-03",
    title: "Educational Effectiveness Evaluation",
    description:
      "Evaluate how effectively the Virtual Reality application improves users' understanding of Formula One engineering concepts through Black-Box functional testing and Pre-Test / Post-Test assessment.",
    deliverable: "10-Item Pre/Post Questionnaire · Black-Box VR Testing",
  },
];

export interface VRControlItem {
  step: string;
  name: string;
  icon: string | null;
  badge: string;
  hand: string;
  action: string;
  beginnerTip: string;
  videoSrc: string;
  poster: string;
}

export const vrControls: VRControlItem[] = [
  {
    step: "01",
    name: "Index Trigger",
    icon: "/media/ui/icon-trigger.png",
    badge: "INTERACT / REV",
    hand: "Front Trigger · Left or Right Hand",
    action:
      "Click menus, explode/collapse 3D car parts, hide/show the outer body shell, and rev the authentic engine inside the cockpit.",
    beginnerTip:
      "Point the glowing laser ray at any button or 3D car component, then squeeze gently with your index finger.",
    videoSrc: "/media/demos/control-01.mp4",
    poster: "/media/ui/museum-popups-preview.png",
  },
  {
    step: "02",
    name: "Left Thumbstick",
    icon: "/media/ui/icon-left-stick.png",
    badge: "WALK / MOVE",
    hand: "Top Joystick · Left Controller",
    action:
      "Walk smoothly around the Sepang courtyard, Museum Lobby, 1:1 Era Exhibition Rooms, and Engineering Workshop.",
    beginnerTip:
      "Push the left joystick gently forward to glide where you are looking — let go anytime to stop immediately.",
    videoSrc: "/media/demos/control-02.mp4",
    poster: "/media/gallery/circuit-sepang.jpg",
  },
  {
    step: "03",
    name: "Right Thumbstick",
    icon: "/media/ui/icon-right-stick.png",
    badge: "TURN / TELEPORT",
    hand: "Top Joystick · Right Controller",
    action:
      "Rotate comfortably with Snap Turn (or Smooth Turn in settings) and teleport across rooms without motion sickness.",
    beginnerTip:
      "Flick left or right for crisp Snap Turns — specially tuned so first-time VR visitors never feel dizzy.",
    videoSrc: "/media/demos/control-03.mp4",
    poster: "/media/ui/aero-blueprint.png",
  },
  {
    step: "04",
    name: "Side Grip",
    icon: "/media/ui/icon-grip.png",
    badge: "GRAB / STEER",
    hand: "Middle-Finger Side Button · Both Hands",
    action:
      "Grab spare F1 components from the workshop racks, snap them onto the chassis sockets, and grip the cockpit steering wheel.",
    beginnerTip:
      "Reach your virtual hand close to a highlighted car part or the F1 steering wheel and squeeze your middle finger to hold it.",
    videoSrc: "/media/demos/control-04.mp4",
    poster: "/media/ui/workshop-kiosk-preview.png",
  },
  {
    step: "05",
    name: "B Button",
    icon: null,
    badge: "NPC / ENTER ERA",
    hand: "Upper Face Button · Right Controller",
    action:
      "Talk to the animated Museum Guide NPC for room instructions and press B near Lobby Holograms to enter any Era Room.",
    beginnerTip:
      "Step close to the Museum Guide NPC or a floating 1950 / 1990 / 2025 hologram until the prompt appears, then tap B.",
    videoSrc: "/media/demos/control-05.mp4",
    poster: "/media/ui/poster.jpg",
  },
  {
    step: "06",
    name: "A + X Buttons",
    icon: null,
    badge: "RECENTER VIEW",
    hand: "Lower Face Buttons · Press Together",
    action:
      "Instantly recenter your seated VR camera alignment inside the workshop cockpit for a natural driver-eye perspective.",
    beginnerTip:
      "Once seated in the cockpit, look straight ahead and press A (right thumb) + X (left thumb) together to align your view.",
    videoSrc: "/media/demos/control-06.mp4",
    poster: "/media/cars/2025-mclaren-mcl39.jpg",
  },
];

export const demoJourney = [
  {
    step: "01",
    scene: "Sepang Courtyard & VR Tutorial",
    duration: "1 min",
    description:
      "Start outside the Sepang-inspired museum entrance. Try the quick 5-step interactive VR Controls Tutorial, greet the Museum Guide NPC (press B), and walk through the automatic sliding glass doors.",
  },
  {
    step: "02",
    scene: "Museum Lobby & Interactive Booths",
    duration: "2 min",
    description:
      "Explore the F1 Gallery tablet (Champions, Circuits & Car History) and toggle real-time 1990 vs. 2025 airflow streamlines + DRS inside the Mini Wind Tunnel & Safety Evolution Booth.",
  },
  {
    step: "03",
    scene: "1:1 Era Rooms — Exploded View & Body Hide",
    duration: "3 min",
    description:
      "Approach the 1950, 1990, or 2025 floating holograms and press B to enter. Pull the Index Trigger to explode components outward, read eye-level Info Cards, and hide the outer shell to inspect internal V12/V10/V6 engines.",
  },
  {
    step: "04",
    scene: "Engineering Workshop & Cockpit Rev",
    duration: "3 min",
    description:
      "Pick an era and livery, grab Option A or B parts with Side Grip, and snap them onto the chassis. Review your 7-metric Performance Summary, then sit inside the cockpit to steer and rev the engine!",
  },
  {
    step: "05",
    scene: "Assessment Garage Challenge",
    duration: "2 min",
    description:
      "Complete 5 randomized rounds: locate the prompted 3D car part on the hologram tables, answer the 4-option MCQ, and earn your F1 Engineering Rank — from Rookie Trackside Mechanic up to F1 Chief Aerodynamicist.",
  },
];

export const f1Eras: EraSpec[] = [
  {
    id: "1950",
    code: "ERA 01 · 1950s",
    name: "Early Mechanical Era",
    subtitle: "Front-Engine Pioneers & Pure Mechanical Craft",
    accentHex: "#F59E0B",
    accentClass: "text-amber-400",
    badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/40",
    summary:
      "When the Formula One World Championship began in 1950, racing cars relied on raw front-mounted engines, narrow tyres, drum brakes, and zero aerodynamic wings — placing complete emphasis on mechanical balance and driver bravery.",
    audioPath: "/media/audio/1950-v12.wav",
    audioLabel: "1950s Ferrari V12 Garage Sound",
    cars: [
      {
        name: "1950 Ferrari 125 F1",
        role: "Exhibition Display & Workshop Kit",
        image: "/media/cars/1950-ferrari-125-f1.jpg",
      },
      {
        name: "1950 Kurtis Kraft",
        role: "Workshop Livery & Chassis Kit",
        image: "/media/cars/1950-kurtis-kraft.jpg",
      },
    ],
    highlights: [
      {
        label: "ENGINE LAYOUT",
        value: "Front V12",
        detail: "Front-mounted engine driving the rear wheels",
      },
      {
        label: "BRAKING SYSTEM",
        value: "Drum Brakes",
        detail: "Mechanical drum brakes & manual gearbox",
      },
      {
        label: "CHASSIS",
        value: "Tubular Frame",
        detail: "Steel tubular spaceframe with non-aero body",
      },
    ],
    engineeringBreakthroughs: [
      {
        title: "Front-Engine Rear-Drive Architecture",
        description:
          "Early F1 machines mounted the engine ahead of the driver. Later engineers shifted to mid-engine layouts to centralize mass, improve handling balance, and shrink frontal drag.",
      },
      {
        title: "Exposed Mechanical Systems",
        description:
          "Inside the VR Museum, hiding the Ferrari 125 F1 body shell reveals the classic mechanical steering linkage, tubular chassis, and front-mounted V12.",
      },
    ],
  },
  {
    id: "1990",
    code: "ERA 02 · 1990s",
    name: "Aerodynamic & V10 Era",
    subtitle: "Downforce Wings, Diffusers & Screaming V10 Power",
    accentHex: "#E10600",
    accentClass: "text-red-400",
    badgeClass: "bg-red-500/15 text-red-300 border-red-500/40",
    summary:
      "By 1990, Formula 1 was transformed by aerodynamics and carbon-fiber monocoques. Sculpted front and rear wings, rear diffusers, and 13,000+ RPM naturally aspirated V10 engines pushed cornering speeds to breathtaking new heights.",
    audioPath: "/media/audio/1990-v10.wav",
    audioLabel: "1990 Honda RA100E 3.5L V10 Sound",
    cars: [
      {
        name: "1990 McLaren MP4/5B",
        role: "Exhibition Display & Workshop Kit",
        image: "/media/cars/1990-mclaren-mp45b.jpg",
      },
      {
        name: "1990 Scuderia Ferrari 641",
        role: "Supporting Model & Workshop Kit",
        image: "/media/cars/1990-ferrari-641.jpg",
      },
    ],
    highlights: [
      {
        label: "POWERPLANT",
        value: "3.5L V10",
        detail: "Honda RA100E · ~700 HP @ 13,000+ RPM",
      },
      {
        label: "AERODYNAMICS",
        value: "Wings + Diffuser",
        detail: "High-downforce wings & underfloor airflow expansion",
      },
      {
        label: "STRUCTURE",
        value: "Carbon Monocoque",
        detail: "Lightweight rigid composite survival cell",
      },
    ],
    engineeringBreakthroughs: [
      {
        title: "Aerodynamic Downforce & Rear Diffuser",
        description:
          "Front and rear wings push tyres firmly onto the asphalt for high-speed cornering grip, while the rear diffuser expands fast underfloor air smoothly to maximize suction.",
      },
      {
        title: "Naturally Aspirated V10 Icon",
        description:
          "The 72-degree Honda RA100E V10 powered Ayrton Senna to the 1990 championship with blistering throttle response and an unmistakable screaming exhaust note.",
      },
    ],
  },
  {
    id: "2025",
    code: "ERA 03 · 2025",
    name: "Modern Hybrid & Ground-Effect Era",
    subtitle: "Turbo-Hybrid ERS, Venturi Tunnels, DRS & Titanium Halo",
    accentHex: "#06B6D4",
    accentClass: "text-cyan-400",
    badgeClass: "bg-cyan-500/15 text-cyan-300 border-cyan-500/40",
    summary:
      "Modern Formula 1 cars are rolling laboratories where mechanical, electrical, aerodynamic, and software engineering converge — combining ultra-efficient 1.6L V6 Turbo-Hybrid power units with Venturi underfloor tunnels and life-saving Titanium Halo protection.",
    audioPath: "/media/audio/2025-v6.wav",
    audioLabel: "2025 1.6L V6 Turbo-Hybrid Sound",
    cars: [
      {
        name: "2025 McLaren MCL39",
        role: "Exhibition Display & Workshop Kit",
        image: "/media/cars/2025-mclaren-mcl39.jpg",
      },
      {
        name: "2025 Mercedes-AMG W16",
        role: "Workshop Livery & Chassis Kit",
        image: "/media/cars/2025-mercedes-w16.jpg",
      },
    ],
    highlights: [
      {
        label: "POWER UNIT",
        value: "1.6L V6 Hybrid",
        detail: "Turbo-Hybrid ICE + Energy Recovery System (ERS)",
      },
      {
        label: "UNDERFLOOR",
        value: "Venturi Tunnels",
        detail: "Ground-effect suction + active DRS rear wing",
      },
      {
        label: "SAFETY",
        value: "Titanium Halo",
        detail: "Cockpit impact structure + HANS & 18-inch tyres",
      },
    ],
    engineeringBreakthroughs: [
      {
        title: "Ground-Effect Venturi Tunnels & DRS",
        description:
          "Narrowing underfloor channels accelerate airflow so pressure drops, sucking the car toward the track without dirty wake — while DRS flattens the rear wing on straights to slash drag.",
      },
      {
        title: "Safety & Hybrid Efficiency",
        description:
          "Energy Recovery Systems harvest braking and exhaust energy for electric boost, while the Titanium Halo and carbon survival cell protect drivers in extreme impacts.",
      },
    ],
  },
];

export const unityScenes = [
  {
    id: "mainmenu",
    name: "01 · Main Menu & VR Comfort",
    sceneName: "MainMenu.unity",
    image: "/media/ui/poster.jpg",
    summary:
      "Curved exhibition hall with world-space TextMeshPro navigation for Start Exhibition, Game Mode (direct to Workshop or Assessment), Controls, About, and persistent VR Comfort Settings.",
    features: [
      "Saved Master Volume, Snap vs. Smooth Turn, and Left/Right dominant hand ray",
      "Async World-Space Loading Screen with 0–95% progress bar to prevent headset freezes",
      "Global Pause Menu at 1.6m eye distance keeping UI feedback audible",
    ],
  },
  {
    id: "museum",
    name: "02 · Sepang Courtyard, Lobby & Era Rooms",
    sceneName: "museum.unity",
    image: "/media/ui/museum-popups-preview.png",
    summary:
      "Main exploration hub linking the Sepang-inspired courtyard, automatic sliding glass doors, animated Museum Guide NPC, Central Lobby booths, and three 1:1 Era Exhibition Rooms.",
    features: [
      "Floating Era Holograms that turn glowing green with a COMPLETED label once visited",
      "F1 Gallery Tablet Booth (11 Champions, 10 Circuits incl. Sepang, 10 Champion Cars)",
      "Mini Wind Tunnel (1990 vs. 2025 airflow + DRS) & 3D Safety Evolution Props",
      "Exploded View animations, Body Hide Toggle (renderers + colliders), and live Inspection Checklist",
    ],
  },
  {
    id: "workshop",
    name: "03 · Engineering Workshop & Cockpit",
    sceneName: "workshop.unity",
    image: "/media/ui/workshop-kiosk-preview.png",
    summary:
      "Bright U-shaped Formula 1 garage bay where users choose an era & livery, grab Option A/B parts from racks, snap them onto chassis sockets, and inspect live performance impact.",
    features: [
      "7-metric Performance Summary: Top Speed, 0–100 km/h, Downforce, Handling, Braking, Fuel, Reliability",
      "Auto-return physics (dropped parts return to their rack after 5 seconds)",
      "Seated Cockpit Entry with translucent F1 gloved hands, ±125° steering linked to front tyres, and V12/V10/V6 engine revs",
    ],
  },
  {
    id: "assessment",
    name: "04 · Assessment Garage Quiz",
    sceneName: "AssessmentGarage.unity",
    image: "/media/ui/telemetry-board.png",
    summary:
      "Focused pit bay running 5 randomized, era-balanced rounds combining spatial 3D part hunting with table-anchored multiple-choice engineering questions.",
    features: [
      "10 modular 3D car part prefabs shuffled across hologram display tables",
      "Stage 1 (Locate 3D Part) with amber warning on wrong picks -> Stage 2 (4-option MCQ)",
      "Instant green/red feedback + technical explanation & F1 Engineering Rank summary",
    ],
  },
];

export const galleryShowcase = {
  circuits: [
    { name: "Sepang International Circuit", sub: "Museum Entrance Inspiration · Malaysia", image: "/media/gallery/circuit-sepang.jpg" },
    { name: "Circuit de Monaco", sub: "Iconic Street Circuit · Monte Carlo", image: "/media/gallery/circuit-monaco.jpg" },
    { name: "Autodromo Nazionale Monza", sub: "Temple of Speed · Italy", image: "/media/gallery/circuit-monza.jpg" },
    { name: "Spa-Francorchamps", sub: "Eau Rouge & Raidillon · Belgium", image: "/media/gallery/circuit-spa.jpg" },
  ],
  champions: [
    { name: "Ayrton Senna", sub: "1988 / 1990 / 1991 Champion · McLaren MP4/5B", image: "/media/gallery/driver-senna.jpg" },
    { name: "Michael Schumacher", sub: "7× World Champion · Ferrari Era", image: "/media/gallery/driver-schumacher.jpg" },
    { name: "Lewis Hamilton", sub: "7× World Champion · Hybrid Era", image: "/media/gallery/driver-hamilton.jpg" },
    { name: "Max Verstappen", sub: "Ground-Effect Modern Era Champion", image: "/media/gallery/driver-verstappen.jpeg" },
  ],
  cars: [
    { name: "1988 McLaren MP4/4", sub: "15 of 16 Wins · Turbo Aero Dominance", image: "/media/gallery/champ-1988-mp4.jpeg" },
    { name: "2004 Ferrari F2004", sub: "3.0L V10 Lap Record Legend", image: "/media/gallery/champ-2004-f2004.jpeg" },
    { name: "2020 Mercedes-AMG W11", sub: "Dual-Axis Steering & Peak Downforce", image: "/media/gallery/champ-2020-w11.jpeg" },
    { name: "2023 Red Bull RB19", sub: "Ground-Effect Venturi Mastery", image: "/media/gallery/champ-2023-rb19.jpeg" },
  ],
};

export const comparisonRows = [
  {
    feature: "Primary Purpose",
    f1RacingVr: "Competitive VR racing & entertainment",
    assettoCorsa: "Realistic driving simulation & tuning",
    projectCars: "Pro racing physics & dynamic weather",
    proposed: "Immersive F1 engineering evolution education & hands-on learning",
  },
  {
    feature: "Internal Engineering View",
    f1RacingVr: "Complete exterior car only",
    assettoCorsa: "Detailed exterior, limited internal view",
    projectCars: "Focuses on external performance",
    proposed: "Exploded-view animations, Body Hide Toggle & eye-level Info Cards",
  },
  {
    feature: "Interactive Learning",
    f1RacingVr: "Driving only, no educational modules",
    assettoCorsa: "Showroom browsing without structured lessons",
    projectCars: "Telemetry graphs without learning flow",
    proposed: "NPC Guide, Wind Tunnel, Engineering Workshop & Assessment Garage",
  },
  {
    feature: "VR Comfort (Cybersickness)",
    f1RacingVr: "High optical flow / fast racing motion",
    assettoCorsa: "High-speed track motion",
    projectCars: "High-speed track motion",
    proposed: "Calm room-scale exploration, Snap Turn default & seated cockpit scaling",
  },
];

export const ctmlPrinciples = [
  {
    element: "Dual-Channel Assumption",
    implementation:
      "Pairs 1:1 exploded 3D car parts, animated wind tunnel streamlines, and telemetry bars with concise Info Cards, NPC guidance text, and spatial V12/V10/V6 engine audio.",
  },
  {
    element: "Limited-Capacity Assumption",
    implementation:
      "Divides history into 3 separate era rooms, offers a skippable 5-step tutorial, displays only one Info Card at a time, and uses short bulleted specs to avoid overload.",
  },
  {
    element: "Active-Processing Assumption",
    implementation:
      "Replaces passive viewing with user-triggered exploded views, live Inspection Checklists, DRS wind tunnel toggles, hands-on Option A/B car assembly, and a 2-stage quiz.",
  },
  {
    element: "Working & Long-Term Memory",
    implementation:
      "Anchors Info Cards at 1.5m eye level, places Assessment MCQ cards right behind located 3D parts, and reinforces knowledge across Museum → Workshop → Assessment.",
  },
  {
    element: "Immersion Principle & Comfort",
    implementation:
      "Delivers stereoscopic 1:1 depth on Meta Quest 3 while eliminating racing motion sickness via Snap Turn, dominant-hand ray switching, and smooth async loading.",
  },
];

export const methodologyPhases = [
  { phase: "01", title: "Requirement Gathering", detail: "Defined 3 objectives, target users, Meta Quest 3 specs, and functional/non-functional SRS." },
  { phase: "02", title: "Quick Design", detail: "Created system flowcharts, 13-scene low-fidelity storyboard, and 4-scene spatial layout." },
  { phase: "03", title: "Building Prototype", detail: "Separated 6 F1 cars in Blender, built Unity 6 URP scenes, C# interactions, and 30+ spatial audio clips." },
  { phase: "04", title: "Customer Evaluation", detail: "Black-Box testing across 10 VR modules + Table 3.5 Pre-Test & Post-Test with target users." },
  { phase: "05", title: "Refining Prototype", detail: "Polished exploded-view spacing, workshop socket snapping, quiz randomization, and Quest 3 frame rate." },
  { phase: "06", title: "Engineering Product", detail: "Integrated final standalone VR Museum uniting Exhibition, Workshop, Cockpit, and Assessment Garage." },
];

export const prePostQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the primary engineering purpose of Formula One (F1) racing technology?",
    options: [
      "To increase passenger cabin space and luggage storage",
      "To achieve high speed, aerodynamic efficiency, and driver safety",
      "To reduce manufacturing costs for city commuting",
      "To remove the need for suspension and braking systems",
    ],
    correctIndex: 1,
  },
  {
    id: 2,
    question: "Which statement best describes the engine layout of 1950s Early Era Formula One cars?",
    options: [
      "Front-mounted engine driving the rear wheels",
      "Rear-mounted V6 turbo-hybrid power unit",
      "Electric motors mounted inside the front wheels",
      "Mid-mounted V10 engine with a carbon-fiber chassis",
    ],
    correctIndex: 0,
  },
  {
    id: 3,
    question: "Why did Formula One engineers transition from front-engine to mid-engine vehicle layouts?",
    options: [
      "To make the engine exhaust sound louder for spectators",
      "To make the front steering wheel heavier to turn",
      "To centralize vehicle weight, improve handling balance, and reduce frontal drag",
      "To create space for a second passenger seat in the cockpit",
    ],
    correctIndex: 2,
  },
  {
    id: 4,
    question: "What type of braking and mechanical systems were used in 1950s Early Era Formula One cars?",
    options: [
      "Carbon-ceramic brake-by-wire discs and power steering",
      "Regenerative electric brakes and paddle shifters",
      "Computer-controlled active hydraulic suspension",
      "Mechanical drum brakes, manual gearboxes, and tubular spaceframe chassis",
    ],
    correctIndex: 3,
  },
  {
    id: 5,
    question: "What is the primary function of front and rear aerodynamic wings on a Formula One car?",
    options: [
      "To lift the car slightly off the ground on straightaways",
      "To generate downward force (downforce) and direct airflow cleanly over the car",
      "To store extra fuel and engine coolant inside the wing",
      "To act as heavy metal bumpers during collisions",
    ],
    correctIndex: 1,
  },
  {
    id: 6,
    question: "How does aerodynamic downforce improve a Formula One car's cornering speed and tire grip?",
    options: [
      "It heats up the steering wheel so the driver can steer faster",
      "It locks the rear wheels so they spin at different speeds",
      "It pushes the tires down onto the track to increase grip through corners",
      "It lowers the engine speed when entering a corner",
    ],
    correctIndex: 2,
  },
  {
    id: 7,
    question: "What is ground-effect aerodynamics in Formula One car design?",
    options: [
      "Shaping the car's underfloor to create a low-pressure suction zone that pulls the car down",
      "Bolting heavy metal plates to the bottom of the car",
      "Using wider tires to slow the car down on straights",
      "Blowing hot radiator air upward through the cockpit",
    ],
    correctIndex: 0,
  },
  {
    id: 8,
    question: "How do underfloor Venturi tunnels generate low pressure beneath a Formula One car?",
    options: [
      "By trapping still air inside sealed boxes under the seat",
      "By using battery fans to blow air upward through the floor",
      "By heating the track surface underneath the exhaust pipe",
      "By narrowing the underfloor channel so air speeds up and pressure drops",
    ],
    correctIndex: 3,
  },
  {
    id: 9,
    question: "What is the purpose of the rear diffuser in an Aerodynamic Era Formula One car?",
    options: [
      "To make the engine exhaust sound quieter",
      "To expand and slow down fast underfloor airflow smoothly as it exits the back of the car",
      "To spray water onto the rear brake calipers",
      "To block rain from hitting the rear wing",
    ],
    correctIndex: 1,
  },
  {
    id: 10,
    question: "Which aerodynamic phenomenon can cause vertical bouncing (porpoising) in ground-effect F1 cars?",
    options: [
      "Loose wheel nuts on the front suspension",
      "Over-inflated front tires after a pit stop",
      "Repeated airflow stalling and recovery when the car floor gets sucked too close to the track",
      "Fuel sloshing inside the front nose cone",
    ],
    correctIndex: 2,
  },
];
