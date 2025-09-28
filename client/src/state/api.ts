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
  Task,
} from "@/types/prismaTypes";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { fetchAuthSession, getCurrentUser } from "aws-amplify/auth";
import { FiltersState } from ".";
import { ca } from "zod/v4/locales";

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

    getHealthOfficialById: build.query<HealthOfficial, string>({
      query: (cognitoId) => ({
        url: `/healthOfficial/${cognitoId}`,
        method: "GET",
      }),
      providesTags: (result, error, cognitoId) => [
        { type: "HealthOfficial", id: cognitoId },
      ],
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

    getHealthOfficialsByClusterId: build.query<HealthOfficial[], number>({
      query: (clusterId) => ({
        url: `/healthOfficial/cluster/${clusterId}`,
        method: "GET",
      }),
      providesTags: (result, error, clusterId) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: "HealthOfficial" as const,
                id,
              })),
              { type: "HealthOfficial", id: `CLUSTER_${clusterId}` },
            ]
          : [{ type: "HealthOfficial", id: `CLUSTER_${clusterId}` }],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch health officials by cluster",
        });
      },
    }),

    getTotalCasesByState: build.query<
      {
        message: string;
        data: Array<{
          state: string;
          totalCases: number;
          diseaseBreakdown: Record<string, number>;
        }>;
      },
      { state?: string }
    >({
      query: (params) => ({
        url: `/healthOfficial/cases/state`,
        params: cleanParams(params),
      }),
      providesTags: ["HealthReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch cases by state",
        });
      },
    }),

    getTotalCasesByCity: build.query<
      {
        message: string;
        data: Array<{
          city: string;
          state: string;
          totalCases: number;
          diseaseBreakdown: Record<string, number>;
        }>;
      },
      { state?: string; city?: string }
    >({
      query: (params) => ({
        url: `/healthOfficial/cases/city`,
        params: cleanParams(params),
      }),
      providesTags: ["HealthReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch cases by city",
        });
      },
    }),

    //Tasks endpoints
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
        cognitoId: string;
      }
    >({
      query: ({ cognitoId, ...taskData }) => ({
        url: `/tasks/${cognitoId}`,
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
        data: Task[];
      },
      {
        cognitoId: string;
        status?: string;
        type?: string;
        priority?: string;
      }
    >({
      query: ({ cognitoId, ...filters }) => ({
        url: `/tasks/health-official/${cognitoId}`,
        params: cleanParams(filters),
      }),
      providesTags: ["Tasks"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch tasks by health official",
        });
      },
    }),

    getTaskByClusterId: build.query<Task[], number>({
      query: (clusterId) => ({
        url: `/tasks/cluster/${clusterId}`,
      }),
      providesTags: ["Tasks"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch tasks by cluster",
        });
      },
    }),

    enrollInTask: build.mutation<
      {
        message: string;
        task: any;
      },
      {
        taskId: number;
        cognitoId: string;
      }
    >({
      query: (enrollData) => ({
        url: `/tasks/enroll`,
        method: "POST",
        body: enrollData,
      }),
      invalidatesTags: ["Tasks"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Enrolled in task successfully",
          error: "Failed to enroll in task",
        });
      },
    }),

    getTaskByVolunteerId: build.query<Array<Task>, string>({
      query: (cognitoId) => ({
        url: `/tasks/volunteer/${cognitoId}`,
      }),
      providesTags: ["Tasks"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch volunteer tasks",
        });
      },
    }),

    completeTaskByVolunteerId: build.mutation<
      {
        message: string;
        updatedTask: any;
      },
      {
        taskId: number;
        cognitoId: string;
      }
    >({
      query: (completionData) => ({
        url: `/tasks/complete`,
        method: "POST",
        body: completionData,
      }),
      invalidatesTags: ["Tasks"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Task completed successfully",
          error: "Failed to complete task",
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

    getVolunteerById: build.query<Volunteer, string>({
      query: (cognitoId) => ({
        url: `/volunteer/${cognitoId}`,
        method: "GET",
      }),
      providesTags: (result, error, cognitoId) => [
        { type: "Volunteer", id: cognitoId },
      ],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch volunteer",
        });
      },
    }),

    deleteVolunteerById: build.mutation<Volunteer, string>({
      query: (cognitoId) => ({
        url: `/volunteer/${cognitoId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Volunteer"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Volunteer deleted successfully",
          error: "Failed to delete volunteer",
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
        url: `/volunteer/task/${taskId}`,
      }),
      providesTags: ["Tasks", "Volunteer"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch volunteer for task",
        });
      },
    }),

    updateVolunteerById: build.mutation<
      { cognitoId: string } & Partial<Volunteer>,
      { cognitoId: string } & Partial<Volunteer>
    >({
      query: ({ cognitoId, ...updatedInfo }) => ({
        url: `/volunteer/${cognitoId}`,
        method: "POST",
        body: updatedInfo,
      }),
      invalidatesTags: ["Volunteer"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Volunteer updated successfully",
          error: "Failed to update volunteer",
        });
      },
    }),

    getPeopleSurveyedByVolunteerId: build.query<
      {
        message: string;
        data: Array<{
          id: number;
          patientName: string;
          patientAge: number;
          patientGender: string;
          patientPhone: string;
          patientEmail: string;
          diseasePredicted: string;
          severity: number;
          symptoms: string[];
          createdAt: string;
          communityUser: {
            name: string;
            email: string;
            phone: string;
          };
          patientLocation: {
            address: string;
            city: string;
            state: string;
          };
        }>;
        totalReports: number;
      },
      string
    >({
      query: (cognitoId) => ({
        url: `/volunteer/${cognitoId}/people-surveyed`,
      }),
      providesTags: ["HealthReport", "Volunteer"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch people surveyed by volunteer",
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

    getCommunityUserById: build.query<CommunityUser, string>({
      query: (cognitoId) => ({
        url: `/communityUser/${cognitoId}`,
        method: "GET",
      }),
      providesTags: (result, error, cognitoId) => [
        { type: "CommunityUser", id: cognitoId },
      ],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch community user",
        });
      },
    }),

    deleteCommunityUserById: build.mutation<CommunityUser, string>({
      query: (cognitoId) => ({
        url: `/communityUser/${cognitoId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["CommunityUser"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Community user deleted successfully",
          error: "Failed to delete community user",
        });
      },
    }),

    updateCommunityUserById: build.mutation<
      { cognitoId: string } & Partial<CommunityUser>,
      { cognitoId: string } & Partial<CommunityUser>
    >({
      query: ({ cognitoId, ...updatedInfo }) => ({
        url: `/communityUser/${cognitoId}`,
        method: "POST",
        body: updatedInfo,
      }),
      invalidatesTags: ["CommunityUser"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Community user updated successfully",
          error: "Failed to update community user",
        });
      },
    }),

    // Health Report Endpoints
    getAllHealthReports: build.query<
      {
        message: string;
        data: Array<{
          id: number;
          reportType: "self" | "reported_by_volunteer";
          age: number;
          gender: string;
          symptoms: string[];
          diseasePredicted: string;
          severity: number;
          symptomsSeverity: string[];
          symptomsDuration: number;
          symptomsOnset: string;
          currentMedication?: string;
          chronicConditions: string[];
          additionalNotes?: string;
          status: string;
          createdAt: string;
          updatedAt: string;
          user?: {
            name: string;
            email: string;
            phone: string;
            age?: number;
            location?: {
              address: string;
              city: string;
              state: string;
            };
          };
          reporter?: {
            name: string;
            email: string;
            phone: string;
            age?: number;
          };
          patientLocation?: {
            address: string;
            city: string;
            state: string;
          };
          patientName?: string;
          patientAge?: number;
          patientGender?: string;
          patientPhone?: string;
          patientEmail?: string;
        }>;
        statistics: {
          totalReports: number;
          selfReports: number;
          othersReports: number;
        };
      },
      void
    >({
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

    getHealthReportById: build.query<
      {
        id: number;
        reportType: "self" | "reported_by_volunteer";
        age: number;
        gender: string;
        symptoms: string[];
        diseasePredicted: string;
        severity: number;
        symptomsSeverity: string[];
        symptomsDuration: number;
        symptomsOnset: string;
        currentMedication?: string;
        chronicConditions: string[];
        additionalNotes?: string;
        status: string;
        createdAt: string;
        updatedAt: string;
        user?: {
          name: string;
          email: string;
          phone: string;
          age?: number;
          location?: {
            address: string;
            city: string;
            state: string;
          };
        };
        reporter?: {
          name: string;
          email: string;
          phone: string;
          age?: number;
        };
        patientLocation?: {
          address: string;
          city: string;
          state: string;
        };
        patientName?: string;
        patientAge?: number;
        patientGender?: string;
        patientPhone?: string;
        patientEmail?: string;
      },
      number
    >({
      query: (id) => ({
        url: `/health-reports/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "HealthReport", id }],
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
        url: `/health-reports/cluster/${clusterId}`,
        params: cleanParams(filters),
      }),
      providesTags: ["HealthReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch health reports by cluster",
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
      {
        userId: string;
        userType: "COMMUNITY_USER" | "VOLUNTEER" | "HEALTH_OFFICIAL";
      }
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

    createHealthReportForOthers: build.mutation<
      {
        message: string;
        data: any;
      },
      {
        reporterId: string;
        patientName: string;
        patientAge: number;
        patientGender: string;
        patientPhone: string;
        patientEmail: string;
        patientAddress: string;
        patientCity: string;
        patientState: string;
        patientPostalCode: string;
        communityUserId: string;
        symptoms: string[];
        symptomsSeverity: string[];
        symptomsDuration: string;
        symptomsOnset: string;
        currentMedications?: string;
        chronicConditions?: string;
        additionalNotes?: string;
      }
    >({
      query: (reportData) => ({
        url: `/health-reports/others`,
        method: "POST",
        body: reportData,
      }),
      invalidatesTags: ["HealthReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Health report for others created successfully!",
          error: "Failed to create health report for others",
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

    getWaterReportsByCluster: build.query<
      {
        message: string;
        cluster: any;
        statistics: {
          totalReports: number;
          safeReports: number;
          moderateReports: number;
          poorReports: number;
          sourceBreakdown: Record<string, number>;
          tasteBreakdown: Record<string, number>;
          looksBreakdown: Record<string, number>;
          averages: {
            phLevel: number;
            tds: number;
            turbidity: number;
          };
        };
        data: Array<any>;
      },
      {
        clusterId: number;
        waterSource?: string;
        waterTaste?: string;
        waterLooks?: string;
      }
    >({
      query: ({ clusterId, ...filters }) => ({
        url: `/water-quality-reports/cluster/${clusterId}`,
        params: cleanParams(filters),
      }),
      providesTags: ["WaterQualityReport"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch water quality reports by cluster",
        });
      },
    }),

    getWaterReportbyId: build.query<WaterQualityReport, number>({
      query: (id) => ({
        url: `/water-quality-reports/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "WaterQualityReport", id }],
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

    getLocationClusterById: build.query<LocationCluster, number>({
      query: (id) => ({
        url: `/locationCluster/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "LocationCluster", id }],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch location cluster",
        });
      },
    }),

    getTotalCasesByClusterId: build.query<
      {
        message: string;
        cluster: any;
        totalCases: number;
        diseaseBreakdown: Record<string, number>;
      },
      number
    >({
      query: (clusterId) => ({
        url: `/locationCluster/cases`,
        params: { clusterId },
        method: "GET",
      }),
      providesTags: ["HealthReport", "LocationCluster"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch total cases by cluster",
        });
      },
    }),

    //Admin endpoints
    getAdminById: build.query<Admin, string>({
      query: (cognitoId) => ({
        url: `/admin/${cognitoId}`,
        method: "GET",
      }),
      providesTags: (result, error, cognitoId) => [
        { type: "Admin", id: cognitoId },
      ],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch admin",
        });
      },
    }),

    deleteAdminById: build.mutation<Admin, string>({
      query: (cognitoId) => ({
        url: `/admin/${cognitoId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Admin"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Admin deleted successfully",
          error: "Failed to delete admin",
        });
      },
    }),

    updateAdminById: build.mutation<
      { cognitoId: string } & Partial<Admin>,
      { cognitoId: string } & Partial<Admin>
    >({
      query: ({ cognitoId, ...updatedInfo }) => ({
        url: `/admin/${cognitoId}`,
        method: "POST",
        body: updatedInfo,
      }),
      invalidatesTags: ["Admin"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Admin updated successfully",
          error: "Failed to update admin",
        });
      },
    }),

    getUsersByFilter: build.query<
      {
        users: Array<{
          id: number;
          cognitoId: string;
          name: string;
          email: string;
          phone: string;
          age?: number;
          userType:
            | "ADMIN"
            | "VOLUNTEER"
            | "COMMUNITY_USER"
            | "HEALTH_OFFICIAL";
          clusterId?: number;
          locationId?: number;
          location?: Location;
          cluster?: LocationCluster;
          role?: string;
          hospitalLocation?: Location;
          createdAt: string;
          updatedAt: string;
        }>;
      },
      {
        clusterId?: number | string;
        role?:
          | "ALL"
          | "ADMIN"
          | "VOLUNTEER"
          | "COMMUNITY_USER"
          | "HEALTH_OFFICIAL";
      }
    >({
      query: (filters) => ({
        url: `/admin/user/filter`,
        params: cleanParams(filters),
      }),
      providesTags: ["Admin", "Volunteer", "CommunityUser", "HealthOfficial"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch users by filter",
        });
      },
    }),

    //alert Controllers
    sendAlertByClusterIdsByAdmin: build.mutation<
      {
        success: boolean;
        message: string;
        alertsCreated: number;
        usersCounted: number;
        smsStatus: {
          successful: number;
          failed: number;
          total: number;
        };
        clusters: number[];
        whoToAlert: string;
      },
      {
        clusterIds: number[];
        message: string;
        severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
        whoToAlert:
          | "ALL"
          | "HEALTH_OFFICIALS"
          | "VOLUNTEERS"
          | "COMMUNITY_USERS"
          | "ADMINS";
        disease?: string;
      }
    >({
      query: (alertData) => ({
        url: `/alerts/send-alert`,
        method: "POST",
        body: alertData,
      }),
      invalidatesTags: ["Alert"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Alert sent successfully to all selected clusters!",
          error: "Failed to send alert to clusters",
        });
      },
    }),

    sendAlertByClusterId: build.mutation<
      {
        success: boolean;
        message: string;
        alertsCreated?: number;
        usersCounted?: number;
        usersWithValidPhones?: number;
        smsStatus?: {
          successful: number;
          failed: number;
          total: number;
        };
        callStatus?: {
          successful: number;
          failed: number;
          total: number;
        };
        cluster?: {
          id: number;
          name: string;
          state: string;
          city: string;
          affected: number;
          threshold: number;
        };
        whoToAlert?: string;
        alertId?: number;
        alertMessage?: string;
        severity?: string;
        disease?: string;
        timestamp?: string;
        currentAffected?: number;
        requiredThreshold?: number;
        lastAlertSent?: string;
        daysSinceLastAlert?: number;
      },
      number
    >({
      query: (clusterId) => ({
        url: `/alerts/send-alert/${clusterId}`,
        method: "POST",
      }),
      invalidatesTags: ["Alert", "LocationCluster"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Alert processed successfully!",
          error: "Failed to process alert for cluster",
        });
      },
    }),

    getActiveAlerts: build.query<Alert[], void>({
      query: () => ({
        url: `/alerts/active`,
        method: "GET",
      }),
      providesTags: ["Alert"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch active alerts",
        });
      },
    }),

    //Community User Specific endpoints
    getAreaStatus: build.query<
      {
        clusterId: number;
        clusterName: string;
        waterQuality: "GOOD" | "MODERATE" | "POOR";
        healthRisk: "LOW" | "MEDIUM" | "HIGH";
        activeReports: number;
        totalPopulation: number;
        lastUpdated: string;
      },
      number
    >({
      query: (clusterId) => ({
        url: `/communityUser/area-status/${clusterId}`,
        method: "GET",
      }),
      providesTags: (result, error, clusterId) => [
        { type: "LocationCluster", id: clusterId },
        { type: "HealthReport", id: "CLUSTER" },
        { type: "WaterQualityReport", id: "CLUSTER" },
      ],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch area status",
        });
      },
    }),

    getAlertByClusterId: build.query<Alert[], number>({
      query: (clusterId) => ({
        url: `/alerts/${clusterId}`,
        method: "GET",
      }),
      providesTags: ["Alert"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch alerts for cluster",
        });
      },
    }),

    getAllAlerts: build.query<
      {
        message: string;
        data: Array<
          Alert & {
            cluster: {
              id: number;
              name: string;
              city: string;
              state: string;
              affected: number;
            };
            estimatedAffectedPopulation?: number;
            resolutionTime?: number;
            status: "active" | "investigating" | "monitoring" | "resolved";
            assignedTeam?: string;
            actionsTaken?: string[];
          }
        >;
        statistics: {
          totalAlerts: number;
          activeAlerts: number;
          resolvedToday: number;
          criticalAlerts: number;
          highAlerts: number;
          mediumAlerts: number;
          lowAlerts: number;
          avgResolutionTime: number;
        };
      },
      {
        status?: "active" | "investigating" | "monitoring" | "resolved" | "all";
        severity?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | "all";
        timeRange?: "today" | "week" | "month" | "all";
        clusterId?: number;
      }
    >({
      query: (filters = {}) => ({
        url: `/alerts/all`,
        params: cleanParams(filters),
      }),
      providesTags: ["Alert"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch alerts",
        });
      },
    }),

    getAlertById: build.query<
      Alert & {
        cluster: {
          id: number;
          name: string;
          city: string;
          state: string;
          affected: number;
        };
        estimatedAffectedPopulation?: number;
        resolutionTime?: number;
        status: "active" | "investigating" | "monitoring" | "resolved";
        assignedTeam?: string;
        actionsTaken?: string[];
        healthRisk?: "immediate" | "high" | "moderate" | "low" | "long-term";
        sourceType?: string;
        coordinates?: string;
        reportedBy?: string;
        estimatedResolution?: string;
        category?: string;
      },
      number
    >({
      query: (alertId) => ({
        url: `/alerts/details/${alertId}`,
        method: "GET",
      }),
      providesTags: (result, error, alertId) => [
        { type: "Alert", id: alertId },
      ],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          error: "Could not fetch alert details",
        });
      },
    }),

    updateAlertStatus: build.mutation<
      {
        message: string;
        alert: Alert;
      },
      {
        alertId: number;
        status: "active" | "investigating" | "monitoring" | "resolved";
        actionsTaken?: string[];
        assignedTeam?: string;
        notes?: string;
      }
    >({
      query: ({ alertId, ...updateData }) => ({
        url: `/alerts/${alertId}/status`,
        method: "PATCH",
        body: updateData,
      }),
      invalidatesTags: ["Alert"],
      async onQueryStarted(_, { queryFulfilled }) {
        await withToast(queryFulfilled, {
          success: "Alert status updated successfully",
          error: "Failed to update alert status",
        });
      },
    }),
  }),
});

