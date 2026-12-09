import type { OrderCustomerDataFormType } from "./OrderStep/steps/orderCustomerDataStep/orderCustomerDataFormType";
import type { OrderTargetPersonDataFormType } from "./OrderStep/steps/orderTargetPersonDataStep/orderTargetPersonDataFormType";

export type OrderDataFormType = OrderCustomerDataFormType & OrderTargetPersonDataFormType;