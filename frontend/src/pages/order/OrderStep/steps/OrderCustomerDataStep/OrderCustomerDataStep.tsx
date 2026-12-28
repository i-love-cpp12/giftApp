import OrderStep from "../../OrderStep";
import type { OrderStepProps } from "../stepTypes";
import InputField from "../../../../../components/inputField/InputField";
import FadeIn from "../../../../../components/fadeIn/FadeIn";
import "./orderCustomerDataStep.css";
import PricePlanRadioGroup from "../../../../../components/pricePlanRadioGroup/PricePlanRadioGroup";
import { type Plan } from "../../../../../types/pricePlan";
import validateOrderCustomerDataForm from "./validateOrderCustomerDataForm";
import type { OrderDataFormType } from "../../../orderDataFormType";
import type { OrderCustomerDataFormType } from "./orderCustomerDataFormType";
import { useState } from "react";
import type { FormErrorList } from "../../../../../types/formData";
import createValidateSingleFieldFunction from "../../../../../utils/validateSingleFiled";

type statePlanSetter = React.Dispatch<React.SetStateAction<Plan>>;
interface OrderCustomerDataStepProps extends OrderStepProps
{
    plan: Plan,
    setPlan: statePlanSetter
}
export default function OrderCustomerDataStep({
    prevStep,
    nextStep,
    data,
    setData,
    plan,
    setPlan
}: OrderCustomerDataStepProps)
{
    const changePlan = (value: string) => {
        setPlan(value as Plan);
        setData(prev => ({...prev, plan: value as Plan} as OrderDataFormType));
    };
    const [errorList, setErrorList] = useState<FormErrorList<OrderCustomerDataFormType>>({});

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const rawFormData = new FormData(e.target);

        const data = {
            customerEmail: rawFormData.get("customer-email")?.toString() ?? "",
            customerName: rawFormData.get("customer-name")?.toString() ?? "",
            plan: plan,
        } as OrderCustomerDataFormType;

        const errorListUpdated = validateOrderCustomerDataForm(data);

        console.log(errorListUpdated);

        setErrorList(errorListUpdated);
        
        if(Object.keys(errorListUpdated).length > 0)
            return;

        setData(prev => ({...prev, ...data} as OrderDataFormType));

        nextStep();
    };

    const validateSingleField = createValidateSingleFieldFunction<OrderCustomerDataFormType>(
        {
            customerName: "",
            customerEmail: "",
            plan: plan,
        } as OrderCustomerDataFormType,
        validateOrderCustomerDataForm,
        setErrorList
    );

    return (
        <OrderStep
            title="Zacznijmy od Ciebie"
            description="Podaj dane kontaktowe - wyślemy ci na nie spersonalizowaną propozycję."
            prevStep={prevStep}
            nextStep={nextStep}
            stepPhase="start"
            className="order-customer-data-step"
            formId="order-customer-data-form"
        >
            <form onSubmit={handleSubmit} id="order-customer-data-form" noValidate={true}>
                <FadeIn>
                    <div className="default-width">
                        <InputField
                            label="Imie i nazwisko"
                            inputId="name"
                            required={true}
                            errorMessage={errorList.customerName ?? ""}
                        >
                            <input
                                id="name"
                                name="customer-name"
                                type="text"
                                placeholder="Jan Kowalski"
                                defaultValue={data.customerName}
                                onChange={(e) => {validateSingleField("customerName", e.target.value)}}
                            />
                        </InputField>
                    </div>
                </FadeIn>
                <FadeIn>
                    <div className="default-width">
                        <InputField
                            label="Adres e-mail"
                            inputId="email"
                            required={true}
                            errorMessage={errorList.customerEmail ?? ""}
                        >
                            <input
                                id="email"
                                name="customer-email"
                                type="email"
                                placeholder="jan@email.com"
                                defaultValue={data.customerEmail}
                                onChange={(e) => {validateSingleField("customerEmail", e.target.value)}}
                            />
                        </InputField>
                    </div>
                </FadeIn>
                <FadeIn>
                    <div className="default-width">
                        <PricePlanRadioGroup plans={[
                            {
                                value: "basic",
                                name: "Basic",
                                isRecomended: false,
                                price: 14.99,
                                planItems: [
                                    "1 propozycja prezentu",
                                    "Opis i uzasadnienie wyboru",
                                    "Odpowiedź w 24 godziny"
                                ]
                            },
                            {
                                value: "premium",
                                name: "Premium",
                                isRecomended: true,
                                price: 29.99,
                                planItems: [
                                    "2-3 propozycje prezentu",
                                    "Linki do zakupu online",
                                    "Wskazówki personalizacji",
                                    "Opcja pełnej obsługi",
                                    "Odpowiedź w 12 godzin"
                                ]
                            },
                        ]}
                        selectedPlan={plan}
                        onChange={changePlan}/>
                    </div>
                </FadeIn>
            </form>
        </OrderStep>
    )
}