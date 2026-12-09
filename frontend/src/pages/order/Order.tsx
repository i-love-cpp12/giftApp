import OrderNavbar from "../../components/navbar/orderNavbar/OrderNavbar";
import Steps from "../../components/steps/Steps";
import FadeIn from "../../components/fadeIn/FadeIn";
import OrderCustomerDataStep from "./OrderStep/steps/orderCustomerDataStep/OrderCustomerDataStep";
import { useState, type ReactElement } from "react";
import "./order.css";
import OrderTargetPersonDataStep from "./OrderStep/steps/orderTargetPersonDataStep/OrderTargetPersonDataStep";
import OrderTargetPersonPersonoalityStep from "./OrderStep/steps/orderTargetPersonPersonoalityStep/OrderTargetPersonPersonoalityStep";
import OrderSummaryStep from "./OrderStep/steps/orderSummaryStep/OrderSummaryStep";
import usePricePlan from "../../hooks/usePricePlan";
import { Navigate } from "react-router-dom";
import type { Budget } from "../../types/budget";
import type { OrderDataFormType } from "./orderDataFormType";

export default function Order()
{
    const [plan, setPlan] = usePricePlan();
    const [step, setStep] = useState<number>(1);

    const [formData, setFormData] = useState<OrderDataFormType>({
        customerEmail: "",
        customerName: "",
        plan: plan,
        targetPersonAge: "",
        targetPersonSex: "",
        occasion: "",
        relation: "",
        budget: ""
    });

    if(plan === "custom")
        return <Navigate to="/contact" />

    const stepNames = ["Twoje dane", "O osobie", "Osobowość", "Podsumowanie"];
    const stepComponents: ReactElement[] = [
        (<OrderCustomerDataStep
            prevStep = {() => {}}
            nextStep={() => setStep((prev) => prev + 1)}
            data={formData}
            setData={setFormData}
            plan={plan}
            setPlan={setPlan}
        />),
        (<OrderTargetPersonDataStep
            prevStep = {() => {setStep((prev) => prev - 1)}}
            nextStep={() => setStep((prev) => prev + 1)}
            data={formData}
            setData={setFormData}
        />),
        (<OrderTargetPersonPersonoalityStep
            prevStep = {() => {setStep((prev) => prev - 1)}}
            nextStep={() => setStep((prev) => prev + 1)}
            data={formData}
            setData={setFormData}
        />),
        (<OrderSummaryStep
            prevStep = {() => {setStep((prev) => prev - 1)}}
            nextStep={() => {console.log("data send")}}
            data={formData}
            setData={() => {}}
            customerName={formData.customerName}
            customerEmail={formData.customerEmail}
            occasion=""//{formData.occasion}
            targetPersonAge={-1}//{formData.targetPersonAge}
            targetPersonSex="men"//{formData.targetPersonSex}
            realtion=""//{formData.realtion}
            budget={{from: 0, to: 0} as Budget}//{formData.budget}
        />),
    ];
    console.log(formData);
    return (
        <div className="order">
            <OrderNavbar step={step} totalSteps={stepNames.length} />
            <main>
                <FadeIn>
                    <div className="order-steps">
                        <Steps
                            step={step}
                            steps={stepNames}
                        />
                    </div>
                </FadeIn>
                {stepComponents[step - 1]}
            </main>
        </div>
    )
}