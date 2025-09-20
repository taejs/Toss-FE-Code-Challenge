import { useCallback } from "react";
import type { TModal } from "../types/modal";
import useModalStore from "../store/ModalState";

function* startSubmission() {
    yield 
}

const useModal = () => {
    const {setModal} = useModalStore();

    const openModal = useCallback(async (modal: TModal) => {
        return new Promise((resolve) => {
            const handleSubmit = (data: unknown) => {
                resolve(data);
                setModal(null);
            }

            setModal({
                ...modal,
                onSubmit : handleSubmit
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