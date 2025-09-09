import { create } from 'zustand';
import { savedPromotionService, SavedPromotion } from '../services/savedPromotionService';

interface SavedPromotionStore {
  savedPromotions: SavedPromotion[];
  isLoading: boolean;
  error: string | null;
  savedPromotionIds: string[];
  
  // Actions
  fetchSavedPromotions: () => Promise<void>;
  savePromotion: (promotionId: string) => Promise<void>;
  unsavePromotion: (promotionId: string) => Promise<void>;
  checkIfSaved: (promotionId: string) => Promise<boolean>;
  clearError: () => void;
}

export const useSavedPromotionStore = create<SavedPromotionStore>((set, get) => ({
  savedPromotions: [],
  isLoading: false,
  error: null,
  savedPromotionIds: [],

  fetchSavedPromotions: async () => {
    try {
      set({ isLoading: true, error: null });
      const response = await savedPromotionService.getSavedPromotions();
      const savedPromotionIds = response.savedPromotions.map(promo => promo._id);
      
      set({ 
        savedPromotions: response.savedPromotions, 
        savedPromotionIds,
        isLoading: false 
      });
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || 'Failed to fetch saved promotions', 
        isLoading: false 
      });
    }
  },

  savePromotion: async (promotionId: string) => {
    try {
      set({ error: null });
      const response = await savedPromotionService.savePromotion(promotionId);
      
      // Update the saved promotion IDs
      set({ savedPromotionIds: response.savedPromotions });
      
      // Refresh the saved promotions list
      await get().fetchSavedPromotions();
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || 'Failed to save promotion' 
      });
    }
  },

  unsavePromotion: async (promotionId: string) => {
    try {
      set({ error: null });
      const response = await savedPromotionService.unsavePromotion(promotionId);
      
      // Update the saved promotion IDs
      set({ savedPromotionIds: response.savedPromotions });
      
      // Remove from current list
      set(state => ({
        savedPromotions: state.savedPromotions.filter(promo => promo._id !== promotionId)
      }));
    } catch (error: any) {
      set({ 
        error: error.response?.data?.message || 'Failed to unsave promotion' 
      });
    }
  },

  checkIfSaved: async (promotionId: string) => {
    try {
      const response = await savedPromotionService.checkIfSaved(promotionId);
      return response.isSaved;
    } catch (error: any) {
      console.error('Error checking if promotion is saved:', error);
      return false;
    }
  },

  clearError: () => {
    set({ error: null });
  }
}));
