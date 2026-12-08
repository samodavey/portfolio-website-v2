export type Company = {
  name: string;
  imageUrl: string;
  href: string;
};

const placeholderImageUrl = "/company-logo-placeholder.svg";

export const companies: Company[] = [
  {
    name: "Landmark Information Group",
    imageUrl: "https://www.landmark.co.uk/wp-content/themes/landmark/images/landmark-logo-white.svg",
    href: "https://example.com",
  },
  {
    name: "WiFi SPARK",
    imageUrl: placeholderImageUrl,
    href: "https://example.com",
  },
  {
    name: "SureCloud",
    imageUrl: placeholderImageUrl,
    href: "https://example.com",
  },
  {
    name: "Natural History Museum",
    imageUrl: placeholderImageUrl,
    href: "https://example.com",
  },
  {
    name: "RAC",
    imageUrl: placeholderImageUrl,
    href: "https://example.com",
  },
];
