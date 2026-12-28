import type { FormErrorList, FormValidator } from "../../../../../types/formData";
import type { OrderSummaryDataFormType } from "./orderSummaryDataFormType";


const validateOrderSummaryDataForm: FormValidator<OrderSummaryDataFormType> = (data: OrderSummaryDataFormType) => {
    const errorList: FormErrorList<OrderSummaryDataFormType> = {};

    //additional info
    const additionalInformation = data.additionalInformation.trim();
    if(additionalInformation && (additionalInformation.length < 3 || additionalInformation.length > 500))
        errorList.additionalInformation = "Dodatkowe informacje muszą mieć (3 - 500) znaków";

    return errorList;
}
export default validateOrderSummaryDataForm;