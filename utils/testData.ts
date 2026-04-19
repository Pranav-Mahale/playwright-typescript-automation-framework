export type LoginCredentials = {
  username: string;
  password: string;
  valid: boolean;
};

export function expectedError(valid: boolean): string | null {
  return valid ? null : "Invalid credentials";
}
