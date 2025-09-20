import { useCallback } from "react";
import type { TModal } from "../types/modal";
import useModalStore from "../store/ModalState";

const useModal = () => {
    const {setModal} = useModalStore();

    const openModal = useCallback((modal: TModal) => {
        setModal(modal);
    },[setModal]);

    const closeModal = useCallback((modal: TModal) => {
        setModal(null);
    },[setModal]);

    return {
        openModal,
        closeModal,
    }
}

export default useModal;