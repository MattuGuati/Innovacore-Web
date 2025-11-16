import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Clock, Code, Headphones } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/10 pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Tecnología segura para <br />
              <span className="text-primary">PyMEs argentinas</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Pentesting express, monitoreo 24/7, desarrollo a medida y soporte técnico.
              <strong className="text-foreground"> Auditoría inicial sin cargo con autorización.</strong>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
                <Link href="/contacto">
                  Consulta sin cargo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8">
                <Link href="/servicios">Ver servicios</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "Pentesting Express",
                description: "Auditoría de seguridad en 48hs. Encuentra vulnerabilidades antes que los atacantes."
              },
              {
                icon: Clock,
                title: "Monitoreo 24/7",
                description: "Vigilancia continua de tu infraestructura con alertas en tiempo real."
              },
              {
                icon: Code,
                title: "Desarrollo a medida",
                description: "Soluciones web y móviles seguras, escalables y optimizadas."
              },
              {
                icon: Headphones,
                title: "Soporte técnico",
                description: "Helpdesk argentino, atención personalizada cuando lo necesites."
              }
            ].map((service, i) => (
              <div key={i} className="p-6 rounded-lg border border-border bg-card hover:shadow-lg transition-shadow">
                <service.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
