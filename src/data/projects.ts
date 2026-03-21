import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "materialism",
    title: "Materialism",
    name: "Materialism",
    location: "Suzhou, China",
    category: "architecture",
    status: "Completed",
    thumbnail: "/images/materialism.jpg",
    heroImages: ["/images/materialism-hero1.jpg", "/images/materialism-hero2.jpg"],
    description: "Traveling exhibition dedicated to the material aspect of architecture. Twenty projects arranged by material: fabric, plastic, earth, concrete, glass, metal, wood, plants, stone, recyclate.",
    team: ["Bjarke Ingels", "Kai-Uwe Bergmann", "Jakob Lange"],
    collaborators: ["Suzhou MoCA", "J-Arts", "Qiandao Jinjing"],
    vertical: true,
    quote: "Architecture is the materialization of ideas, where each material tells its own story.",
    gif: "/images/gif.gif",
    video: "/images/video.mp4",
    extraImages: [
      "/images/pexels-bugunmayis-32784207.jpg",
      "/images/pexels-insideportugal-11540256.jpg",
      "/images/pexels-jovydas-3015942.jpg"
    ],
    extraDescriptions: [
      "The exhibition showcases how different materials transform spaces and create unique architectural experiences.",
      "Each installation is carefully crafted to highlight the inherent properties of its primary material."
    ]
  },
  {
    id: "serpentine-pavilion",
    title: "Serpentine Pavilion",
    name: "Serpentine Pavilion",
    location: "London, UK",
    category: "planning",
    status: "Completed",
    thumbnail: "/images/serpentine.jpg",
    heroImages: ["/images/serpentine-hero1.jpg"],
    description: "Collaboration with Fiberline using pultruded glass fibers for strength and elegance.",
    team: ["Bjarke Ingels"],
    collaborators: ["Fiberline"]
  },
  {
    id: "audemars-piguet",
    title: "Audemars Piguet Museum",
    name: "Audemars Piguet Museum",
    location: "Le Brassus, Switzerland",
    category: "construction",
    status: "Completed",
    thumbnail: "/images/audemars.jpg",
    heroImages: ["/images/audemars-hero1.jpg", "/images/audemars-hero2.jpg"],
    description: "Cast glass used as transparent load-bearing material.",
    team: ["Bjarke Ingels"],
    collaborators: ["RFR"],
    vertical: true
  },
  {
    id: "thatch-village",
    title: "Thatch Village",
    name: "Thatch Village",
    location: "Aarhus, Denmark",
    category: "planning",
    status: "Completed",
    thumbnail: "/images/thatch.jpg",
    heroImages: ["/images/thatch-hero1.jpg"],
    description: "Traditional thatchers using straw to create public pavilions.",
    team: ["BIG Team"],
    collaborators: ["Local Thatchers"]
  },
  {
    id: "gastronomy-lab",
    title: "Gastronomy Lab",
    name: "Gastronomy Lab",
    location: "San Sebastian, Spain",
    category: "architecture",
    status: "In Progress",
    thumbnail: "/images/gastronomy-lab.jpg",
    heroImages: ["/images/gastronomy-hero1.jpg"],
    description: "Experimental lab exploring food and architecture intersections.",
    team: ["BIG Team"],
    collaborators: []
  },
  {
    id: "via-57-west",
    title: "VIA 57 West",
    name: "VIA 57 West",
    location: "New York, USA",
    category: "construction",
    status: "Completed",
    thumbnail: "/images/via57.jpg",
    heroImages: ["/images/via57-hero1.jpg"],
    description: "Courtyard high-rise combining pyramid form with urban park.",
    team: ["Bjarke Ingels"],
    collaborators: []
  },
  {
    id: "twist",
    title: "The Twist",
    name: "The Twist",
    location: "Kistefos, Norway",
    category: "architecture",
    status: "Completed",
    thumbnail: "/images/twist.jpg",
    heroImages: ["/images/twist-hero1.jpg", "/images/twist-hero2.jpg"],
    description: "Bridge-gallery twisting 90° over river.",
    team: ["BIG Team"],
    collaborators: ["Kistefos Museum"]
  },
];
