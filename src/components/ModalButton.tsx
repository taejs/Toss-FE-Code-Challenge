import type { TModalButton } from "../types/modal";

type TProps = TModalButton;

const ModalButton = ({label, onClick}: TProps) => {
    return <button onClick={onClick}>{label}</button>
}

export default ModalButton;