export interface LoginResponse {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  token: string;
  refreshToken: string;
}