export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

export interface Restaurant {
  id: number;
  name: string;
  rating: number;
  reviews: number;
  deliveryTime: string;
  deliveryFee: number;
  categories: string[];
  image: string;
  priceRange: '$' | '$$' | '$$$' | '$$$$';
  menu: MenuItem[];
  city: string;
}

export interface Category {
  name: string;
  image: string;
}

export const citiesData = ["Guanajuato", "CDMX", "Guadalajara", "Monterrey", "Querétaro", "Puebla"];

export const categoriesData: Category[] = [
  { name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=150&q=80' },
  { name: 'Mexican', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=150&q=80' },
  { name: 'Burgers', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=150&q=80' },
  { name: 'Sushi', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=150&q=80' },
  { name: 'Italian', image: 'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?auto=format&fit=crop&w=150&q=80' },
  { name: 'Coffee', image: 'https://images.unsplash.com/photo-1544145945-f904253d0c7b?auto=format&fit=crop&w=150&q=80' },
  { name: 'Desserts', image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=150&q=80' },
  { name: 'Seafood', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=150&q=80' },
];

const sharedMenu: MenuItem[] = [
  { id: 1, name: "Classic Cheeseburger", description: "Beef patty, cheddar cheese, lettuce, tomato.", price: 12.99, category: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80" },
  { id: 2, name: "Margherita Pizza", description: "Fresh mozzarella, tomato sauce, and basil.", price: 15.00, category: "Pizza", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80" },
  { id: 3, name: "Sushi Platter", description: "Assorted fresh sushi and rolls.", price: 24.99, category: "Sushi", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80" },
  { id: 4, name: "Tacos Al Pastor", description: "Three pork tacos with pineapple and salsa.", price: 11.50, category: "Mexican", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80" }
];

const laTrattoriaMenu: MenuItem[] = [
  { id: 101, name: "TACO DE CAMARÓN (1)", description: "Camarones Fritos con tortilla de maíz.", price: 98.00, category: "TACOS Y TOSTADAS", image: "https://images.unsplash.com/photo-1512838243191-e81e8f66f1fd?auto=format&fit=crop&w=800&q=80" },
  { id: 102, name: "TACO DE MARLIN (1)", description: "Marlin ahumado con tortilla de maíz.", price: 90.00, category: "TACOS Y TOSTADAS", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80" },
  { id: 103, name: "TACO DE ATÚN (1)", description: "Atún a la parrilla con tortilla hecha a mano.", price: 98.00, category: "TACOS Y TOSTADAS", image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c7b8?auto=format&fit=crop&w=800&q=80" },
  { id: 104, name: "TOSTADA DE ATÚN", description: "Con serrano, cebolla morada y jengibre.", price: 118.00, category: "TACOS Y TOSTADAS", image: "https://images.unsplash.com/photo-1534422298391-e4db3f1bc81d?auto=format&fit=crop&w=800&q=80" },
  { id: 105, name: "SASHIMI DE ATÚN", description: "Con guarnición de cebolla y zanahoria.", price: 320.00, category: "ENTRADAS FRÍAS", image: "https://images.unsplash.com/photo-1534422298391-e4db3f1bc81d?auto=format&fit=crop&w=800&q=80" },
  { id: 106, name: "CARPACCIO DE SALMÓN", description: "Finas rebanadas de salmón con limón.", price: 281.00, category: "ENTRADAS FRÍAS", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80" },
  { id: 113, name: "MINESTRONE", description: "Sopa de verduras con jamón y pesto.", price: 200.00, category: "SOPAS Y CREMAS", image: "https://images.unsplash.com/photo-1547592110-8036d3f2b51d?auto=format&fit=crop&w=800&q=80" },
  { id: 114, name: "CREMA DE TOMATE", description: "Tomates al horno con pesto de albahaca.", price: 205.00, category: "SOPAS Y CREMAS", image: "https://images.unsplash.com/photo-1547592166-83ac45744acd?auto=format&fit=crop&w=800&q=80" },
];

export const restaurantsData: Restaurant[] = [
  // GUADALAJARA (3 restaurantes)
  {
    id: 1, name: "La Trattoria", rating: 4.8, reviews: 500, deliveryTime: "20–30 min", deliveryFee: 1.99,
    categories: ["Italian", "Mexican", "Seafood"], image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80",
    priceRange: "$$$", menu: laTrattoriaMenu, city: "Guadalajara"
  },
  {
    id: 10, name: "Guadalajara Pizza Co", rating: 4.4, reviews: 150, deliveryTime: "30–40 min", deliveryFee: 0.99,
    categories: ["Pizza"], image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    priceRange: "$$", menu: [
      { id: 1101, name: "Pizza Tapatía", description: "Salsa de tomate, queso mozzarella, chorizo y aguacate.", price: 175.00, category: "Pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80" },
      { id: 1102, name: "Pizza Margherita", description: "Clásica con albahaca fresca y mozzarella de búfala.", price: 155.00, category: "Pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80" },
    ], city: "Guadalajara"
  },
  {
    id: 20, name: "Tortas Ahogadas El Güero", rating: 4.9, reviews: 2000, deliveryTime: "15–25 min", deliveryFee: 0,
    categories: ["Mexican"], image: "https://images.unsplash.com/photo-1562059390-a761a084768e?auto=format&fit=crop&w=800&q=80",
    priceRange: "$", menu: [
      { id: 1201, name: "Torta Ahogada Sencilla", description: "Bolillo relleno de carnitas bañado en salsa de jitomate picante.", price: 65.00, category: "Mexican", image: "https://images.unsplash.com/photo-1562059390-a761a084768e?auto=format&fit=crop&w=800&q=80" },
      { id: 1202, name: "Torta Ahogada Especial", description: "Con doble carne, frijoles y cebolla morada.", price: 85.00, category: "Mexican", image: "https://images.unsplash.com/photo-1562059390-a761a084768e?auto=format&fit=crop&w=800&q=80" },
    ], city: "Guadalajara"
  },
  // GUANAJUATO (3 restaurantes)
  {
    id: 3, name: "Sushi Zen", rating: 4.9, reviews: 350, deliveryTime: "15–25 min", deliveryFee: 3.99,
    categories: ["Sushi", "Seafood"], image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
    priceRange: "$$$", menu: [
      { id: 301, name: "Nigiri Mix", description: "Selección de 8 piezas de nigiri fresco del día.", price: 220.00, category: "Sushi", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80" },
      { id: 302, name: "Rainbow Roll", description: "Rollo relleno de cangrejo, aguacate y pepino, cubierto con salmón, atún y aguacate.", price: 185.00, category: "Sushi", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80" },
      { id: 303, name: "Dragon Roll", description: "Rollo de tempura de camarón con aguacate y salsa de anguila.", price: 210.00, category: "Sushi", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80" },
    ], city: "Guanajuato"
  },
  {
    id: 11, name: "El Minero Tacos", rating: 4.6, reviews: 220, deliveryTime: "10–20 min", deliveryFee: 1.50,
    categories: ["Mexican"], image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80",
    priceRange: "$", menu: [
      { id: 401, name: "Tacos de Bistec (3)", description: "Tortilla de maíz con bistec, cebolla y cilantro.", price: 65.00, category: "Mexican", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80" },
      { id: 402, name: "Quesadilla de Chicharrón", description: "Quesadilla de harina rellena de chicharrón prensado con queso.", price: 45.00, category: "Mexican", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80" },
      { id: 403, name: "Guacamole Fresco", description: "Guacamole preparado al momento con totopos.", price: 80.00, category: "Mexican", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80" },
    ], city: "Guanajuato"
  },
  {
    id: 21, name: "Guanajuato Coffee House", rating: 4.7, reviews: 120, deliveryTime: "5–15 min", deliveryFee: 0.99,
    categories: ["Coffee", "Desserts"], image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80",
    priceRange: "$", menu: [
      { id: 501, name: "Café de Olla", description: "Café tradicional mexicano con canela y piloncillo.", price: 35.00, category: "Coffee", image: "https://images.unsplash.com/photo-1544145945-f904253d0c7b?auto=format&fit=crop&w=800&q=80" },
      { id: 502, name: "Pastel de Elote", description: "Rebanada de pastel casero de elote con crema.", price: 55.00, category: "Desserts", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80" },
      { id: 503, name: "Chocolate Caliente", description: "Chocolate de metate con leche espumosa.", price: 40.00, category: "Coffee", image: "https://images.unsplash.com/photo-1544145945-f904253d0c7b?auto=format&fit=crop&w=800&q=80" },
    ], city: "Guanajuato"
  },
  // CDMX (3 restaurantes)
  {
    id: 2, name: "Pizza Palace CDMX", rating: 4.5, reviews: 1200, deliveryTime: "30–45 min", deliveryFee: 0,
    categories: ["Pizza"], image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    priceRange: "$", menu: [
      { id: 201, name: "Pizza Suprema", description: "Pepperoni, champiñones, pimientos, cebolla y aceitunas.", price: 159.00, category: "Pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80" },
      { id: 202, name: "Pizza Hawaiana", description: "Jamón y piña con extra queso mozzarella.", price: 139.00, category: "Pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80" },
      { id: 203, name: "Pizza Mexicana", description: "Chorizo, cebolla y rodajas de chile jalapeño.", price: 165.00, category: "Pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80" },
    ], city: "CDMX"
  },
  {
    id: 12, name: "Sushi Capital", rating: 4.8, reviews: 800, deliveryTime: "20–30 min", deliveryFee: 2.50,
    categories: ["Sushi"], image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
    priceRange: "$$$", menu: [
      { id: 901, name: "Combo Capitalino", description: "20 piezas de rollos variados con bebida.", price: 350.00, category: "Sushi", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80" },
      { id: 902, name: "California Roll", description: "Rollo clásico de cangrejo, aguacate y pepino.", price: 120.00, category: "Sushi", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80" },
    ], city: "CDMX"
  },
  {
    id: 22, name: "Tacos Los Chilangos", rating: 4.9, reviews: 5000, deliveryTime: "10–20 min", deliveryFee: 1.99,
    categories: ["Mexican"], image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80",
    priceRange: "$", menu: [
      { id: 1001, name: "Tacos de Suadero (5)", description: "Tacos de suadero con salsa verde y roja.", price: 75.00, category: "Mexican", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80" },
      { id: 1002, name: "Torta de Tamal", description: "Guajolota clásica chilanga con tamal verde.", price: 45.00, category: "Mexican", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80" },
      { id: 1003, name: "Alambres al Pastor", description: "Alambre de pastor con pimiento, cebolla y queso.", price: 110.00, category: "Mexican", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80" },
    ], city: "CDMX"
  },
  // MONTERREY (3 restaurantes)
  {
    id: 4, name: "Regio Burgers", rating: 4.2, reviews: 2100, deliveryTime: "15–20 min", deliveryFee: 0.99,
    categories: ["Burgers"], image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80",
    priceRange: "$", menu: [
      { id: 601, name: "Regia Burger", description: "Doble carne de res, queso amarillo, tocino, lechuga, jitomate y salsa especial.", price: 129.00, category: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80" },
      { id: 602, name: "BBQ Bacon Burger", description: "Carne angus con queso cheddar, aros de cebolla, tocino y salsa BBQ.", price: 145.00, category: "Burgers", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80" },
      { id: 603, name: "Papas Regias", description: "Papas fritas con queso fundido, tocino y jalapeño.", price: 85.00, category: "Burgers", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80" },
    ], city: "Monterrey"
  },
  {
    id: 13, name: "Cabrito & Pizza", rating: 4.7, reviews: 400, deliveryTime: "25–35 min", deliveryFee: 1.99,
    categories: ["Pizza", "Mexican"], image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    priceRange: "$$$", menu: [
      { id: 701, name: "Pizza de Cabrito", description: "Pizza artesanal con carne de cabrito al horno, queso de cabra y chipotle.", price: 245.00, category: "Pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80" },
      { id: 702, name: "Cabrito a la Leña", description: "Cabrito al pastor con guarnición de frijoles charros y salsa.", price: 320.00, category: "Mexican", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80" },
      { id: 703, name: "Machitos Norteños", description: "Machitos de cabrito asados con cebolla y cilantro.", price: 180.00, category: "Mexican", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80" },
    ], city: "Monterrey"
  },
  {
    id: 23, name: "Monterrey Steakhouse", rating: 4.8, reviews: 1500, deliveryTime: "30–50 min", deliveryFee: 2.99,
    categories: ["Mexican", "Burgers"], image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    priceRange: "$$$$", menu: [
      { id: 801, name: "Ribeye 400g", description: "Corte ribeye a la parrilla con mantequilla de ajo y romero.", price: 450.00, category: "Burgers", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80" },
      { id: 802, name: "Arrachera Norteña", description: "Arrachera marinada con guacamole, frijoles y tortillas.", price: 280.00, category: "Mexican", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80" },
      { id: 803, name: "T-Bone Steak 500g", description: "Corte T-Bone con papas rústicas y verduras asadas.", price: 520.00, category: "Burgers", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80" },
    ], city: "Monterrey"
  },
  // QUERÉTARO (2 restaurantes)
  {
    id: 5, name: "QRO Mexican Grill", rating: 4.7, reviews: 800, deliveryTime: "25–35 min", deliveryFee: 2.49,
    categories: ["Mexican"], image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80",
    priceRange: "$$", menu: [
      { id: 1301, name: "Enchiladas Queretanas", description: "Enchiladas rellenas de pollo con salsa verde y crema.", price: 95.00, category: "Mexican", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80" },
      { id: 1302, name: "Gorditas de Maíz Quebrado", description: "Gorditas rellenas de chicharrón prensado.", price: 50.00, category: "Mexican", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80" },
    ], city: "Querétaro"
  },
  {
    id: 14, name: "Le Querétaro Italian", rating: 4.5, reviews: 300, deliveryTime: "35–50 min", deliveryFee: 1.50,
    categories: ["Italian", "Pizza"], image: "https://images.unsplash.com/photo-1498579150354-977475b7ea0b?auto=format&fit=crop&w=800&q=80",
    priceRange: "$$$", menu: [
      { id: 1401, name: "Pasta alla Bolognese", description: "Pasta fresca con ragú de carne y parmesano.", price: 165.00, category: "Italian", image: "https://images.unsplash.com/photo-1498579150354-977475b7ea0b?auto=format&fit=crop&w=800&q=80" },
    ], city: "Querétaro"
  },
  // PUEBLA (2 restaurantes)
  {
    id: 6, name: "Puebla Garden", rating: 4.6, reviews: 150, deliveryTime: "10–20 min", deliveryFee: 4.99,
    categories: ["Mexican", "Coffee"], image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    priceRange: "$$", menu: [
      { id: 1501, name: "Chiles en Nogada", description: "Chile poblano relleno de picadillo bañado en nogada.", price: 220.00, category: "Mexican", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80" },
    ], city: "Puebla"
  },
  {
    id: 15, name: "Mole & Tacos", rating: 4.9, reviews: 3000, deliveryTime: "15–30 min", deliveryFee: 0,
    categories: ["Mexican"], image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80",
    priceRange: "$", menu: [
      { id: 1601, name: "Mole Poblano con Pollo", description: "Platillo clásico de mole poblano servido con arroz.", price: 120.00, category: "Mexican", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80" },
    ], city: "Puebla"
  },
];

export const menuData: MenuItem[] = sharedMenu;
