export interface UserForm {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export const emptyUserForm: UserForm = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
};