import { isValidBudget } from "../../../../../types/budget";
import type { FormErrorList, FormValidator } from "../../../../../types/formData";
import { isValidSex } from "../../../../../types/sex";
import type { OrderTargetPersonDataFormType } from "./orderTargetPersonDataFormType";


const validateOrderTargetPersonDataForm: FormValidator<OrderTargetPersonDataFormType> = (data: OrderTargetPersonDataFormType) => {
    const errorList: FormErrorList<OrderTargetPersonDataFormType> = {};

    const age = parseInt(data.targetPersonAge);
    //age
    if(isNaN(age))
        errorList["targetPersonAge"] = "Podaj wiek";
    else if(!isFinite(age) || age < 0 || age > 120 || Math.floor(age) !== age)
        errorList["targetPersonAge"] = "Podaj poprawnie wiek (0 - 120)";

    //sex
    if(!isValidSex(data.targetPersonSex))
        errorList["targetPersonSex"] = "Wybierz płeć";

    //occasion
    if(!data.occasion)
        errorList["occasion"] = "Wybierz okazje";

    //relation
    if(!data.relation)
        errorList["relation"] = "Wpisz relacje";
    else if(data.relation.length < 3 || data.relation.length > 100)
        errorList["relation"] = "Relacja musi mieć (3 - 120) znaków";

    //budget
    if(!isValidBudget(JSON.parse(data.budget || '{"from": -1, "to": -1}')))
        errorList["budget"] = "Wybierz budżet";


    return errorList;
}
export default validateOrderTargetPersonDataForm;