import { isValidBudget } from "../../../../../types/budget";
import type { FormErrorList, FormValidator } from "../../../../../types/formData";
import { isValidSex } from "../../../../../types/sex";
import type { OrderTargetPersonDataFormType } from "./orderTargetPersonDataFormType";


const validateOrderTargetPersonDataForm: FormValidator<OrderTargetPersonDataFormType> = (data: OrderTargetPersonDataFormType) => {
    const errorList: FormErrorList<OrderTargetPersonDataFormType> = {};

    const rawAge = data.targetPersonAge.trim();
    const age = Number(rawAge);
    //age
    if(!/^\d+$/.test(rawAge))
        errorList["targetPersonAge"] = "Podaj wiek";
    else if(age < 0 || age > 120)
        errorList["targetPersonAge"] = "Podaj poprawnie wiek (0 - 120)";

    //sex
    if(!isValidSex(data.targetPersonSex))
        errorList["targetPersonSex"] = "Wybierz płeć";

    //occasion
    if(!data.occasion)
        errorList["occasion"] = "Wybierz okazje";

    const relation = data.relation.trim();
    //relation
    if(!relation)
        errorList["relation"] = "Wpisz relacje";
    else if(relation.length < 3 || relation.length > 120)
        errorList["relation"] = "Relacja musi mieć (3 - 120) znaków";

    //budget
    try
    {
        if(!isValidBudget(JSON.parse(data.budget || '{"from": -1, "to": -1}')))
            errorList["budget"] = "Wybierz budżet";
    }
    catch
    {
        errorList["budget"] = "Wybierz budżet";
    }

    return errorList;
}
export default validateOrderTargetPersonDataForm;