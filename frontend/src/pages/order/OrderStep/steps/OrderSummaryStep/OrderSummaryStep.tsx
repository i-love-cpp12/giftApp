import OrderStep from "../../OrderStep";
import type { OrderStepProps } from "../stepTypes";
import FadeIn from "../../../../../components/fadeIn/FadeIn";
import InputField from "../../../../../components/inputField/InputField";
import OrderSummary from "../../../../../components/orderSummary/OrderSummary";
import type { Email } from "../../../../../types/email";
import type { Budget } from "../../../../../types/budget";
import SparklesIcon from "../../../../../assets/icons/sparkles.svg?react";
import getPricePlanDetails from "../../../../../config/pricePlanDetails";
import usePricePlan from "../../../../../hooks/usePricePlan";

import "./orderSummaryStep.css";
import type { Sex } from "../../../../../types/sex";

interface OrderSummaryStepProps extends OrderStepProps
{
    customerName: string,
    customerEmail: Email,
    occasion: string,
    targetPersonAge: number,
    targetPersonSex: Sex,
    realtion: string,
    budget: Budget,
}

export default function OrderSummaryStep({
    prevStep,
    nextStep,
    customerName,
    customerEmail,
    occasion,
    targetPersonAge,
    targetPersonSex,
    realtion,
    budget,
}: OrderSummaryStepProps)
{
    const [plan] = usePricePlan();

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
                <form className="default-width" id="order-summary-data-form" noValidate={true}>
                    <InputField label="Dodatkowe wskazówki" inputId="additional-info" required={false}>
                        <textarea id="additional-info" placeholder="np. ma alergię na kurz, daje tej osobie co roku..., chcę osobę zaskoczyć..."></textarea>
                    </InputField>
                </form>
            </FadeIn>
            <FadeIn>
                <div className="default-width">
                    <OrderSummary
                        customerName={customerName}
                        customerEmail={customerEmail}
                        occasion={occasion}
                        targetPersonAge={targetPersonAge}
                        targetPersonSex={targetPersonSex} 
                        realtion={realtion}
                        budget={budget}
                        pricePlan={plan} />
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