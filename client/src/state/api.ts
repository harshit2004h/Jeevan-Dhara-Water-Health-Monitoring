import { cleanParams, createNewUserInDatabase, withToast } from "@/lib/utils";
import {
  HealthOfficialOnboardingForm,
  HealthReportSelfForm,
  WaterQualityReportForm,
} from "@/lib/schemas";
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
import { get } from "lodash";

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

    //Health Official Endpoints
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

    useGetHealthOfficialById: build.query<HealthOfficial, string>({
      query: (cognitoId) => ({
        url: `/healthOfficial/${cognitoId}`,
        method: "GET",
      }),
      providesTags: ["HealthOfficial"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch health official",
        });
      },
    }),

    deleteHealthOfficialById: build.mutation<HealthOfficial, string>({
      query: (cognitoId) => ({
        url: `/healthOfficial/${cognitoId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["HealthOfficial"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Health official deleted successfully",
          error: "Failed to delete health official",
        });
      },
    }),

    updateHealthOfficialById: build.mutation<
      { cognitoId: string } & Partial<HealthOfficial>,
      { cognitoId: string } & Partial<HealthOfficial>
    >({
      query: ({ cognitoId, ...updatedInfo }) => ({
        url: `/healthOfficial/${cognitoId}`,
        method: "POST",
        body: updatedInfo,
      }),
      invalidatesTags: ["HealthOfficial"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Health official updated successfully",
          error: "Failed to update health official",
        });
      },
    }),

    getUsersByDisease: build.query<
      {
        message: string;
        disease: string;
        data: Array<{
          cognitoId: string;
          name: string;
          email: string;
          phone: string;
          age?: number;
          role: string;
          location: {
            address: string;
            city: string;
            state: string;
          };
          diseasePredicted: string;
          severity: number;
          latestReportDate: string;
        }>;
        count: number;
      },
      { disease: string; clusterId?: number }
    >({
      query: (params) => ({
        url: `/healthOfficial/users/disease`,
        params: cleanParams(params),
      }),
      providesTags: ["HealthReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch users by disease",
        });
      },
    }),

    getHealthReportsOfUserById: build.query<
      {
        message: string;
        data: Array<any>;
        selfReports: number;
        othersReports: number;
        totalReports: number;
      },
      { userId: string; userType: "COMMUNITY_USER" | "VOLUNTEER" | "HEALTH_OFFICIAL" }
    >({
      query: ({ userId, userType }) => ({
        url: `/health-reports/user/${userId}`,
        params: { userType },
      }),
      providesTags: ["HealthReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch user health reports",
        });
      },
    }),

    createTask: build.mutation<
      {
        message: string;
        task: any;
      },
      {
        name: string;
        description?: string;
        type: string;
        priority?: string;
        address: string;
        city: string;
        state: string;
        postalCode: string;
        volunteerRequired: number;
        healthOfficialId: string;
      }
    >({
      query: (taskData) => ({
        url: `/healthOfficial/tasks`,
        method: "POST",
        body: taskData,
      }),
      invalidatesTags: ["Tasks"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Task created successfully",
          error: "Failed to create task",
        });
      },
    }),

    getVolunteerByTaskId: build.query<
      {
        message: string;
        task: any;
        volunteer?: any;
      },
      number
    >({
      query: (taskId) => ({
        url: `/healthOfficial/tasks/${taskId}/volunteer`,
      }),
      providesTags: ["Tasks", "Volunteer"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch volunteer for task",
        });
      },
    }),

    getTasksByHealthOfficialId: build.query<
      {
        message: string;
        summary: {
          total: number;
          active: number;
          completed: number;
          cancelled: number;
          needingVolunteers: number;
          assignedTasks: number;
        };
        data: Array<any>;
      },
      { 
        cognitoId: string; 
        status?: string; 
        type?: string; 
        priority?: string; 
      }
    >({
      query: ({ cognitoId, ...filters }) => ({
        url: `/healthOfficial/${cognitoId}/tasks`,
        params: cleanParams(filters),
      }),
      providesTags: ["Tasks"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch tasks",
        });
      },
    }),

    getHealthReportsByCluster: build.query<
      {
        message: string;
        cluster: any;
        statistics: {
          totalReports: number;
          selfReports: number;
          othersReports: number;
          diseaseBreakdown: Record<string, number>;
          severityBreakdown: {
            high: number;
            medium: number;
            low: number;
          };
        };
        data: Array<any>;
      },
      {
        clusterId: number;
        disease?: string;
        severity?: number;
      }
    >({
      query: ({ clusterId, ...filters }) => ({
        url: `/healthOfficial/cluster/${clusterId}/health-reports`,
        params: cleanParams(filters),
      }),
      providesTags: ["HealthReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch health reports by cluster",
        });
      },
    }),

    //Volunteer Endpoints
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

    //Community User Endpoints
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

    // Health Report Endpoints
    getAllHealthReports: build.query<HealthReportSelf[], void>({
      query: () => ({
        url: `/health-reports`,
        method: "GET",
      }),
      providesTags: ["HealthReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch health reports",
        });
      },
    }),

    getHealthReportsByUser: build.query<HealthReportSelf[], string>({
      query: (cognitoId) => ({
        url: `/health-reports/user/${cognitoId}`,
        method: "GET",
      }),
      providesTags: ["HealthReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch health reports",
        });
      },
    }),

    getHealthReportById: build.query<HealthReportSelf, number>({
      query: (id) => ({
        url: `/health-reports/${id}`,
        method: "GET",
      }),
      providesTags: ["HealthReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch health report",
        });
      },
    }),

    createHealthReportSelf: build.mutation<
      { cognitoId: string } & Partial<HealthReportSelf>,
      { cognitoId: string } & HealthReportSelfForm
    >({
      query: ({ cognitoId, ...formData }) => {
        // Transform form data to controller format
        const symptoms = [
          "diarrhea",
          "vomiting",
          "nausea",
          "stomachPain",
          "fever",
          "headache",
          "weakness",
          "dehydration",
          "appetiteLoss",
          "muscleCramps",
          "dizziness",
          "skinRash",
          "bloodyStool",
          "jaundice",
        ];

        const symptomsWithSeverity: Array<{
          symptom: string;
          severity: number;
        }> = [];

        symptoms.forEach((symptom) => {
          const severityValue = formData[
            symptom as keyof typeof formData
          ] as number;
          if (severityValue > 0) {
            symptomsWithSeverity.push({
              symptom: symptom,
              severity: severityValue,
            });
          }
        });

        // Map severity numbers to enum values
        const severityMap = {
          0: "LOW",
          1: "VERY_MILD",
          2: "MILD",
          3: "MODERATE",
          4: "SEVERE",
          5: "VERY_SEVERE",
        } as const;

        // Create data in the format expected by the controller
        const controllerData = {
          cognitoId: cognitoId,
          age: formData.age,
          gender: formData.gender,
          symptoms: symptomsWithSeverity.map((s) => s.symptom),
          symptomsSeverity: symptomsWithSeverity.map(
            (s) => severityMap[s.severity as keyof typeof severityMap]
          ),
          symptomsDuration: formData.symptomDuration,
          symptomsOnset: formData.symptomOnset,
          currentMedications: formData.currentMedications || "",
          chronicConditions: formData.chronicConditions || "",
          additionalNotes: formData.additionalNotes || "",
        };

        return {
          url: `/health-reports`,
          method: "POST",
          body: controllerData,
        };
      },
      invalidatesTags: ["HealthReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Health report submitted successfully!",
          error: "Failed to submit health report",
        });
      },
    }),

    //Water Report EndPoints
    createWaterReport: build.mutation<
      { cognitoId: string } & Partial<WaterQualityReport>,
      { cognitoId: string } & WaterQualityReportForm
    >({
      query: ({ cognitoId, ...newReport }) => ({
        url: `/water-quality-reports`,
        method: "POST",
        body: { cognitoId, ...newReport },
      }),
      invalidatesTags: ["WaterQualityReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Water quality report submitted successfully!",
          error: "Failed to submit water quality report",
        });
      },
    }),

    getWaterReportsByUser: build.query<WaterQualityReport[], string>({
      query: (cognitoId) => ({
        url: `/water-quality-reports/user/${cognitoId}`,
        method: "GET",
      }),
      providesTags: ["WaterQualityReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch water quality reports",
        });
      },
    }),

    getAllWaterReports: build.query<WaterQualityReport[], void>({
      query: () => ({
        url: `/water-quality-reports`,
        method: "GET",
      }),
      providesTags: ["WaterQualityReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch water quality reports",
        });
      },
    }),

    getWaterReportbyId: build.query<WaterQualityReport, number>({
      query: (id) => ({
        url: `/water-quality-reports/${id}`,
        method: "GET",
      }),
      providesTags: ["WaterQualityReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch water quality report",
        });
      },
    }),
    
    //Location Cluster Endpoints
    getLocationClustersByFilter: build.query<
      LocationCluster[],
      Partial<FiltersState>
    >({
      query: (filters) => {
        const params = cleanParams({
          location: filters.location,
          latitude: filters.coordinates?.[1],
          longitude: filters.coordinates?.[0],
        });
        return { url: "locationCluster", params };
      },
      transformResponse: (response: {
        data: LocationCluster[];
        total: number;
        message: string;
      }) => {
        // Handle both old format (direct array) and new format (wrapped object)
        if (Array.isArray(response)) {
          return response;
        }
        return response.data || [];
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: "LocationCluster" as const,
                id,
              })),
              { type: "LocationCluster", id: "LIST" },
            ]
          : [{ type: "LocationCluster", id: "LIST" }],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch location clusters",
        });
      },
    }),

    getAllLocationClusters: build.query<
      LocationCluster[],
      { limit?: number; offset?: number }
    >({
      query: ({ limit = 50, offset = 0 } = {}) => ({
        url: "locationCluster/all",
        params: { limit, offset },
      }),
      transformResponse: (response: {
        data: LocationCluster[];
        total: number;
        totalCount: number;
        limit: number;
        offset: number;
        message: string;
      }) => {
        // Handle both old format (direct array) and new format (wrapped object)
        if (Array.isArray(response)) {
          return response;
        }
        return response.data || [];
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: "LocationCluster" as const,
                id,
              })),
              { type: "LocationCluster", id: "LIST" },
            ]
          : [{ type: "LocationCluster", id: "LIST" }],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch location clusters",
        });
      },
    }),
  }),
});

export const {
  useGetAuthUserQuery,
  useUpdateHealthOfficialOnboardingMutation,
  useGetHealthOfficialByFilterQuery,
  useUseGetHealthOfficialByIdQuery,
  useDeleteHealthOfficialByIdMutation,
  useUpdateHealthOfficialByIdMutation,
  useGetUsersByDiseaseQuery,
  useGetHealthReportsOfUserByIdQuery,
  useCreateTaskMutation,
  useGetVolunteerByTaskIdQuery,
  useGetTasksByHealthOfficialIdQuery,
  useGetHealthReportsByClusterQuery,
  useGetVolunteerByFilterQuery,
  useGetCommunityUserByFilterQuery,
  useGetAllHealthReportsQuery,
  useGetHealthReportsByUserQuery,
  useGetHealthReportByIdQuery,
  useCreateHealthReportSelfMutation,
  useCreateWaterReportMutation,
  useGetWaterReportsByUserQuery,
  useGetAllWaterReportsQuery,
  useGetWaterReportbyIdQuery,
  useGetLocationClustersByFilterQuery,
  useGetAllLocationClustersQuery,
} = api;
