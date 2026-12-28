import type { OrderDataFormType } from "../../orderDataFormType";

export type ChangeStepFn = () => void;

export interface OrderStepProps
{
    prevStep: ChangeStepFn,
    nextStep: ChangeStepFn,
    data: OrderDataFormType,
    setData: React.Dispatch<React.SetStateAction<OrderDataFormType>>,
}