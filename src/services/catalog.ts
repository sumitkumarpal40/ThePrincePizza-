import { Category, Product, Size, Crust, Topping, AddOn, Combo, Coupon, Offer } from '../types';
import { getStorage, setStorage } from './storage';

export const getCategories = (): Category[] => getStorage('tpp_categories', []);
export const saveCategory = (cat: Category) => {
  const cats = getCategories();
  const exists = cats.find(c => c.id === cat.id);
  const newCats = exists ? cats.map(c => c.id === cat.id ? cat : c) : [...cats, cat];
  setStorage('tpp_categories', newCats);
};
export const deleteCategory = (id: string) => {
  setStorage('tpp_categories', getCategories().filter(c => c.id !== id));
};

export const getProducts = (): Product[] => getStorage('tpp_products', []);
export const saveProduct = (prod: Product) => {
  const prods = getProducts();
  const exists = prods.find(p => p.id === prod.id);
  const newProds = exists ? prods.map(p => p.id === prod.id ? prod : p) : [...prods, prod];
  setStorage('tpp_products', newProds);
};
export const deleteProduct = (id: string) => {
  setStorage('tpp_products', getProducts().filter(p => p.id !== id));
};

export const getSizes = (): Size[] => getStorage('tpp_sizes', []);
export const saveSize = (size: Size) => {
  const sizes = getSizes();
  const exists = sizes.find(s => s.id === size.id);
  setStorage('tpp_sizes', exists ? sizes.map(s => s.id === size.id ? size : s) : [...sizes, size]);
};
export const deleteSize = (id: string) => setStorage('tpp_sizes', getSizes().filter(s => s.id !== id));

export const getCrusts = (): Crust[] => getStorage('tpp_crusts', []);
export const saveCrust = (crust: Crust) => {
  const items = getCrusts();
  const exists = items.find(i => i.id === crust.id);
  setStorage('tpp_crusts', exists ? items.map(i => i.id === crust.id ? crust : i) : [...items, crust]);
};
export const deleteCrust = (id: string) => setStorage('tpp_crusts', getCrusts().filter(s => s.id !== id));

export const getToppings = (): Topping[] => getStorage('tpp_toppings', []);
export const saveTopping = (topping: Topping) => {
  const items = getToppings();
  const exists = items.find(i => i.id === topping.id);
  setStorage('tpp_toppings', exists ? items.map(i => i.id === topping.id ? topping : i) : [...items, topping]);
};
export const deleteTopping = (id: string) => setStorage('tpp_toppings', getToppings().filter(s => s.id !== id));

export const getAddOns = (): AddOn[] => getStorage('tpp_addons', []);
export const saveAddOn = (addon: AddOn) => {
  const items = getAddOns();
  const exists = items.find(i => i.id === addon.id);
  setStorage('tpp_addons', exists ? items.map(i => i.id === addon.id ? addon : i) : [...items, addon]);
};
export const deleteAddOn = (id: string) => setStorage('tpp_addons', getAddOns().filter(s => s.id !== id));

export const getCombos = (): Combo[] => getStorage('tpp_combos', []);
export const saveCombo = (combo: Combo) => {
  const items = getCombos();
  const exists = items.find(i => i.id === combo.id);
  setStorage('tpp_combos', exists ? items.map(i => i.id === combo.id ? combo : i) : [...items, combo]);
};
export const deleteCombo = (id: string) => setStorage('tpp_combos', getCombos().filter(s => s.id !== id));

export const getCoupons = (): Coupon[] => getStorage('tpp_coupons', []);
export const saveCoupon = (coupon: Coupon) => {
  const items = getCoupons();
  const exists = items.find(i => i.id === coupon.id);
  setStorage('tpp_coupons', exists ? items.map(i => i.id === coupon.id ? coupon : i) : [...items, coupon]);
};
export const deleteCoupon = (id: string) => setStorage('tpp_coupons', getCoupons().filter(s => s.id !== id));

export const getOffers = (): Offer[] => getStorage('tpp_offers', []);
export const saveOffer = (offer: Offer) => {
  const items = getOffers();
  const exists = items.find(i => i.id === offer.id);
  setStorage('tpp_offers', exists ? items.map(i => i.id === offer.id ? offer : i) : [...items, offer]);
};
export const deleteOffer = (id: string) => setStorage('tpp_offers', getOffers().filter(s => s.id !== id));
