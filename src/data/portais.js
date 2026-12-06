import { BookOpen, Dna, Globe, Landmark, Lightbulb } from "lucide-react";

export const portais = [
  {
    grupo: 1,
    materia: "Geografia",
    descricao: "Mapas, clima, população e as transformações do território.",
    Icon: Globe,
    cor: "#16a34a",
    foto: "/fotos/geografia.webp",
    href: "https://geogoats-frontend.vercel.app/",
  },
  {
    grupo: 2,
    materia: "Biologia",
    descricao: "Células, corpo humano, ecologia e genética.",
    Icon: Dna,
    cor: "#65a30d",
    foto: "/fotos/biologia.webp",
    href: "https://bioverse-frontend.vercel.app/",
  },
  {
    grupo: 3,
    materia: "História",
    descricao: "Brasil e mundo, das civilizações antigas até hoje.",
    Icon: Landmark,
    cor: "#4a7488",
    foto: "/fotos/historia.webp",
    href: "https://front-end-historia.vercel.app/",
  },
  {
    grupo: 4,
    materia: "Português",
    descricao: "Gramática, literatura, interpretação de texto e redação.",
    Icon: BookOpen,
    cor: "#2563eb",
    foto: "/fotos/portugues.webp",
    href: "https://portal-lingua-portuguesa.vercel.app/",
  },
  {
    grupo: 5,
    materia: "Filosofia",
    descricao: "Os principais pensadores, ética e lógica.",
    Icon: Lightbulb,
    cor: "#7c3aed",
    foto: "/fotos/filosofia.webp",
    href: "https://filodevs.vercel.app/",
  },
];
