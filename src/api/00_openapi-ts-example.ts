/* eslint-disable @typescript-eslint/consistent-type-definitions */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable max-len */
import inatjs from "inaturalistjs";
import createClient from "openapi-fetch";
import Config from "react-native-config";
import type { CamelCasedPropertiesDeep } from "type-fest";

// the following was generated with:
// npx openapi-typescript https://api.inaturalist.org/v2/api-docs -o ./src/types/inaturalistjs.d.ts
import type { paths } from "../types/inaturalistjs";
import handleError from "./error";

type ExampleExtractingQueryParams = paths["/announcements"]["get"]["parameters"]["query"]
// results in:
type ExampleExtractingQueryParamsResolved = {
  placement?: "users/dashboard#sidebar" | "users/dashboard" | "welcome/index" | "mobile/home" | "mobile" | undefined;
  client?: "inat-ios" | "inat-android" | "seek" | "inatrn" | undefined;
  locale?: string | undefined;
  fields?: unknown;
} | undefined

type ExampleExtractingResponse = paths["/announcements"]["get"]["responses"]["200"]["content"]["application/json"]
// results in:
type ExampleExtractingResponseResolved = {
  total_results: number;
  page: number;
  per_page: number;
  results: {
    id: number;
    body?: string | undefined;
    placement?: string | undefined;
    clients?: string[] | undefined;
    dismissible?: boolean | undefined;
    locales?: string[] | undefined;
    start?: string | undefined;
    end?: string | undefined;
  }[];
}

type ExampleCamelCamelCase = CamelCasedPropertiesDeep<ExampleExtractingResponse>
type ExampleCamelCamelCaseResolved = {
  totalResults: number;
  page: number;
  perPage: number;
  results: {
    id: number;
    body?: string | undefined;
    placement?: string | undefined;
    clients?: string[] | undefined;
    dismissible?: boolean | undefined;
    locales?: string[] | undefined;
    start?: string | undefined;
    end?: string | undefined;
  }[];
}

const client = createClient<paths>( { baseUrl: Config.API_URL } );
const { data: announcements } = await client.GET( "/announcements", { params: { query: { placement: "" } } } );
