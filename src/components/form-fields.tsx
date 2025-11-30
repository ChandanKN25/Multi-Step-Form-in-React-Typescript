import type { AllFormFields, StepFormData } from '@/types';
import React from 'react'
import type { useForm } from 'react-hook-form';
import { Input } from './ui/input';
import { Label } from './ui/label';

const FormFields = ({
    id, label, type='text', register, errors, maxLength
}: {
    id: keyof AllFormFields,
    label: string,
    type: string,
    register: ReturnType<typeof useForm<StepFormData>>['register'],
    errors?: Record<string, {message?: string}>,
    maxLength?: number
}) => {
  return (
    <div className='space-y-2'>
        <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} maxLength={maxLength} {...register(id)}/>

      {errors?.[id] && (
        <p className='text-sm text-destructive'>{errors?.[id]?.message}</p>
      )}
    </div>
  )
}

export default FormFields;
