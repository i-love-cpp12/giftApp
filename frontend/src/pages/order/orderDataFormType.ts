import type { OrderCustomerDataFormType } from "./OrderStep/steps/orderCustomerDataStep/orderCustomerDataFormType";
import type { OrderSummaryDataFormType } from "./OrderStep/steps/orderSummaryStep/orderSummaryDataFormType";
import type { OrderTargetPersonDataFormType } from "./OrderStep/steps/orderTargetPersonDataStep/orderTargetPersonDataFormType";
import type { OrderTargetPersonPersonalityDataFormType } from "./OrderStep/steps/orderTargetPersonPersonoalityStep/orderTargetPersonPersonalityDataFormType";

export type OrderDataFormType =
    OrderCustomerDataFormType &
    OrderTargetPersonDataFormType &
    OrderTargetPersonPersonalityDataFormType &
    OrderSummaryDataFormType;

export type OrderDataFormTypeForAPI = Omit<OrderDataFormType, "budget" | "targetPersonAge"> & {
    targetPersonAge: number,
    budget: object,
}