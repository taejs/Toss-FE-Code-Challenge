import { useCallback } from "react";
import type { TModal } from "../types/modal";
import useModalStore from "../store/ModalState";

const useModal = () => {
    const {setModal} = useModalStore();

    const openModal = useCallback(async (modal: TModal) => {
        return new Promise((resolve, reject) => {
            const handleSubmit = (data: unknown) => {
                resolve(data);
                setModal(null);
            }

            const handleCancel = () => {
                resolve(null);
                setModal(null);
            }

            setModal({
                ...modal,
                onSubmit : handleSubmit,
                onCancel : handleCancel
            });
        })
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