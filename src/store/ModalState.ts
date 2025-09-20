import { create } from 'zustand';
import type { TModalState } from '../types/modal';

const useModalStore = create<TModalState>((set) => ({
    modal: null,
    setModal: (modal) => set(() => ({ modal })),
}))

export default useModalStore;