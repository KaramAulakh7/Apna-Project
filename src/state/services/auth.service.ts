
import { GenericApi } from "../api";
import { AppDispatch } from "../store";
import { setToken, setUser, setLogout } from "../slices/auth.slice";
const onLoginStarted = async (_: any, { dispatch, queryFulfilled }: { dispatch: AppDispatch; queryFulfilled: Promise<any> }) => {
  try {
    const { data } = await queryFulfilled;
    console.log(data, "the data i the query");
    console.log(data.data.session);
    dispatch(setToken(data.data.session.accessToken));
    dispatch(
      setUser({
        accessToken: data.data.session.accessToken,
        user: data.data,
      })
    );
  } catch (_error) {
    //  toster.error(_error?.data?.message)
  }
};
export const authApi = GenericApi.injectEndpoints({
  endpoints: (builder) => ({
    // Login
    login: builder.mutation({
      query: (values) => {
        return {
          url: "auths/login",
          method: "POST",
          body: { role: "user", ...values, deviceId: "web" },
        };
      },
      onQueryStarted: onLoginStarted,
      invalidatesTags: ["Auth"],
    }),
    // Forgot Password
    forgotPassword: builder.mutation({
      query: (values) => ({
        url: "auths/forgotPassword",
        method: "POST",
        body: values,
      }),
      // onQueryStarted: onLoginStarted,
    }),
    updateProfile: builder.mutation({
      query: (values: { id: string; data: object }) => ({
        url: `users/${values.id}`,
        method: "PUT",
        body: values.data,
      }),
    }),
    // register
    register: builder.mutation({
      query: (values) => ({
        url: "auths/register/email",
        method: "POST",
        body: values,
      }),
      onQueryStarted: onLoginStarted,
      invalidatesTags: ["Auth"],
    }),
    // Verify OTP
    verifyCode: builder.mutation({
      query: (values) => ({
        url: "auths/verifyOTP",
        method: "POST",
        body: values,
      }),
    }),
    resendCode: builder.mutation({
      query: (values) => ({
        url: "auths/resend/otp",
        method: "POST",
        body: values,
      }),
    }),
    registerVerifyCode: builder.mutation({
      query: (values) => ({
        url: "auths/verifyOTP",
        method: "POST",
        body: values,
      }),
    }),
    // Reset Password
    resetPassword: builder.mutation({
      query: ({ email, values }: { email: string | undefined; values: any }) => ({
        url: `auths/resetPassword/${email}`,
        method: "PUT",
        body: values,
      }),
    }),
    // Reset Password
    verifyAccount: builder.mutation({
      query: (values) => ({
        url: `auths/getOtp`,
        method: "POST",
        body: values,
      }),
    }),
    changePassword: builder.mutation({
      query: (data) => ({
        url: `auths/updatePassword/${data.id}`,
        method: "PUT",
        body: data.values,
      }),
    }),
    // Logout
    logout: builder.mutation({
      query: (userId) => ({
        url: `auths/logout/${userId}`,
        method: "PUT",
      }),
      async onQueryStarted(_: any, { dispatch, queryFulfilled }: { dispatch: AppDispatch; queryFulfilled: Promise<any> }) {
        try {
          await queryFulfilled;
          dispatch(setLogout());
          setTimeout(() => {
            dispatch(GenericApi.util.resetApiState());
          }, 1000);
        } catch (error) {
          console.error(error);
        }
      },
    }),
    // social Login
    socialLogin: builder.mutation({
      query: (values) => {
        return {
          url: "auths/socialLogin",
          method: "POST",
          body: values,
        };
      },
      onQueryStarted: onLoginStarted
    }),
  }),
  overrideExisting: true,
});
export const {
  useLoginMutation,
  useRegisterVerifyCodeMutation,
  useRegisterMutation,
  useForgotPasswordMutation,
  useSocialLoginMutation,
  useVerifyAccountMutation,
  useUpdateProfileMutation,
  useVerifyCodeMutation,
  useResendCodeMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useLogoutMutation,
} = authApi;









