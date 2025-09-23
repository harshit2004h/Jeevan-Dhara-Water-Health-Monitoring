"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MapPin, Navigation, Phone, Clock, Star, Filter, Search, Heart, Droplets, Building, Stethoscope } from 'lucide-react';

const nearbyFacilities = [
  {
    id: 1,
    name: 'Primary Health Center - Sector 14',
    type: 'health',
    category: 'Primary Health Center',
    address: 'Plot No. 45, Sector 14, Gurgaon, Haryana 122001',
    distance: '0.8 km',
    phone: '+91-124-2345678',
    rating: 4.2,
    hours: '24/7 Emergency Services',
    services: ['Emergency Care', 'Water Quality Testing', 'General Medicine', 'Vaccination'],
    waterRelated: true,
    coordinates: '28.4595, 77.0266'
  },
  {
    id: 2,
    name: 'Municipal Water Treatment Plant',
    type: 'water',
    category: 'Water Treatment',
    address: 'Industrial Area, Phase II, Gurgaon, Haryana',
    distance: '2.3 km',
    phone: '+91-124-2987654',
    rating: 3.8,
    hours: 'Mon-Fri: 9 AM - 5 PM',
    services: ['Water Quality Testing', 'Complaint Registration', 'Supply Information'],
    waterRelated: true,
    coordinates: '28.4501, 77.0421'
  },
  {
    id: 3,
    name: 'Community Health Center - DLF',
    type: 'health',
    category: 'Community Health Center',
    address: 'DLF Phase 1, Gurgaon, Haryana 122002',
    distance: '1.5 km',
    phone: '+91-124-4567890',
    rating: 4.5,
    hours: 'Mon-Sat: 8 AM - 8 PM',
    services: ['General Health', 'Maternal Care', 'Child Health', 'Disease Prevention'],
    waterRelated: true,
    coordinates: '28.4743, 77.1021'
  },
  {
    id: 4,
    name: 'District Hospital Gurgaon',
    type: 'health',
    category: 'District Hospital',
    address: 'Civil Lines, Gurgaon, Haryana 122001',
    distance: '3.2 km',
    phone: '+91-124-2334455',
    rating: 4.0,
    hours: '24/7 All Services',
    services: ['Emergency Care', 'Specialist Consultation', 'Laboratory Services', 'Surgery'],
    waterRelated: true,
    coordinates: '28.4589, 77.0250'
  },
  {
    id: 5,
    name: 'Water Quality Lab - Environmental Office',
    type: 'water',
    category: 'Testing Laboratory',
    address: 'Mini Secretariat, Sector 17, Gurgaon, Haryana',
    distance: '1.9 km',
    phone: '+91-124-2876543',
    rating: 4.1,
    hours: 'Mon-Fri: 10 AM - 6 PM',
    services: ['Comprehensive Water Testing', 'Contamination Analysis', 'Certificate Issuance'],
    waterRelated: true,
    coordinates: '28.4520, 77.0310'
  },
  {
    id: 6,
    name: 'Pharmacy Plus - Medical Store',
    type: 'pharmacy',
    category: 'Pharmacy',
    address: 'Sector 15 Market, Gurgaon, Haryana',
    distance: '0.5 km',
    phone: '+91-124-3456789',
    rating: 4.3,
    hours: 'Daily: 7 AM - 11 PM',
    services: ['Prescription Medicines', 'OTC Drugs', 'Health Supplements', 'First Aid'],
    waterRelated: false,
    coordinates: '28.4610, 77.0280'
  },
  {
    id: 7,
    name: 'Jal Board Office - Gurgaon',
    type: 'water',
    category: 'Water Board',
    address: 'Sector 5, Gurgaon, Haryana 122001',
    distance: '4.1 km',
    phone: '+91-124-2112233',
    rating: 3.5,
    hours: 'Mon-Fri: 9 AM - 5 PM',
    services: ['Water Connection', 'Bill Payment', 'Complaint Registration', 'Quality Reports'],
    waterRelated: true,
    coordinates: '28.4400, 77.0150'
  },
  {
    id: 8,
    name: 'Apollo Clinic - Sector 14',
    type: 'health',
    category: 'Private Clinic',
    address: 'Galleria Market, Sector 14, Gurgaon, Haryana',
    distance: '1.1 km',
    phone: '+91-124-4998877',
    rating: 4.6,
    hours: 'Daily: 9 AM - 9 PM',
    services: ['General Medicine', 'Diagnostic Tests', 'Consultation', 'Health Checkups'],
    waterRelated: false,
    coordinates: '28.4580, 77.0290'
  }
];

const facilityTypes = [
  { value: 'all', label: 'All Facilities', count: nearbyFacilities.length },
  { value: 'health', label: 'Health Centers', count: nearbyFacilities.filter(f => f.type === 'health').length },
  { value: 'water', label: 'Water Facilities', count: nearbyFacilities.filter(f => f.type === 'water').length },
  { value: 'pharmacy', label: 'Pharmacies', count: nearbyFacilities.filter(f => f.type === 'pharmacy').length }
];

