import { PortifolioCard } from "../componentes/PortifolioCard";

const portifoliioItems = [
  {
    id: "abc0001",
    title: "Meu primeiro portifolio",
    description: "Este é o meu primeiro projeto no portifólio.",
    imageUrl: "/Placeholder_view_vector.svg.webp",
    tags: ["React", "TypeScript", "Next.js"]
  },
  {
    id: "abc0002",
    title: "Meu segundo portifolio",
    description: "Este é o meu segundo projeto no portifólio.",
    imageUrl: "/Placeholder_view_vector.svg.webp",
    tags: ["React", "TypeScript", "Next.js"]
  },
  {
    id: "abc0003",
    title: "Meu terceiro portifolio",
    description: "Este é o meu terceiro projeto no portifólio.",
    imageUrl: "/Placeholder_view_vector.svg.webp",
    tags: ["React", "TypeScript", "Next.js"]
  },{
    id: "abc0004",
    title: "Meu quarto portifolio",
    description: "Este é o meu quarto projeto no portifólio.", 
    imageUrl: "/Placeholder_view_vector.svg.webp",
    tags: ["React", "TypeScript", "Next.js"]
  },{
    id: "abc0005",
    title: "Meu quinto portifolio",
    description: "Este é o meu quinto projeto no portifólio.",
    imageUrl: "/Placeholder_view_vector.svg.webp",
    tags: ["React", "TypeScript", "Next.js"]
  },{
    id: "abc0006",
    title: "Meu sexto portifolio",
    description: "Este é o meu sexto projeto no portifólio.",
    imageUrl: "/Placeholder_view_vector.svg.webp",
    tags: ["React", "TypeScript", "Next.js"]
  }
];

export default function PortifolioPage() {
  return (
    <div className ="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-semibold mb-8 text-center">Página Portifólio</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {portifoliioItems.map((item) => (
          <PortifolioCard 
            key={item.id}
            id={item.id}
            title={item.title}
            description={item.description}
            imageUrl={item.imageUrl}
            tags={item.tags}
          />
        ))
      }
      </div>
    </div>
)
}