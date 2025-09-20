import { useCallback } from "react";
import useModal from "./hooks/useModal";

const ModalFormPage = () => {
    const {openModal, closeModal} = useModal();

    const handleClickButton = useCallback(async () => {
      await openModal({
        title: 'Toss FE Code Challenge 제출 링크',
      });
    }, [openModal, closeModal]);

    return (
      <div>
        <button onClick={handleClickButton}>
          open modal
        </button>
      </div>
    );
};

export default ModalFormPage;
