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
    <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
        <div className="relative w-[400px] rounded-xl bg-white p-6 overflow-y-auto">
            {title && <h1 className="mb-5 text-xl font-semibold">{title}</h1>}
            {description && <p>{description}</p>}
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
                <legend>이메일을 입력해주세요</legend>
                <input className="border rounded-xl" {...register("email")} />
                <legend>GitHub Repository 링크를 기입해주세요</legend>
                <input className="border rounded-xl" {...register("link")} />
                <input className="bg-[#0064FF] py-3 text-white rounded-xl" type="submit" value="제출"/>
            </form>
        </div>
    </div>);
};

export default Modal;
