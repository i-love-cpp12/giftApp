import { isValidEmail } from "../../../../../types/email";
import type { FormErrorList, FormValidator } from "../../../../../types/formData";
import type { OrderCustomerDataFormType } from "./orderCustomerDataFormType";


const validateOrderCustomerDataForm: FormValidator<OrderCustomerDataFormType> = (data: OrderCustomerDataFormType) => {
    const errorList: FormErrorList<OrderCustomerDataFormType> = {};

    const nameRegex = /^[a-ząćęłńóśźż]+ [a-ząćęłńóśźż]+(?:-[a-ząćęłńóśźż]+)*$/i;

    //customer name
    if(!data.customerName)
        errorList.customerName = "Podaj imie i nazwisko";
    else if(!nameRegex.test(data.customerName))
        errorList.customerName = "Imię i nazwisko zostały wprowadzone w nie prawidłowym formacie";

    //customer email
    if(!data.customerEmail)
        errorList.customerEmail = "Podaj swoj email kontaktowy";
    else if(!isValidEmail(data.customerEmail))
        errorList.customerEmail = "Wprowadzony tekst nie jest prawidłowym email-em";

    return errorList;
}
export default validateOrderCustomerDataForm;