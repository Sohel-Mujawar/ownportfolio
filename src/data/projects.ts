import { type ProjectCardProps } from "@/components/projects/project-card";
import { type ProjectShowcaseListItem } from "@/components/projects/project-showcase-list";

export const PROJECT_SHOWCASE: ProjectShowcaseListItem[] = [
  {
    index: 0,
    title: "TempoPe",
    href: "/projects#tempope",
    liveHref: "https://tempope.in/",
    status: "Startup · Live",
    statusTone: "live",
    tags: ["Startup Project", "Transport & Logistics", "Booking", "Web App"],
    image: {
      LIGHT: "/images/projects/tempopeapp.png",
      DARK: "/images/projects/tempopeapp.png",
    },
  },
  {
    index: 1,
    title: "Samarth Neuro Hospital",
    href: "/projects#samarth-neuro",
    liveHref: "https://samarthneuro.com/",
    status: "Live",
    statusTone: "live",
    tags: ["Healthcare", "Superspeciality Portal", "Appointments", "Web App"],
    image: {
      LIGHT: "/images/projects/samarthneuro.png",
      DARK: "/images/projects/samarthneuro.png",
    },
  },
  {
    index: 2,
    title: "Dr. Joshi's Cancer Centre",
    href: "/projects#dr-joshi-cancer-centre",
    status: "Local Server Desktop App",
    statusTone: "local",
    tags: [
      "Desktop Application",
      "Local Server",
      "Triage Queue",
      "Hospital ERP",
    ],
    image: {
      LIGHT: "/images/projects/drjoshidashboard.png",
      DARK: "/images/projects/drjoshidashboard.png",
    },
  },
  {
    index: 3,
    title: "All-in-One Dental Software",
    href: "/projects#all-in-one-dental-software",
    status: "In Testing · Updating",
    statusTone: "testing",
    tags: [
      "Dental Clinic SaaS",
      "Odontogram",
      "Billing & Imaging",
      "Testing Phase",
    ],
    image: {
      LIGHT: "/images/projects/Dentalsoftware.png",
      DARK: "/images/projects/Dentalsoftware.png",
    },
  },
];

export const PROJECTS_CARD: ProjectCardProps[] = [
  {
    id: "tempope",
    name: "TempoPe — Transport Service",
    status: "Startup · Live",
    statusTone: "live",
    category: "live",
    imageUrl: ["/images/projects/tempopeapp.png"],
    tags: ["Own Startup", "Logistics", "Live Booking", "Tracking"],
    description:
      "My own software startup project built to simplify local deliveries and heavy transport, starting with Sangli District. Offers instant vehicle booking, driver onboarding, and live booking tracking.",
    liveWebsiteHref: "https://tempope.in/",
  },
  {
    id: "samarth-neuro",
    name: "Samarth Neuro & Superspeciality Hospital",
    status: "Live",
    statusTone: "live",
    category: "live",
    imageUrl: ["/images/projects/samarthneuro.png"],
    tags: [
      "Healthcare",
      "Hospital Website",
      "Doctor Directory",
      "Appointments",
    ],
    description:
      "Official web application for Samarth Neuro & Superspeciality Hospital showcasing trauma and emergency care, doctor search, medical departments, gallery, blogs, careers, and online appointment booking.",
    liveWebsiteHref: "https://samarthneuro.com/",
  },
  {
    id: "dr-joshi-cancer-centre",
    name: "Dr. Joshi's Cancer Centre & Haematology",
    status: "Local Server Desktop App",
    statusTone: "local",
    category: "desktop",
    imageUrl: ["/images/projects/drjoshidashboard.png"],
    tags: ["Desktop App", "Local Server", "Triage Queue", "Pharmacy & Records"],
    description:
      "Custom-made local server desktop application built for Dr. Joshi's Cancer Centre & Haematology. Features role-based assistant and doctor workflows, live triage queue, patient visit tracking, pharmacy records, and Red Sheet management.",
  },
  {
    id: "all-in-one-dental-software",
    name: "All-in-One Dental Software",
    status: "In Testing · Updating",
    statusTone: "testing",
    category: "testing",
    imageUrl: ["/images/projects/Dentalsoftware.png"],
    tags: ["Dental SaaS", "Odontogram", "Clinical Diary", "In Testing"],
    description:
      "All-in-one dental clinic management platform currently working in the testing and updating phase (not yet deployed). Includes interactive Odontogram charting, appointments, clinical diary, imaging uploads, billing, and checkup reminders.",
  },
  {
    id: "daily-task-manager",
    name: "Daily Task Manager Mobile App",
    favicon: "/images/projects/taskmanagelanding.jpeg",
    status: "Mobile App",
    statusTone: "local",
    category: "other",
    imageUrl: [
      "/images/projects/taskmanagelanding.jpeg",
      "/images/projects/taskmanagehome.jpeg",
    ],
    tags: ["React Native", "Tailwind CSS", "CLI"],
    description:
      "A sleek Daily Task Manager app built with React Native and Tailwind CSS to create, track, and organize daily tasks effortlessly. Uses session storage to preserve user data during sessions.",
  },
  {
    id: "car-rental",
    name: "Car Rental Web App",
    favicon: "/images/projects/logos/carrentallogo.png",
    status: "Live",
    statusTone: "live",
    category: "live",
    imageUrl: [
      "/images/projects/carrentalhome.webp",
      "/images/projects/carrentalpage.png",
    ],
    tags: ["React.js", "Tailwind CSS", "Redux", "Vite"],
    description:
      "Responsive car rental platform featuring vehicle browsing, filtering, and booking flows built with React.js, Tailwind CSS, SCSS, and Redux.",
    liveWebsiteHref: "https://car-rental-web-app-alpha.vercel.app",
  },
  {
    id: "travel-trove",
    name: "Travel Trove Web App",
    status: "Web App",
    statusTone: "local",
    category: "other",
    imageUrl: [
      "/images/projects/travelhome.png",
      "/images/projects/travelsearch.png",
    ],
    tags: ["React.js", "Vite", "Tailwind CSS", "Zustand"],
    description:
      "Travel discovery and search web application built with React.js, Vite, Tailwind CSS, and Zustand.",
  },
];