export const {
  useGetAuthUserQuery,
  useUpdateHealthOfficialOnboardingMutation,
  useGetHealthOfficialByFilterQuery,
  useGetHealthOfficialByIdQuery,
  useDeleteHealthOfficialByIdMutation,
  useUpdateHealthOfficialByIdMutation,
  useGetUsersByDiseaseQuery,
  useGetHealthReportsOfUserByIdQuery,
  useGetTotalCasesByStateQuery,
  useGetTotalCasesByCityQuery,

  useCreateTaskMutation,
  useGetTaskByClusterIdQuery,
  useEnrollInTaskMutation,
  useGetTaskByVolunteerIdQuery,
  useCompleteTaskByVolunteerIdMutation,

  useGetVolunteerByTaskIdQuery,
  useGetTasksByHealthOfficialIdQuery,
  useGetVolunteerByFilterQuery,
  useGetVolunteerByIdQuery,
  useDeleteVolunteerByIdMutation,
  useUpdateVolunteerByIdMutation,
  useGetPeopleSurveyedByVolunteerIdQuery,

  useGetHealthReportsByClusterQuery,
  useGetCommunityUserByFilterQuery,
  useGetCommunityUserByIdQuery,
  useDeleteCommunityUserByIdMutation,
  useUpdateCommunityUserByIdMutation,
  useGetAllHealthReportsQuery,
  useGetHealthReportByIdQuery,
  useCreateHealthReportSelfMutation,
  useCreateHealthReportForOthersMutation,
  useCreateWaterReportMutation,
  useGetWaterReportsByUserQuery,
  useGetAllWaterReportsQuery,
  useGetWaterReportsByClusterQuery,
  useGetWaterReportbyIdQuery,
  useGetLocationClustersByFilterQuery,
  useGetAllLocationClustersQuery,
  useGetLocationClusterByIdQuery,
  useGetTotalCasesByClusterIdQuery,
  useGetAdminByIdQuery,
  useDeleteAdminByIdMutation,
  useUpdateAdminByIdMutation,
  useGetUsersByFilterQuery,
  useGetHealthOfficialsByClusterIdQuery,
  useSendAlertByClusterIdsByAdminMutation,
  useSendAlertByClusterIdMutation,
  useGetActiveAlertsQuery,
  useGetAreaStatusQuery,
  useGetAlertByClusterIdQuery,
  useGetAllAlertsQuery,
  useGetAlertByIdQuery,
  useUpdateAlertStatusMutation,
} = api;
