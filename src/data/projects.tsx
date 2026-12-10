import wildfireTrackerImage from "../assets/portfolio-images/wildfire-tracker.webp";
import pokemonPokedexImage from "../assets/portfolio-images/pokemon-pokedex.gif";
import ecommerceSiteImage from "../assets/portfolio-images/ecommerce-site.webp";
import sparkMediaImage from "../assets/portfolio-images/spark-media.webp";
import introTravelImage from "../assets/portfolio-images/intro-travel-app.webp";
import weatherAppImage from "../assets/portfolio-images/weather-app.webp";

export type Project = {
  rank: string;
  title: string;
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
    summary: "This is an Ecommerce website that I created with React, Next.js, Sanity CMS and Stripe integration. Through this site a user is able to add items to a cart and purchase them through the Stripe checkout API. All of the items are managed through Sanity CMS, leading to a fully customizable experience.",
    tags: ["React", "TypeScript", "Next.js", "Sanity CMS", "Stripe API"],
    image: wildfireTrackerImage,
    liveUrl: "https://ecommerce-site-zeta.vercel.app/",
    codeUrl: "https://github.com/samodavey/ecommerce-site/tree/main/ecommerce",
  },
  {
    rank: "1",
    title: "Pokemon Pokedex",
    summary: lorem,
    tags: ["React", "TypeScript", "Accessibility"],
    image: pokemonPokedexImage,
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    rank: "2",
    title: "ECommerce Microsite",
    summary: lorem,
    tags: ["React", "TypeScript", "Next.js", "Sanity CMS", "Stripe API"],
    image: ecommerceSiteImage,
    liveUrl: "https://ecommerce-site-zeta.vercel.app/",
    codeUrl: "https://github.com/samodavey/ecommerce-site/tree/main/ecommerce",
  },
  {
    rank: "3",
    title: "SPARK Media",
    summary: "This is an Ecommerce website that I created with React, Next.js, Sanity CMS and Stripe integration. Through this site a user is able to add items to a cart and purchase them through the Stripe checkout API. All of the items are managed through Sanity CMS, leading to a fully customizable experience.",
    tags: ["React", "TypeScript", "Accessibility"],
    image: sparkMediaImage,
    liveUrl: "#",
  },
  {
    rank: "4",
    title: "Intro Travel Application",
    summary: lorem,
    tags: ["React", "TypeScript", "Accessibility"],
    image: introTravelImage,
    liveUrl: "#",
  },
  {
    rank: "5",
    title: "Weather Application",
    summary: lorem,
    tags: ["React", "TypeScript", "Accessibility"],
    image: weatherAppImage,
    liveUrl: "#",
  },
];