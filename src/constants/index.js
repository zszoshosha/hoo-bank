import { people01, people02, people03, facebook, instagram, linkedin, twitter, airbnb, binance, coinbase, dropbox, send, shield, star  } from "../assets";

export const navLinks = [
  {
    id: "home",
    title: "Home",
  },
  {
    id: "features",
    title: "Features",
  },
  {
    id: "product",
    title: "Product",
  },
  {
    id: "clients",
    title: "Clients",
  },
];

export const features = [
  {
    id: "feature-1",
    icon: star,
    title: "Rewards",
    content:
      "The best credit cards offer some tantalizing combinations of promotions and prizes",
  },
  {
    id: "feature-2",
    icon: shield,
    title: "100% Secured",
    content:
      "We take proactive steps to make sure your information and transactions are secure.",
  },
  {
    id: "feature-3",
    icon: send,
    title: "Balance Transfer",
    content:
      "A balance transfer credit card can save you a lot of money in interest charges.",
  },
];

export const feedback = [
  {
    id: "feedback-1",
    content:
      "Money is only a tool. It will take you wherever you wish, but it will not replace you as the driver.",
    name: "Herman Jensen",
    title: "Founder & Leader",
    img: people01,
  },
  {
    id: "feedback-2",
    content:
      "Money makes your life easier. If you're lucky to have it, you're lucky.",
    name: "Steve Mark",
    title: "Founder & Leader",
    img: people02,
  },
  {
    id: "feedback-3",
    content:
      "It is usually people in the money business, finance, and international trade that are really rich.",
    name: "Kenn Gallagher",
    title: "Founder & Leader",
    img: people03,
  },
];

export const stats = [
  {
    id: "stats-1",
    title: "User Active",
    value: "3800+",
  },
  {
    id: "stats-2",
    title: "Trusted by Company",
    value: "230+",
  },
  {
    id: "stats-3",
    title: "Transaction",
    value: "$230M+",
  },
];

export const footerLinks = [
  {
    title: "Explore",
    links: [
      { name: "Home", link: "#home" },
      { name: "Features", link: "#features" },
      { name: "Product", link: "#product" },
      { name: "Clients", link: "#clients" },
    ],
  },
  {
    title: "Project",
    links: [
      { name: "Source code on GitHub", link: "https://github.com/zszoshosha/hoo-bank" },
      { name: "Live demo", link: "https://project-for-bank-20f2d.web.app" },
    ],
  },
  {
    title: "Built With",
    links: [
      { name: "React", link: "https://react.dev/" },
      { name: "Vite", link: "https://vitejs.dev/" },
      { name: "Tailwind CSS", link: "https://tailwindcss.com/" },
    ],
  },
];

export const socialMedia = [
  {
    id: "social-media-1",
    name: "Instagram",
    icon: instagram,
    link: "https://www.instagram.com/",
  },
  {
    id: "social-media-2",
    name: "Facebook",
    icon: facebook,
    link: "https://www.facebook.com/",
  },
  {
    id: "social-media-3",
    name: "Twitter",
    icon: twitter,
    link: "https://www.twitter.com/",
  },
  {
    id: "social-media-4",
    name: "LinkedIn",
    icon: linkedin,
    link: "https://www.linkedin.com/",
  },
];

export const clients = [
  {
    id: "client-1",
    name: "Airbnb",
    logo: airbnb,
  },
  {
    id: "client-2",
    name: "Binance",
    logo: binance,
  },
  {
    id: "client-3",
    name: "Coinbase",
    logo: coinbase,
  },
  {
    id: "client-4",
    name: "Dropbox",
    logo: dropbox,
  },
];