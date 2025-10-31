import { ResponsePutUsersManager } from '@interfaces/http-initializers/user-initializers';
import { AsyncFunctionWithMultipleArgs, UserProps } from '@interfaces/interfaces';


export const updateUsersDispatcher: AsyncFunctionWithMultipleArgs<[string|number, Partial<UserProps>, UserProps]> = (userId, userData) => {
    return ResponsePutUsersManager(userId, userData);
}