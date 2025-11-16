"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold text-primary">
            InnovaCore
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/servicios" className="text-foreground hover:text-primary transition-colors">
              Servicios
            </Link>
            <Link href="/nosotros" className="text-foreground hover:text-primary transition-colors">
              Nosotros
            </Link>
            <Link href="/casos" className="text-foreground hover:text-primary transition-colors">
              Casos
            </Link>
            <Link href="/precios" className="text-foreground hover:text-primary transition-colors">
              Precios
            </Link>
            <Button asChild>
              <Link href="/contacto">Contacto</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
