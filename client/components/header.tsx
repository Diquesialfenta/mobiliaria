import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";
import { Home, User, Settings } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
              <Home className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">
              InmoFind
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link 
              to="/" 
              className="transition-colors hover:text-foreground/80 text-foreground"
            >
              Inicio
            </Link>
            <Link 
              to="/properties" 
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Propiedades
            </Link>
            <Link 
              to="/about" 
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Acerca de
            </Link>
            <Link 
              to="/contact" 
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Contacto
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <User className="h-4 w-4" />
              <span className="sr-only">Usuario</span>
            </Button>
            <Link to="/admin">
              <Button variant="ghost" size="icon" className="h-9 w-9 md:hidden">
                <Settings className="h-4 w-4" />
                <span className="sr-only">Admin</span>
              </Button>
            </Link>
            <Link to="/admin">
              <Button variant="outline" size="sm" className="hidden md:flex">
                Admin
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
