export type Company = {
  name: string;
  imageUrl: string;
  href: string;
  logoBackground?: string;
};

export const companies: Company[] = [
  {
    name: "Landmark Information Group",
    imageUrl: "/company-logos/landmark-information-group.svg",
    href: "https://www.landmark.co.uk/",
    logoBackground: "var(--navy)",
  },
  {
    name: "WiFi SPARK",
    imageUrl: "/company-logos/wifi-spark.png",
    href: "https://www.sparktsl.com/",
  },
  {
    name: "SureCloud",
    imageUrl: "/company-logos/surecloud.png",
    href: "https://www.surecloud.com/",
    logoBackground: "var(--navy)",
  },
  {
    name: "Natural History Museum",
    imageUrl: "/company-logos/natural-history-museum.svg",
    href: "https://www.nhm.ac.uk/",
    logoBackground: "var(--navy)",
  },
  {
    name: "RAC",
    imageUrl: "/company-logos/rac.svg",
    href: "https://www.rac.co.uk/",
  },
];
