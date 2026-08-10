import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  githubUrl?: string;
  projectUrl?: string;
}

const item: PortfolioItem = {
  id: "abc0001",
  title: "Meu primeiro portifolio",
  description: "Este é o meu primeiro projeto no portifólio.",
  imageUrl: "/Placeholder_view_vector.svg.webp",
  tags: ["React", "TypeScript", "Next.js"],
  githubUrl: "https://github.com/Matheus-riosz/Zero_ao_React.git",
  projectUrl: "https://www.google.com",
};

type PortfoliodetalilProps = {
  id: string;
};

export default function PortfolioDetail({
  id,
}: PortfoliodetalilProps) {
  console.log("ID recebido:", id);

  return (
    <div className="container mx-auto px-4 py-8">

      <Button variant="ghost" asChild>
        <Link href="/portifolio">
          <ArrowLeft className="mr-2 h-5 w-5" />
          Voltar ao Portfolio
        </Link>
      </Button>

      <div className="grid md:grid-cols-2 gap-8 mt-8">

        <div className="relative h-[300px] md:h-[400px]">
          <Image
            src={item.imageUrl}
            alt={item.title}
            fill
            className="rounded-lg object-cover"
          />
        </div>

        <div>

          <h1 className="text-3xl font-bold mb-4">
            {item.title}
          </h1>

          <p className="text-lg mb-4">
            {item.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {item.tags.map((tag) => (
              <Badge variant="secondary" key={tag}>
                {tag}
              </Badge>
            ))}
          </div>

          <div className="mt-12 space-y-2">

            {item.githubUrl && (
              <Button asChild className="w-96">
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver no GitHub
                </a>
              </Button>
            )}

            {item.projectUrl && (
              <Button asChild className="w-96">
                <a
                  href={item.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver no Projeto
                </a>
              </Button>
            )}

          </div>

        </div>
      </div>

      <p className="mt-8">
        ID do projeto: <strong>{id}</strong>
      </p>

    </div>
  );
}