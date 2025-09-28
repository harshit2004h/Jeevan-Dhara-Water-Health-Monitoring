"use client";

import DashboardLayout from "@/components/DashboardLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import {
  useGetAuthUserQuery,
  useUpdateHealthOfficialByIdMutation,
} from "@/state/api";
import { useState, useEffect } from "react";
import {
  User,
  Hospital,
  MapPin,
  Phone,
  Mail,
  CreditCard,
  Users,
  Shield,
  Save,
  AlertTriangle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Loading from "@/components/Loading";
import { toast } from "sonner";

// Specialization options
const specializationOptions = [
  { value: "GENERAL_PRACTITIONER", label: "General Practitioner" },
  { value: "PEDIATRICIAN", label: "Pediatrician" },
  { value: "CARDIOLOGIST", label: "Cardiologist" },
  { value: "NEUROLOGIST", label: "Neurologist" },
  { value: "ORTHOPEDIST", label: "Orthopedist" },
  { value: "DERMATOLOGIST", label: "Dermatologist" },
  { value: "GASTROENTEROLOGIST", label: "Gastroenterologist" },
  { value: "PSYCHIATRIST", label: "Psychiatrist" },
  { value: "RADIOLOGIST", label: "Radiologist" },
  { value: "ANESTHESIOLOGIST", label: "Anesthesiologist" },
  { value: "EMERGENCY_MEDICINE", label: "Emergency Medicine" },
  { value: "INFECTIOUS_DISEASE", label: "Infectious Disease" },
  { value: "PUBLIC_HEALTH", label: "Public Health" },
  { value: "OTHER", label: "Other" },
];

interface HealthOfficialFormData {
  name: string;
  email: string;
  phone: string;
  age?: number;
  abhaId?: string;
  licenseNumber?: string;
  hospitalName?: string;
  bedsAvailable?: number;
  specialization: string[];
  doctorsAvailable?: number;
  emergencyContact?: string;
  emergencyWardsAvailable?: number;
  // Personal Address
  address?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  // Hospital Address
  hosptialAddress?: string;
  hosptialCity?: string;
  hosptialState?: string;
  hosptialPostalCode?: string;
}

function Settings() {
  const { data: authUser, isLoading: authLoading } = useGetAuthUserQuery();
  const [updateHealthOfficial, { isLoading: updateLoading }] =
    useUpdateHealthOfficialByIdMutation();

  const [formData, setFormData] = useState<HealthOfficialFormData>({
    name: "",
    email: "",
    phone: "",
    specialization: [],
  });

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Initialize form data when auth user data is loaded
  useEffect(() => {
    if (authUser?.userInfo) {
      const userInfo = authUser.userInfo;
      setFormData({
        name: userInfo.name || "",
        email: userInfo.email || "",
        phone: userInfo.phone || "",
        age: userInfo.age || undefined,
        abhaId: userInfo.abhaId || "",
        licenseNumber: userInfo.licenseNumber || "",
        hospitalName: userInfo.hospitalName || "",
        bedsAvailable: userInfo.bedsAvailable || undefined,
        specialization: userInfo.specialization || [],
        doctorsAvailable: userInfo.doctorsAvailable || undefined,
        emergencyContact: userInfo.emergencyContact || "",
        emergencyWardsAvailable: userInfo.emergencyWardsAvailable || undefined,
        // Personal Address
        address: userInfo.location?.address || "",
        city: userInfo.location?.city || "",
        state: userInfo.location?.state || "",
        postalCode: userInfo.location?.postalCode || "",
        // Hospital Address
        hosptialAddress: userInfo.hospitalLocation?.address || "",
        hosptialCity: userInfo.hospitalLocation?.city || "",
        hosptialState: userInfo.hospitalLocation?.state || "",
        hosptialPostalCode: userInfo.hospitalLocation?.postalCode || "",
      });
    }
  }, [authUser]);

  const handleInputChange = (
    field: keyof HealthOfficialFormData,
    value: any
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setHasUnsavedChanges(true);
  };

  const handleSpecializationChange = (specValue: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      specialization: checked
        ? [...prev.specialization, specValue]
        : prev.specialization.filter((s) => s !== specValue),
    }));
    setHasUnsavedChanges(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!authUser?.userInfo?.cognitoId) {
      toast.error("Unable to update: User not found");
      return;
    }

    try {
      // Filter out undefined values and prepare data for API
      const updateData: any = {
        cognitoId: authUser.userInfo.cognitoId,
      };

      // Only include fields that have values
      if (formData.name.trim()) updateData.name = formData.name.trim();
      if (formData.phone.trim()) updateData.phone = formData.phone.trim();
      if (formData.age) updateData.age = parseInt(formData.age.toString());
      if (formData.abhaId?.trim()) updateData.abhaId = formData.abhaId.trim();
      if (formData.licenseNumber?.trim())
        updateData.licenseNumber = formData.licenseNumber.trim();
      if (formData.hospitalName?.trim())
        updateData.hospitalName = formData.hospitalName.trim();
      if (formData.bedsAvailable)
        updateData.bedsAvailable = parseInt(formData.bedsAvailable.toString());
      if (formData.specialization.length > 0)
        updateData.specialization = formData.specialization;
      if (formData.doctorsAvailable)
        updateData.doctorsAvailable = parseInt(
          formData.doctorsAvailable.toString()
        );
      if (formData.emergencyContact?.trim())
        updateData.emergencyContact = formData.emergencyContact.trim();
      if (formData.emergencyWardsAvailable)
        updateData.emergencyWardsAvailable = parseInt(
          formData.emergencyWardsAvailable.toString()
        );

      // Personal Address
      if (formData.address?.trim()) updateData.address = formData.address.trim();
      if (formData.city?.trim()) updateData.city = formData.city.trim();
      if (formData.state?.trim()) updateData.state = formData.state.trim();
      if (formData.postalCode?.trim()) updateData.postalCode = formData.postalCode.trim();
      
      // Hospital Address
      if (formData.hosptialAddress?.trim()) updateData.hosptialAddress = formData.hosptialAddress.trim();
      if (formData.hosptialCity?.trim()) updateData.hosptialCity = formData.hosptialCity.trim();
      if (formData.hosptialState?.trim()) updateData.hosptialState = formData.hosptialState.trim();
      if (formData.hosptialPostalCode?.trim()) updateData.hosptialPostalCode = formData.hosptialPostalCode.trim();

      await updateHealthOfficial(updateData).unwrap();
      setHasUnsavedChanges(false);
      toast.success("Profile updated successfully!");
    } catch (error) {
      console.error("Update failed:", error);
      toast.error("Failed to update profile. Please try again.");
    }
  };

  if (authLoading) {
    return <Loading />;
  }

  if (!authUser?.userInfo) {
    return (
      <DashboardLayout userType="healthOfficial">
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500">Unable to load user information</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout userType="healthOfficial">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600 mt-1">
              Manage your professional profile and preferences
            </p>
          </div>
          {hasUnsavedChanges && (
            <div className="flex items-center space-x-2 text-amber-600">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-sm">You have unsaved changes</span>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5 text-blue-600" />
                <CardTitle>Personal Information</CardTitle>
              </div>
              <CardDescription>
                Update your basic personal and contact information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      disabled
                      className="bg-gray-50"
                      placeholder="Email cannot be changed"
                    />
                    <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <div className="relative">
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                      placeholder="+91 XXXXX XXXXX"
                      required
                    />
                    <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age || ""}
                    onChange={(e) =>
                      handleInputChange(
                        "age",
                        e.target.value ? parseInt(e.target.value) : undefined
                      )
                    }
                    placeholder="Enter your age"
                    min="18"
                    max="100"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="abhaId">ABHA ID</Label>
                <div className="relative">
                  <Input
                    id="abhaId"
                    value={formData.abhaId || ""}
                    onChange={(e) =>
                      handleInputChange("abhaId", e.target.value)
                    }
                    placeholder="14-digit ABHA ID"
                    maxLength={14}
                  />
                  <CreditCard className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Professional Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-green-600" />
                <CardTitle>Professional Information</CardTitle>
              </div>
              <CardDescription>
                Your medical credentials and professional details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="licenseNumber">Medical License Number</Label>
                  <Input
                    id="licenseNumber"
                    value={formData.licenseNumber || ""}
                    onChange={(e) =>
                      handleInputChange("licenseNumber", e.target.value)
                    }
                    placeholder="Enter your medical license number"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergencyContact">Emergency Contact</Label>
                  <Input
                    id="emergencyContact"
                    type="tel"
                    value={formData.emergencyContact || ""}
                    onChange={(e) =>
                      handleInputChange("emergencyContact", e.target.value)
                    }
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Medical Specializations</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-2">
                  {specializationOptions.map((spec) => (
                    <div
                      key={spec.value}
                      className="flex items-center space-x-2"
                    >
                      <Checkbox
                        id={spec.value}
                        checked={formData.specialization.includes(spec.value)}
                        onCheckedChange={(checked) =>
                          handleSpecializationChange(
                            spec.value,
                            checked === true
                          )
                        }
                      />
                      <Label htmlFor={spec.value} className="text-sm">
                        {spec.label}
                      </Label>
                    </div>
                  ))}
                </div>
                {formData.specialization.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.specialization.map((spec) => (
                      <Badge key={spec} variant="secondary">
                        {specializationOptions.find((opt) => opt.value === spec)
                          ?.label || spec}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Hospital Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Hospital className="w-5 h-5 text-purple-600" />
                <CardTitle>Hospital Information</CardTitle>
              </div>
              <CardDescription>
                Information about your affiliated hospital or clinic
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="hospitalName">Hospital/Clinic Name</Label>
                <Input
                  id="hospitalName"
                  value={formData.hospitalName || ""}
                  onChange={(e) =>
                    handleInputChange("hospitalName", e.target.value)
                  }
                  placeholder="Enter hospital or clinic name"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="bedsAvailable">Available Beds</Label>
                  <Input
                    id="bedsAvailable"
                    type="number"
                    value={formData.bedsAvailable || ""}
                    onChange={(e) =>
                      handleInputChange(
                        "bedsAvailable",
                        e.target.value ? parseInt(e.target.value) : undefined
                      )
                    }
                    placeholder="Number of beds"
                    min="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="doctorsAvailable">Available Doctors</Label>
                  <Input
                    id="doctorsAvailable"
                    type="number"
                    value={formData.doctorsAvailable || ""}
                    onChange={(e) =>
                      handleInputChange(
                        "doctorsAvailable",
                        e.target.value ? parseInt(e.target.value) : undefined
                      )
                    }
                    placeholder="Number of doctors"
                    min="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergencyWards">Emergency Wards</Label>
                  <Input
                    id="emergencyWards"
                    type="number"
                    value={formData.emergencyWardsAvailable || ""}
                    onChange={(e) =>
                      handleInputChange(
                        "emergencyWardsAvailable",
                        e.target.value ? parseInt(e.target.value) : undefined
                      )
                    }
                    placeholder="Emergency wards"
                    min="0"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Personal Address Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-red-600" />
                <CardTitle>Personal Address</CardTitle>
              </div>
              <CardDescription>
                Your current residential address
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="address">Street Address</Label>
                <Input
                  id="address"
                  value={formData.address || ""}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  placeholder="Enter your street address"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={formData.city || ""}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    placeholder="Enter city"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    value={formData.state || ""}
                    onChange={(e) => handleInputChange("state", e.target.value)}
                    placeholder="Enter state"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="postalCode">Postal Code</Label>
                  <Input
                    id="postalCode"
                    value={formData.postalCode || ""}
                    onChange={(e) => handleInputChange("postalCode", e.target.value)}
                    placeholder="Enter postal code"
                  />
                </div>
              </div>
              
              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-xs text-blue-600">
                  <strong>Note:</strong> Changing your address may update your cluster assignment automatically.
                  Current Cluster ID: {authUser.userInfo.clusterId || "Not assigned"}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Hospital Address Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Hospital className="w-5 h-5 text-green-600" />
                <CardTitle>Hospital Address</CardTitle>
              </div>
              <CardDescription>
                Address of your affiliated hospital or clinic
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="hosptialAddress">Hospital Street Address</Label>
                <Input
                  id="hosptialAddress"
                  value={formData.hosptialAddress || ""}
                  onChange={(e) => handleInputChange("hosptialAddress", e.target.value)}
                  placeholder="Enter hospital street address"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="hosptialCity">Hospital City</Label>
                  <Input
                    id="hosptialCity"
                    value={formData.hosptialCity || ""}
                    onChange={(e) => handleInputChange("hosptialCity", e.target.value)}
                    placeholder="Enter hospital city"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hosptialState">Hospital State</Label>
                  <Input
                    id="hosptialState"
                    value={formData.hosptialState || ""}
                    onChange={(e) => handleInputChange("hosptialState", e.target.value)}
                    placeholder="Enter hospital state"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hosptialPostalCode">Hospital Postal Code</Label>
                  <Input
                    id="hosptialPostalCode"
                    value={formData.hosptialPostalCode || ""}
                    onChange={(e) => handleInputChange("hosptialPostalCode", e.target.value)}
                    placeholder="Enter hospital postal code"
                  />
                </div>
              </div>

              {(authUser.userInfo.hospitalLocation) && (
                <div className="bg-gray-50 p-3 rounded-lg">
                  <Label className="text-sm font-medium text-gray-700">
                    Current Hospital Address
                  </Label>
                  <p className="text-sm text-gray-600 mt-1">
                    {authUser.userInfo.hospitalLocation.address}<br/>
                    {authUser.userInfo.hospitalLocation.city}, {authUser.userInfo.hospitalLocation.state}<br/>
                    {authUser.userInfo.hospitalLocation.postalCode}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Separator />

          {/* Save Button */}
          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => window.location.reload()}
              disabled={!hasUnsavedChanges}
            >
              Cancel Changes
            </Button>
            <Button
              type="submit"
              disabled={updateLoading || !hasUnsavedChanges}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {updateLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Updating...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}

export default Settings;
