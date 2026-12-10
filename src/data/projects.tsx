import wildfireTrackerImage from "../assets/portfolio-images/wildfire-tracker.webp";
import pokemonPokedexImage from "../assets/portfolio-images/pokemon-pokedex.gif";
import ecommerceSiteImage from "../assets/portfolio-images/ecommerce-site.webp";
import sparkMediaImage from "../assets/portfolio-images/spark-media.webp";
import introTravelImage from "../assets/portfolio-images/intro-travel-app.webp";
import weatherAppImage from "../assets/portfolio-images/weather-app.webp";
import wanderImage from "../assets/portfolio-images/wander.webp";
import whereNextImage from "../assets/portfolio-images/where-next.gif";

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

export const projects: Project[] = [
  {
    rank: "1",
    title: "Wildfire Tracker",
    summary: "This is an experimental project I worked on for myself which utilizes Google Maps API and a publicly available API from NASA providing unique and frequently updated event data for wildfires across the world. There were some minor setbacks being that the Google Maps API handles API keys stored in ENV files poorly unless I make this a live project. However I wish to make further improvements to this project in the future such as improving load times and perhaps include more descriptive details about the wildfire when being observed.",
    tags: ["React", "TypeScript", "Google Maps API", "NASA API"],
    image: wildfireTrackerImage,
    liveUrl: "https://ecommerce-site-zeta.vercel.app/",
    codeUrl: "https://github.com/samodavey/ecommerce-site/tree/main/ecommerce",
  },
  {
    rank: "2",
    title: "Pokemon Pokedex",
    summary: "I wanted to experiment with using API's on personal projects, the example above is of my Pokemon Pokedex project. Quite simply this retrieves information from the publicly available \"PokeAPI\" and displays relevant information below the search area. I aim to improve this project with neater aesthetics and additions such as playing their sounds and potentially experiment with other various API's.",
    tags: ["React", "TypeScript", "Accessibility", "PokeAPI"],
    image: pokemonPokedexImage,
    liveUrl: "https://github.com/samodavey/pokemon-pokedex",
  },
  {
    rank: "3",
    title: "ECommerce Microsite",
    summary: "This is an Ecommerce website that I created with React, Next.js, Sanity CMS and Stripe integration. Through this site a user is able to add items to a cart and purchase them through the Stripe checkout API. All of the items are managed through Sanity CMS, leading to a fully customizable experience.",
    tags: ["React", "TypeScript", "Next.js", "Sanity CMS", "Stripe API"],
    image: ecommerceSiteImage,
    liveUrl: "https://ecommerce-site-zeta.vercel.app/",
    codeUrl: "https://github.com/samodavey/ecommerce-site/tree/main/ecommerce",
  },
  {
    rank: "4",
    title: "SPARK Media",
    summary: "During my time at WiFi Spark I was chosen by a project manager to spearhead the development of SPARK Media. This was essentially a web application which would be deployed to NHS Hospitals for patients to stream TV, Radio, Films and magazines from their bedside on a tablet provided to them. (Along with administrator tools to tailor the user experience). Now under the name Spark Fusion, this project is still being used in hospitals across the UK and has been a great success. I am proud to have been a part of this project and to have contributed to its success.",
    tags: ["HTML", "CSS", "PHP", "JavaScript", "MySQL"],
    image: sparkMediaImage,
    liveUrl: "https://www.sparktsl.com/spark-fusion?hsCtaTracking=74e38622-1818-4738-bbfc-18e942b5b49a%7Cf42958da-c33f-406a-8f2c-5a9f68329d36",
  },
  {
    rank: "5",
    title: "Wander Application",
    summary: "Wander is a mobile application created in React Native, designed for IOS and Android. Wander is an application created for solo travellers to swipe, match and chat with other users within their local area or whilst abroad to meet likeminded travellers who wish to share experiences with another person. Inspired by the dating app Tinder, this application is marketed towards the backpacker demographic. Users will be able to filter aspects such as the type of travel they are looking for (E.g. Cultural, Sporty, Food, Partying, Historical, etc.).",
    tags: ["React Native", "JavaScript", "Expo", "Mobile Application", "Accessibility"],
    image: wanderImage,
    liveUrl: "https://github.com/samodavey/Wander",
  },
  {
    rank: "6",
    title: "Intro Travel Application",
    summary: "During my time working for INTRO Travel, I took it upon myself to improve the existing application used to promote their tours and also saw this as an opportunity to improve my React skills. The basis of the application is to provide information of tours, #smallchange (A socially conscientous initiative), meet the leader and a contact section.",
    tags: ["React Native", "JavaScript", "Expo", "Mobile Application", "Accessibility"],
    image: introTravelImage,
    liveUrl: "",
  },
  {
    rank: "7",
    title: "Where Next? SparkAR Filter",
    summary: "As a personal project I had worked on face filters using Facebook's AR software Spark AR Studio (Discontinued - Jan 2025). Orginally as a task set out by my current company INTRO Travel, my task was to create two filters to get customers excited for travelling again post pandemic (Leading to the creation of my \"Where next? & \"Type of traveller\" filters).",
    tags: ["Spark AR Studio", "Facebook", "Instagram", "AR Filter", "Photoshop"],
    image: whereNextImage,
    liveUrl: "https://www.introtravel.com/",
  },
  {
    rank: "8",
    title: "Weather Application",
    summary: "This is one of the first React apps I worked on to improve my skills. With assistance from the Open Weather API in this simplistic app the user is able to search up their local area (E.g. London) and the app will provide the temperature, humidity, visibility and image depicting the current conditions. I aim to return to this project or start from scratch to make an improved product.",
    tags: ["React Native", "JavaScript", "Expo", "Mobile Application", "Accessibility", "Open Weather API"],
    image: weatherAppImage,
    liveUrl: "https://github.com/samodavey/WeatherApp",
  },
];