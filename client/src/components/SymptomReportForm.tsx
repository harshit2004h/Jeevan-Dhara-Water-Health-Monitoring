"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { healthReportSchema, type HealthReportSelfForm } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Activity,
  User,
  Clock,
  Droplets,
  Shield,
  FileText,
  Thermometer,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";
import {
  useGetAuthUserQuery,
  useCreateHealthReportSelfMutation,
} from "@/state/api";

const symptoms = [
  { key: "diarrhea", label: "Diarrhea", icon: "💧", critical: true },
  { key: "vomiting", label: "Vomiting", icon: "🤢", critical: true },
  { key: "nausea", label: "Nausea", icon: "😰", critical: false },
  { key: "stomachPain", label: "Stomach Pain", icon: "😣", critical: true },
  { key: "fever", label: "Fever", icon: "🌡️", critical: true },
  { key: "headache", label: "Headache", icon: "🤕", critical: false },
  { key: "weakness", label: "Weakness/Fatigue", icon: "😴", critical: false },
  { key: "dehydration", label: "Dehydration", icon: "🏜️", critical: true },
  {
    key: "appetiteLoss",
    label: "Loss of Appetite",
    icon: "🍽️",
    critical: false,
  },
  { key: "muscleCramps", label: "Muscle Cramps", icon: "💪", critical: false },
  { key: "dizziness", label: "Dizziness", icon: "😵", critical: false },
  { key: "skinRash", label: "Skin Rash", icon: "🔴", critical: false },
  { key: "bloodyStool", label: "Blood in Stool", icon: "🩸", critical: true },
  {
    key: "jaundice",
    label: "Jaundice (Yellow skin/eyes)",
    icon: "🟡",
    critical: true,
  },
];

const severityLabels = {
  0: "None",
  1: "Very Mild",
  2: "Mild",
  3: "Moderate",
  4: "Severe",
  5: "Very Severe",
};

interface SymptomReportFormProps {
  onSubmitSuccess?: () => void;
}

