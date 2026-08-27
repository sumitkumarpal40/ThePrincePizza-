import { setStorage, getStorage } from './storage';
import { initialCategories, initialSizes, initialCrusts, initialToppings, initialAddOns, initialProducts, initialSettings, adminUser } from '../data/seed';

const IS_SEEDED_KEY = 'tpp_is_seeded';

export const initializeDB = () => {
  const isSeeded = getStorage<boolean>(IS_SEEDED_KEY, false);
  
  if (!isSeeded) {
    console.log('Seeding initial demo data...');
    setStorage('tpp_categories', initialCategories);
    setStorage('tpp_sizes', initialSizes);
    setStorage('tpp_crusts', initialCrusts);
    setStorage('tpp_toppings', initialToppings);
    setStorage('tpp_addons', initialAddOns);
    setStorage('tpp_products', initialProducts);
    setStorage('tpp_settings', initialSettings);
    
    // Add demo admin user
    const customers = getStorage<any[]>('tpp_customers', []);
    setStorage('tpp_customers', [...customers, adminUser]);

    setStorage(IS_SEEDED_KEY, true);
  }
};
