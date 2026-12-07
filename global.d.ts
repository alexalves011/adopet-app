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
  export const generateToken: () => string;
}
