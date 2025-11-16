import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-primary">InnovaCore</h3>
            <p className="text-sm text-muted-foreground">
              Tecnología segura para PyMEs argentinas desde Rosario.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/servicios" className="hover:text-primary transition-colors">Pentesting Express</Link></li>
              <li><Link href="/servicios" className="hover:text-primary transition-colors">Monitoreo 24/7</Link></li>
              <li><Link href="/servicios" className="hover:text-primary transition-colors">Desarrollo a medida</Link></li>
              <li><Link href="/servicios" className="hover:text-primary transition-colors">Soporte técnico</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/nosotros" className="hover:text-primary transition-colors">Sobre nosotros</Link></li>
              <li><Link href="/casos" className="hover:text-primary transition-colors">Casos de éxito</Link></li>
              <li><Link href="/precios" className="hover:text-primary transition-colors">Precios</Link></li>
              <li><Link href="/contacto" className="hover:text-primary transition-colors">Contacto</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Rosario, Santa Fe, Argentina</li>
              <li>contacto@innovacore.com.ar</li>
              <li>+54 341 XXX-XXXX</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} InnovaCore. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
