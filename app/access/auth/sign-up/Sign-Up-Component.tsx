import { memo } from 'react';
import { FieldSetForm } from '@app/access/auth/sign-up/components/FieldSet';

const SignUpComponent = memo(() => {
  return <FieldSetForm/>
});

SignUpComponent.displayName = 'SignUpComponent';
export default SignUpComponent;