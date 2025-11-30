import { billingInfoSchema, personalInfoSchema, professionalInfoSchema, type StepFormData, type Steps } from "@/types";
import { Briefcase, CreditCard, User } from "lucide-react";
import { useState } from "react";


const stepschemas = [
     personalInfoSchema,
     professionalInfoSchema,
     billingInfoSchema
];

export const steps:Steps[] = [{id: 'personal', name: 'Personal Info', icon: User},
    {id: 'professional', name: 'Professional Info', icon: Briefcase},
    {id: 'billing', name: 'Billing Info', icon: CreditCard}
]


export function useMultiStepForm() {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState<Partial<StepFormData>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const isFirstStep = currentStep === 0;
    const isLastStep = currentStep === steps.length - 1;

    const getCurrentStepSchema = () => stepschemas[currentStep];

    const goToNextStep = () => {
        if(!isLastStep) setCurrentStep((prev) => prev + 1);
    };

    const goToPreviousStep = () => {
        if(!isFirstStep) setCurrentStep((prev) => prev - 1);
    };

    const updateFormData = (newData: Partial<StepFormData>) => {
        setFormData((prev) => ({...prev, ...newData}));
    };

    const submitForm = () => {
        console.log("Form Submitted", formData);
        setIsSubmitted(true);

    };

    const resetForm = () => {
        setFormData({});
        setCurrentStep(0);
        setIsSubmitted(false);
    };

    return {
        currentStep,
        isFirstStep,
        isLastStep,
        goToNextStep,
        goToPreviousStep,
        updateFormData,
        submitForm,
        resetForm,
        getCurrentStepSchema,
        formData,
        isSubmitted
    }
}