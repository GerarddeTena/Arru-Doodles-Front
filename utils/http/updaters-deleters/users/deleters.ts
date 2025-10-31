import {ResponseDeleteUserManager} from "@interfaces/http-initializers/user-initializers";

export const deleteUserDispatcher = (userId: string | number) => {
  return ResponseDeleteUserManager(userId);
}



