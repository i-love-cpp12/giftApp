import type { FormErrorList, FormValidator } from "../../../../../types/formData";
import type { OrderTargetPersonPersonalityDataFormType } from "./orderTargetPersonPersonalityDataFormType";


const validateOrderTargetPersonPersonalityDataForm: FormValidator<OrderTargetPersonPersonalityDataFormType> = (data: OrderTargetPersonPersonalityDataFormType) => {
    const errorList: FormErrorList<OrderTargetPersonPersonalityDataFormType> = {};

    //passion
    const passion = data.targetPersonPassion.trim();
    if(!passion)
        errorList.targetPersonPassion = "Podaj zainteresowania osoby";
    else if(passion.length < 3 || passion.length > 500)
        errorList.targetPersonPassion = "Zainteresowania osoby muszą mieć (3 - 500) znaków";

    //hobby
    const hobby = data.targetPersonHobby.trim();
    if(hobby && (hobby.length < 3 || hobby.length > 500))
        errorList.targetPersonHobby = "Hobby osoby musi mieć (3 - 500) znaków";

    //presonality
    const presonality = data.targetPersonPersonality.trim();
    if(presonality && (presonality.length < 3 || presonality.length > 500))
        errorList.targetPersonPersonality = "Opis osobowości musi mieć (3 - 500) znaków";

    //likes
    const likes = data.targetPersonLikes.trim();
    if(likes && (likes.length < 3 || likes.length > 500))
        errorList.targetPersonLikes = "Opis tego co osoba lubi musi mieć (3 - 500) znaków";

    //dislikes
    const dislikes = data.targetPersonDislikes.trim();
    if(dislikes && (dislikes.length < 3 || dislikes.length > 500))
        errorList.targetPersonDislikes = "Opis tego co osoba nie lubi musi mieć (3 - 500) znaków";
    
    return errorList;
}
export default validateOrderTargetPersonPersonalityDataForm;