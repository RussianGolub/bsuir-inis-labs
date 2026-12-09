import { create } from 'zustand';

async function sendContact(values) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });
  if (!response.ok) throw new Error('Contact request failed');
}

export const useContactStore = create((set, get) => ({
  status: 'idle',
  async submit(values) {
    if (get().status === 'loading') return false;
    set({ status: 'loading' });
    try {
      await sendContact(values);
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
