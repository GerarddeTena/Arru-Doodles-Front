import {ResponseGetUsersManager, ResponseUserByIdManager} from "@interfaces/http-initializers/user-initializers";
import {GetOptions} from "@interfaces/http-initializers/initializers";

export const getAllUsersDispatcher = () => {
    return ResponseGetUsersManager(GetOptions());
};

export const getUserByIdDispatcher = (userId: string | number | undefined) => {
    return ResponseUserByIdManager(userId);
}
