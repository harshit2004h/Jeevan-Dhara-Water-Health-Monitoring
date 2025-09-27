"use client";
import React, { useEffect } from "react";
import { Amplify } from "aws-amplify";
import {
  Authenticator,
  Heading,
  Radio,
  RadioGroupField,
  TextField,
  useAuthenticator,
  View,
} from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: process.env.NEXT_PUBLIC_AWS_COGNITO_USER_POOL_ID!,
      userPoolClientId:
        process.env.NEXT_PUBLIC_AWS_COGNITO_USER_POOL_CLIENT_ID!,
    },
  },
});

const components = {
  Header() {
    return (
      <View className="mt-10 mb-2 flex items-center flex-col">
        <Heading
          level={3}
          className="!text-2xl !font-bold !flex !justify-center"
        >
          <Image
            src="/LogoText-NoBg.png"
            alt="JeevanJhara"
            width={250}
            height={116}
          />
        </Heading>
        <p className="text-gray-500 mt-4">
          <span className="font-bold text-[15px]">
            Welcome! Please sign in to continue
          </span>
        </p>
      </View>
    );
  },
  SignIn: {
    Footer() {
      const { toSignUp } = useAuthenticator();
      return (
        <View className="text-center mt-4">
          <p className="text-gray-500 ">
            Don&apos;t have an account?{" "}
            <button
              onClick={toSignUp}
              className="text-primary hover:underline bg-transparent border-none p-0"
            >
              Sign up here
            </button>
          </p>
        </View>
      );
    },
  },
  SignUp: {
    FormFields() {
      const { validationErrors } = useAuthenticator();
      return (
        <>
          <Authenticator.SignUp.FormFields />
          <TextField
            name="custom:phone"
            label="Phone Number"
            placeholder="Enter your phone number"
            errorMessage={validationErrors?.["custom:phone"]}
            hasError={!!validationErrors?.["custom:phone"]}
            isRequired
          />

          <TextField
            name="custom:address"
            label="Address"
            placeholder="Enter your address"
            errorMessage={validationErrors?.["custom:address"]}
            hasError={!!validationErrors?.["custom:address"]}
            isRequired
          />

          <TextField
            name="custom:city"
            label="City"
            placeholder="Enter your city"
            errorMessage={validationErrors?.["custom:city"]}
            hasError={!!validationErrors?.["custom:city"]}
            isRequired
          />

          <TextField
            name="custom:state"
            label="State"
            placeholder="Enter your state"
            errorMessage={validationErrors?.["custom:state"]}
            hasError={!!validationErrors?.["custom:state"]}
            isRequired
          />

          <TextField
            name="custom:postalcode"
            label="Postal Code"
            placeholder="Enter your postal code"
            errorMessage={validationErrors?.["custom:postalcode"]}
            hasError={!!validationErrors?.["custom:postalcode"]}
            isRequired
          />

          <RadioGroupField
            legend="Role"
            name="custom:role"
            errorMessage={validationErrors?.["custom:role"]}
            hasError={!!validationErrors?.["custom:role"]}
            isRequired
          >
            <Radio value="volunteer">Volunteer</Radio>
            <Radio value="communityUser">Community User</Radio>
            <Radio value="admin">Admin</Radio>
            <Radio value="healthOfficial">Health Official</Radio>
          </RadioGroupField>
        </>
      );
    },

    Footer() {
      const { toSignIn } = useAuthenticator();
      return (
        <View className="text-center mt-4">
          <p className="text-gray-500 ">
            Already have an account?{" "}
            <button
              onClick={toSignIn}
              className="text-primary hover:underline bg-transparent border-none p-0"
            >
              Sign in here
            </button>
          </p>
        </View>
      );
    },
  },
};

const formFields = {
  signIn: {
    username: {
      placeholder: "Enter your email",
      label: "Email",
      isRequired: true,
    },
    password: {
      placeholder: "Enter your password",
      label: "Password",
      isRequired: true,
    },
  },
  signUp: {
    username: {
      order: 1,
      placeholder: "Choose a username",
      label: "Username",
      isRequired: true,
    },
    email: {
      order: 2,
      placeholder: "Enter your email address",
      label: "Email",
      isRequired: true,
    },
    name: {
      order: 3,
      placeholder: "Enter your full name",
      label: "Full Name",
      isRequired: true,
    },
    password: {
      order: 4,
      placeholder: "Create a password",
      label: "Password",
      isRequired: true,
    },
    confirm_password: {
      order: 5,
      placeholder: "Confirm your password",
      label: "Confirm Password",
      isRequired: true,
    },
  },
};

const Auth = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuthenticator((context) => [context.user]);
  const router = useRouter();
  const pathname = usePathname();
  const isAuthPage = pathname.match(/^\/(signin|signup)$/);
  const isDashboardPage =
    pathname.startsWith("/volunteer") ||
    pathname.startsWith("/communityUser") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/healthOfficial");

  useEffect(() => {
    const handleRedirectAfterAuth = async () => {
      if (user && isAuthPage) {
        try {
          // Get user role from auth session
          const { fetchAuthSession } = await import("aws-amplify/auth");
          const session = await fetchAuthSession();
          const userRole = session.tokens?.idToken?.payload?.[
            "custom:role"
          ] as string;

          // If user is a health official, check if they need onboarding
          if (userRole === "healthOfficial") {
            try {
              // Fetch health official data from the API
              const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/healthOfficial/${user.userId}`,
                {
                  headers: {
                    Authorization: `Bearer ${session.tokens?.idToken}`,
                  },
                }
              );

              if (response.ok) {
                const healthOfficialData = await response.json();

                // Check if onboarding is complete (required fields are filled)
                const isOnboardingComplete =
                  healthOfficialData.licenseNumber &&
                  healthOfficialData.hospitalName &&
                  healthOfficialData.specialization &&
                  healthOfficialData.specialization.length > 0;

                if (isOnboardingComplete) {
                  router.push("/healthOfficial/home");
                } else {
                  router.push("/onboarding");
                }
              } else {
                // If health official data doesn't exist, redirect to onboarding
                router.push("/onboarding");
              }
            } catch (error) {
              console.error("Error fetching health official data:", error);
              // Fallback to onboarding for safety
              router.push("/onboarding");
            }
          } else if (userRole === "admin") {
            router.push("/admin/home");
          } else if (userRole === "volunteer") {
            router.push("/volunteer/home");
          } else {
            router.push("/communityUser/home");
          }
        } catch (error) {
          console.error("Error getting user role:", error);
          // Fallback to home page
          router.push("/");
        }
      }
    };

    handleRedirectAfterAuth();
  }, [user, isAuthPage, router]);

  //Allow access to public pages without authentication
  if (!isAuthPage && !isDashboardPage) {
    return <>{children}</>;
  }

  return (
    <div className="h-full">
      <Authenticator
        initialState={pathname.includes("signup") ? "signUp" : "signIn"}
        components={components}
        formFields={formFields}
      >
        {() => <>{children}</>}
      </Authenticator>
    </div>
  );
};

export default Auth;
