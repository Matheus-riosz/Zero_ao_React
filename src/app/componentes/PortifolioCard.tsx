import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";


export function PortifolioCard() {
    return (
        <Card>
        <div>
            <Image alt="Titulo do item do portifolio"
            src=""/>
        </div>
        <CardHeader>
            <CardTitle>Titulo</CardTitle>
            <CardDescription>Descrição do item</CardDescription>
        </CardHeader>
        <CardContent>
            <Badge>Tecnologia</Badge>
            <Badge>React</Badge>
            <Badge>Next.js</Badge>
            <Badge>TypeScript</Badge>
        </CardContent>
         <CardFooter>
        </CardFooter>
        </Card>
    )}