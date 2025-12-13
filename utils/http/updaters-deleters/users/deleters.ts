import {ResponseDeleteUserManager} from "@utils/http/http-initializers/user-initializers";

export const deleteUserDispatcher = (userId: string | number) => {
  return ResponseDeleteUserManager(userId);
}



