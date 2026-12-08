import wildfireTrackerImage from "../assets/portfolio-images/wildfire-tracker.webp";
import pokemonPokedexImage from "../assets/portfolio-images/pokemon-pokedex.gif";
import ecommerceSiteImage from "../assets/portfolio-images/ecommerce-site.webp";
import sparkMediaImage from "../assets/portfolio-images/spark-media.webp";
import introTravelImage from "../assets/portfolio-images/intro-travel-app.webp";
import weatherAppImage from "../assets/portfolio-images/weather-app.webp";

export type Project = {
  rank: string;
  title: string;
  company: string;
  year: string;
  summary: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  liveUrl?: string;
  codeUrl?: string;
};

const lorem =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.";

export const projects: Project[] = [
  {
    rank: "A",
    title: "Wildfire Tracker",
    company: "Company",
    year: "2025",
    summary: lorem,
    tags: ["React", "TypeScript", "Accessibility"],
    image: wildfireTrackerImage,
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    rank: "K",
    title: "Pokemon Pokedex",
    company: "Company",
    year: "2024",
    summary: lorem,
    tags: ["React", "TypeScript", "Accessibility"],
    image: pokemonPokedexImage,
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    rank: "Q",
    title: "ECommerce Microsite",
    company: "Company",
    year: "2023",
    summary: lorem,
    tags: ["React", "TypeScript", "Accessibility"],
    image: ecommerceSiteImage,
    liveUrl: "#",
  },
  {
    rank: "Q",
    title: "SPARK Media",
    company: "Company",
    year: "2023",
    summary: lorem,
    tags: ["React", "TypeScript", "Accessibility"],
    image: sparkMediaImage,
    liveUrl: "#",
  },
  {
    rank: "Q",
    title: "Intro Travel Application",
    company: "Company",
    year: "2023",
    summary: lorem,
    tags: ["React", "TypeScript", "Accessibility"],
    image: introTravelImage,
    liveUrl: "#",
  },
  {
    rank: "Q",
    title: "Weather Application",
    company: "Company",
    year: "2023",
    summary: lorem,
    tags: ["React", "TypeScript", "Accessibility"],
    image: weatherAppImage,
    liveUrl: "#",
  },
];