export default function NearbyFacilitiesPage() {
  return (
    <DashboardLayout userType="communityUser">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Nearby Facilities</h1>
            <p className="text-gray-600 mt-1">Find health centers, water facilities, and emergency services near you</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="bg-blue-50 text-blue-700">
              <MapPin className="w-4 h-4 mr-1" />
              Sector 15, Gurgaon
            </Badge>
            <Button variant="outline">
              <Navigation className="w-4 h-4 mr-2" />
              Update Location
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {facilityTypes.map((type) => (
            <Card key={type.value}>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{type.count}</div>
                  <div className="text-sm text-gray-500">{type.label}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search and Filter */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input placeholder="Search for facilities, services, or locations..." className="pl-10" />
              </div>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline">
                <MapPin className="w-4 h-4 mr-2" />
                View on Map
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Facilities List */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All Facilities</TabsTrigger>
            <TabsTrigger value="health">Health Centers</TabsTrigger>
            <TabsTrigger value="water">Water Facilities</TabsTrigger>
            <TabsTrigger value="emergency">Emergency</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4 mt-6">
            {nearbyFacilities.map((facility) => (
              <Card key={facility.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          facility.type === 'health' ? 'bg-red-100' :
                          facility.type === 'water' ? 'bg-blue-100' :
                          'bg-green-100'
                        }`}>
                          {facility.type === 'health' ? (
                            <Heart className={`w-5 h-5 ${
                              facility.type === 'health' ? 'text-red-600' :
                              facility.type === 'water' ? 'text-blue-600' :
                              'text-green-600'
                            }`} />
                          ) : facility.type === 'water' ? (
                            <Droplets className="w-5 h-5 text-blue-600" />
                          ) : (
                            <Building className="w-5 h-5 text-green-600" />
                          )}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{facility.name}</h3>
                          <Badge variant="outline" className="text-xs">
                            {facility.category}
                          </Badge>
                        </div>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span>{facility.address}</span>
                          <Badge variant="outline" className="text-xs ml-auto">
                            {facility.distance}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Phone className="w-4 h-4" />
                          <span>{facility.phone}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span>{facility.hours}</span>
                        </div>

                        <div className="flex items-center space-x-2 text-sm">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span className="font-medium">{facility.rating}</span>
                          <span className="text-gray-500">rating</span>
                          {facility.waterRelated && (
                            <Badge variant="outline" className="bg-blue-50 text-blue-700 text-xs ml-2">
                              Water Services
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-gray-700 mb-2">Available Services:</h4>
                        <div className="flex flex-wrap gap-2">
                          {facility.services.map((service, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {service}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="ml-6 flex flex-col space-y-2">
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <Navigation className="w-4 h-4 mr-2" />
                        Get Directions
                      </Button>
                      <Button variant="outline">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Now
                      </Button>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="health" className="space-y-4 mt-6">
            {nearbyFacilities.filter(f => f.type === 'health').map((facility) => (
              <Card key={facility.id} className="hover:shadow-lg transition-shadow border-red-200">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                          <Heart className="w-5 h-5 text-red-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{facility.name}</h3>
                          <Badge variant="outline" className="text-xs bg-red-50 text-red-700">
                            {facility.category}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span>{facility.address}</span>
                          <Badge variant="outline" className="text-xs ml-auto">
                            {facility.distance}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Phone className="w-4 h-4" />
                          <span>{facility.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span>{facility.hours}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {facility.services.map((service, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="ml-6 flex flex-col space-y-2">
                      <Button className="bg-red-600 hover:bg-red-700">
                        <Stethoscope className="w-4 h-4 mr-2" />
                        Book Appointment
                      </Button>
                      <Button variant="outline">
                        <Phone className="w-4 h-4 mr-2" />
                        Emergency Call
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="water" className="space-y-4 mt-6">
            {nearbyFacilities.filter(f => f.type === 'water').map((facility) => (
              <Card key={facility.id} className="hover:shadow-lg transition-shadow border-blue-200">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Droplets className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{facility.name}</h3>
                          <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700">
                            {facility.category}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span>{facility.address}</span>
                          <Badge variant="outline" className="text-xs ml-auto">
                            {facility.distance}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Phone className="w-4 h-4" />
                          <span>{facility.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span>{facility.hours}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {facility.services.map((service, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="ml-6 flex flex-col space-y-2">
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <Droplets className="w-4 h-4 mr-2" />
                        Water Testing
                      </Button>
                      <Button variant="outline">
                        <Phone className="w-4 h-4 mr-2" />
                        Contact Office
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="emergency" className="space-y-4 mt-6">
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="text-red-900">Emergency Services</CardTitle>
                <CardDescription className="text-red-700">
                  Important contact numbers for immediate assistance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Card className="border-red-300">
                    <CardContent className="pt-6 text-center">
                      <Heart className="w-8 h-8 text-red-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-red-900">Medical Emergency</h3>
                      <p className="text-3xl font-bold text-red-700 my-2">108</p>
                      <Button variant="destructive" className="w-full">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Now
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-blue-300">
                    <CardContent className="pt-6 text-center">
                      <Droplets className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-blue-900">Water Emergency</h3>
                      <p className="text-3xl font-bold text-blue-700 my-2">1916</p>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Now
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-orange-300">
                    <CardContent className="pt-6 text-center">
                      <Building className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-orange-900">Poison Control</h3>
                      <p className="text-3xl font-bold text-orange-700 my-2">1066</p>
                      <Button className="w-full bg-orange-600 hover:bg-orange-700">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Now
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {nearbyFacilities.filter(f => f.type === 'health' && f.hours.includes('24/7')).map((facility) => (
                <Card key={facility.id} className="border-green-200 bg-green-50">
                  <CardContent className="pt-6">
                    <h3 className="font-semibold text-green-900 mb-2">{facility.name}</h3>
                    <p className="text-sm text-green-700 mb-2">{facility.address}</p>
                    <p className="text-sm text-green-600 mb-3">Distance: {facility.distance}</p>
                    <Button className="w-full bg-green-600 hover:bg-green-700">
                      <Navigation className="w-4 h-4 mr-2" />
                      Emergency Directions
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}