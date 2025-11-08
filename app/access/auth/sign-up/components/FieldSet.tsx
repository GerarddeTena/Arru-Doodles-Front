'use client';

import { FormEvent, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { InputFieldSet } from '@app/access/auth/components/InputFieldSet';
import { alertDangerStyles } from '@app/access/auth/sign-up/styles';
import { registerAction } from '@app/actions/users/auth';
import { motion } from 'motion/react';
import Link from 'next/link';


export const FieldSetForm = () => {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, setTransition] = useTransition();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);

    setTransition(async () => {
      const res = await registerAction(formData);
      if (!res.success) {
        setError(res.message);
      }
      router.push('/');
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <InputFieldSet name="userName" type="userName" />
      <InputFieldSet name="email" type="text" />
      <InputFieldSet name="password" type="password" />
      {error && <div style={alertDangerStyles}>{error}</div>}

      {isPending ? (
        <div style={{ color: 'gray' }}>Signing up...</div>
      ) : (
        <motion.button
          type="submit"
          whileHover={{ scale: 1 }}
          whileTap={{ scale: 0.8 }}
          animate={{
            animationDuration: '250ms',
          }}
        >
          Sign Up
        </motion.button>
      )}
      <p className='text-center text-sm'>Already have an account? <Link href='/access/auth/sign-in/'>Sign
        In</Link>
      </p>
    </form>
  );
};
