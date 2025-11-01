'use client';

import { memo } from 'react';
import { registerAction } from '@app/actions/users/auth';
import { UserProps } from '@interfaces/interfaces';
import { Box, Button, PasswordInput, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';


const SignUpComponent = memo(() => {
  const form = useForm<UserProps>({
    mode: 'uncontrolled',
    initialValues: { userName: '', email: '', password: '' },
    initialErrors: {
      userName: 'User Name too short',
      email: 'Email too short',
      password: 'password to short',
    },
    validate: {
      userName: (value) => (value.length < 2 ? 'Name must have at least 2 letters' : null),
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
      password: (value) =>
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{12,}$/.test(value)
          ? 'Your password should have at least: 12 characters, one number & one special char (!_@#%$& ... )'
          : null,
    },
  });

  const handleSubmit = form.onSubmit(async (values) => {
    const formData = new FormData();
    formData.append('userName', values.userName);
    formData.append('email', values.email);
    formData.append('password', values.password);
    try {
      await registerAction(formData);
      form.reset();
    } catch (error) {
      throw new Error(`Error submitting form: ${error}`);
    }
  });

  return (
    <Box  w='100%' mx="auto">
      <form onSubmit={handleSubmit}>
        <TextInput
          label="User Name"
          placeholder="Write your User Name"
          name="userName"
          key={form.key('userName')}
          {...form.getInputProps('userName')}
        />
        <TextInput

          label="Email"
          placeholder="Write your email"
          name="email"
          key={form.key('email')}
          {...form.getInputProps('userName')}
        />
        <PasswordInput

          label="Password"
          placeholder="Write your password"
          name="password"
          key={form.key('password')}
          {...form.getInputProps('userName')}
        />
        <Button type="submit" mt="md" fullWidth>
          Create User
        </Button>
      </form>
    </Box>)
});

SignUpComponent.displayName = 'SignUpComponent';
export default SignUpComponent;