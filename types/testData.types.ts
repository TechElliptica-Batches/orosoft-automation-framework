import type { UserPayload, UserRole, UserStatus } from "./api.types";

export interface Credentials {
  email: string;
  password: string;
}

export interface AuthTestData {
  validAdmin: Credentials;
  invalidCredentials: Credentials;
  invalidEmailFormat: Credentials;
}

export interface UsersTestData {
  validUser: UserPayload;
  updatedUser: Partial<UserPayload>;
  invalidUser: Partial<UserPayload>;
  roles: UserRole[];
  statuses: UserStatus[];
  listQueryDefaults: ListQueryDefaults;
}

export interface ProductsTestData {
  listQueryDefaults: ListQueryDefaults;
  filters: {
    category: string;
    status: string;
  };
  selectedProductsPayload: {
    productIds: string[];
  };
}

export interface ListQueryDefaults {
  page: number;
  pageSize: number;
  sortBy: string;
  sortDir: string;
}
