/**
 * Catálogo inicial de produtos (3 itens por categoria) carregado automaticamente
 * na primeira visita caso os produtos padrão ainda não tenham sido inseridos no IndexedDB.
 */
export const PRODUTOS_INICIAIS = [
  // Refrigerantes
  {
    nome: "Coca-Cola Original 350ml",
    foto: "https://images.openfoodfacts.org/images/products/789/490/001/0015/front_pt.54.400.jpg",
    descricao: "Refrigerante clássico de cola em lata gelada de 350ml, ideal para acompanhar refeições e encontros.",
    preco: 5.5,
    categoria: "Refrigerantes",
  },
  {
    nome: "Guaraná Antarctica",
    foto: "https://images.openfoodfacts.org/images/products/789/199/101/0252/front_pt.3.400.jpg",
    descricao: "Refrigerante brasileiro original de guaraná da Amazônia, leve, refrescante e com sabor marcante.",
    preco: 5.0,
    categoria: "Refrigerantes",
  },
  {
    nome: "Fanta Laranja 350ml",
    foto: "https://images.openfoodfacts.org/images/products/789/490/003/0013/front_pt.30.400.jpg",
    descricao: "Refrigerante sabor laranja em lata de 350ml, doce na medida certa e super refrescante.",
    preco: 4.9,
    categoria: "Refrigerantes",
  },

  // Energéticos
  {
    nome: "Red Bull Energy Drink 250ml",
    foto: "https://images.openfoodfacts.org/images/products/900/249/010/0070/front_en.245.400.jpg",
    descricao: "Bebida energética clássica com cafeína e taurina em lata de 250ml para dar mais disposição no dia.",
    preco: 10.9,
    categoria: "Energéticos",
  },
  {
    nome: "Monster Energy Ultra 473ml",
    foto: "https://images.openfoodfacts.org/images/products/007/084/702/2206/front_pt.4.400.jpg",
    descricao: "Energético zero açúcar com sabor cítrico suave e refrescante em lata de 473ml.",
    preco: 11.9,
    categoria: "Energéticos",
  },
  {
    nome: "Monster Mango Loco 473ml",
    foto: "https://images.openfoodfacts.org/images/products/007/084/703/3301/front_en.5.400.jpg",
    descricao: "Energético com mix tropical de sucos exóticos e toque intenso de manga em lata de 473ml.",
    preco: 12.5,
    categoria: "Energéticos",
  },

  // Alcoólicas
  {
    nome: "Cerveja Heineken",
    foto: "https://images.openfoodfacts.org/images/products/871/200/002/5656/front_en.3.400.jpg",
    descricao: "Cerveja Premium Lager puro malte de sabor equilibrado, amargor suave e alta refrescância.",
    preco: 8.5,
    categoria: "Alcoólicas",
  },
  {
    nome: "Cerveja Corona Extra 355ml",
    foto: "https://images.openfoodfacts.org/images/products/000/000/038/4537/front_en.16.400.jpg",
    descricao: "Cerveja mexicana leve e cristalina em garrafa de 355ml, perfeita para servir bem gelada com limão.",
    preco: 9.2,
    categoria: "Alcoólicas",
  },
  {
    nome: "Gin Tanqueray London Dry 700ml",
    foto: "https://images.openfoodfacts.org/images/products/500/028/101/5248/front_en.25.400.jpg",
    descricao: "Gin inglês clássico destilado com quatro botânicos selecionados, ideal para preparo de gin tônica.",
    preco: 129.9,
    categoria: "Alcoólicas",
  },

  // Sucos
  {
    nome: "Suco Integral Laranja Xandô 900ml",
    foto: "https://images.openfoodfacts.org/images/products/789/662/310/0509/front_pt.10.400.jpg",
    descricao: "Suco 100% integral de laranja, sem adição de açúcares ou conservantes, em garrafa de 900ml.",
    preco: 15.9,
    categoria: "Sucos",
  },
  {
    nome: "Suco Néctar de Uva Sú Fresh 1L",
    foto: "https://images.openfoodfacts.org/images/products/789/819/203/0614/front_pt.11.400.jpg",
    descricao: "Bebida sabor uva pronta para beber em embalagem de 1 litro, prática e encorpada.",
    preco: 8.9,
    categoria: "Sucos",
  },
  {
    nome: "Suco Natural One Laranja 300ml",
    foto: "https://images.openfoodfacts.org/images/products/789/991/690/0329/front_pt.3.400.jpg",
    descricao: "Suco 100% natural de laranja prensado a frio em garrafa individual de 300ml.",
    preco: 6.8,
    categoria: "Sucos",
  },

  // Águas
  {
    nome: "Água Mineral Crystal Sem Gás 500ml",
    foto: "https://images.openfoodfacts.org/images/products/789/490/053/0001/front_pt.30.400.jpg",
    descricao: "Água mineral natural sem gás em garrafa de 500ml para hidratação leve no dia a dia.",
    preco: 3.5,
    categoria: "Águas",
  },
  {
    nome: "Água Mineral Crystal Com Gás 500ml",
    foto: "https://images.openfoodfacts.org/images/products/789/490/053/1008/front_pt.40.400.jpg",
    descricao: "Água mineral naturalmente gaseificada em garrafa de 500ml, refrescante e ideal para drinks.",
    preco: 3.9,
    categoria: "Águas",
  },
  {
    nome: "Água Mineral S. Pellegrino 1L",
    foto: "https://images.openfoodfacts.org/images/products/800/227/001/4901/front_en.304.400.jpg",
    descricao: "Água mineral italiana com gás refinado e perlage fina em garrafa de 1 litro para harmonizações.",
    preco: 18.9,
    categoria: "Águas",
  },
];
