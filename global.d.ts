declare module "*.png" {
  const value: string;
  export default value;
}

declare module "*.svg" {
  const value: string;
  export default value;
}

declare module "*.css" {
  const content: string;
  export default content;
}

declare module "simple-auth-storage" {
  import type { User } from "./src/types";

  interface AuthStorage {
    generateToken: () => string;
    saveUser: (user: User, token: string) => void;
    getUser: () => User | null;
    isLoggedIn: () => boolean;
  }

  const authStorage: AuthStorage;
  export default authStorage;
}
