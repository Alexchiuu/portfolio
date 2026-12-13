/**
 * Site content.
 *
 * Every word shown on the Profile, Résumé and Projects pages comes from this
 * file. Edit it here and all pages (and the printable résumé) update together.
 *
 * Optional fields are left out of the page when they are empty, so nothing
 * needs to be deleted to hide them.
 */

/* -------------------------------------------------------------------------- */
/*  Profile                                                                   */
/* -------------------------------------------------------------------------- */

export const profile = {
  name: "Chiu Alex",
  role: "Electrical Engineering Undergraduate",
  discipline: "Electrical Engineering",
  institution: "National Taiwan University",
  location: "Taipei, Taiwan",
  focus: "Embedded systems, robotics, software",

  /** Shown in the hero status cell, the résumé header and the contact band. */
  availability: "Open to internship and work opportunities",

  /** One sentence under the name on the home page. */
  headline:
    "Electrical engineering undergraduate working across embedded systems, robotics and software.",

  /** Profile section on the home page. The first paragraph is set larger. */
  about: [
    "I study electrical engineering at National Taiwan University, with a focus on systems where hardware and software meet.",
    "My project work includes a vehicle roll-prevention driver-assistance system built on Raspberry Pi, Arduino and ROS; wind tunnel experiments on truck aerodynamics; and an RFID-tracked smart wardrobe entered at MakeNTU 2026 (3rd Place, NXP × AVNET Enterprise Award).",
    "I have also taught algorithms and problem-solving to younger students, led the organization of an annual science fair, and competed in programming contests and the Taiwan International Science Fair, where I was a finalist.",
  ],

  /**
   * Optional. Add an address (e.g. "name@example.com") to show an email row in
   * the contact band and on the résumé.
   */
  email: "",

  /**
   * Optional. Put a PDF in /public and set its path here (e.g. "/resume.pdf")
   * to show a "Download PDF" button on the résumé page.
   */
  resumePdf: "",
};

/* -------------------------------------------------------------------------- */
/*  Links                                                                     */
/* -------------------------------------------------------------------------- */

export type ContactLink = {
  label: string;
  href: string;
  /** Professional links are listed first and printed on the résumé. */
  professional?: boolean;
};

export const links: ContactLink[] = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/alex-c-26389239a",
    professional: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/Alexchiuu",
    professional: true,
  },
  { label: "Instagram", href: "https://instagram.com/ccalexisme" },
  { label: "Facebook", href: "https://www.facebook.com/chiu.alex.417443" },
  { label: "Discord", href: "https://discord.gg/pNEAjDvN" },
];

/** "https://www.example.com/path/" -> "example.com/path" */
export function displayUrl(href: string): string {
  return href
    .replace(/^mailto:/, "")
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/$/, "");
}

/* -------------------------------------------------------------------------- */
/*  Résumé                                                                    */
/* -------------------------------------------------------------------------- */

export type Entry = {
  title: string;
  /** Set in italics under the title: a degree, an organization, an advisor. */
  subtitle?: string;
  /** Short right-aligned note: a place, or the kind of work. */
  meta?: string;
  /** Optional dates, e.g. "2025 – Present". Shown beside the meta note. */
  period?: string;
  /** Bulleted statements. */
  points?: string[];
};

export const education: Entry[] = [
  {
    title: "National Taiwan University",
    subtitle: "Bachelor of Engineering, Electrical and Electronics Engineering",
    meta: "Taipei, Taiwan",
    period: "",
    points: ["Skills: project management, engineering."],
  },
  {
    title: "Taipei Municipal Chien Kuo High School",
    subtitle: "High School Diploma, Science Class",
    meta: "Taipei, Taiwan",
    period: "",
    points: [
      "Activities and societies: science program organizer.",
      "Skills: project management.",
    ],
  },
];

export const research: Entry[] = [
  {
    title: "Vehicle Roll-Prevention Driver Assistance",
    subtitle: "Senior research, advised by NTU Mechanical Engineering",
    meta: "High school research · Team project",
    period: "",
    points: [
      "Designed and implemented a vehicle roll-prevention system using Raspberry Pi, Arduino and ROS.",
      "Worked on system architecture, sensor integration and control algorithms.",
    ],
  },
  {
    title: "Truck Roof Spoiler Aerodynamics",
    subtitle: "Independent research, NTU Mechanical Lab",
    meta: "Independent study · Senior year",
    period: "",
    points: [
      "Conducted wind tunnel experiments on truck aerodynamics.",
      "Designed and 3D-printed test models; performed data acquisition and analysis.",
    ],
  },
];

export const leadership: Entry[] = [
  {
    title: "Science Fair Coordinator",
    subtitle: "Science Program",
    period: "",
    points: [
      "Led the annual science fair.",
      "Coordinated teams, managed event planning and organized exhibitions.",
    ],
  },
  {
    title: "Algorithm Lecturer",
    subtitle: "High school",
    meta: "Ongoing",
    period: "",
    points: [
      "Taught algorithms and problem-solving to younger students.",
      "Created teaching materials and organized practice sessions.",
    ],
  },
];

export type Honor = {
  /** The competition or event. */
  event: string;
  /** The result. */
  result: string;
  /** Optional context, e.g. the project it was awarded for. */
  note?: string;
};

