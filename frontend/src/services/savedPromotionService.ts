import API from './api';

export interface SavedPromotion {
  _id: string;
  title: string;
  description: string;
  budget: string;
  category: string[];
  platform: string;
  deadline: Date;
  tags: string[];
  brandId: {
    _id: string;
    username: string;
    avatar?: string;
    verified?: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}

export const savedPromotionService = {
  // Save a promotion
  savePromotion: async (promotionId: string): Promise<{ message: string; savedPromotions: string[] }> => {
    const response = await API.post('/saved-promotions/save', { promotionId });
    return response.data;
  },

  // Unsave a promotion
  unsavePromotion: async (promotionId: string): Promise<{ message: string; savedPromotions: string[] }> => {
    const response = await API.delete(`/saved-promotions/unsave/${promotionId}`);
    return response.data;
  },

  // Get all saved promotions
  getSavedPromotions: async (): Promise<{ savedPromotions: SavedPromotion[] }> => {
    const response = await API.get('/saved-promotions');
    return response.data;
  },

  // Check if a promotion is saved
  checkIfSaved: async (promotionId: string): Promise<{ isSaved: boolean }> => {
    const response = await API.get(`/saved-promotions/check/${promotionId}`);
    return response.data;
  }
};
