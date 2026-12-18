import { UserApi } from "@/interfaces/user.interface";
import { UserForm } from "@/models/user.model";

export function toUserForm(user: UserApi): UserForm {
  return {
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    password: "",
  };
}