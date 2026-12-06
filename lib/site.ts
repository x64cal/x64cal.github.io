// Your personal info lives here. Edit this file to update the site everywhere.

export const site = {
  name: "Calvin Spear",
  role: "Paramedic and Nursing student",
  location: "Appleton, Wisconsin",
  email: "calvinmspear@gmail.com",
  linkedin: "https://www.linkedin.com/in/calvin-spear-8bb764317",
  github: "https://github.com/x64cal",
  resumePdf: "/resume.pdf", // drop a resume.pdf into /public to enable the download button
};

// The About page. Each string is a paragraph. Edit freely.
export const about = {
  lead: "Raised on computers, turned toward medicine by the road.",
  paragraphs: [
    "I got into computers young. Back in 2012 I was eight years old, playing Minecraft on the family computer, and I watched someone fly around on a survival server. There is no fly button in that mode, you are not supposed to be able to do it at all, so to an eight-year-old it looked like magic, like they had broken the game itself. I had to know how. The answer was that you either paid someone to build it or you built it yourself, and an eight-year-old with a five dollar a week allowance and no debit card was not paying anybody. So building it myself was the only door left. My dad was finishing his bachelor's in computer science at the time, so he sat me down and taught me the fundamentals, and I taught myself Java from there and figured the rest out on my own. Most kids my age were just playing the game. By the time I was eleven I was writing fully fledged mods and running my own server that I hosted myself, with the plugins, permissions and the rest coded from scratch, and I was already taking things apart just to see how they worked. I had gotten good at it.",
    "That curiosity pulled me into the deep end. I got into reverse engineering, taking games and programs apart and decompiling them to see how they stored everything in memory, reading the raw assembly, and tracing how all the pieces talked to each other. It is basically figuring out how something works when nobody hands you the manual. That skill, sitting with something complicated until it finally makes sense, turned out to be the part that stuck with me.",
    "It got me into a little trouble in high school too. The same instincts I used on games ended up pointed at the school's own systems, and it got noticed. The fallout was a full year, the one right before COVID, where I did every assignment on paper while they kept me off the school computers. Nothing serious followed me out of it though, the administration handled it better than I probably deserved, and the strange part is that the same trouble is what put a possible security internship with Skyward, the grade tracking platform the school runs on, on the table.",
    "After I finished high school in 2022 I eventually took my stab at college, and honestly that first run was more exploring than studying. I had my fun and mostly figured out what I did not want to do with my life, which counts for something. By then AI was taking off fast too, and watching it reshape the field I grew up in was strange. The thing I had spent my whole life getting good at was suddenly something a machine could do, and it made me stop and ask what I actually wanted to build my life around.",
    "Then the road changed everything. My friend Damyen lost his life in a semi collision. Losing him like that put something in me, and I started working toward becoming an EMT so I could be the person who shows up when it goes wrong.",
    "While I was heading into EMT training, I got hit by a semi on my own bike. The same kind of collision that took Damyen, and somehow I was spared. The months of physical therapy after that were hard, and for a lot of it I felt like my purpose had gotten knocked loose, like I wasn't sure what I was even here for anymore. But I kept coming back to my surgeon. The work he did putting my leg back together was incredible, and sitting with that is what gave me my answer. I want to be part of that, the kind of care that hands someone their life back the way mine was handed back to me.",
    "So that is where I am headed. I have my CNA, and now I am a paramedic and nursing student, starting with EMT this spring, aiming for emergency and trauma care. And I am not leaving the tech behind. The people who understand both the medicine and the machines are going to build the next generation of ER tools, and I plan to be one of them.",
  ],
};

// The SBAR handoff on the home page. Keep each part to a sentence or two.
export const sbar = {
  situation:
    "Certified Nursing Assistant working overnight shifts at St. Joseph Residence in New London, Wisconsin.",
  background:
    "Nursing Assistant graduate from Fox Valley Technical College, BLS certified, and now a paramedic and nursing student, resuming EMT in spring 2027. Self-taught programming background that started with Java and now includes C++ and assembly.",
  assessment:
    "Steady on nights, good with residents and families, and quick with new systems and equipment. Resuming EMT in spring 2027 and starting phlebotomy in summer 2027.",
  recommendation:
    "On track for an ER tech role, then the FVTC Nursing ADN and work as an emergency or trauma RN. Open to ER tech and patient care tech roles in the Fox Valley.",
};

export const certifications = [
  { name: "Certified Nursing Assistant (CNA)", issuer: "Wisconsin Nurse Aide Registry", date: "Dec 2026" },
  { name: "BLS Provider (CPR and AED)", issuer: "American Heart Association", date: "Jun 2026, expires Jun 2028" },
];

export const experience = [
  {
    title: "Certified Nursing Assistant",
    org: "St. Joseph Residence, New London, WI",
    dates: "Nov 2026 to present",
    points: [
      "Provide overnight (NOC) resident care in a long-term care setting",
      "Take and record vital signs and report changes in condition to nursing staff",
      "Assist with mobility, transfers, repositioning, and fall prevention during rounds",
      "Help residents with ADLs and support residents with dementia",
      "Document care and follow infection control and resident rights standards",
    ],
  },
];

export const education = [
  { school: "Fox Valley Technical College", detail: "Nursing Assistant (completed Fall 2026). EMT, Spring 2027. Nursing ADN prerequisites in progress." },
  { school: "New London High School", detail: "Diploma, 2022" },
];

export const skills = {
  patientCare: [
    "Vital signs",
    "SpO2 monitoring",
    "Patient transfers",
    "Activities of daily living",
    "Dementia care",
    "Infection control",
    "BLS",
    "AED",
  ],
  emt: [
    "Patient assessment",
    "Oxygen administration",
    "Bag-valve-mask ventilation",
    "Airway management (OPA/NPA)",
    "Bleeding control",
    "Splinting",
    "Spinal immobilization",
    "Glucometry",
  ],
  tech: ["C++", "Python", "Swift", "Java", "Computer hardware", "Raspberry Pi", "Linux", "macOS", "Git", "Networking"],
  reversing: [
    "x86/x64 assembly",
    "Windows internals and WinAPI",
    "Process memory analysis",
    "Pointer chains and data structures",
    "Pattern and signature scanning",
    "DLL injection and function hooking",
    "IDA, Ghidra, x64dbg",
    "Cheat Engine",
    "ReClass",
  ],
};
