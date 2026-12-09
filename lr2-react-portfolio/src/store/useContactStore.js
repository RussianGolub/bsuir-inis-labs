import { create } from 'zustand';

export async function simulateContactRequest() {
  await new Promise(resolve => setTimeout(resolve, 600));
}

export const useContactStore = create((set, get) => ({
  status: 'idle',
  async submit(values, send = simulateContactRequest) {
    if (get().status === 'loading') return false;
    set({ status: 'loading' });
    try {
      await send(values);
      set({ status: 'success' });
      return true;
    } catch {
      set({ status: 'error' });
      return false;
    }
  },
  reset() {
    if (get().status !== 'loading') set({ status: 'idle' });
  }
}));
