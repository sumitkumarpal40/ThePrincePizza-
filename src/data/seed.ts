import { Category, Size, Crust, Topping, AddOn, Product, RestaurantSettings, User } from '../types';

export const adminUser: User = {
  id: 'admin-1',
  name: 'Admin',
  email: 'admin@theprincepizza.demo',
  phone: '8865051903',
  role: 'admin',
  addresses: []
};

export const initialCategories: Category[] = [
  { id: 'cat-1', name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60', enabled: true, order: 1 },
  { id: 'cat-2', name: 'Combos', image: 'https://images.unsplash.com/photo-1599580436909-5a9f5d13a968?w=500&auto=format&fit=crop&q=60', enabled: true, order: 2 },
  { id: 'cat-3', name: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60', enabled: true, order: 3 },
  { id: 'cat-4', name: 'Pasta', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&auto=format&fit=crop&q=60', enabled: true, order: 4 },
  { id: 'cat-5', name: 'Garlic Bread', image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500&auto=format&fit=crop&q=60', enabled: true, order: 5 },
  { id: 'cat-6', name: 'Beverages', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&auto=format&fit=crop&q=60', enabled: true, order: 6 },
];

export const initialSizes: Size[] = [
  { id: 'size-1', name: '7 inch', enabled: true, order: 1 },
  { id: 'size-2', name: '9 inch', enabled: true, order: 2 },
  { id: 'size-3', name: '12 inch', enabled: true, order: 3 },
];

export const initialCrusts: Crust[] = [
  { id: 'crust-1', name: 'Classic Hand Tossed', additionalPrice: 0, description: 'Our signature pan crust, soft and chewy.', enabled: true },
  { id: 'crust-2', name: 'Thin Crust', additionalPrice: 0, description: 'Light and crispy.', enabled: true },
  { id: 'crust-3', name: 'Cheese Burst', additionalPrice: 79, description: 'Filled with gooey liquid cheese.', enabled: true },
];

export const initialToppings: Topping[] = [
  { id: 'top-1', name: 'Extra Cheese', additionalPrice: 40, category: 'veg', enabled: true },
  { id: 'top-2', name: 'Jalapeño', additionalPrice: 30, category: 'veg', enabled: true },
  { id: 'top-3', name: 'Black Olives', additionalPrice: 30, category: 'veg', enabled: true },
  { id: 'top-4', name: 'Sweet Corn', additionalPrice: 30, category: 'veg', enabled: true },
  { id: 'top-5', name: 'Capsicum', additionalPrice: 30, category: 'veg', enabled: true },
  { id: 'top-6', name: 'Onion', additionalPrice: 30, category: 'veg', enabled: true },
  { id: 'top-7', name: 'Paneer', additionalPrice: 40, category: 'veg', enabled: true },
  { id: 'top-8', name: 'Mushroom', additionalPrice: 40, category: 'veg', enabled: true },
];

export const initialAddOns: AddOn[] = [
  { id: 'add-1', name: 'Cheesy Dip', price: 25, enabled: true },
  { id: 'add-2', name: 'Jalapeno Dip', price: 25, enabled: true },
  { id: 'add-3', name: 'Ketchup (3 Sachets)', price: 10, enabled: true },
];

export const initialProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Margherita',
    description: 'A hugely popular margherita, with a deliciously tangy single cheese topping.',
    categoryId: 'cat-1',
    foodType: 'veg',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60',
    basePrice: 199,
    preparationTime: 15,
    enabled: true,
    isBestseller: true,
    isRecommended: true,
    isNew: false,
    sizes: [
      { sizeId: 'size-1', price: 199 },
      { sizeId: 'size-2', price: 349 },
      { sizeId: 'size-3', price: 549 },
    ],
    crustIds: ['crust-1', 'crust-2', 'crust-3'],
    toppingIds: ['top-1', 'top-2', 'top-3', 'top-4', 'top-5', 'top-6', 'top-7', 'top-8'],
    addOnIds: ['add-1', 'add-2', 'add-3'],
  },
  {
    id: 'prod-2',
    name: 'Farm House',
    description: 'A pizza that goes ballistic on veggies! Check out this mouth watering overload of crunchy, crisp capsicum, succulent mushrooms and fresh tomatoes.',
    categoryId: 'cat-1',
    foodType: 'veg',
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&auto=format&fit=crop&q=60',
    basePrice: 249,
    preparationTime: 15,
    enabled: true,
    isBestseller: true,
    isRecommended: false,
    isNew: false,
    sizes: [
      { sizeId: 'size-1', price: 249 },
      { sizeId: 'size-2', price: 429 },
      { sizeId: 'size-3', price: 629 },
    ],
    crustIds: ['crust-1', 'crust-2', 'crust-3'],
    toppingIds: ['top-1', 'top-2', 'top-3', 'top-4', 'top-5', 'top-6', 'top-7', 'top-8'],
    addOnIds: ['add-1', 'add-2', 'add-3'],
  },
  {
    id: 'prod-3',
    name: 'Peppy Paneer',
    description: 'Chunky paneer with crisp capsicum and spicy red pepper - quite a mouthful!',
    categoryId: 'cat-1',
    foodType: 'veg',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&auto=format&fit=crop&q=60',
    basePrice: 269,
    preparationTime: 15,
    enabled: true,
    isBestseller: false,
    isRecommended: true,
    isNew: false,
    sizes: [
      { sizeId: 'size-1', price: 269 },
      { sizeId: 'size-2', price: 449 },
      { sizeId: 'size-3', price: 649 },
    ],
    crustIds: ['crust-1', 'crust-2', 'crust-3'],
    toppingIds: ['top-1', 'top-2', 'top-3', 'top-4', 'top-5', 'top-6', 'top-7', 'top-8'],
    addOnIds: ['add-1', 'add-2', 'add-3'],
  },
  {
    id: 'prod-4',
    name: 'Cheese Garlic Bread',
    description: 'Garlic bread with 100% mozzarella cheese.',
    categoryId: 'cat-5',
    foodType: 'veg',
    image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500&auto=format&fit=crop&q=60',
    basePrice: 149,
    preparationTime: 10,
    enabled: true,
    isBestseller: true,
    isRecommended: false,
    isNew: false,
    sizes: [],
    crustIds: [],
    toppingIds: [],
    addOnIds: ['add-1', 'add-2'],
  },
  {
    id: 'prod-5',
    name: 'Veg Burger',
    description: 'Crispy veg patty with fresh lettuce, tomatoes and special sauce.',
    categoryId: 'cat-3',
    foodType: 'veg',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60',
    basePrice: 129,
    preparationTime: 10,
    enabled: true,
    isBestseller: false,
    isRecommended: false,
    isNew: false,
    sizes: [],
    crustIds: [],
    toppingIds: [],
    addOnIds: ['add-1'],
  },
  {
    id: 'prod-6',
    name: 'Red Sauce Pasta',
    description: 'Penne pasta tossed in tangy tomato sauce with Italian herbs.',
    categoryId: 'cat-4',
    foodType: 'veg',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&auto=format&fit=crop&q=60',
    basePrice: 199,
    preparationTime: 15,
    enabled: true,
    isBestseller: false,
    isRecommended: true,
    isNew: true,
    sizes: [],
    crustIds: [],
    toppingIds: [],
    addOnIds: [],
  }
];

export const initialSettings: RestaurantSettings = {
  name: 'THE Prince Pizza',
  phone: '+91 88650 51903',
  openTime: '09:00',
  closeTime: '23:00',
  address: 'Shop No. 1, Prince Complex, Main Road, City',
  mapsLink: 'https://maps.app.goo.gl/pyW4bBSjhtyEM1cz9?g_st=ac',
  logo: 'https://ui-avatars.com/api/?name=Prince+Pizza&background=ef4444&color=fff&size=200',
  banner: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?w=1000&auto=format&fit=crop&q=60',
  about: 'Freshly Made. Seriously Delicious.',
  isManuallyClosed: false,
  deliverySettings: {
    maxRadius: 10,
    freeRadius: 4,
    perKmCharge: 10,
    minOrder: 249,
  }
};
