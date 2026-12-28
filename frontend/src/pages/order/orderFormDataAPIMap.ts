import type { OrderDataFormType, OrderDataFormTypeForAPI } from "./orderDataFormType";

export default function orderFormDataAPIMap(data: OrderDataFormType): OrderDataFormTypeForAPI
{
    return {
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        plan: data.plan,
        targetPersonAge: Number(data.targetPersonAge),
        targetPersonSex: data.targetPersonSex,
        occasion: data.occasion,
        relation: data.relation,
        budget: JSON.parse(data.budget),
        targetPersonPassion: data.targetPersonPassion,
        targetPersonHobby: data.targetPersonHobby,
        targetPersonPersonality: data.targetPersonPersonality,
        targetPersonLikes: data.targetPersonLikes,
        targetPersonDislikes: data.targetPersonDislikes,
        additionalInformation: data.additionalInformation,
    };
}