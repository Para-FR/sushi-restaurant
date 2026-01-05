import Link from "next/link";
import { ArrowRight, Utensils, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getPopularItems } from "@/lib/menu-data";

const features = [
  {
    icon: Utensils,
    title: "Ingrédients Frais",
    description:
      "Poissons livrés chaque matin directement de Rungis pour une fraîcheur incomparable.",
  },
  {
    icon: Award,
    title: "Maîtres Sushi",
    description:
      "Nos chefs japonais ont plus de 15 ans d'expérience dans l'art du sushi.",
  },
  {
    icon: Clock,
    title: "Service Rapide",
    description:
      "Commandez en ligne et récupérez votre repas en 20 minutes.",
  },
];

export default function HomePage() {
  const popularItems = getPopularItems().slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-background py-20 md:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-8">
            <Badge variant="secondary" className="px-4 py-1">
              Restaurant Japonais Authentique
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl">
              L&apos;art du sushi au coeur de{" "}
              <span className="text-primary">Paris</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              Découvrez une expérience culinaire japonaise exceptionnelle. Nos maîtres
              sushi préparent chaque jour des créations fraîches et savoureuses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <Link href="/menu">
                  Voir le Menu
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/reservation">Réserver une Table</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pourquoi Nous Choisir
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Sakura Sushi s&apos;engage à vous offrir le meilleur de la cuisine japonaise
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center border-0 shadow-none bg-transparent">
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Items Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                Nos Best-Sellers
              </h2>
              <p className="text-muted-foreground">
                Les plats préférés de nos clients
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/menu">
                Voir tout le menu
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularItems.map((item) => (
              <Card key={item.id} className="overflow-hidden group">
                <div className="aspect-square bg-muted relative">
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                    <Utensils className="h-12 w-12" />
                  </div>
                  {item.isPopular && (
                    <Badge className="absolute top-2 right-2">Populaire</Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                    {item.description}
                  </p>
                  <p className="text-lg font-bold text-primary">
                    {item.price.toFixed(2)} €
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Réservez Votre Table
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Profitez d&apos;une expérience culinaire inoubliable dans notre restaurant.
            Réservez dès maintenant pour garantir votre place.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/reservation">
              Réserver Maintenant
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
