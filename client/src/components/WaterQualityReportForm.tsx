"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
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
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Droplets,
  Beaker,
  Eye,
  Zap,
  Thermometer,
  FlaskConical,
  AlertCircle,
  CheckCircle,
  MapPin,
  Plus,
  Minus,
} from "lucide-react";
import { useState } from "react";

// Water Quality Report Schema
const waterQualityReportSchema = z.object({
  // Chemical Parameters
  turbidity: z
    .number()
    .min(0, "Turbidity must be non-negative")
    .max(100, "Turbidity value too high"),
  phLevel: z
    .number()
    .min(0, "pH must be between 0-14")
    .max(14, "pH must be between 0-14"),
  hardness: z
    .number()
    .min(0, "Hardness must be non-negative")
    .max(1000, "Hardness value too high"),
  tds: z
    .number()
    .min(0, "TDS must be non-negative")
    .max(5000, "TDS value too high"),
  chloramines: z
    .number()
    .min(0, "Chloramines must be non-negative")
    .max(10, "Chloramines value too high"),
  suflates: z
    .number()
    .min(0, "Sulfates must be non-negative")
    .max(1000, "Sulfates value too high"),
  conductivity: z
    .number()
    .min(0, "Conductivity must be non-negative")
    .max(10000, "Conductivity value too high"),
  organicCarbon: z
    .number()
    .min(0, "Organic Carbon must be non-negative")
    .max(50, "Organic Carbon value too high"),
  trihalomethanes: z
    .number()
    .min(0, "Trihalomethanes must be non-negative")
    .max(1, "Trihalomethanes value too high"),

  // Physical/Sensory Parameters
  waterTaste: z.enum(
    [
      "NORMAL",
      "BITTER",
      "SALTY",
      "METALLIC",
      "SWEET",
      "CHLORINE_TASTE",
      "EARTHY",
      "FISHY",
      "OTHER",
    ],
    {
      required_error: "Water taste is required",
    }
  ),
  waterLooks: z.enum(
    [
      "CLEAR",
      "CLOUDY",
      "DISCOLORED_YELLOW",
      "DISCOLORED_BROWN",
      "DISCOLORED_RED",
      "GREENISH",
      "FOAMY",
      "PARTICLES_VISIBLE",
      "OTHER",
    ],
    {
      required_error: "Water appearance is required",
    }
  ),
  waterSource: z.enum(
    [
      "TAP_WATER",
      "WELL_WATER",
      "BOREHOLE",
      "SPRING_WATER",
      "RIVER_WATER",
      "LAKE_WATER",
      "RAINWATER",
      "BOTTLED_WATER",
      "TANKER_WATER",
      "OTHER",
    ],
    {
      required_error: "Water source is required",
    }
  ),

  // Location Information
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  postalCode: z.string().min(1, "Postal code is required"),

  // Device Information
  deviceId: z.number().min(1, "Device ID is required"),
});

type WaterQualityReportForm = z.infer<typeof waterQualityReportSchema>;

interface WaterQualityReportFormProps {
  onSubmitSuccess?: () => void;
}

// Parameter information for display
const parameterInfo = {
  turbidity: { unit: "NTU", ideal: "< 1", range: "0-4" },
  phLevel: { unit: "pH", ideal: "6.5-8.5", range: "0-14" },
  hardness: { unit: "mg/L", ideal: "< 300", range: "0-1000" },
  tds: { unit: "ppm", ideal: "< 500", range: "0-1500" },
  chloramines: { unit: "ppm", ideal: "< 4", range: "0-10" },
  suflates: { unit: "mg/L", ideal: "< 250", range: "0-1000" },
  conductivity: { unit: "μS/cm", ideal: "< 800", range: "0-3000" },
  organicCarbon: { unit: "ppm", ideal: "< 2", range: "0-20" },
  trihalomethanes: { unit: "ppb", ideal: "< 80", range: "0-200" },
};

