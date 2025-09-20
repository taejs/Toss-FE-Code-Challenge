import { useCallback } from "react";
import useModal from "./hooks/useModal";

const ModalFormPage = () => {
    const {openModal, closeModal} = useModal();

    const handleClickButton = useCallback(async () => {
      const result = await openModal({
        title: '"설정" 앱에서 Face ID를 등록해 주세요',
        description: '기기에 Face ID가 설정되어야 사용할 수 있어요.',
      });
      console.log(result);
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
