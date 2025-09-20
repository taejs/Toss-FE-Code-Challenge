export type TModalButton = {
    style?: 'primary' | 'secondary' | 'normal',
    label: string,
    onClick: () => void,
}

export type TModal = {
    title: string,
    description?: string,
    buttons?: TModalButton[],
    onSubmit?: (data: unknown) => void;
    onCancel?: () => void;
}

export type TModalState = {
    modal: TModal | null,
    setModal: (modal: TModal | null) => void,
}