const tasteOptions = [
  { value: "NORMAL", label: "Normal/No Taste", icon: "✅" },
  { value: "BITTER", label: "Bitter", icon: "😖" },
  { value: "SALTY", label: "Salty", icon: "🧂" },
  { value: "METALLIC", label: "Metallic", icon: "⚙️" },
  { value: "SWEET", label: "Sweet", icon: "🍯" },
  { value: "CHLORINE_TASTE", label: "Chlorine", icon: "🏊" },
  { value: "EARTHY", label: "Earthy/Musty", icon: "🌍" },
  { value: "FISHY", label: "Fishy", icon: "🐟" },
  { value: "OTHER", label: "Other", icon: "❓" },
];

const appearanceOptions = [
  { value: "CLEAR", label: "Clear", icon: "💧" },
  { value: "CLOUDY", label: "Cloudy/Turbid", icon: "☁️" },
  { value: "DISCOLORED_YELLOW", label: "Yellow Discolored", icon: "🟡" },
  { value: "DISCOLORED_BROWN", label: "Brown Discolored", icon: "🟤" },
  { value: "DISCOLORED_RED", label: "Red Discolored", icon: "🔴" },
  { value: "GREENISH", label: "Greenish", icon: "🟢" },
  { value: "FOAMY", label: "Foamy", icon: "🫧" },
  { value: "PARTICLES_VISIBLE", label: "Particles Visible", icon: "🔍" },
  { value: "OTHER", label: "Other", icon: "❓" },
];

const sourceOptions = [
  { value: "TAP_WATER", label: "Tap Water", icon: "🚰" },
  { value: "WELL_WATER", label: "Well Water", icon: "🏗️" },
  { value: "BOREHOLE", label: "Borehole", icon: "⚫" },
  { value: "SPRING_WATER", label: "Spring Water", icon: "⛲" },
  { value: "RIVER_WATER", label: "River Water", icon: "🏞️" },
  { value: "LAKE_WATER", label: "Lake Water", icon: "🏔️" },
  { value: "RAINWATER", label: "Rainwater", icon: "🌧️" },
  { value: "BOTTLED_WATER", label: "Bottled Water", icon: "🍼" },
  { value: "TANKER_WATER", label: "Tanker Water", icon: "🚛" },
  { value: "OTHER", label: "Other", icon: "❓" },
];

