import { User } from "@/models/user.model";
import { GenericApi } from "../api";

export const UserApi = GenericApi.injectEndpoints({
  endpoints: (hit) => ({
    registerUser: hit.mutation({
      query: (values: User) => ({
        url: "users",
        method: "POST",
        body: values,
      }),
      invalidatesTags: ["user"],
    }),

    getAllUsers: hit.query<User, any>({
      query: (params: {
        role?: string;
        pageNo?: number;
        pageSize?: number;
        search?: string;
        therapistCenterId?: string;
        status?: string;
        sort?: string;
        serverPaging?: boolean;
      }) => {
        const queryParams = new URLSearchParams();

        if (params.pageNo !== undefined) {
          queryParams.append("pageNo", params.pageNo.toString());
        }
        if (params.pageSize !== undefined) {
          queryParams.append("pageSize", params.pageSize.toString());
        }
        if (params.role) {
          queryParams.append("role", params.role);
        }
        if (params.search) {
          queryParams.append("search", params.search);
        }
        if (params.therapistCenterId) {
          queryParams.append("therapistCenterId", params.therapistCenterId);
        }
        if (params.status) {
          queryParams.append("status", params.status);
        }
        if (params.sort) {
          queryParams.append("sort", params.sort);
        }
        if (params.serverPaging !== undefined) {
          queryParams.append("serverPaging", params.serverPaging.toString());
        }

        const queryString = queryParams.toString();
        return `users?${queryString}`;
      },
      providesTags: ["user"],
    }),

    getUserDetail: hit.query<User, { id: string }>({
      query: ({ id }) => `users/${id}`,
      providesTags: ["user"],
    }),

    updateUser: hit.mutation({
      query: (params: { id: string; values: User }) => ({
        url: `users/${params.id}`,
        method: "PUT",
        body: params.values,
      }),
      invalidatesTags: ["user"], 
    }),

    deleteUser: hit.mutation({
      query: (id: string) => ({
        url: `users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["user"], 
    }),

    uploadImage: hit.mutation<{ imgUrl: string }, FormData>({
      query: (formData) => ({
        url: "s3/upload",
        method: "POST",
        body: formData,
        headers: {
        },
      }),
      transformResponse: (response: {
        isSuccess: boolean;
        statusCode: number;
        message: string;
        data: string;
      }) => ({
        imgUrl: response.data,
      }),
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useGetAllUsersQuery,
  useGetUserDetailQuery,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useUploadImageMutation,
}: any = UserApi;
