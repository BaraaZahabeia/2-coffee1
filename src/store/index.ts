import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Product, CartItem, Favorite, User, PointsTransaction, Reward } from '../types';

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.product.id === product.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
              ),
            };
          }
          return { items: [...state.items, { product, quantity }] };
        }),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.product.id !== productId),
        })),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items: quantity <= 0
            ? state.items.filter((i) => i.product.id !== productId)
            : state.items.map((i) =>
                i.product.id === productId ? { ...i, quantity } : i
              ),
        })),
      clearCart: () => set({ items: [] }),
      getTotalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      getTotalPrice: () =>
        get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    }),
    {
      name: '2coffee-cart',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

interface FavoritesState {
  items: Favorite[];
  toggleFavorite: (product: Product) => void;
  isFavorite: (productId: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      items: [],
      toggleFavorite: (product) =>
        set((state) => {
          const exists = state.items.find((i) => i.product.id === product.id);
          if (exists) {
            return { items: state.items.filter((i) => i.product.id !== product.id) };
          }
          return {
            items: [
              ...state.items,
              {
                id: crypto.randomUUID(),
                userId: 'guest',
                productId: product.id,
                product,
                createdAt: new Date().toISOString(),
              },
            ],
          };
        }),
      isFavorite: (productId) => get().items.some((i) => i.product.id === productId),
    }),
    {
      name: '2coffee-favorites',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

interface UserState {
  user: User | null;
  setUser: (user: User | null) => void;
  updatePoints: (points: number) => void;
  addPointsTransaction: (transaction: Omit<PointsTransaction, 'id' | 'createdAt'>) => void;
  transactions: PointsTransaction[];
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      transactions: [],
      setUser: (user) => set({ user }),
      updatePoints: (points) =>
        set((state) => ({
          user: state.user ? { ...state.user, pointsBalance: points } : null,
        })),
      addPointsTransaction: (transaction) =>
        set((state) => ({
          transactions: [
            { ...transaction, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
            ...state.transactions,
          ],
        })),
    }),
    {
      name: '2coffee-user',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

interface UIState {
  isWelcomeShown: boolean;
  setWelcomeShown: (shown: boolean) => void;
  selectedCategory: string | null;
  setSelectedCategory: (categoryId: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      isWelcomeShown: false,
      setWelcomeShown: (shown) => set({ isWelcomeShown: shown }),
      selectedCategory: null,
      setSelectedCategory: (categoryId) => set({ selectedCategory: categoryId }),
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),
    }),
    {
      name: '2coffee-ui',
      storage: createJSONStorage(() => localStorage),
    }
  )
);