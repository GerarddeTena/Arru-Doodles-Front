'use server';

import { cookies } from "next/headers";
import { logInUsersDispatcher, registerUsersDispatcher } from "@utils/http/setters/users/setters";
import { LogInProps, UserProps } from '@utils/interfaces/interfaces';


export const registerAction = async (formData: FormData) => {

    const userName = formData.get('userName');
    const email = formData.get('email');
    const password = formData.get('password');

    if (!userName || !email || !password) {
      throw new Error('Invalid user data, all fields are required')
    }

    const userData: UserProps = {userName: userName.toString(), email: email.toString(), password: password.toString()};

    try {
        const res = await registerUsersDispatcher(userData);
        return {success: true, message: 'User registered successfully', data: res};
    } catch (error) {
        return {success: false, message: 'Error registering user', data: error}
    }
}

export const logInAction = async (formData: FormData) => {
  const userName = formData.get('userName');
  const email = formData.get('email');
  const password = formData.get('password');

  if (!userName || !email || !password) {
    throw new Error('Invalid user data, all fields are required');
  }

  const userData: UserProps = {
    userName: userName.toString(),
    email: email.toString(),
    password: password.toString(),
  };
  const cookiesSession = await cookies();

  try {
    const res: LogInProps = await logInUsersDispatcher(userData);

    const resValues = [
      { id: 'token', value: res.token },
      { id: 'id', value: res.id },
    ];
    resValues.map(({ id, value }) => {
      const userValidCred = value!.toString();
      return cookiesSession.set(`${id}`, userValidCred, {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        maxAge: 60 * 60 * 24 * 5,
        path: '/',
        priority: 'medium',
      });
    });

    return { success: true, message: 'User logged in successfully', data: res };
  } catch (error) {
    return { success: false, message: 'Error logging in user', data: error };
  }
}

export const logOut = async () => {
    try {
        const session = await cookies();
        session.delete('token');
        return {success: true}
    } catch (error) {
        console.error('[Auth] Logout error:', error);
        return {error: 'Error al cerrar sesión'};
    }
};

export const getSession = async () => {
    try {
        const cookiesSession = await cookies();
        const token = cookiesSession.get("token");
        return token?.value ?? null;
    } catch (error) {
        console.error('[Auth] Session verification error:', error);
        return null;
    }
};