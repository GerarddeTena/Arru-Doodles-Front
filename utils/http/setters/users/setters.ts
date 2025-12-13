import { ResponseDeleteUserManager, ResponseLogInUsersManager, ResponsePostUsersManager, ResponsePutUsersManager } from "@utils/http/http-initializers/user-initializers";
import {  UserProps } from '@interfaces/interfaces';
import { UpdateUsersResponseProps } from '@interfaces/http-interfaces';

export const registerUsersDispatcher = (userData: UserProps) => {
  return ResponsePostUsersManager(userData);
};

export const logInUsersDispatcher = async (userData: UserProps) => {
    const res = await ResponseLogInUsersManager(userData);
    return {token: res.token, id: res.id} ;
};

export const updateUsersDispatcher: UpdateUsersResponseProps = async (id, userData) => {
    return await ResponsePutUsersManager(id, userData);
};

export const deleteUserDispatcher = async (id: number) => {
    return await ResponseDeleteUserManager(id);
};
