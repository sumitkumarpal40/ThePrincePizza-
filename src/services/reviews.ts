import { Review } from '../types';
import { getStorage, setStorage } from './storage';

export const getReviews = (): Review[] => getStorage('tpp_reviews', []);
export const saveReview = (review: Review) => {
  const items = getReviews();
  const exists = items.find(i => i.id === review.id);
  setStorage('tpp_reviews', exists ? items.map(i => i.id === review.id ? review : i) : [...items, review]);
};
export const deleteReview = (id: string) => setStorage('tpp_reviews', getReviews().filter(s => s.id !== id));
