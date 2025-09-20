import { useForm } from "react-hook-form";
import type { TModal, TModalButton } from "../types/modal";
import ModalButton from "./ModalButton";

type TProps = {
    title?: string;
    description?: string;
    buttons?: TModalButton[];
    onSubmit: Promise<any> | any;
};

const Modal = ({title, description, onSubmit}: TProps) => {
  const { register, handleSubmit } = useForm();

  return (
    <div>
        {title && <h1>{title}</h1>}
        {description && <p>{description}</p>}
        <form onSubmit={handleSubmit(onSubmit)}>
            <input {...register("firstName")} />
            <select {...register("gender")}>
                <option value="female">female</option>
                <option value="male">male</option>
                <option value="other">other</option>
            </select>
            <input type="submit" />
        </form>
    </div>);
};

export default Modal;
