import type { OrderCustomerDataFormType } from "./OrderStep/steps/orderCustomerDataStep/orderCustomerDataFormType";
import type { OrderTargetPersonDataFormType } from "./OrderStep/steps/orderTargetPersonDataStep/orderTargetPersonDataFormType";
import type { OrderTargetPersonPersonalityDataFormType } from "./OrderStep/steps/orderTargetPersonPersonoalityStep/orderTargetPersonPersonalityDataFormType";

export type OrderDataFormType = OrderCustomerDataFormType & OrderTargetPersonDataFormType & OrderTargetPersonPersonalityDataFormType;