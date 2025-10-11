import { type ProjectCardProps } from "@/components/projects/project-card";
import { type ProjectShowcaseListItem } from "@/components/projects/project-showcase-list";
// import { siteMetadata } from "@/data/siteMetaData.mjs";

export const PROJECT_SHOWCASE: ProjectShowcaseListItem[] = [
  {
    index: 0,
    title: "Daily Task Manager Mobile App",
    href: "/projects",
    tags: ["ReactNative", "Tailwindcss", "CLI"],
    image: {
      LIGHT: "/images/projects/taskmanagehome.jpeg",
      DARK: "/images/projects/taskmanagehome.jpeg",
    },
  },
  {
    index: 1,
    title: "Car Rental Web App",
    href: "/projects",
    tags: [
      "Reactjs",
      "Tailwindcss",
      "Scss",
      "Vite",
      "React-router-dom",
      "Redux",
      "Vercel",
    ],
    image: {
      LIGHT: "/images/projects/carrentalhome.webp",
      DARK: "/images/projects/carrentalhome.webp",
    },
  },
  {
    index: 2,
    title: "Travel Trove Web App",
    href: "/projects",
    tags: ["Reactjs", "Vite", "Tailwindcss", "Vercel", "Zustand", "React DND"],
    image: {
      LIGHT: "/images/projects/travelhome.png",
      DARK: "/images/projects/travelhome.png",
    },
  },
];

export const PROJECTS_CARD: ProjectCardProps[] = [
  {
    name: "Daily Task Manager Mobile App",
    favicon: "/images/projects/taskmanagelanding.jpeg",
    imageUrl: [
      "/images/projects/taskmanagelanding.jpeg",
      "/images/projects/taskmanagehome.jpeg",
    ],
    description:
      "A sleek Daily Task Manager app built with React Native and Tailwind CSS to create, track, and organize daily tasks effortlessly. It uses session storage to preserve user data during sessions, ensuring a smooth and productive experience.",
    sourceCodeHref: "https://github.com/BUMBAIYA/jsontree",
    liveWebsiteHref: "https://jsontree.vercel.app",
  },
  {
    name: "Car Rental Web App",
    favicon: "/images/projects/logos/carrentallogo.png",
    imageUrl: [
      "/images/projects/carrentalhome.webp",
      "/images/projects/carrentalpage.png",
    ],
    description:
      "Keep track of projects and tasks in different categories. Drag and drop card from tables. Assign user and priority to task and many more features. This app is made using Reactjs, Typescript, Tailwindcss and React-beautiful-dnd library.",
    sourceCodeHref: "https://github.com/BUMBAIYA/kanban",
    liveWebsiteHref: "https://car-rental-web-app-alpha.vercel.app",
  },
  {
    name: "Travel Trove Web App",
    favicon: "/images/projects/logos/travelTrove.ico",
    imageUrl: [
      "/images/projects/travelhome.png",
      "/images/projects/travelsearch.png",
      // "/images/projects/travelpage2.png",
      // "/images/projects/travelpage3.png",
    ],
    description:
      "Many short and fun games using Reactjs, Typescript and Tailwindcss with collaboration with other developers",
    sourceCodeHref: "https://github.com/BUMBAIYA/ManyGames",
    liveWebsiteHref: "",
  },
  // {
  //   name: "My portfolio",
  //   favicon: "/favicon.ico",
  //   imageUrl: [
  //     "/images/projects/portfolioDark.webp",
  //     "/images/projects/portfolioLight.webp",
  //   ],
  //   description:
  //     "My personal portfolio website made using Nextjs, tailwindcss and framer motion.",
  //   sourceCodeHref: "https://github.com/BUMBAIYA/amitchauhan-v2",
  //   liveWebsiteHref: siteMetadata.siteUrl,
  // },
  // {
  //   name: "Easy Calculator",
  //   favicon: "/images/projects/logos/easyCalculator.ico",
  //   imageUrl: [
  //     "/images/projects/easyCalculator.webp",
  //     "/images/projects/easyCalculator.webp",
  //   ],
  //   description:
  //     "Get latest covid related stats in a table where user can filter using country and cases. It also has a map which show every countries data for quick view. It uses an open source api (disease.sh). Made using Reactjs, Javascript and MUI",
  //   sourceCodeHref: "https://github.com/BUMBAIYA/CovidTracker",
  //   liveWebsiteHref: "https://bumbaiya.github.io/CovidTracker",
  // },
  // {
  //   name: "Stock predictor",
  //   favicon: "/images/projects/logos/stockpredictor.ico",
  //   imageUrl: [
  //     "/images/projects/stockPredictor.webp",
  //     "/images/projects/stockPredictorCandleChart.webp",
  //     "/images/projects/stockPredictorCompareChart.webp",
  //     "/images/projects/stockPredictorLineChart.webp",
  //   ],
  //   description:
  //     "Get prediction of opening and closing price of stocks price. Frontend is made using Reactjs and backend is made using Flask and Machine learning model are trained using Tensorflow",
  //   sourceCodeHref: "https://github.com/Rohrschachh/Stock-Market-Predictor",
  // },
];
