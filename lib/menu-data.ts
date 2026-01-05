export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isNew?: boolean;
  isPopular?: boolean;
  isVegetarian?: boolean;
};

export type Category = {
  id: string;
  name: string;
  description: string;
};

export const categories: Category[] = [
  {
    id: "sushis",
    name: "Sushis",
    description: "Nos sushis traditionnels préparés avec du riz vinaigré et du poisson frais",
  },
  {
    id: "makis",
    name: "Makis",
    description: "Rouleaux de riz et algue nori garnis de poisson et légumes",
  },
  {
    id: "sashimis",
    name: "Sashimis",
    description: "Fines tranches de poisson cru de première qualité",
  },
  {
    id: "specialites",
    name: "Spécialités",
    description: "Nos créations signature et plats chauds japonais",
  },
];

export const menuItems: MenuItem[] = [
  // Sushis
  {
    id: "sushi-saumon",
    name: "Sushi Saumon",
    description: "Sushi au saumon frais de Norvège",
    price: 4.5,
    category: "sushis",
    image: "/images/sushi-saumon.jpg",
    isPopular: true,
  },
  {
    id: "sushi-thon",
    name: "Sushi Thon",
    description: "Sushi au thon rouge de Méditerranée",
    price: 5.5,
    category: "sushis",
    image: "/images/sushi-thon.jpg",
  },
  {
    id: "sushi-crevette",
    name: "Sushi Crevette",
    description: "Sushi à la crevette cuite",
    price: 4.0,
    category: "sushis",
    image: "/images/sushi-crevette.jpg",
  },
  {
    id: "sushi-anguille",
    name: "Sushi Anguille",
    description: "Sushi à l'anguille grillée et sauce unagi",
    price: 6.0,
    category: "sushis",
    image: "/images/sushi-anguille.jpg",
    isNew: true,
  },
  {
    id: "sushi-avocat",
    name: "Sushi Avocat",
    description: "Sushi à l'avocat frais",
    price: 3.5,
    category: "sushis",
    image: "/images/sushi-avocat.jpg",
    isVegetarian: true,
  },

  // Makis
  {
    id: "maki-saumon",
    name: "Maki Saumon",
    description: "6 pièces de maki au saumon",
    price: 7.0,
    category: "makis",
    image: "/images/maki-saumon.jpg",
    isPopular: true,
  },
  {
    id: "maki-thon-avocat",
    name: "Maki Thon Avocat",
    description: "6 pièces de maki thon et avocat",
    price: 8.5,
    category: "makis",
    image: "/images/maki-thon-avocat.jpg",
  },
  {
    id: "california-roll",
    name: "California Roll",
    description: "6 pièces inversées au crabe, avocat et concombre",
    price: 9.0,
    category: "makis",
    image: "/images/california-roll.jpg",
    isPopular: true,
  },
  {
    id: "dragon-roll",
    name: "Dragon Roll",
    description: "8 pièces avec crevette tempura, avocat et sauce épicée",
    price: 14.0,
    category: "makis",
    image: "/images/dragon-roll.jpg",
    isNew: true,
  },
  {
    id: "maki-concombre",
    name: "Maki Concombre",
    description: "6 pièces de maki au concombre frais",
    price: 5.0,
    category: "makis",
    image: "/images/maki-concombre.jpg",
    isVegetarian: true,
  },

  // Sashimis
  {
    id: "sashimi-saumon",
    name: "Sashimi Saumon",
    description: "6 tranches de saumon frais",
    price: 12.0,
    category: "sashimis",
    image: "/images/sashimi-saumon.jpg",
    isPopular: true,
  },
  {
    id: "sashimi-thon",
    name: "Sashimi Thon",
    description: "6 tranches de thon rouge",
    price: 14.0,
    category: "sashimis",
    image: "/images/sashimi-thon.jpg",
  },
  {
    id: "sashimi-mixte",
    name: "Sashimi Mixte",
    description: "Assortiment de 12 tranches (saumon, thon, daurade)",
    price: 22.0,
    category: "sashimis",
    image: "/images/sashimi-mixte.jpg",
    isNew: true,
  },

  // Spécialités
  {
    id: "chirashi",
    name: "Chirashi",
    description: "Bol de riz vinaigré garni de poissons variés",
    price: 18.0,
    category: "specialites",
    image: "/images/chirashi.jpg",
    isPopular: true,
  },
  {
    id: "poke-bowl",
    name: "Poké Bowl",
    description: "Bol hawaïen avec saumon mariné, avocat, edamame et légumes",
    price: 16.0,
    category: "specialites",
    image: "/images/poke-bowl.jpg",
    isNew: true,
  },
  {
    id: "ramen-tonkotsu",
    name: "Ramen Tonkotsu",
    description: "Bouillon de porc onctueux, nouilles, chashu et oeuf mollet",
    price: 15.0,
    category: "specialites",
    image: "/images/ramen.jpg",
  },
  {
    id: "tempura-mixte",
    name: "Tempura Mixte",
    description: "Assortiment de crevettes et légumes en tempura",
    price: 14.0,
    category: "specialites",
    image: "/images/tempura.jpg",
  },
];

export function getMenuByCategory(categoryId: string): MenuItem[] {
  return menuItems.filter((item) => item.category === categoryId);
}

export function getPopularItems(): MenuItem[] {
  return menuItems.filter((item) => item.isPopular);
}

export function getNewItems(): MenuItem[] {
  return menuItems.filter((item) => item.isNew);
}
