import type { TModal, TModalButton } from "../types/modal";
import ModalButton from "./ModalButton";

type TProps = {
    title?: string;
    description?: string;
    buttons?: TModalButton[];
};

const Modal = ({title, description, buttons}: TProps) => {
  return (
    <div>
        {title && <h1>{title}</h1>}
        {description && <p>{description}</p>}
        {buttons && 
            <div>
                {buttons.map(({label, style, onClick}) =>
                    <ModalButton label={label} style={style} onClick={onClick} />
                )}
            </div>
        }
    </div>);
};

export default Modal;
