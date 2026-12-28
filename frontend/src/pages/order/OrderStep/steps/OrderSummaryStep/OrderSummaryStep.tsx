import OrderStep from "../../OrderStep";
import type { OrderStepProps } from "../stepTypes";
import FadeIn from "../../../../../components/fadeIn/FadeIn";
import InputField from "../../../../../components/inputField/InputField";
import OrderSummary from "../../../../../components/orderSummary/OrderSummary";
import type { Budget } from "../../../../../types/budget";
import SparklesIcon from "../../../../../assets/icons/sparkles.svg?react";
import getPricePlanDetails from "../../../../../config/pricePlanDetails";
import usePricePlan from "../../../../../hooks/usePricePlan";

import "./orderSummaryStep.css";
import type { Sex } from "../../../../../types/sex";
import type { FormErrorList } from "../../../../../types/formData";
import type { OrderSummaryDataFormType } from "./orderSummaryDataFormType";
import { useState } from "react";
import type { OrderDataFormType } from "../../../orderDataFormType";
import createValidateSingleFieldFunction from "../../../../../utils/validateSingleFiled";
import validateOrderSummaryDataForm from "./validateOrderSummaryDataForm";
import type { Email } from "../../../../../types/email";
import type { Occasion } from "../../../../../types/occasion";

export default function OrderSummaryStep({
    prevStep,
    nextStep,
    data,
    setData,
}: OrderStepProps)
{
    const [plan] = usePricePlan();

    const [errorList, setErrorList] = useState<FormErrorList<OrderSummaryDataFormType>>({});

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const rawFormData = new FormData(e.target);

        const data = {
            additionalInformation: rawFormData.get("additional-info")?.toString() ?? "",
        } as OrderSummaryDataFormType;

        const errorListUpdated = validateOrderSummaryDataForm(data);

        console.log("from data: ", data);
        console.log("error list: ", errorListUpdated);

        setErrorList(errorListUpdated);
        
        if(Object.keys(errorListUpdated).length > 0)
            return;

        setData(prev => ({...prev, ...data} as OrderDataFormType));
        nextStep();
    };

    const validateSingleField = createValidateSingleFieldFunction<OrderSummaryDataFormType>(
        {
            additionalInformation: "",
        } as OrderSummaryDataFormType,
        validateOrderSummaryDataForm,
        setErrorList
    );

    return (
        <OrderStep
            title="Ostatni krok"
            description="Coś jeszcze warte wspomnienia? Sprawdź podsumowanie i wyślij zamówienie."
            prevStep={prevStep}
            nextStep={nextStep}
            stepPhase="end"
            className="order-summary-step"
            formId="order-summary-data-form"
        >
            <FadeIn>
                <form className="default-width" id="order-summary-data-form" noValidate={true} onSubmit={handleSubmit}>
                    <InputField
                        label="Dodatkowe wskazówki"
                        inputId="additional-info"
                        required={false}
                        errorMessage={errorList.additionalInformation ?? ""}
                    >
                        <textarea
                            id="additional-info"
                            name="additional-info"
                            placeholder="np. ma alergię na kurz, daje tej osobie co roku..., chcę osobę zaskoczyć..."
                            defaultValue={data.additionalInformation}
                            onChange={(e) => {validateSingleField("additionalInformation", e.target.value)}}
                        ></textarea>
                    </InputField>
                </form>
            </FadeIn>
            <FadeIn>
                <div className="default-width">
                    <OrderSummary
                        customerName={data.customerName}
                        customerEmail={data.customerEmail as Email}
                        occasion={data.occasion as Occasion}
                        targetPersonAge={Number(data.targetPersonAge)}
                        targetPersonSex={data.targetPersonSex as Sex} 
                        realtion={data.relation}
                        budget={JSON.parse(data.budget) as Budget}
                        pricePlan={plan}
                    />
                </div>
            </FadeIn>
            <FadeIn>
                <div className="note default-width tile">
                    <SparklesIcon />
                    <p className="description">
                        Po wysłaniu formularza otrzymasz e-mail z linkiem do płatności. Propozycję prezentu wyślemy w ciągu <span>{getPricePlanDetails(plan).maxWaitHours} godzin</span> od zaksięgowania wpłaty.
                    </p>
                </div>
            </FadeIn>
        </OrderStep>
    )
}