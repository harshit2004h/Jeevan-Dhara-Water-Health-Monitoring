import { cleanParams, createNewUserInDatabase, withToast } from "@/lib/utils";
import { HealthOfficialOnboardingForm } from "@/lib/schemas";
import {
  Location,
  HealthReportSelf,
  WaterQualityReport,
  LocationCluster,
  Alert,
  Volunteer,
  Admin,
  CommunityUser,
  HealthOfficial,
} from "@/types/prismaTypes";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { fetchAuthSession, getCurrentUser } from "aws-amplify/auth";
import { FiltersState } from ".";

export const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
    prepareHeaders: async (headers) => {
      const session = await fetchAuthSession();
      const { idToken } = session.tokens ?? {};
      if (idToken) {
        headers.set("Authorization", `Bearer ${idToken}`);
      }
      return headers;
    },
  }),
  reducerPath: "api",
  tagTypes: [
    "HealthOfficial",
    "Volunteer",
    "CommunityUser",
    "Admin",
    "Tasks",
    "HealthReport",
    "WaterQualityReport",
    "LocationCluster",
    "Alert",
  ],
  endpoints: (build) => ({
    getAuthUser: build.query<AuthUserPayload, void>({
      queryFn: async (_, _queryApi, _extraoptions, fetchWithBQ) => {
        try {
          const session = await fetchAuthSession();
          const { idToken } = session.tokens ?? {};
          const user = await getCurrentUser();
          const userRole = idToken?.payload["custom:role"] as string;
          const userAddress = idToken?.payload["custom:address"] as string;
          const userCity = idToken?.payload["custom:city"] as string;
          const userState = idToken?.payload["custom:state"] as string;
          const postalcode = idToken?.payload["custom:postalcode"] as string;
          const userPhone = idToken?.payload["custom:phone"] as string;
          const userFullName = idToken?.payload["name"] as string;

          const endpoint =
            userRole === "admin"
              ? `/admin/${user.userId}`
              : userRole === "healthOfficial"
              ? `/healthOfficial/${user.userId}`
              : userRole === "volunteer"
              ? `/volunteer/${user.userId}`
              : `/communityUser/${user.userId}`;

          let userDetailsResponse = await fetchWithBQ(endpoint);

          // if user doesn't exist, create new user
          try {
            if (
              userDetailsResponse.error &&
              userDetailsResponse.error.status === 404
            ) {
              userDetailsResponse = await createNewUserInDatabase(
                user,
                userRole,
                userAddress,
                userCity,
                userState,
                postalcode,
                userPhone,
                userFullName,
                fetchWithBQ,
                idToken
              );
            }
          } catch (error) {
            console.error("Could not connect to database");
          }

          return {
            data: {
              cognitoInfo: { ...user },
              userInfo: userDetailsResponse.data as
                | HealthOfficial
                | Volunteer
                | CommunityUser
                | Admin,
              userRole,
              userAddress,
              userCity,
              userState,
              postalcode,
              userPhone,
              userFullName,
            },
          };
        } catch (error: any) {
          return { error: error.message || "Could not fetch user data" };
        }
      },
    }),

    getHealthOfficialByFilter: build.query<
      HealthOfficial[],
      Partial<FiltersState>
    >({
      query: (filters) => {
        const params = cleanParams({
          location: filters.location,
          latitude: filters.coordinates?.[1],
          longitude: filters.coordinates?.[0],
        });
        return { url: "healthOfficial", params };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: "HealthOfficial" as const,
                id,
              })),
              { type: "HealthOfficial", id: "LIST" },
            ]
          : [{ type: "HealthOfficial", id: "LIST" }],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch users",
        });
      },
    }),

    getVolunteerByFilter: build.query<Volunteer[], Partial<FiltersState>>({
      query: (filters) => {
        const params = cleanParams({
          location: filters.location,
          latitude: filters.coordinates?.[1],
          longitude: filters.coordinates?.[0],
        });
        return { url: "volunteer", params };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: "Volunteer" as const,
                id,
              })),
              { type: "Volunteer", id: "LIST" },
            ]
          : [{ type: "Volunteer", id: "LIST" }],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch users",
        });
      },
    }),

    getCommunityUserByFilter: build.query<
      CommunityUser[],
      Partial<FiltersState>
    >({
      query: (filters) => {
        const params = cleanParams({
          location: filters.location,
          latitude: filters.coordinates?.[1],
          longitude: filters.coordinates?.[0],
        });
        return { url: "communityUser", params };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: "CommunityUser" as const,
                id,
              })),
              { type: "CommunityUser", id: "LIST" },
            ]
          : [{ type: "CommunityUser", id: "LIST" }],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch users",
        });
      },
    }),

    // Health Official Onboarding
    updateHealthOfficialOnboarding: build.mutation<
      { cognitoId: string } & Partial<HealthOfficial>,
      HealthOfficialOnboardingForm & { cognitoId: string }
    >({
      query: ({ cognitoId, ...updatedForm }) => ({
        url: `/healthOfficial/${cognitoId}/onboarding`,
        method: "PATCH",
        body: updatedForm,
      }),
      invalidatesTags: ["HealthOfficial"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Health official profile created successfully!",
          error: "Failed to create health official profile",
        });
      },
    }),
  }),
});

export const {
  useGetAuthUserQuery,
  useUpdateHealthOfficialOnboardingMutation,
  useGetHealthOfficialByFilterQuery,
  useGetVolunteerByFilterQuery,
  useGetCommunityUserByFilterQuery,
} = api;
