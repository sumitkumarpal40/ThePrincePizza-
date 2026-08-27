import { RestaurantSettings } from '../types';
import { getStorage, setStorage } from './storage';
import { initialSettings } from '../data/seed';

export const getSettings = (): RestaurantSettings => getStorage('tpp_settings', initialSettings);
export const saveSettings = (settings: RestaurantSettings) => setStorage('tpp_settings', settings);

export const checkIsOpen = (): boolean => {
  const settings = getSettings();
  if (settings.isManuallyClosed) return false;
  
  const now = new Date();
  const currentHours = now.getHours();
  const currentMinutes = now.getMinutes();
  
  const [openH, openM] = settings.openTime.split(':').map(Number);
  const [closeH, closeM] = settings.closeTime.split(':').map(Number);
  
  const currentTotal = currentHours * 60 + currentMinutes;
  const openTotal = openH * 60 + openM;
  const closeTotal = closeH * 60 + closeM;
  
  return currentTotal >= openTotal && currentTotal <= closeTotal;
};
