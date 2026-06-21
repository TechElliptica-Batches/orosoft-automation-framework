import { World, setWorldConstructor } from "@cucumber/cucumber";
import type {
  APIRequestContext,
  Browser,
  BrowserContext,
  Page
} from "@playwright/test";
import type { AuthApiClient } from "../api/clients/authApiClient";
import type { ProductsApiClient } from "../api/clients/productsApiClient";
import type { UsersApiClient } from "../api/clients/usersApiClient";
import { env } from "../config/environment";
import type { DashboardPage } from "../pages/DashboardPage";
import type { LoginPage } from "../pages/LoginPage";
import type { ProductsPage } from "../pages/ProductsPage";
import type { UsersPage } from "../pages/UsersPage";
import type {
  AuthSession,
  BulkDeleteResponse,
  OkResponse,
  PaginatedProducts,
  PaginatedUsers,
  Product,
  SelectedProducts,
  User,
  UserPayload
} from "../types/api.types";
import type { EnvConfig } from "../types/environment.types";
import type { AuthTestData, ProductsTestData, UsersTestData } from "../types/testData.types";
import { testData } from "../utils/testDataLoader";

export class CustomWorld extends World {
  readonly env: EnvConfig = env;
  readonly authData: AuthTestData = testData.auth();
  readonly usersData: UsersTestData = testData.users();
  readonly productsData: ProductsTestData = testData.products();

  browser: Browser | null = null;
  context: BrowserContext | null = null;
  page: Page | null = null;
  loginPage: LoginPage | null = null;
  dashboardPage: DashboardPage | null = null;
  usersPage: UsersPage | null = null;
  productsPage: ProductsPage | null = null;

  apiRequest: APIRequestContext | null = null;
  authApi: AuthApiClient | null = null;
  usersApi: UsersApiClient | null = null;
  productsApi: ProductsApiClient | null = null;
  authToken: string | null = null;

  authSession: AuthSession | null = null;
  lastError: unknown = null;
  lastApiResult: unknown = null;
  createdUser: User | null = null;
  createdUsers: User[] = [];
  updatedUser: User | null = null;
  productList: PaginatedProducts | null = null;
  fetchedProduct: Product | null = null;
  fetchedProductListItem: Product | null = null;
  selectedProductIds: string[] | null = null;
  uiUserPayload: UserPayload | null = null;

  resetScenarioState(): void {
    this.authSession = null;
    this.lastError = null;
    this.lastApiResult = null;
    this.createdUser = null;
    this.createdUsers = [];
    this.updatedUser = null;
    this.productList = null;
    this.fetchedProduct = null;
    this.fetchedProductListItem = null;
    this.selectedProductIds = null;
    this.uiUserPayload = null;
  }
}

setWorldConstructor(CustomWorld);

export type PaginatedUsersResult = PaginatedUsers;
export type OkApiResult = OkResponse;
export type BulkDeleteResult = BulkDeleteResponse;
export type SelectedProductsResult = SelectedProducts;
