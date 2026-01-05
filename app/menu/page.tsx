import { Metadata } from "next";
import { Utensils, Leaf } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { categories, menuItems, type MenuItem } from "@/lib/menu-data";

export const metadata: Metadata = {
  title: "Notre Menu",
  description:
    "Découvrez notre carte de sushis, makis, sashimis et spécialités japonaises. Poissons frais du jour.",
};

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-shadow">
      <div className="aspect-[4/3] bg-muted relative">
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
          <Utensils className="h-10 w-10" />
        </div>
        <div className="absolute top-2 right-2 flex gap-1">
          {item.isNew && <Badge variant="default">Nouveau</Badge>}
          {item.isPopular && <Badge variant="secondary">Populaire</Badge>}
          {item.isVegetarian && (
            <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/20">
              <Leaf className="h-3 w-3 mr-1" />
              Végé
            </Badge>
          )}
        </div>
      </div>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg">{item.name}</h3>
          <span className="text-lg font-bold text-primary whitespace-nowrap ml-2">
            {item.price.toFixed(2)} €
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{item.description}</p>
      </CardContent>
    </Card>
  );
}

export default function MenuPage() {
  return (
    <div className="py-12 md:py-20">
      <div className="container px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            Notre Carte
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Découvrez Nos Créations
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Tous nos plats sont préparés avec des ingrédients frais sélectionnés
            chaque jour par nos maîtres sushi.
          </p>
        </div>

        {/* Menu Tabs */}
        <Tabs defaultValue="sushis" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
            {categories.map((category) => (
              <TabsTrigger key={category.id} value={category.id}>
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => {
            const items = menuItems.filter(
              (item) => item.category === category.id
            );
            return (
              <TabsContent key={category.id} value={category.id}>
                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-2">{category.name}</h2>
                  <p className="text-muted-foreground">{category.description}</p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {items.map((item) => (
                    <MenuCard key={item.id} item={item} />
                  ))}
                </div>
              </TabsContent>
            );
          })}
        </Tabs>

        {/* Info Section */}
        <div className="mt-16 p-6 bg-muted/50 rounded-lg">
          <h3 className="font-semibold mb-2">Informations</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Tous nos plats peuvent contenir des allergènes (poisson, crustacés, soja, sésame)</li>
            <li>• Prix TTC, service compris</li>
            <li>• Sur demande, nos plats peuvent être adaptés pour les allergies</li>
            <li>
              <span className="inline-flex items-center gap-1">
                <Leaf className="h-3 w-3 text-green-600" /> Plat végétarien disponible
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
