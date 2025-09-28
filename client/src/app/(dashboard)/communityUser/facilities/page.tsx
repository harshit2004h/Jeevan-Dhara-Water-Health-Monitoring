"use client";

import React, { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Map from '@/components/Map';
import { NAVBAR_HEIGHT } from "@/lib/constants";
import FiltersBar from "@/components/FiltersBar";
import { MapPin, Navigation, Phone, Clock, Star, Search, Heart, Building, Stethoscope, Users, Bed, UserCheck, ShieldAlert, MapPinned } from 'lucide-react';
import { useGetAuthUserQuery, useGetHealthOfficialsByClusterIdQuery } from '@/state/api';
import Loading from '@/components/Loading';



export default function NearbyFacilitiesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  // Get user data to find their cluster
  const { data: authUser, isLoading: isAuthLoading } = useGetAuthUserQuery();
  const clusterId = authUser?.userInfo?.clusterId;

  // Get hospitals in the user's cluster
  const { data: hospitals = [], isLoading: isHospitalsLoading, error } = useGetHealthOfficialsByClusterIdQuery(clusterId!, {
    skip: !clusterId,
  });

  // Filter hospitals based on search query
  const filteredHospitals = useMemo(() => {
    if (!searchQuery.trim()) return hospitals;
    
    const query = searchQuery.toLowerCase();
    return hospitals.filter(hospital => 
      hospital.hospitalName?.toLowerCase().includes(query) ||
      hospital.location?.address?.toLowerCase().includes(query) ||
      hospital.location?.city?.toLowerCase().includes(query) ||
      hospital.specialization?.some((spec: string) => spec.toLowerCase().includes(query)) ||
      hospital.name.toLowerCase().includes(query)
    );
  }, [hospitals, searchQuery]);

  const isLoading = isAuthLoading || isHospitalsLoading;

  // Helper function to get specialization display text
  const getSpecializationText = (specializations: string[]) => {
    return specializations.map(spec => 
      spec.split('_').map(word => word.charAt(0) + word.slice(1).toLowerCase()).join(' ')
    ).join(', ');
  };

  // Helper function to calculate distance (placeholder - would need actual geolocation)
  const calculateDistance = (hospital: any) => {
    // This is a placeholder - in a real app you'd calculate actual distance
    return `${(Math.random() * 5 + 0.5).toFixed(1)} km`;
  };

  if (isLoading) {
    return (
      <DashboardLayout userType="communityUser">
        <Loading />
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout userType="communityUser">
        <div className="space-y-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <Building className="mx-auto h-12 w-12 text-red-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Failed to load hospitals</h3>
                <p className="text-gray-600">There was an error loading hospital data. Please try again later.</p>
                <Button 
                  className="mt-4" 
                  onClick={() => window.location.reload()}
                >
                  Retry
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout userType="communityUser">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Nearby Hospitals</h1>
            <p className="text-gray-600 mt-1">Find hospitals and medical facilities in your cluster</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="bg-blue-50 text-blue-700">
              <MapPin className="w-4 h-4 mr-1" />
              {authUser?.userInfo?.location?.city}, {authUser?.userInfo?.location?.state}
            </Badge>
            <Button variant="outline">
              <Navigation className="w-4 h-4 mr-2" />
              Update Location
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{filteredHospitals.length}</div>
                <div className="text-sm text-gray-500">Total Hospitals</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {filteredHospitals.filter(h => (h.emergencyWardsAvailable || 0) > 0).length}
                </div>
                <div className="text-sm text-gray-500">Emergency Services</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {filteredHospitals.reduce((acc, h) => acc + (h.bedsAvailable || 0), 0)}
                </div>
                <div className="text-sm text-gray-500">Available Beds</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {filteredHospitals.reduce((acc, h) => acc + (h.doctorsAvailable || 0), 0)}
                </div>
                <div className="text-sm text-gray-500">Available Doctors</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Map */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              Hospital Locations
            </CardTitle>
            <CardDescription>
              Interactive map showing nearby hospitals and medical facilities
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="h-136 w-full relative">
              <div
                className="w-full mx-auto px-5 flex flex-col"
                style={{
                  height: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
                }}
              >
                <FiltersBar />
                <div className="flex justify-between flex-1 overflow-hidden gap-3 mb-5">
                  <Map />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filter */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input 
                  placeholder="Search for hospitals, specializations, or locations..." 
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex items-center space-x-2">
              </div>
            </div>
            {searchQuery && (
              <div className="mt-4 text-sm text-gray-600">
                Found {filteredHospitals.length} result{filteredHospitals.length !== 1 ? 's' : ''} for &quot;{searchQuery}&quot;
                {filteredHospitals.length !== hospitals.length && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="ml-2 text-blue-600 hover:text-blue-800 underline"
                  >
                    Clear search
                  </button>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Hospitals List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Building className="h-5 w-5 text-red-600" />
              Hospitals in Your Cluster ({filteredHospitals.length})
            </CardTitle>
            <CardDescription>
              Complete list of hospitals and medical facilities available in your area
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">

            {filteredHospitals.length === 0 ? (
              <div className="text-center py-8">
                <Building className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {searchQuery ? 'No hospitals found' : 'No hospitals available'}
                </h3>
                <p className="text-gray-600">
                  {searchQuery 
                    ? 'Try adjusting your search terms.' 
                    : 'There are no hospitals registered in your cluster yet.'}
                </p>
              </div>
            ) : (
              filteredHospitals.map((hospital) => (
                <Card key={hospital.id} className="hover:shadow-lg transition-shadow border-red-100">
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                            <Building className="w-6 h-6 text-red-600" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                              {hospital.hospitalName || hospital.name + ' Clinic'}
                            </h3>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge variant="outline" className="text-xs bg-red-50 text-red-700">
                                Medical Facility
                              </Badge>
                              {(hospital.emergencyWardsAvailable || 0) > 0 && (
                                <Badge variant="outline" className="text-xs bg-green-50 text-green-700">
                                  Emergency Services
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3 mb-4">
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <MapPin className="w-4 h-4" />
                            <span>
                              {hospital.hospitalLocation?.address || hospital.location?.address},
                              {' '}{hospital.hospitalLocation?.city || hospital.location?.city},
                              {' '}{hospital.hospitalLocation?.state || hospital.location?.state}
                            </span>
                            <Badge variant="outline" className="text-xs ml-auto">
                              {calculateDistance(hospital)}
                            </Badge>
                          </div>
                          
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Phone className="w-4 h-4" />
                            <span>{hospital.phone}</span>
                            {hospital.emergencyContact && (
                              <>
                                <span className="text-gray-400">•</span>
                                <span className="text-red-600 font-medium">Emergency: {hospital.emergencyContact}</span>
                              </>
                            )}
                          </div>
                          
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Stethoscope className="w-4 h-4" />
                            <span>{hospital.name} (Head Doctor)</span>
                          </div>

                          {/* Hospital Stats */}
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                            {hospital.bedsAvailable && (
                              <div className="text-center p-2 bg-blue-50 rounded-lg">
                                <Bed className="w-4 h-4 mx-auto text-blue-600 mb-1" />
                                <div className="text-sm font-semibold text-blue-900">{hospital.bedsAvailable}</div>
                                <div className="text-xs text-blue-700">Beds</div>
                              </div>
                            )}
                            {hospital.doctorsAvailable && (
                              <div className="text-center p-2 bg-green-50 rounded-lg">
                                <UserCheck className="w-4 h-4 mx-auto text-green-600 mb-1" />
                                <div className="text-sm font-semibold text-green-900">{hospital.doctorsAvailable}</div>
                                <div className="text-xs text-green-700">Doctors</div>
                              </div>
                            )}
                            {hospital.emergencyWardsAvailable && (
                              <div className="text-center p-2 bg-red-50 rounded-lg">
                                <ShieldAlert className="w-4 h-4 mx-auto text-red-600 mb-1" />
                                <div className="text-sm font-semibold text-red-900">{hospital.emergencyWardsAvailable}</div>
                                <div className="text-xs text-red-700">Emergency</div>
                              </div>
                            )}
                            {hospital.abhaId && (
                              <div className="text-center p-2 bg-purple-50 rounded-lg">
                                <MapPinned className="w-4 h-4 mx-auto text-purple-600 mb-1" />
                                <div className="text-xs text-purple-700 font-medium">ABHA</div>
                                <div className="text-xs text-purple-700">Verified</div>
                              </div>
                            )}
                          </div>
                        </div>

                        {hospital.specialization && hospital.specialization.length > 0 && (
                          <div className="mb-4">
                            <h4 className="text-sm font-semibold text-gray-700 mb-2">Specializations:</h4>
                            <div className="flex flex-wrap gap-2">
                              {hospital.specialization.map((spec: string, index: number) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {getSpecializationText([spec])}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="ml-6 flex flex-col space-y-2">
                        <Button className="bg-red-600 hover:bg-red-700">
                          <Stethoscope className="w-4 h-4 mr-2" />
                          Book Appointment
                        </Button>
                        <Button variant="outline">
                          <Phone className="w-4 h-4 mr-2" />
                          Call Hospital
                        </Button>
                        {hospital.emergencyContact && (
                          <Button variant="destructive" size="sm">
                            <ShieldAlert className="w-4 h-4 mr-2" />
                            Emergency
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <Navigation className="w-4 h-4 mr-2" />
                          Directions
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </CardContent>
        </Card>

        {/* Emergency Services Card */}
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-900">Emergency Services</CardTitle>
            <CardDescription className="text-red-700">
              Important contact numbers for immediate medical assistance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-red-300">
                <CardContent className="pt-6 text-center">
                  <ShieldAlert className="w-8 h-8 text-red-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-red-900">Medical Emergency</h3>
                  <p className="text-3xl font-bold text-red-700 my-2">108</p>
                  <Button variant="destructive" className="w-full">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-orange-300">
                <CardContent className="pt-6 text-center">
                  <Heart className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-orange-900">Poison Control</h3>
                  <p className="text-3xl font-bold text-orange-700 my-2">1066</p>
                  <Button className="w-full bg-orange-600 hover:bg-orange-700">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-blue-300">
                <CardContent className="pt-6 text-center">
                  <Stethoscope className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-blue-900">Ambulance Service</h3>
                  <p className="text-3xl font-bold text-blue-700 my-2">102</p>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}