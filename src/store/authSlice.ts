import type { AuthSlice, SliceCreator } from './types';

export const createAuthSlice: SliceCreator<AuthSlice> = (set, get) => ({
  currentUser: null,

  login: (userId) => {
    const user = get().users.find((u) => u.id === userId);
    if (!user) return false;
    set({ currentUser: user });
    return true;
  },

  loginByUniversityId: (universityId) => {
    const user = get().users.find((u) => u.universityId === universityId.trim());
    if (!user) return false;
    set({ currentUser: user });
    return true;
  },

  logout: () => set({ currentUser: null }),
});
