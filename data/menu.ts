// Carta completa de Lacadé — transcripta del menú impreso (julio 2026).
// Fuente: "Menú General - Bodegón Lacadé - Julio 26.pdf" (public/carta-lacade.pdf)

export type MenuItem = {
  nombre: string;
  precio: number;
  descripcion?: string;
  veggie?: boolean;
  insignia?: boolean; // ítem homenaje / insignia de la casa
};

export type MenuGrupo = {
  titulo?: string;
  nota?: string;
  items: MenuItem[];
};

export type MenuCategoria = {
  id: string;
  titulo: string;
  nota?: string;
  grupos: MenuGrupo[];
};

export const CATEGORIAS: MenuCategoria[] = [
  {
    id: "entradas",
    titulo: "Entradas",
    grupos: [
      {
        items: [
          { nombre: "Empanada de carne cortada a cuchillo", precio: 4000 },
          { nombre: "Empanada de jamón y queso", precio: 4000 },
          { nombre: "Empanada de bondiola a la barbacoa", precio: 4000 },
          { nombre: "Revuelto Gramajo", precio: 13500 },
          { nombre: "Croquetas de papa", precio: 13500, descripcion: "Rellenas de panceta y muzza." },
          { nombre: "Bastones de muzzarella", precio: 14500, veggie: true },
          { nombre: "Buñuelos de verdura", precio: 16500, veggie: true },
          { nombre: "Rabas con tártara", precio: 22500 },
        ],
      },
      {
        titulo: "Entradas parri",
        items: [
          { nombre: "Chorizo", precio: 6000 },
          { nombre: "Morcilla", precio: 6000 },
          { nombre: "“Chanchi”lines", precio: 13000 },
          { nombre: "Provoleta", precio: 15000, veggie: true },
          {
            nombre: "Provoleta “El Cilindro”",
            precio: 17500,
            descripcion: "Rellena de morrón, panceta & pesto.",
            insignia: true,
          },
        ],
      },
      {
        titulo: "Tortillas",
        nota: "Todas son para compartir",
        items: [
          { nombre: "Tortilla de papa", precio: 17500, veggie: true },
          { nombre: "Tortilla de papa española", precio: 19500 },
          {
            nombre: "Tortilla de papa rellena",
            precio: 21500,
            descripcion: "De jamón, muzza, morrón y cebolla caramelizada.",
          },
          {
            nombre: "Tortinesa de papa",
            precio: 23500,
            descripcion: "Rellena de milanesa napolitana.",
            insignia: true,
          },
        ],
      },
    ],
  },
  {
    id: "parrilla",
    titulo: "Parrilla",
    nota: "No incluye guarnición",
    grupos: [
      {
        items: [
          { nombre: "Asado del “Mariscal”", precio: 33500, insignia: true },
          { nombre: "Ojo de bife (600 g)", precio: 36500 },
          { nombre: "Bife de chorizo (600 g)", precio: 36500 },
          {
            nombre: "Gran Bife “Costas” (600 g)",
            precio: 39500,
            descripcion: "Con panceta ahumada, provoleta, cebolla y huevo frito.",
            insignia: true,
          },
          {
            nombre: "Entraña “Maravilla” (500 g)",
            precio: 43500,
            descripcion: "Con chimi ahumado.",
            insignia: true,
          },
          {
            nombre: "Parrillada para 2",
            precio: 60000,
            descripcion: "Chori, morci, chinchu, vacío, bondiola, asado y pollo.",
          },
          {
            nombre: "Parrillada para 4",
            precio: 95000,
            descripcion: "Chori, morci, chinchu, vacío, bondiola, asado y pollo.",
          },
        ],
      },
    ],
  },
  {
    id: "milanesas",
    titulo: "Milanesas",
    nota: "Con papas y batatas fritas",
    grupos: [
      {
        titulo: "Para 2 personas",
        items: [
          { nombre: "Suprema napolitana", precio: 33500 },
          { nombre: "Suprema fugazzeta", precio: 34500 },
          { nombre: "Suprema 4 quesos", precio: 35500 },
          { nombre: "Milanesa napolitana", precio: 39000 },
          { nombre: "Milanesa fugazzeta", precio: 39500 },
          { nombre: "Milanesa 4 quesos", precio: 40500 },
        ],
      },
      {
        titulo: "Para 1 persona",
        items: [
          {
            nombre: "Cilindronesa de carne rellena",
            precio: 29000,
            descripcion: "Con tomate, jamón cocido & muzza.",
            insignia: true,
          },
        ],
      },
      {
        titulo: "Para 4 personas",
        items: [
          {
            nombre: "Militonesa de carne rellena",
            precio: 69000,
            descripcion: "Con cheddar, cebolla caramelizada & panceta ahumada. Esta es la N°1 que te sigue a todas partes.",
            insignia: true,
          },
          {
            nombre: "Lichanesa de carne rellena",
            precio: 69000,
            descripcion: "Con espinacas & provolone.",
            insignia: true,
          },
        ],
      },
    ],
  },
  {
    id: "principales",
    titulo: "Principales",
    nota: "Sugerencias del chef",
    grupos: [
      {
        items: [
          { nombre: "Escalope de lomo", precio: 33500, descripcion: "Con batatas fritas." },
          {
            nombre: "Bondiola a la Mostaza Merlo",
            precio: 33500,
            descripcion: "Con puré de batatas.",
            insignia: true,
          },
          { nombre: "Pollo al verdeo", precio: 33500, descripcion: "Con papas noisette." },
          { nombre: "Risotto de pollo y champiñón", precio: 33500 },
          {
            nombre: "Matambre de ternera a la “Pizzuti”",
            precio: 38500,
            descripcion: "Con fritas.",
            insignia: true,
          },
          { nombre: "Vacío Imperial", precio: 39500, descripcion: "Al horno con papas & vegetales." },
          { nombre: "Lomo al champiñón", precio: 42500, descripcion: "Con milhojas de papas." },
        ],
      },
    ],
  },
  {
    id: "pastas",
    titulo: "Pastas",
    grupos: [
      {
        items: [
          { nombre: "Tallarines", precio: 14000, veggie: true },
          { nombre: "Ñoquis de papa", precio: 14000, veggie: true },
          { nombre: "Ñoquis tricolor", precio: 15000, veggie: true },
          { nombre: "Sorrentinos de bondiola", precio: 17000, descripcion: "Con barbacoa." },
          {
            nombre: "Sorrentinos Académicos",
            precio: 18000,
            descripcion: "De jamón y queso.",
            insignia: true,
          },
          { nombre: "Lasagna de carne y verdura", precio: 21500 },
        ],
      },
      {
        titulo: "Salsas",
        nota: "Elegí a tu gusto",
        items: [
          { nombre: "Filetto · Blanca · Mixta", precio: 4000 },
          { nombre: "Scarparo", precio: 6000 },
          { nombre: "Crema de hongos", precio: 6000 },
          { nombre: "Bolognesa", precio: 6000 },
          { nombre: "4 quesos", precio: 6000 },
        ],
      },
    ],
  },
  {
    id: "guarniciones",
    titulo: "Guarniciones y ensaladas",
    grupos: [
      {
        titulo: "Guarniciones",
        items: [
          { nombre: "Papas fritas", precio: 6000, veggie: true },
          { nombre: "Batatas fritas", precio: 7000, veggie: true },
          { nombre: "Puré de papas", precio: 7000, veggie: true },
          { nombre: "Ensalada mixta", precio: 7000, veggie: true },
          { nombre: "Rúcula & parmesano", precio: 8000, veggie: true },
          { nombre: "Milhojas de papa gratinado", precio: 9500, veggie: true },
          {
            nombre: "Papa rellena de gloria",
            precio: 9500,
            descripcion: "Con panceta, ciboulette & mix de quesos.",
          },
        ],
      },
      {
        titulo: "Ensaladas",
        items: [
          { nombre: "Ensalada 5 ingredientes", precio: 14500, veggie: true },
          { nombre: "Ensalada César", precio: 17500 },
          {
            nombre: "Ensalada de la casa",
            precio: 18500,
            descripcion:
              "Verdes, palta, huevo, pollo grillado, cherrys confitados, zanahoria rallada & queso en cubos.",
          },
          { nombre: "Adicional de palta", precio: 2000, veggie: true },
          { nombre: "Adicional de pollo", precio: 5000 },
        ],
      },
      {
        titulo: "Menú kids",
        nota: "Todos los platos $17.500 · Hasta 12 años",
        items: [
          { nombre: "Milanesa con papas fritas", precio: 17500 },
          { nombre: "Chicken fingers con papas y barbacoa", precio: 17500 },
          { nombre: "Ñoquis con salsa a elección", precio: 17500 },
        ],
      },
    ],
  },
  {
    id: "postres",
    titulo: "Postres",
    grupos: [
      {
        items: [
          { nombre: "Flancella", precio: 9500, descripcion: "DDL, crema o mixto." },
          { nombre: "Budín de pan", precio: 9500, descripcion: "DDL, crema o mixto." },
          { nombre: "Panqueque de dulce de leche", precio: 9500 },
          { nombre: "Brownie con helado", precio: 9500 },
          { nombre: "Tirami“Zucu”", precio: 9500, insignia: true },
          { nombre: "Mousse de chocolate", precio: 9500 },
          {
            nombre: "Volcán “Chelo Díaz” de dulce de leche",
            precio: 14500,
            descripcion: "Con helado de banana.",
            insignia: true,
          },
          {
            nombre: "Volcán de chocolate",
            precio: 14500,
            descripcion: "Con helado de americana.",
          },
          {
            nombre: "Copa Locademia",
            precio: 15000,
            descripcion: "Helado con brownie, crema, dulce de leche, oreo y salsa de chocolate.",
            insignia: true,
          },
        ],
      },
    ],
  },
  {
    id: "bebidas",
    titulo: "Bebidas y tragos",
    grupos: [
      {
        titulo: "Bebidas",
        items: [
          { nombre: "Línea Coca 600 cc", precio: 4500 },
          { nombre: "Agua saborizada 500 cc", precio: 4500 },
          { nombre: "Agua sin gas 600 cc", precio: 4500 },
          { nombre: "Agua con gas 600 cc", precio: 4500 },
          { nombre: "Sifón de soda", precio: 5000 },
          { nombre: "Bebida grande Línea Coca 1.75 L", precio: 9500 },
        ],
      },
      {
        titulo: "Cervezas",
        items: [
          { nombre: "Cerveza sin alcohol lata", precio: 5000 },
          { nombre: "Stella lata", precio: 7000 },
          { nombre: "Patagonia 700 cc", precio: 11000 },
          { nombre: "Andes 1 L", precio: 11000 },
          { nombre: "Stella 1 L", precio: 12500 },
        ],
      },
      {
        titulo: "Tragos",
        items: [
          { nombre: "Vermú", precio: 8000 },
          { nombre: "Aperol", precio: 9000 },
          { nombre: "Campari", precio: 9000 },
          { nombre: "Gin tonic", precio: 9000 },
          {
            nombre: "El cielito de Costas",
            precio: 9500,
            descripcion: "Vodka, óleo de naranja y lima, jugo de lima, blue curaçao y espumante extra brut.",
            insignia: true,
          },
          {
            nombre: "La primera fue nuestra",
            precio: 9500,
            descripcion: "Gin, destilado de pera, almíbar, jugo de lima.",
            insignia: true,
          },
          {
            nombre: "A lo Mostaza Merlo",
            precio: 9500,
            descripcion: "Whisky escocés, almíbar de jengibre, limón, mostaza de Dijon.",
            insignia: true,
          },
          { nombre: "Fernetazo", precio: 10000 },
        ],
      },
    ],
  },
  {
    id: "vinos",
    titulo: "Vinos",
    nota: "Muchachos… traigan vino, juega Lacadé",
    grupos: [
      {
        titulo: "De la casa",
        items: [
          { nombre: "Vino Lacadé", precio: 14900, insignia: true },
          { nombre: "Combo pingüino + soda", precio: 18900, insignia: true },
          { nombre: "Copa de vino tinto o blanco", precio: 7000 },
        ],
      },
      {
        titulo: "Escorihuela Gascón",
        items: [
          { nombre: "Familia Gascón Malbec", precio: 15900 },
          { nombre: "Familia Gascón Chardonnay", precio: 15900 },
          { nombre: "Escorihuela Gascón Malbec", precio: 19900 },
          { nombre: "Escorihuela Gascón Cabernet Franc", precio: 19900 },
          { nombre: "Escorihuela Gascón Gran Reserva Malbec", precio: 25900 },
          { nombre: "Rosaura Malbec", precio: 35000 },
          { nombre: "Pequeñas Producciones Malbec", precio: 44900 },
        ],
      },
      {
        titulo: "Salentein",
        items: [
          { nombre: "Portillo Malbec / Sauvignon Blanc", precio: 15900 },
          { nombre: "Kilka Malbec", precio: 17900 },
          { nombre: "Salentein Reserva Malbec", precio: 21900 },
          { nombre: "Salentein Cabernet Franc", precio: 21900 },
        ],
      },
      {
        titulo: "Catena Zapata",
        items: [
          { nombre: "Alamos Malbec / Cabernet Sauvignon", precio: 15900 },
          { nombre: "Alamos Dulce Natural", precio: 15900 },
          { nombre: "Nicasia Red Blend Malbec", precio: 19900 },
          { nombre: "Saint Felicien Malbec", precio: 23900 },
          { nombre: "DV Catena Malbec - Malbec", precio: 44900 },
        ],
      },
      {
        titulo: "Champagnes",
        items: [
          { nombre: "Escorihuela Gascón Extra Brut", precio: 21900 },
          { nombre: "Salentein Brut Nature", precio: 21900 },
          { nombre: "Chandon", precio: 36000 },
          { nombre: "Barón B", precio: 65000 },
        ],
      },
    ],
  },
  {
    id: "merch",
    titulo: "Merchandising",
    nota: "¿Tu mesa? De Lacadé, por supuesto",
    grupos: [
      {
        items: [
          { nombre: "Stickers académicos", precio: 1000 },
          { nombre: "Llaveros Lacadé", precio: 5000 },
          { nombre: "Camiseta Sifón histórica", precio: 10000, insignia: true },
          { nombre: "Frapera térmica", precio: 15000 },
          { nombre: "Mate Lacadé", precio: 20000 },
          { nombre: "Plato playo", precio: 20000 },
          { nombre: "Vaso Fernetero", precio: 25000, insignia: true },
          { nombre: "Plato hondo", precio: 40000 },
          { nombre: "Pingüino Lacadé", precio: 40000, insignia: true },
          { nombre: "Copa Libertadores", precio: 60000, insignia: true },
        ],
      },
    ],
  },
];

export const NOTAS_CARTA = [
  "Servicio de mesa $2.500",
  "Medios de pago: efectivo, transferencia o débito",
  "Descuento para socios: 10% en efectivo",
  "Ofrecemos platos sin TACC, veganos y veggies",
];

export const LINKS = {
  reservas: "https://bodegonlacade.meitre.com/",
  instagram: "https://www.instagram.com/bodegon.lacade/",
  telefono: "11 2590-2215",
  telefonoHref: "tel:+541125902215",
  direccion: "Nogoyá 3065, Villa del Parque, CABA",
  mapaEmbed:
    "https://www.google.com/maps?q=Nogoy%C3%A1+3065,+Villa+del+Parque,+CABA&output=embed",
  cartaPdf: "/carta-lacade.pdf",
};

export const HORARIOS = [
  { dias: "Martes a sábados", horas: "20:00 a 00:00" },
  { dias: "Domingos", horas: "12:00 a 16:00" },
  { dias: "Lunes", horas: "Cerrado" },
];

export const precioAR = (n: number) => `$ ${n.toLocaleString("es-AR")}`;
