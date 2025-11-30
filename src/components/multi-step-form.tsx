import { steps, useMultiStepForm } from "@/hooks/use-multi-step-form";
import type { StepFormData } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardHeader } from "./ui/card";
import ProgessSteps from "./progess-steps";
import { PersonalInfoStep, ProfessionalInfoStep, BillingInfoStep } from "./steps";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MultiStepForm = () => {
  const {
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
    isSubmitted,
  } = useMultiStepForm();

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    setValue,
    reset,
  } = useForm<StepFormData>({
    resolver: zodResolver(getCurrentStepSchema()),
    mode: "onChange",
    defaultValues: formData,
  });

  useEffect(() => {
    reset(formData);
  }, [currentStep, reset, formData]);

  const onNext = async (data: StepFormData) => {

    const isValid = await trigger();
    if (!isValid) return;

    console.log("Step Data:", data);
    const updatedFormData = { ...formData, ...data };
    updateFormData(updatedFormData);

    if(isLastStep) {
      try {
        submitForm();
      }
      catch (error) {
        console.error("Submission Error:", error);
      }
    } else {
      goToNextStep();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <ProgessSteps currentStep={currentStep} steps={steps} />
        </CardHeader>
        <CardContent className="space-y-6">
          {currentStep === 0 && <PersonalInfoStep register={register} errors={errors} />}
          {currentStep === 1 && <ProfessionalInfoStep register={register} errors={errors}
          setValue={setValue} />}
          {currentStep === 2 && <BillingInfoStep register={register} errors={errors} />}

          <div className="flex justify-between pt-4">
            <Button type="button" variant='outline' 
            onClick={goToPreviousStep}
            disabled={isFirstStep}>
                <ChevronLeft className="mr-1 h-4 w-4" />
            Previous         
            </Button>
              <Button type="button" onClick={handleSubmit(onNext)}>
                {isLastStep ? 'Submit' : 'Next'}
                {isLastStep && ( <ChevronRight className="mr-1 h-4 w-4" />)}       
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MultiStepForm;
