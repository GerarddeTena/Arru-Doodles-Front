import {
    ResponseDeleteUserManager,
    ResponseLogInUsersManager, ResponsePostUsersManager, ResponsePutUsersManager,
} from "@interfaces/http-initializers/user-initializers";
import {UserProps} from "@interfaces/interfaces";


export const registerUsersDispatcher = (userData: UserProps) => {
    return ResponsePostUsersManager(userData);
}

export const logInUsersDispatcher = async (userData: UserProps) => {
    const res = await ResponseLogInUsersManager(userData);
    return {token: res.token, id: res.id} ;
};

export const updateUsersDispatcher = async (id: number, userData: Partial<UserProps>): Promise<UserProps> => {
    return await ResponsePutUsersManager(id, userData);
};

export const deleteUserDispatcher = async (id: number) => {
    return await ResponseDeleteUserManager(id);
};