export default function WaterQualityReportForm({
  onSubmitSuccess,
}: WaterQualityReportFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);

  const form = useForm<WaterQualityReportForm>({
    resolver: zodResolver(waterQualityReportSchema),
    defaultValues: {
      turbidity: 0,
      phLevel: 7,
      hardness: 0,
      tds: 0,
      chloramines: 0,
      suflates: 0,
      conductivity: 0,
      organicCarbon: 0,
      trihalomethanes: 0,
      waterTaste: undefined,
      waterLooks: undefined,
      waterSource: undefined,
      address: "",
      city: "",
      state: "",
      postalCode: "",
      deviceId: 1,
    },
  });

  const onSubmit = async (data: WaterQualityReportForm) => {
    setIsSubmitting(true);
    try {
      console.log("Water quality report data:", data);

      // Simulate API call for quality prediction
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Mock prediction response based on parameters
      let qualityScore = 100;
      let status = "SAFE";
      const issues = [];

      // Simple quality assessment logic
      if (data.phLevel < 6.5 || data.phLevel > 8.5) {
        qualityScore -= 20;
        issues.push("pH level outside safe range");
      }
      if (data.tds > 500) {
        qualityScore -= 15;
        issues.push("High TDS levels");
      }
      if (data.turbidity > 4) {
        qualityScore -= 25;
        issues.push("High turbidity");
      }
      if (data.chloramines > 4) {
        qualityScore -= 10;
        issues.push("High chloramine levels");
      }
      if (data.waterTaste !== "NORMAL") {
        qualityScore -= 10;
        issues.push("Unusual taste detected");
      }
      if (data.waterLooks !== "CLEAR") {
        qualityScore -= 15;
        issues.push("Visual contamination detected");
      }

      if (qualityScore < 70) status = "UNSAFE";
      else if (qualityScore < 85) status = "NEEDS_ATTENTION";

      setPrediction({
        qualityScore,
        status,
        issues,
        recommendation: getRecommendation(status, issues),
      });

      // Call success callback after showing results
      if (onSubmitSuccess) {
        setTimeout(() => {
          onSubmitSuccess();
        }, 3000);
      }
    } catch (error) {
      console.error("Error submitting water quality report:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getRecommendation = (status: string, issues: string[]) => {
    if (status === "UNSAFE") {
      return "Do not consume this water. Contact local health authorities immediately.";
    } else if (status === "NEEDS_ATTENTION") {
      return "Water quality is below optimal. Consider filtration or alternative source.";
    }
    return "Water quality is within acceptable parameters for consumption.";
  };

  const getQualityColor = (value: number, parameter: string) => {
    const info = parameterInfo[parameter as keyof typeof parameterInfo];
    if (!info) return "text-gray-600";

    // Simple color coding based on common safe ranges
    switch (parameter) {
      case "phLevel":
        return value >= 6.5 && value <= 8.5 ? "text-green-600" : "text-red-600";
      case "tds":
        return value <= 500
          ? "text-green-600"
          : value <= 1000
          ? "text-yellow-600"
          : "text-red-600";
      case "turbidity":
        return value <= 1
          ? "text-green-600"
          : value <= 4
          ? "text-yellow-600"
          : "text-red-600";
      default:
        return "text-blue-600";
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader className="space-y-1">
        <div className="flex items-center space-x-2">
          <Droplets className="w-6 h-6 text-blue-600" />
          <CardTitle className="text-2xl">
            Water Quality Assessment Report
          </CardTitle>
        </div>
        <CardDescription>
          Comprehensive water testing and quality analysis for health monitoring
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Quality Prediction Results */}
            {prediction && (
              <Card
                className={`border-2 ${
                  prediction.status === "UNSAFE"
                    ? "border-red-200 bg-red-50"
                    : prediction.status === "NEEDS_ATTENTION"
                    ? "border-yellow-200 bg-yellow-50"
                    : "border-green-200 bg-green-50"
                }`}
              >
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center space-x-2 text-xl">
                    {prediction.status === "SAFE" ? (
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    ) : (
                      <AlertCircle className="w-6 h-6 text-red-600" />
                    )}
                    <span>Water Quality Assessment Results</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-gray-600">
                        Overall Quality Score
                      </p>
                      <div className="flex items-center space-x-3">
                        <div className="flex-1 bg-gray-200 rounded-full h-4">
                          <div
                            className={`h-4 rounded-full ${
                              prediction.qualityScore >= 85
                                ? "bg-green-500"
                                : prediction.qualityScore >= 70
                                ? "bg-yellow-500"
                                : "bg-red-500"
                            }`}
                            style={{ width: `${prediction.qualityScore}%` }}
                          ></div>
                        </div>
                        <span className="text-lg font-bold">
                          {prediction.qualityScore}/100
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="text-sm font-medium text-gray-600">
                        Safety Status
                      </p>
                      <Badge
                        variant={
                          prediction.status === "SAFE"
                            ? "default"
                            : "destructive"
                        }
                        className="text-sm px-4 py-2"
                      >
                        {prediction.status.replace("_", " ")}
                      </Badge>
                    </div>
                  </div>

                  {prediction.issues.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-gray-600">
                        Issues Detected
                      </p>
                      <ul className="list-disc list-inside space-y-1">
                        {prediction.issues.map(
                          (issue: string, index: number) => (
                            <li key={index} className="text-sm text-gray-700">
                              {issue}
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}

                  <div className="pt-3 border-t border-gray-200">
                    <p className="text-sm font-medium text-gray-600 mb-2">
                      Recommendation
                    </p>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {prediction.recommendation}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Chemical Parameters Section */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <Beaker className="w-5 h-5 text-purple-600" />
                <h3 className="text-lg font-semibold">Chemical Parameters</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(parameterInfo).map(([key, info]) => (
                  <FormField
                    key={key}
                    control={form.control}
                    name={key as keyof WaterQualityReportForm}
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel className="text-sm font-medium capitalize">
                          {key
                            .replace(/([A-Z])/g, " $1")
                            .replace(/^./, (str) => str.toUpperCase())}
                        </FormLabel>
                        <FormControl>
                          <div className="relative flex items-center">
                            <button
                              type="button"
                              className="absolute left-1 z-10 h-8 w-8 rounded-l-md border-r border-gray-300 bg-gray-50 hover:bg-gray-100 flex items-center justify-center"
                              onClick={() => {
                                const currentValue =
                                  (field.value as number) || 0;
                                const newValue = Math.max(
                                  0,
                                  currentValue - 0.1
                                );
                                field.onChange(Number(newValue.toFixed(2)));
                              }}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <Input
                              type="number"
                              step="0.01"
                              min="0"
                              placeholder="0"
                              value={field.value || ""}
                              onChange={(e) => {
                                const value = e.target.value;
                                if (value === "" || Number(value) >= 0) {
                                  field.onChange(
                                    value === "" ? 0 : Number(value)
                                  );
                                }
                              }}
                              className={`pl-10 pr-16 ${getQualityColor(
                                field.value as number,
                                key
                              )}`}
                            />
                            <button
                              type="button"
                              className="absolute right-12 z-10 h-8 w-8 border-l border-gray-300 bg-gray-50 hover:bg-gray-100 flex items-center justify-center"
                              onClick={() => {
                                const currentValue =
                                  (field.value as number) || 0;
                                const newValue = currentValue + 0.1;
                                field.onChange(Number(newValue.toFixed(2)));
                              }}
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-500 pointer-events-none">
                              {info.unit}
                            </span>
                          </div>
                        </FormControl>
                        <FormDescription className="text-xs">
                          Ideal: {info.ideal} {info.unit} | Range: {info.range}
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
              </div>
            </div>

            <Separator />

            {/* Physical/Sensory Parameters */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <Eye className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold">
                  Physical & Sensory Assessment
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormField
                  control={form.control}
                  name="waterTaste"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Water Taste</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select taste" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {tasteOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              <span className="flex items-center space-x-2">
                                <span>{option.icon}</span>
                                <span>{option.label}</span>
                              </span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="waterLooks"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Water Appearance</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select appearance" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {appearanceOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              <span className="flex items-center space-x-2">
                                <span>{option.icon}</span>
                                <span>{option.label}</span>
                              </span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="waterSource"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Water Source</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select source" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {sourceOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              <span className="flex items-center space-x-2">
                                <span>{option.icon}</span>
                                <span>{option.label}</span>
                              </span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator />

            {/* Location Information */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-green-600" />
                <h3 className="text-lg font-semibold">Testing Location</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Street Address</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter complete address"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Provide the complete street address where water
                          testing was conducted
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>City</FormLabel>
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
                      <FormLabel>State/Province</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter state or province"
                          {...field}
                        />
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
                      <FormLabel>Postal Code</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter postal code" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator />

            {/* Device Information */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Zap className="w-5 h-5 text-orange-600" />
                <h3 className="text-lg font-semibold">
                  Testing Device Information
                </h3>
              </div>

              <FormField
                control={form.control}
                name="deviceId"
                render={({ field }) => (
                  <FormItem className="max-w-md">
                    <FormLabel>Testing Device ID</FormLabel>
                    <FormControl>
                      <div className="relative flex items-center">
                        <button
                          type="button"
                          className="absolute left-1 z-10 h-8 w-8 rounded-l-md border-r border-gray-300 bg-gray-50 hover:bg-gray-100 flex items-center justify-center"
                          onClick={() => {
                            const currentValue = (field.value as number) || 1;
                            const newValue = Math.max(1, currentValue - 1);
                            field.onChange(newValue);
                          }}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <Input
                          type="number"
                          min="1"
                          placeholder="Enter device ID"
                          value={field.value || ""}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (value === "" || Number(value) >= 1) {
                              field.onChange(value === "" ? 1 : Number(value));
                            }
                          }}
                          className="pl-10 pr-10"
                        />
                        <button
                          type="button"
                          className="absolute right-1 z-10 h-8 w-8 rounded-r-md border-l border-gray-300 bg-gray-50 hover:bg-gray-100 flex items-center justify-center"
                          onClick={() => {
                            const currentValue = (field.value as number) || 1;
                            const newValue = currentValue + 1;
                            field.onChange(newValue);
                          }}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </FormControl>
                    <FormDescription>
                      ID of the water testing device used for measurements
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={isSubmitting}
                size="lg"
              >
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Analyzing Water Quality...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <FlaskConical className="w-5 h-5" />
                    <span>Generate Quality Report</span>
                  </div>
                )}
              </Button>

              {prediction && (
                <div className="mt-4 text-center">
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
      </CardContent>
    </Card>
  );
}
