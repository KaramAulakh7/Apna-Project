import {
  createApi,
  fetchBaseQuery,
  BaseQueryApi,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from "@reduxjs/toolkit/query/react";
import { setLogout } from "./slices/auth.slice";
import { toast } from "sonner";
import { Environment } from "../common/constants";

const baseQuery = fetchBaseQuery({
  baseUrl: Environment.HOST + Environment.API_VERSION,
  prepareHeaders: (
    headers: Headers,
    api: Pick<
      BaseQueryApi,
      "getState" | "endpoint" | "extra" | "type" | "forced"
    >
  ): Headers => {
    const token = (api.getState() as AuthState).auth.token;
    console.log(token, "the Token in Generic Api");
    if (token) {

      console.log(token);
      headers.set("Authorization", `Bearer ${token}`);
      // headers.set("timezone", Intl.DateTimeFormat().resolvedOptions().timeZone);
    }
    return headers;
  },
  timeout: 40000,
});
const baseQueryInterceptor: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError,
  FetchBaseQueryMeta
> = async (args, api, options) => {
  const location = window.location.href;
  const segments = location.split('/').filter(Boolean);
  const secondLast = segments[segments.length - 2];
  const result = await baseQuery(args, api, options);
  if (result.error?.status == 401) {
    api.dispatch(setLogout());
  }
  if (result.error?.status == 403) {
    api.dispatch(setLogout());
  }
  if ((result?.data as { isSuccess: boolean })?.isSuccess) {
    //  toast.success((result.error?.data as { message: string }).message);
  } else if (result?.error?.data) {
    if (secondLast !== "patients") {
      toast.error((result.error?.data as { message: string }).message);
    }
  } else {
    toast.error((result.data as { message: string }).message);
  }
  return result;
};
export const GenericApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryInterceptor,
  endpoints: () => ({}),
  tagTypes: [
    "Auth",
    "user",
    "Quiz",
    "Equipment"
  ],
});
type AuthState = {
  auth: {
    token: string;
  };
};
