export type Dish = {
  name: string;
  desc?: string;
  price: string;
  tag?: "signature" | "vegetarien";
};

export type Section = {
  id: string;
  roman: string;
  title: string;
  subtitle?: string;
  items: Dish[];
};

export const menu: Section[] = [
  {
    id: "entrees",
    roman: "I",
    title: "Entrées & Salades",
    subtitle: "À partager ou à savourer seul",
    items: [
      { name: "Tomates mozzarella", desc: "Bufala, basilic, huile d'olive", price: "14,00" },
      { name: "Assiette de charcuterie", desc: "Coppa, bresaola, mortadelle", price: "14,00" },
      { name: "Crottins de chèvre", desc: "Miel, noix, roquette", price: "14,00" },
      { name: "Avocat aux crevettes", price: "15,00" },
      { name: "Gratin de Saint-Jacques", desc: "Parmesan, citron confit", price: "16,50", tag: "signature" },
      { name: "Gratin d'aubergines", desc: "Parmigiana de tradition", price: "14,00", tag: "vegetarien" },
      { name: "La Pasta", desc: "Tomates, basilic, huile d'olive", price: "14,00", tag: "vegetarien" },
      { name: "Salade Niçoise", desc: "Artichauts, œuf, thon, anchois", price: "14,00" },
      { name: "La Poulette", desc: "Émincé de poulet, pommes de terre, parmesan", price: "14,50" },
      { name: "Salade Grecque", desc: "Féta, tomates olivette, poivrons", price: "14,50" },
      { name: "La Marina", desc: "Saumon fumé, pommes de terre, oignons, crème", price: "15,00", tag: "signature" },
      { name: "Salade de César", desc: "Poulet, croûtons, parmesan", price: "15,00" }
    ]
  },
  {
    id: "pizzas",
    roman: "II",
    title: "Pizzas au Feu de Bois",
    subtitle: "Base sauce tomate & mozzarella",
    items: [
      { name: "Bambino", desc: "Jambon blanc", price: "12,00" },
      { name: "Margherita", desc: "Bufala, basilic frais", price: "13,00" },
      { name: "Navona", desc: "Champignons, jambon", price: "14,00" },
      { name: "Napolitaine", desc: "Olives, anchois, câpres", price: "15,00" },
      { name: "Reine", desc: "Champignons, jambon", price: "15,50" },
      { name: "Neptune", desc: "Thon, œuf, olives, poivron, oignon", price: "15,50" },
      { name: "Quatre Saisons", desc: "Champignons, jambon, artichaut, olives", price: "16,00" },
      { name: "Calzone Soufflé", desc: "Pliée au four", price: "16,00", tag: "signature" },
      { name: "Orientale", desc: "Merguez, œuf, olives, poivrons", price: "16,00" },
      { name: "Quatre Fromages", desc: "Camembert, chèvre, gorgonzola, parmesan", price: "16,00", tag: "vegetarien" },
      { name: "Du Parrain", desc: "Champignons, mortadelle", price: "16,00" },
      { name: "Paysanne", desc: "Lardons, crème fraîche, oignon", price: "16,00" },
      { name: "Veggie", desc: "Poivron, aubergine, artichaut, champignons", price: "16,50", tag: "vegetarien" },
      { name: "Hawaïenne", desc: "Champignons, jambon, ananas", price: "16,50" },
      { name: "Réale", desc: "Jambon, oignon, œuf, olives", price: "16,50" },
      { name: "Chèvre", desc: "Crottin de chèvre, tomates, miel", price: "17,00", tag: "vegetarien" },
      { name: "Fermière", desc: "Poulet, olives, poivrons", price: "17,00" },
      { name: "Pastilla", desc: "Viande hachée, poulet, miel, amandes", price: "17,50", tag: "signature" },
      { name: "Parma", desc: "Jambon cru, roquette, parmesan", price: "17,50", tag: "signature" },
      { name: "Norvégienne", desc: "Saumon fumé, crème fraîche", price: "17,50" },
      { name: "Marina", desc: "Saint-Jacques, champignons, ail, basilic", price: "17,50", tag: "signature" }
    ]
  },
  {
    id: "pates",
    roman: "III",
    title: "Pâtes Fraîches",
    subtitle: "Cuisson al dente",
    items: [
      { name: "Penne al Pesto", desc: "Basilic, pignons, parmesan", price: "13,50", tag: "vegetarien" },
      { name: "Spaghetti alla Bolognese", price: "14,00" },
      { name: "Tagliatelles Carbonara", desc: "Guanciale, œuf, pecorino", price: "14,00" },
      { name: "Tagliatelles aux Quatre Fromages", price: "14,50", tag: "vegetarien" },
      { name: "Lasagnes à la Bolognaise", price: "15,00" },
      { name: "Tagliatelles au Saumon", desc: "Aneth, crème, citron", price: "15,50" },
      { name: "Rigatoni del Padrino", desc: "Crème, champignons, gorgonzola, jambon cru", price: "15,50", tag: "signature" }
    ]
  },
  {
    id: "viandes-poissons",
    roman: "IV",
    title: "Viandes & Poissons",
    items: [
      { name: "Calamars à la Napolitaine", price: "17,00" },
      { name: "Carpaccio de Bœuf", desc: "Huile, parmesan, roquette", price: "17,00" },
      { name: "Steak Tartare", desc: "Coupé au couteau", price: "19,00" },
      { name: "Saumon Sauce Basilic", price: "20,50" },
      { name: "Escalope au Citron", price: "20,50" },
      { name: "Escalope à la Milanaise", price: "20,50" },
      { name: "Brochettes de Gigot d'Agneau", price: "21,50" },
      { name: "Escalope au Marsala", price: "21,50" },
      { name: "Escalope au Gorgonzola", price: "21,50" },
      { name: "Escalope à la Bolognaise", price: "22,00" },
      { name: "Gambas Grillées", desc: "Flambées au pastis", price: "22,00" },
      { name: "Saint-Jacques à la Provençale", price: "22,50", tag: "signature" }
    ]
  },
  {
    id: "desserts",
    roman: "V",
    title: "Desserts Maison",
    subtitle: "Fabrication artisanale",
    items: [
      { name: "Mousse au chocolat", price: "7,00" },
      { name: "Fondant au chocolat", price: "7,00" },
      { name: "Crème brûlée", price: "7,00" },
      { name: "Panna cotta", desc: "Coulis de fruits rouges", price: "7,00" },
      { name: "Sorbet ou glace (2 boules)", price: "7,00" },
      { name: "Café gourmand", price: "7,50" },
      { name: "Tiramisu", desc: "Recette familiale", price: "8,00", tag: "signature" },
      { name: "Tarte au citron", price: "8,00" },
      { name: "Liégeois", desc: "Café ou chocolat", price: "8,00" },
      { name: "Profiteroles", price: "8,50" }
    ]
  }
];