export default function SymptomReportForm({
  onSubmitSuccess,
}: SymptomReportFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);
  const { data: authUser, isLoading: authLoading } = useGetAuthUserQuery();
  const [createHealthReport] = useCreateHealthReportSelfMutation();

  const form = useForm<HealthReportSelfForm>({
    resolver: zodResolver(healthReportSchema),
    defaultValues: {
      age: 25,
      gender: undefined,
      diarrhea: 0,
      vomiting: 0,
      nausea: 0,
      stomachPain: 0,
      fever: 0,
      headache: 0,
      weakness: 0,
      dehydration: 0,
      appetiteLoss: 0,
      muscleCramps: 0,
      dizziness: 0,
      skinRash: 0,
      bloodyStool: 0,
      jaundice: 0,
      symptomDuration: 1,
      symptomOnset: undefined,
      currentMedications: "",
      chronicConditions: "",
      additionalNotes: "",
    },
  });

  const onSubmit = async (data: HealthReportSelfForm) => {
    setIsSubmitting(true);
    setPrediction(null);

    try {
      console.log("Form data:", data);

      // Check if auth user is available
      if (!authUser?.cognitoInfo?.userId) {
        throw new Error("User not authenticated");
      }

      // Use RTK Query mutation with form data
      const mutationData = {
        cognitoId: authUser.cognitoInfo.userId,
        ...data,
      };

      console.log("Sending to API:", mutationData);

      // Use RTK Query mutation
      const result = await createHealthReport(mutationData).unwrap();
      console.log("Health report submitted successfully:", result);

      // Extract prediction from backend response
      if (result && result.diseasePredicted) {
        setPrediction({
          disease: result.diseasePredicted,
          confidence: result.severity || 0.75,
          severity:
            result.severity > 0.8
              ? "HIGH"
              : result.severity > 0.5
              ? "MEDIUM"
              : "LOW",
          recommendation: getRecommendationForDisease(
            result.diseasePredicted,
            result.severity
          ),
        });
      }

      // Call the success callback after showing results
      if (onSubmitSuccess) {
        setTimeout(() => {
          onSubmitSuccess();
        }, 3000);
      }
    } catch (error: any) {
      console.error("Error submitting health report:", error);
      // Show error to user
      alert(
        `Failed to submit health report: ${error.message || "Unknown error"}`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const getRecommendationForDisease = (disease: string, severity: number) => {
    const recommendations: { [key: string]: string } = {
      CHOLERA:
        "Seek immediate medical attention. Cholera requires prompt treatment to prevent severe dehydration.",
      DYSENTERY:
        "Seek medical attention promptly. Blood in stool indicates serious infection requiring treatment.",
      TYPHOID:
        "Consult a healthcare provider immediately. Typhoid fever requires antibiotic treatment.",
      HEPATITIS_A:
        "Consult a healthcare provider. Hepatitis A requires monitoring and supportive care.",
      GIARDIASIS:
        "See a healthcare provider for proper diagnosis and treatment.",
      CRYPTOSPORIDIOSIS:
        "Consult a medical professional for appropriate treatment.",
      OTHER:
        "Monitor symptoms and consult a healthcare provider if symptoms persist or worsen.",
    };

    return (
      recommendations[disease] ||
      "Monitor symptoms and consult a healthcare provider if symptoms persist or worsen."
    );
  };

  const getSeverityColor = (value: number) => {
    if (value === 0) return "bg-gray-100 text-gray-600";
    if (value <= 2) return "bg-green-100 text-green-700";
    if (value <= 3) return "bg-yellow-100 text-yellow-700";
    return "bg-red-100 text-red-700";
  };

  const hasSymptoms = symptoms.some((symptom) => {
    const value = form.watch(symptom.key as keyof HealthReportSelfForm);
    return typeof value === "number" && value > 0;
  });

  return (
    <Card className="w-full">
      <CardHeader className="space-y-1">
        <div className="flex items-center space-x-2">
          <Activity className="w-5 h-5 text-blue-600" />
          <CardTitle className="text-xl">Health Symptom Report</CardTitle>
        </div>
        <CardDescription>
          Report your symptoms to get AI-powered disease prediction and health
          recommendations
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Basic Demographics */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-blue-600" />
                <h3 className="font-semibold">Basic Information</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="25"
                          {...field}
                          onChange={(e) =>
                            field.onChange(Number(e.target.value))
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gender</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="MALE">Male</SelectItem>
                          <SelectItem value="FEMALE">Female</SelectItem>
                          <SelectItem value="OTHER">Other</SelectItem>
                          <SelectItem value="PREFER_NOT_TO_SAY">
                            Prefer not to say
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator />

            {/* Symptoms */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Thermometer className="w-4 h-4 text-red-600" />
                <h3 className="font-semibold">
                  Symptoms (Rate severity: 0 = None, 5 = Very Severe)
                </h3>
              </div>

              <div className="space-y-4">
                {symptoms.map((symptom) => (
                  <FormField
                    key={symptom.key}
                    control={form.control}
                    name={symptom.key as keyof HealthReportSelfForm}
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex items-center justify-between">
                          <FormLabel className="flex items-center space-x-2 text-sm">
                            <span>{symptom.icon}</span>
                            <span>{symptom.label}</span>
                            {symptom.critical && (
                              <Badge variant="destructive" className="text-xs">
                                Critical
                              </Badge>
                            )}
                          </FormLabel>
                          <div className="flex items-center space-x-3">
                            <Badge
                              className={getSeverityColor(
                                field.value as number
                              )}
                            >
                              {
                                severityLabels[
                                  field.value as number as keyof typeof severityLabels
                                ]
                              }
                            </Badge>
                          </div>
                        </div>
                        <FormControl>
                          <Slider
                            min={0}
                            max={5}
                            step={1}
                            value={[field.value as number]}
                            onValueChange={(value) => field.onChange(value[0])}
                            className="w-full"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
              </div>
            </div>

            <Separator />

            {/* Duration and Onset */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-orange-600" />
                <h3 className="font-semibold">Symptom Timeline</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="symptomDuration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Duration (days)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="1"
                          {...field}
                          onChange={(e) =>
                            field.onChange(Number(e.target.value))
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="symptomOnset"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Symptom Onset</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="How did symptoms start?" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="SUDDEN">Sudden onset</SelectItem>
                          <SelectItem value="GRADUAL">Gradual onset</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator />

            {/* Additional Information */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-gray-600" />
                <h3 className="font-semibold">Additional Information</h3>
              </div>

              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="currentMedications"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Medications</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="List any medications you're currently taking"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="chronicConditions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Chronic Health Conditions</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="List any chronic health conditions"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="additionalNotes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Additional Notes</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Any additional information about your symptoms or health..."
                          rows={3}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="pt-4">
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={
                  isSubmitting || !hasSymptoms || authLoading || !authUser
                }
                size="lg"
              >
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Analyzing Your Symptoms...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Activity className="w-5 h-5" />
                    <span>Get Health Assessment</span>
                  </div>
                )}
              </Button>
              {(!hasSymptoms || authLoading || !authUser) && (
                <p className="text-sm text-muted-foreground mt-2 text-center">
                  {authLoading
                    ? "Loading user information..."
                    : !authUser
                    ? "Please sign in to submit a report"
                    : "Please report at least one symptom with severity greater than 0"}
                </p>
              )}
              {prediction && (
                <div className="mt-3 text-center">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setPrediction(null)}
                    className="text-sm"
                  >
                    Submit New Assessment
                  </Button>
                </div>
              )}
            </div>
          </form>
        </Form>

        {/* Disease Prediction Results - Shown at Bottom After Submission */}
        {prediction && (
          <Card
            className={`border-2 ${
              prediction.severity === "HIGH"
                ? "border-red-200 bg-red-50"
                : "border-yellow-200 bg-yellow-50"
            } mt-6`}
          >
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-lg">
                <AlertCircle
                  className={`w-5 h-5 ${
                    prediction.severity === "HIGH"
                      ? "text-red-600"
                      : "text-yellow-600"
                  }`}
                />
                <span>Health Assessment Results</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-600">
                    Predicted Condition
                  </p>
                  <Badge
                    variant={
                      prediction.severity === "HIGH"
                        ? "destructive"
                        : "secondary"
                    }
                    className="text-sm px-3 py-1"
                  >
                    {prediction.disease.replace("_", " ")}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-600">
                    Confidence Level
                  </p>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          prediction.confidence > 0.7
                            ? "bg-green-500"
                            : prediction.confidence > 0.5
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                        style={{ width: `${prediction.confidence * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">
                      {(prediction.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-600">Risk Level</p>
                <Badge
                  variant={
                    prediction.severity === "HIGH" ? "destructive" : "secondary"
                  }
                  className="text-sm"
                >
                  {prediction.severity} RISK
                </Badge>
              </div>

              <div className="pt-3 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-600 mb-2">
                  Recommendation
                </p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {prediction.recommendation}
                </p>
              </div>

              {prediction.severity === "HIGH" && (
                <div className="bg-red-100 border border-red-200 rounded-lg p-3">
                  <p className="text-sm text-red-800 font-medium">
                    ⚠️ Urgent: Please consult a healthcare professional
                    immediately.
                  </p>
                </div>
              )}

              <div className="pt-3 border-t border-gray-200 text-center">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setPrediction(null)}
                  className="text-sm"
                >
                  Submit New Assessment
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
