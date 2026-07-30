import { create } from 'zustand';
import type { UiState } from './ui.types';

let toastId = 0;

export const useUiStore = create<UiState>((set, get) => ({
  isFilterOpen: false,
  toasts: [],
  openFilters: () => set({ isFilterOpen: true }),
  closeFilters: () => set({ isFilterOpen: false }),
  pushToast: (toast) => {
    const id = ++toastId;
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
    window.setTimeout(() => get().dismissToast(id), 4_500);
  },
  dismissToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id)
    }))
}));
