import { memo } from 'react';

type InputFieldSetProps = {
  name: string;
  type: string;
};

export const InputFieldSet = memo(({ name, type }: InputFieldSetProps) => (
  <>
    <label>Write your {name}</label>
    <input type={type} placeholder={`Set your ${name}`} name={name} />
  </>
));
