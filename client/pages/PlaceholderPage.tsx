import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Construction } from "lucide-react";
import { Link } from "react-router-dom";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export default function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <Construction className="h-12 w-12 text-primary" />
          </div>
          
          <h1 className="text-4xl font-bold text-foreground mb-4">
            {title}
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8">
            {description}
          </p>
          
          <p className="text-muted-foreground mb-8">
            Esta página estará disponible pronto. Mientras tanto, puedes continuar explorando 
            nuestras propiedades en la página principal.
          </p>
          
          <Link to="/">
            <Button className="inline-flex items-center">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver al inicio
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
