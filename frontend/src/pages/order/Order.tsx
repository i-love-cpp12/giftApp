import OrderNavbar from "../../components/navbar/orderNavbar/OrderNavbar";
import Steps from "../../components/steps/Steps";
import FadeIn from "../../components/fadeIn/FadeIn";
import OrderCustomerDataStep from "./OrderStep/steps/OrderCustomerDataStep/OrderCustomerDataStep";
import { useState, type ReactElement } from "react";
import "./order.css";
import OrderTargetPersonDataStep from "./OrderStep/steps/OrderTargetPersonDataStep/OrderTargetPersonDataStep";
import OrderTargetPersonPersonoalityStep from "./OrderStep/steps/OrderTargetPersonPersonoalityStep/OrderTargetPersonPersonoalityStep";
import OrderSummaryStep from "./OrderStep/steps/OrderSummaryStep/OrderSummaryStep";
import usePricePlan from "../../hooks/usePricePlan";
import { Navigate } from "react-router-dom";
import type { Budget } from "../../types/budget";
import type { OrderDataFormType, OrderDataFormTypeForAPI } from "./orderDataFormType";
import orderFormDataAPIMap from "./orderFormDataAPIMap";

export default function Order()
{
    const [plan, setPlan] = usePricePlan();
    const [step, setStep] = useState<number>(1);

    const [formData, setFormData] = useState<OrderDataFormType>({
        customerName: "",
        customerEmail: "",
        plan: "",
        targetPersonAge: "",
        targetPersonSex: "",
        occasion: "",
        relation: "",
        budget: "",
        targetPersonPassion: "",
        targetPersonHobby: "",
        targetPersonPersonality: "",
        targetPersonLikes: "",
        targetPersonDislikes: "",
        additionalInformation: "",
    });

    const sendData = async (data: OrderDataFormTypeForAPI) => {
        try
        {
            const responce = await fetch("http://localhost:3000/order", {
                method: "POST",
                body: JSON.stringify(data),
                headers: {"Content-Type": "application/json"}
            });
    
            if(!responce.ok)
            {
                console.error("request failed");
                return;
            }
            const responceData = await responce.json();
            console.log(responceData);
        }
        catch
        {
            console.error("request failed");
        }
    };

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
            nextStep={() => {sendData(orderFormDataAPIMap(formData))}}
            data={formData}
            setData={setFormData}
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