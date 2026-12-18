export interface LoginForm {
  email: string;
  password: string;
}

export const emptyLoginForm: LoginForm = {
  email: "",
  password: "",
};