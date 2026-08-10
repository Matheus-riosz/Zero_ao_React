import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button} from "@/components/ui/button";
import Link from "next/dist/client/link";

type PortifolioCardProps = {
    id: string;
    title: string;
    description: string;
    imageUrl: string;

    tags: string[];
  };
export function PortifolioCard({id, title, description, imageUrl, tags} : PortifolioCardProps) {
    return (
        <Card className="overflow-hidden ">
        <div className="relative h-48">
            <Image alt="title"
            src={imageUrl}
            layout="fill"
            objectFit="cover"
            />
        </div>
        <CardHeader>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                ))}
            </div>
        </CardContent>
         <CardFooter>
            <Button asChild>
               <Link href={`/portifolio/${id}`}> Ver Detalhes</Link>
            </Button>
        </CardFooter>
        </Card>
    )}