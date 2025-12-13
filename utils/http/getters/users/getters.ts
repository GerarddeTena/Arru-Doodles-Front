import {ResponseGetUsersManager, ResponseUserByIdManager} from "@utils/http/http-initializers/user-initializers";
import {GetOptions} from "@utils/http/http-initializers/initializers";

export const getAllUsersDispatcher = () => {
    return ResponseGetUsersManager(GetOptions());
};

export const getUserByIdDispatcher = (userId: string | number | undefined) => {
    return ResponseUserByIdManager(userId);
}
