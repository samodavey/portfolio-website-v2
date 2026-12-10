import CV from "../assets/Sam Davey - CV.pdf"

export type ContactLink = {
  label: string; // e.g. "LinkedIn"
  text: string; // what is shown, e.g. "linkedin.com/in/your-name"
  href: string;
  external?: boolean; // opens in a new tab
  download?: boolean; // for the CV
};

export const contact = {
  heading: "Get in touch",
  intro:
    "Reach out to me",
  email: "samkdavey@gmail.com",
  location: "Teignmouth, United Kingdom",
  availability: "Open to new opportunities",
  links: [
    {
      label: "LinkedIn",
      text: "linkedin.com/in/sam-davey",
      href: "https://www.linkedin.com/in/sam-davey",
      external: true,
    },
    {
      label: "GitHub",
      text: "github.com/sam-davey",
      href: "https://github.com/samodavey",
      external: true,
    },
    {
      label: "CV",
      text: "Download my CV (PDF)",
      href: CV,
      download: true,
    },
  ] as ContactLink[],
};