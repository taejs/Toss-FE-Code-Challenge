import { useEffect, type PropsWithChildren } from "react";
import useModalStore from "../store/ModalState";
import Modal from "../components/Modal";
import { createPortal } from "react-dom";

const ModalProvider = () => {
    const {modal} = useModalStore();

    useEffect(() => {
        if (modal) {
            const handleKeydown = (e: KeyboardEvent) => {
                if (e.key === "Escape") {
                    e.stopPropagation();
                    modal.onCancel?.();
                }
            };
            window.addEventListener("keydown", handleKeydown);
            return () => window.removeEventListener("keydown", handleKeydown);
        }
    }, [modal]);


    if(!modal) {
        return;
    }

    return createPortal(
        <Modal
            title={modal?.title}
            description={modal?.description}
            buttons={modal?.buttons}
            onSubmit={modal?.onSubmit}
        />,
        document.body
    );
}

export default ModalProvider;