export const honors: Honor[] = [
  {
    event: "MakeNTU 2026",
    result: "3rd Place, NXP × AVNET Enterprise Award",
    note: "Smart Closet (VibeFashion)",
  },
  { event: "Taiwan International Science Fair", result: "Finalist" },
  { event: "Programming Competitions", result: "Multiple awards" },
  { event: "Science Fair", result: "Selected for exhibition" },
];

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "Programming & Tools",
    items: ["C++", "Python", "MATLAB", "LabVIEW", "ROS"],
  },
  {
    label: "Hardware & Experimentation",
    items: ["Raspberry Pi", "Arduino", "3D printing", "Wind tunnel testing"],
  },
  {
    label: "Languages & Certifications",
    items: ["TOEIC", "TOEFL", "GEPT Intermediate", "APCS"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Projects                                                                  */
/* -------------------------------------------------------------------------- */

export type Project = {
  /** Used as the anchor on the projects page: /projects#id */
  id: string;
  title: string;
  /** The field the project belongs to. */
  kind: string;
  /** Optional year. */
  year?: string;
  /** One line, used in lists and on the résumé. */
  summary: string;
  /** Full description, used on the projects page. */
  description: string;
  /** Optional award line. */
  award?: string;
  stack: string[];
  repo: string;
  /**
   * Cover image. Images are cropped to fill a 3:2 frame; use fit "contain" to
   * show the whole image instead, or position (e.g. "left") to choose which
   * part is kept when cropping.
   */
  image?: {
    src: string;
    alt: string;
    fit?: "cover" | "contain";
    position?: "center" | "left" | "right" | "top" | "bottom";
  };
  /** Featured projects are listed on the home page. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "smart-closet",
    title: "Smart Closet (VibeFashion)",
    kind: "Embedded systems",
    year: "2026",
    summary:
      "AI-powered wardrobe with an RFID-tracked motorized carousel, built for MakeNTU 2026.",
    description:
      "An AI-powered wardrobe system built for MakeNTU 2026. It combines an RFID-tracked motorized carousel and computer vision with a Flask backend and a Next.js dashboard for outfit recommendations and laundry workflows.",
    award: "MakeNTU 2026 — 3rd Place, NXP × AVNET Enterprise Award",
    stack: ["Python", "Flask", "Next.js", "RFID"],
    repo: "https://github.com/Alexchiuu/Smart_Closet",
    image: {
      src: "/projects/smart-closet.png",
      alt: "GitHub repository card for the Smart Closet project",
      fit: "contain",
    },
    featured: true,
  },
  {
    id: "ros-ackermann-car",
    title: "ROS Ackermann Car",
    kind: "Robotics",
    summary:
      "ROS 2 package for simulating an Ackermann-steering car in Gazebo.",
    description:
      "A ROS 2 package for simulating an Ackermann-steering car in Gazebo. It includes launch files, URDF models and controller configurations for autonomous vehicle development.",
    stack: ["Python", "ROS 2", "Gazebo"],
    repo: "https://github.com/Alexchiuu/ROS_ackermann_car",
    image: {
      src: "/projects/ros-car.jpg",
      alt: "A white humanoid robot, used as an illustrative image for the robotics project",
    },
    featured: true,
  },
  {
    id: "discord-minecraft-bot",
    title: "Discord Bot for Minecraft",
    kind: "Software",
    summary:
      "Discord bot that starts and stops a self-hosted Minecraft server on demand.",
    description:
      "A Discord bot for remote control of a locally hosted Minecraft server. The server is started and shut down on demand through Discord commands, which avoids the cost of hosting it around the clock.",
    stack: ["JavaScript", "Node.js", "Discord.js"],
    repo: "https://github.com/Alexchiuu/Discord_bot_for_Minecraft_server",
    image: {
      src: "/projects/discord-bot.jpg",
      alt: "Discord profile of the MCserver bot application",
      position: "left",
    },
    featured: true,
  },
  {
    id: "competitive-programming",
    title: "Competitive Programming",
    kind: "Algorithms",
    summary:
      "Algorithms and solutions for problems from CSES, ZeroJudge, TIOJ and Codeforces.",
    description:
      "A collection of algorithms and solutions for competitive programming problems from CSES, ZeroJudge, TIOJ and Codeforces, with a focus on graph theory, dynamic programming and optimization.",
    stack: ["C++", "Algorithms", "Data structures"],
    repo: "https://github.com/Alexchiuu/programming_contest_code",
    image: {
      src: "/projects/competitive-programming.jpg",
      alt: "Source code displayed on a screen",
    },
  },
  {
    id: "rainmeter-theme",
    title: "Rainmeter Desktop Theme",
    kind: "Interface design",
    summary:
      "System-monitor skin for Rainmeter with hardware, network and media panels.",
    description:
      "A clean, customizable system-monitor skin for Rainmeter. It shows CPU and GPU temperatures and network information, integrates with Spotify and includes animated visualizers. Updated for 2024 with a modern design.",
    stack: ["Lua", "Rainmeter", "UI design"],
    repo: "https://github.com/Alexchiuu/rainmeter_desktop_plugin",
    image: {
      src: "/projects/rainmeter.jpg",
      alt: "Windows desktop running the Rainmeter skin, with weather, music, network and CPU panels",
    },
  },
];

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                */
/* -------------------------------------------------------------------------- */

export const navigation = [
  { href: "/resume", label: "Résumé" },
  { href: "/projects", label: "Projects" },
  { href: "/photography", label: "Photography" },
];
