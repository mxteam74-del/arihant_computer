import Image from "next/image";



export const services = [
  {
    title: "Networking Solutions",
    description:
      "Reliable, scalable and secure networking solutions for offices and businesses.",
    image:
      "/networking.png",
    index: 0
  },
  {
    title: "Security & Surveillance",
    description:
      "CCTV, monitoring and advanced security systems for complete protection.",
    image:
      "/security.png",
    index: 1
  },
  {
    title: "Power Backup Solution",
    description:
      "UPS and inverter solutions to ensure uninterrupted power supply.",
    image:
      "/inverter.png",
    index: 2
  },
  {
    title: "Networking Solutions",
    description:
      "Reliable, scalable and secure networking solutions for offices and businesses.",
    image:
      "/networking.png",
    index: 3
  },
  {
    title: "Security & Surveillance",
    description:
      "CCTV, monitoring and advanced security systems for complete protection.",
    image:
      "/security.png",
    index: 4
  },
  {
    title: "Power Backup Solution",
    description:
      "UPS and inverter solutions to ensure uninterrupted power supply.",
    image:
      "/inverter.png",
    index: 5
  },
];

export type Service = {
  title: string;
  subtitle?: string;
  points: string[];
  image: string;
};

export const allservices = [
  {
    title: "Power Backup Solution",
    number: 1,
    subtitle: "UPS & Inverter",
    points: [
      "Uninterrupted operations during power outages",
      "Data protection from unexpected power loss",
      "Improved productivity and business continuity",
      "Longer equipment life with surge protection",
    ],
    image: "/inverter.png",
  },
  {
    title: "Home Automation",
    number: 2,
    points: [
      "Remote control of devices",
      "Energy efficiency and smart monitoring",
      "Enhanced security alerts",
      "Comfort with automated lighting & climate",
    ],
    image: "/cctv.png",
  },
  {
    title: "Home Theater",
    number: 3,
    points: [
      "Cinema-quality audio & visuals",
      "Customized setup for any space",
      "Immersive viewing experience",
      "Adds value to your home",
    ],
    image: "/speaker.png",
  },
];

