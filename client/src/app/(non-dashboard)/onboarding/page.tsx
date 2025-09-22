"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import {
  healthOfficialOnboardingSchema,
  type HealthOfficialOnboardingForm,
} from "@/lib/schemas";
import { SPECIALIZATION_OPTIONS } from "@/lib/constants";
import {
  useGetAuthUserQuery,
  useUpdateHealthOfficialOnboardingMutation,
} from "@/state/api";

export default function HealthOfficialOnboardingPage() {
  const router = useRouter();

  // Get current user data
  const { data: authUser, isLoading: isLoadingAuth } = useGetAuthUserQuery();

  const [updateHealthOfficialOnboarding, { isLoading: isSubmitting }] =
    useUpdateHealthOfficialOnboardingMutation();

  const form = useForm<HealthOfficialOnboardingForm>({
    resolver: zodResolver(healthOfficialOnboardingSchema),
    defaultValues: {
      address: "",
      city: "",
      state: "",
      postalCode: "",
      specialization: [],
      licenseNumber: "",
      hospitalName: "",
      hospitalLocationId: "",
      bedsAvailable: "",
      doctorsAvailable: "",
      emergencyContact: "",
      emergencyWardsAvailable: "",
      abhaId: "",
    },
  });

  const onSubmit = async (data: HealthOfficialOnboardingForm) => {
    try {
      if (!authUser?.cognitoInfo?.userId) {
        console.error("User not authenticated");
        return;
      }

      const result = await updateHealthOfficialOnboarding({
        ...data,
        cognitoId: authUser.cognitoInfo.userId,
      }).unwrap();

      // Redirect to home page after successful profile completion
      console.log("Health Official Onboarding Success:", result);
      router.push("/healthOfficial/home");
    } catch (error) {
      console.error("Error creating health official profile:", error);
      // Error toast is handled by RTK Query mutation
    }
  };

  // Show loading while authenticating
  if (isLoadingAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const handleSpecializationChange = (value: string, checked: boolean) => {
    const currentSpecializations = form.getValues("specialization") || [];

    if (checked) {
      form.setValue("specialization", [
        ...currentSpecializations,
        value as any,
      ]);
    } else {
      form.setValue(
        "specialization",
        currentSpecializations.filter((spec) => spec !== value)
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Complete Health Official Profile
          </h1>
          <p className="text-xl text-gray-600">
            Add your professional and institutional details to complete your
            profile
          </p>
        </div>

        <Card className="shadow-xl">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
            <CardTitle className="text-2xl">Complete Your Profile</CardTitle>
            <CardDescription className="text-blue-100">
              Add your professional and institutional details
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8"
              >
                {/* Personal Information Section */}
                <div className="space-y-6">
                  {/* Professional Information Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Professional Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="licenseNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Medical License Number</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter your medical license number"
                                {...field}
                              />
                            </FormControl>
                            <FormDescription>
                              Your official medical practice license number
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="abhaId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>ABHA ID</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter your ABHA ID"
                                {...field}
                              />
                            </FormControl>
                            <FormDescription>
                              Ayushman Bharat Health Account ID
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Specializations */}
                    <div className="mt-6">
                      <FormField
                        control={form.control}
                        name="specialization"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Medical Specializations</FormLabel>
                            <FormDescription className="mb-4">
                              Select all specializations that apply to your
                              practice
                            </FormDescription>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                              {SPECIALIZATION_OPTIONS.map((option) => (
                                <div
                                  key={option.value}
                                  className="flex items-center space-x-2"
                                >
                                  <Checkbox
                                    id={option.value}
                                    checked={
                                      field.value?.includes(
                                        option.value as any
                                      ) || false
                                    }
                                    onCheckedChange={(checked) => {
                                      handleSpecializationChange(
                                        option.value,
                                        checked as boolean
                                      );
                                    }}
                                  />
                                  <label
                                    htmlFor={option.value}
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                  >
                                    {option.label}
                                  </label>
                                </div>
                              ))}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <Separator />

                  {/* Hospital Information Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Hospital/Institution Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="hospitalName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Hospital/Institution Name</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter hospital or institution name"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="emergencyContact"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Emergency Contact Number</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter emergency contact number"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="bedsAvailable"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Total Beds Available</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                min="0"
                                placeholder="Enter number of beds available"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="emergencyWardsAvailable"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Emergency Wards Available</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                min="0"
                                placeholder="Enter number of emergency wards"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="doctorsAvailable"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Doctors Available</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                min="0"
                                placeholder="Enter number of doctors available"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <Separator />

                  {/* Location Information Section */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Location Information
                    </h3>
                    <div className="grid grid-cols-1 gap-6">
                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Address *</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Enter your full address"
                                className="resize-none"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <FormField
                          control={form.control}
                          name="city"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>City *</FormLabel>
                              <FormControl>
                                <Input placeholder="Enter city" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="state"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>State *</FormLabel>
                              <FormControl>
                                <Input placeholder="Enter state" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="postalCode"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Postal Code *</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Enter postal code"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-center pt-6">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting || !authUser?.cognitoInfo?.userId}
                    className="w-full md:w-auto min-w-[200px] bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                  >
                    {isSubmitting ? "Updating Profile..." : "Complete Profile"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
