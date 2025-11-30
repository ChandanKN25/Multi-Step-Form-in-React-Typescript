import { z } from 'zod';
import type { infer as Infer } from 'zod';

export const personalInfoSchema = z.object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(10, 'Phone number is too short'),
});

export const professionalInfoSchema = z.object({
    company: z.string().min(1, 'Company name is required'),
    position: z.string().min(1, 'Position is required'),
    experience: z.enum(['0-2', '3-5', '6-10', '10+'], 'Experience level is required'),
    industry: z.string().min(1, 'Industry is required'),
});

export const billingInfoSchema = z.object({
    cardNumber: z.string().min(16, 'Card number must be 16 digits').max(16, 'Card number is must be 16 digits'),
    cardHolderName: z.string().min(1, 'Card holder name is required'),
    expiryDate: z.string().min(5, 'Invalid expiry date'),
    cvv: z.string().min(3, 'Invalid CVV').max(4, 'Invalid CVV'),
});

export type PersonalInfo = Infer<typeof personalInfoSchema>;
export type ProfessionalInfo = Infer<typeof professionalInfoSchema>;
export type BillingInfo = Infer<typeof billingInfoSchema>;

export type StepFormData = PersonalInfo | ProfessionalInfo | BillingInfo;

export type AllFormFields = PersonalInfo & ProfessionalInfo & BillingInfo;

export interface Steps {
    id: string;
    name: string;
    icon: React.ComponentType<{className?: string}>;
}