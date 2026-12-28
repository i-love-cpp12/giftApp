import OrderStep from "../../OrderStep";
import type { OrderStepProps } from "../stepTypes";
import FadeIn from "../../../../../components/fadeIn/FadeIn";
import InputField from "../../../../../components/inputField/InputField";
import "./orderTargetPersonPersonoalityStep.css";
import type { FormErrorList } from "../../../../../types/formData";
import { useState } from "react";
import type { OrderTargetPersonPersonalityDataFormType } from "./orderTargetPersonPersonalityDataFormType";
import validateOrderTargetPersonPersonalityDataForm from "./validateOrderTargetPersonPersonalityDataForm";
import type { OrderDataFormType } from "../../../orderDataFormType";
import createValidateSingleFieldFunction from "../../../../../utils/validateSingleFiled";


export default function OrderTargetPersonPersonoalityStep({
    prevStep,
    nextStep,
    data,
    setData,
}: OrderStepProps)
{
    const [errorList, setErrorList] = useState<FormErrorList<OrderTargetPersonPersonalityDataFormType>>({});

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        console.log(e.target);
        const rawFormData = new FormData(e.target);

        rawFormData.forEach((value, key) => console.log("value:", value, "key:", key));

        console.log(rawFormData.get("target-person-passion")?.toString());
        const data = {
            targetPersonPassion: rawFormData.get("target-person-passion")?.toString() ?? "",
            targetPersonHobby: rawFormData.get("target-person-hobby")?.toString() ?? "",
            targetPersonPersonality: rawFormData.get("target-person-personality")?.toString() ?? "",
            targetPersonLikes: rawFormData.get("target-person-likes")?.toString() ?? "",
            targetPersonDislikes: rawFormData.get("target-person-dislikes")?.toString() ?? "",
        } as OrderTargetPersonPersonalityDataFormType;

        const errorListUpdated = validateOrderTargetPersonPersonalityDataForm(data);

        console.log("from data: ", data);
        console.log("error list: ", errorListUpdated);

        setErrorList(errorListUpdated);
        
        if(Object.keys(errorListUpdated).length > 0)
            return;

        setData(prev => ({...prev, ...data} as OrderDataFormType));

        nextStep();
    };

    const validateSingleField = createValidateSingleFieldFunction<OrderTargetPersonPersonalityDataFormType>(
        {
            targetPersonPassion: "",
            targetPersonHobby: "",
            targetPersonPersonality: "",
            targetPersonLikes: "",
            targetPersonDislikes: "",
        } as OrderTargetPersonPersonalityDataFormType,
        validateOrderTargetPersonPersonalityDataForm,
        setErrorList
    );
    return (
        <OrderStep
            title="Charakter i zainteresowania"
            description="Im więcej szczegółów podasz, tym trafniejszy będzie pomysł na prezent."
            prevStep={prevStep}
            nextStep={nextStep}
            stepPhase="normal"
            className="order-target-preson-personality-step"
            formId="order-target-preson-personality-data-form"
        >
            <form id="order-target-preson-personality-data-form" noValidate={true} onSubmit={handleSubmit}>
                <FadeIn>
                    <div className="default-width">
                        <InputField
                            label="Zainteresowania i passje"
                            inputId="target-person-passion"
                            required={true}
                            errorMessage={errorList.targetPersonPassion ?? ""}
                        >
                            <textarea
                                id="target-person-passion"
                                name="target-person-passion"
                                placeholder="np. literatura, gotowanie, podróże, muzyka, technologia"
                                defaultValue={data.targetPersonPassion}
                                onChange={(e) => {validateSingleField("targetPersonPassion", e.target.value)}}
                            ></textarea>
                        </InputField>
                    </div>
                </FadeIn>
                <FadeIn>
                    <div className="default-width">
                        <InputField
                            label="Hobby - aktywności w czasie wolnym"
                            inputId="target-person-hobby"
                            errorMessage={errorList.targetPersonHobby ?? ""}
                        >
                            <textarea
                                id="target-person-hobby"
                                name="target-person-hobby"
                                placeholder="np. majsterkowanie, wędkarstwo, fotografia, gry planszowe"
                                defaultValue={data.targetPersonHobby}
                                onChange={(e) => {validateSingleField("targetPersonHobby", e.target.value)}}
                            ></textarea>
                        </InputField>
                    </div>
                </FadeIn>
                <FadeIn>
                    <div className="default-width">
                        <InputField
                            label="Charakter osoby"
                            inputId="target-person-personality"
                            errorMessage={errorList.targetPersonPersonality ?? ""}
                        >
                            <textarea
                                id="target-person-personality"
                                name="target-person-personality"
                                placeholder="np. spokojny, energetyczny, spontaniczny, skromny"
                                defaultValue={data.targetPersonPersonality}
                                onChange={(e) => {validateSingleField("targetPersonPersonality", e.target.value)}}
                            ></textarea>
                        </InputField>
                    </div>
                </FadeIn>
                <FadeIn>
                    <div className="default-width">
                        <InputField
                            label="Co osoba lubi i ceni"
                            inputId="target-person-likes"
                            errorMessage={errorList.targetPersonLikes ?? ""}
                        >
                            <textarea
                                id="target-person-likes"
                                name="target-person-likes"
                                placeholder="np. kawa, zwierzęta, kino, spokój, kolor zielony"
                                defaultValue={data.targetPersonLikes}
                                onChange={(e) => {validateSingleField("targetPersonLikes", e.target.value)}}
                            ></textarea>
                        </InputField>
                    </div>
                </FadeIn>
                <FadeIn>
                    <div className="default-width">
                        <InputField
                            label="Czego osoba nie lubi lub unika"
                            inputId="target-person-dislikes"
                            errorMessage={errorList.targetPersonDislikes ?? ""}
                        >
                            <textarea
                                id="target-person-dislikes"
                                name="target-person-dislikes"
                                placeholder="np. hałas, rzeczy z plastiku, słodycze, zbędne gadżety"
                                defaultValue={data.targetPersonDislikes}
                                onChange={(e) => {validateSingleField("targetPersonDislikes", e.target.value)}}
                            ></textarea>
                        </InputField>
                    </div>
                </FadeIn>
            </form>
        </OrderStep>
    )
}