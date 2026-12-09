import SonattaSite from "../../assets/sonatta_site.jpeg";
import FlightOnTime from "../../assets/FlightOnTime.jpeg";
import EmilyWebPainel from "../../assets/EmilyWebPainel.jpg";

/** Projetos entregues: usados na seção Projetos e nos slides do topo (textos em site.projects.items.<key>). */
export const PROJECTS = [
  {
    key: "sonatta",
    image: SonattaSite,
    link: "https://sonattamusic.vercel.app/",
    domain: "sonattamusic.vercel.app",
    stack: ["React", "Tailwind"],
  },
  {
    key: "flight",
    image: FlightOnTime,
    link: "https://tech-flight.vercel.app/",
    domain: "tech-flight.vercel.app",
    stack: ["Java", "React", "Tailwind"],
  },
  {
    key: "emily",
    image: EmilyWebPainel,
    link: "https://emilyweb-three.vercel.app/",
    domain: "emilyweb-three.vercel.app",
    stack: ["React", "Supabase", "Tailwind"],
  },
];

export const projeto = (key) => PROJECTS.find((p) => p.key === key);
