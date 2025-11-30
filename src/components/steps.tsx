import FormFields from "./form-fields";
import { CardTitle } from "./ui/card";
import type { useForm } from "react-hook-form";
import type { StepFormData } from "@/types";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useState } from "react";

interface StepProps {
  register: ReturnType<typeof useForm<StepFormData>>["register"];
  errors?: Record<string, { message?: string }>;
  setValue?: ReturnType<typeof useForm<StepFormData>>["setValue"];
}

const PersonalInfoStep = ({ register, errors }: StepProps) => {
  return (
    <div className="space-y-4">
      <CardTitle className="text-xl">Personal Information</CardTitle>
      <div className="grid grid-cols-2 gap-4">
        <FormFields
          id="firstName"
          label="First Name"
          type="text"
          register={register}
          errors={errors}
        />
        <FormFields
          id="lastName"
          label="Last Name"
          type="text"
          register={register}
          errors={errors}
        />
      </div>
      <FormFields
        id="email"
        label="Email Address"
        type="email"
        register={register}
        errors={errors}
      />
      <FormFields
        id="phone"
        label="Phone Number"
        type="tel"
        register={register}
        errors={errors}
      />
    </div>
  );
};

const ProfessionalInfoStep = ({ register, errors, setValue }: StepProps) => {
  const [experience, setExperience] = useState("");
  return (
    <div className="space-y-4">
      <CardTitle className="text-xl">Professional Information</CardTitle>
      <FormFields
        id="company"
        label="Company"
        type="text"
        register={register}
        errors={errors}
      />
      <FormFields
        id="position"
        label="Position"
        type="text"
        register={register}
        errors={errors}
      />
      <div className="space-y-2">
        <Label htmlFor="experience">Years of Experience</Label>
        <Select
          onValueChange={(value) => {
            setValue?.(
              "experience",
              value as Extract<
                StepFormData,
                { experience: string }
              >["experience"],
              { shouldValidate: true }
            );

            setExperience(value);
          }}
          value={experience}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select Experience" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0-2">0-2 years</SelectItem>
            <SelectItem value="3-5">3-5 years</SelectItem>
            <SelectItem value="6-10">6-10 years</SelectItem>
            <SelectItem value="10+">10+ years</SelectItem>
          </SelectContent>
        </Select>
        {errors?.experience && (
          <p className="text-sm text-destructive">
            {errors.experience.message}
          </p>
        )}
      </div>

      <FormFields
        id="industry"
        label="Industry"
        type="text"
        register={register}
        errors={errors}
      />
    </div>
  );
};
const BillingInfoStep = ({ register, errors }: StepProps) => {
  return (
    <div className="space-y-4">
      <CardTitle className="text-xl">Billing Information</CardTitle>

      <FormFields
        id="cardNumber"
        label="Card Number"
        type="text"
        register={register}
        errors={errors}
        maxLength={16}
      />

      <FormFields
        id="cardHolderName"
        label="Card Holder Name"
        type="text"
        register={register}
        errors={errors}
      />

      <div className="grid grid-cols-2 gap-4">
        <FormFields
          id="expiryDate"
          label="Expiry Date (MM/YY)"
          type="text"
          register={register}
          errors={errors}
          maxLength={5}
        />

        <FormFields
          id="cvv"
          label="CVV"
          type="text"
          register={register}
          errors={errors}
          maxLength={4}
        />
      </div>
    </div>
  );
};

export { PersonalInfoStep, ProfessionalInfoStep, BillingInfoStep };
