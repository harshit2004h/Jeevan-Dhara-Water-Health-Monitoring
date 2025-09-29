"use client";

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, AlertTriangle, Droplets, Shield, BookOpen, Phone, FileText, ExternalLink, CheckCircle } from 'lucide-react';

const healthResources = [
  {
    id: 1,
    category: 'Water Safety',
    title: 'Safe Water Practices',
    description: 'Learn how to ensure your drinking water is safe and free from contamination',
    content: [
      'Boil water for at least 3 minutes if unsure about quality',
      'Store boiled water in clean, covered containers',
      'Use water purification tablets when boiling is not possible',
      'Avoid ice made from questionable water sources',
      'Clean water storage containers regularly'
    ],
    importance: 'high',
    readTime: '5 min'
  },
  {
    id: 2,
    category: 'Disease Prevention',
    title: 'Waterborne Disease Prevention',
    description: 'Understand and prevent common waterborne diseases in your community',
    content: [
      'Wash hands frequently with soap and clean water',
      'Avoid eating raw or undercooked food',
      'Consume only properly cooked and hot food',
      'Avoid street vendor food during outbreaks',
      'Maintain good personal hygiene practices'
    ],
    importance: 'critical',
    readTime: '7 min'
  },
  {
    id: 3,
    category: 'Home Water Testing',
    title: 'DIY Water Quality Tests',
    description: 'Simple methods to check water quality at home',
    content: [
      'Visual inspection for color and clarity',
      'Smell test for unusual odors',
      'Taste test (only if water appears safe)',
      'Use home test kits for pH and chlorine',
      'Check for visible particles or sediment'
    ],
    importance: 'medium',
    readTime: '10 min'
  },
  {
    id: 4,
    category: 'Emergency Response',
    title: 'Water Emergency Preparedness',
    description: 'How to handle water-related emergencies in your community',
    content: [
      'Store emergency water supply (1 gallon per person per day)',
      'Know location of alternative water sources',
      'Keep water purification supplies handy',
      'Have emergency contact numbers ready',
      'Know signs of water contamination'
    ],
    importance: 'high',
    readTime: '8 min'
  }
];

const healthTips = [
  {
    icon: Droplets,
    title: 'Daily Water Intake',
    tip: 'Drink at least 8-10 glasses of safe water daily to maintain good health'
  },
  {
    icon: Shield,
    title: 'Water Storage',
    tip: 'Store water in clean, covered containers and consume within 24 hours'
  },
  {
    icon: AlertTriangle,
    title: 'Warning Signs',
    tip: 'Watch for symptoms like diarrhea, VOMITING, fever - could indicate water contamination'
  },
  {
    icon: Heart,
    title: 'Family Health',
    tip: 'Ensure children and elderly family members have access to the safest water available'
  }
];

const emergencyContacts = [
  {
    service: 'Medical Emergency',
    number: '108',
    description: 'Immediate medical assistance for waterborne illness'
  },
  {
    service: 'Poison Control',
    number: '1066',
    description: 'Help for suspected water poisoning cases'
  },
  {
    service: 'Water Quality Helpline',
    number: '1916',
    description: 'Report water quality issues and contamination'
  },
  {
    service: 'Health Department',
    number: '104',
    description: 'Public health information and assistance'
  }
];

const commonDiseases = [
  {
    name: 'Diarrhea',
    symptoms: ['Loose stools', 'Stomach cramps', 'DEHYDRATION'],
    prevention: ['Drink safe water', 'Practice good hygiene', 'Eat cooked food'],
    severity: 'medium'
  },
  {
    name: 'CHOLERA',
    symptoms: ['Severe diarrhea', 'VOMITING', 'Rapid DEHYDRATION'],
    prevention: ['Boil drinking water', 'Avoid raw food', 'Wash hands frequently'],
    severity: 'high'
  },
  {
    name: 'TYPHOID',
    symptoms: ['High fever', 'Headache', 'Weakness', 'Stomach pain'],
    prevention: ['Drink purified water', 'Avoid ice', 'Eat hot, cooked food'],
    severity: 'high'
  },
  {
    name: 'Hepatitis A',
    symptoms: ['FATIGUE', 'NAUSEA', 'JAUNDICE', 'Stomach pain'],
    prevention: ['Safe water consumption', 'Good sanitation', 'Proper food handling'],
    severity: 'medium'
  }
];

export default function HealthResourcesPage() {
  return (
    <DashboardLayout userType="communityUser">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Health Resources</h1>
            <p className="text-gray-600 mt-1">Essential health information and resources for water safety</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="bg-green-50 text-green-700">
              <Heart className="w-4 h-4 mr-1" />
              Health & Safety
            </Badge>
          </div>
        </div>

        {/* Quick Health Tips */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {healthTips.map((tip, index) => (
            <Card key={index} className="border-green-200 bg-green-50">
              <CardContent className="pt-6">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <tip.icon className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-green-900">{tip.title}</h3>
                    <p className="text-sm text-green-700 mt-1">{tip.tip}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="resources" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="resources">Health Guides</TabsTrigger>
            <TabsTrigger value="diseases">Disease Info</TabsTrigger>
            <TabsTrigger value="emergency">Emergency</TabsTrigger>
            <TabsTrigger value="contacts">Contacts</TabsTrigger>
          </TabsList>

          <TabsContent value="resources" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {healthResources.map((resource) => (
                <Card key={resource.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <Badge 
                          variant={resource.importance === 'critical' ? 'destructive' : 
                                 resource.importance === 'high' ? 'secondary' : 'outline'}
                          className={
                            resource.importance === 'critical' ? 'bg-red-100 text-red-800' :
                            resource.importance === 'high' ? 'bg-orange-100 text-orange-800' :
                            'bg-blue-100 text-blue-800'
                          }
                        >
                          {resource.category}
                        </Badge>
                        <CardTitle className="mt-2">{resource.title}</CardTitle>
                        <CardDescription>{resource.description}</CardDescription>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        <BookOpen className="w-3 h-3 mr-1" />
                        {resource.readTime}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {resource.content.map((item, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Button variant="outline" className="w-full mt-4">
                      <FileText className="w-4 h-4 mr-2" />
                      Read Full Guide
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="diseases" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Common Waterborne Diseases</CardTitle>
                <CardDescription>Learn about symptoms, prevention, and when to seek medical help</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {commonDiseases.map((disease, index) => (
                    <Card key={index} className={`${
                      disease.severity === 'high' ? 'border-red-200 bg-red-50' : 'border-yellow-200 bg-yellow-50'
                    }`}>
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-center">
                          <CardTitle className="text-lg">{disease.name}</CardTitle>
                          <Badge 
                            variant={disease.severity === 'high' ? 'destructive' : 'secondary'}
                            className={
                              disease.severity === 'high' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                            }
                          >
                            {disease.severity} risk
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <h4 className="font-semibold text-sm mb-2">Symptoms:</h4>
                          <ul className="text-sm space-y-1">
                            {disease.symptoms.map((symptom, idx) => (
                              <li key={idx} className="flex items-center space-x-2">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                                <span>{symptom}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm mb-2">Prevention:</h4>
                          <ul className="text-sm space-y-1">
                            {disease.prevention.map((prev, idx) => (
                              <li key={idx} className="flex items-center space-x-2">
                                <CheckCircle className="w-3 h-3 text-green-600" />
                                <span>{prev}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="emergency" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-red-200 bg-red-50">
                <CardHeader>
                  <CardTitle className="text-red-900 flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    Emergency Symptoms
                  </CardTitle>
                  <CardDescription className="text-red-700">
                    Seek immediate medical attention if experiencing:
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-3">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <span className="text-sm">Severe DEHYDRATION (dizziness, dry mouth, little/no urination)</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <span className="text-sm">Blood in vomit or stool</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <span className="text-sm">High fever (above 102°F/39°C)</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <span className="text-sm">Signs of severe abdominal pain</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <span className="text-sm">Confusion or altered mental state</span>
                    </li>
                  </ul>
                  <Button variant="destructive" className="w-full mt-4">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Emergency Services (108)
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-blue-200 bg-blue-50">
                <CardHeader>
                  <CardTitle className="text-blue-900 flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    First Aid for Water Illness
                  </CardTitle>
                  <CardDescription className="text-blue-700">
                    Basic care while seeking medical help:
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-3">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                      <span className="text-sm">Stay hydrated with small, frequent sips of clean water</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                      <span className="text-sm">Use oral rehydration salts (ORS) if available</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                      <span className="text-sm">Rest and avoid solid foods initially</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                      <span className="text-sm">Monitor temperature and symptoms</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                      <span className="text-sm">Do not take anti-diarrheal medication without medical advice</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="contacts" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Emergency Contact Directory</CardTitle>
                <CardDescription>Important phone numbers for water and health emergencies</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {emergencyContacts.map((contact, index) => (
                    <Card key={index} className="border-orange-200 bg-orange-50">
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <h3 className="font-semibold text-orange-900">{contact.service}</h3>
                          <div className="text-3xl font-bold text-orange-700 my-2">{contact.number}</div>
                          <p className="text-sm text-orange-600">{contact.description}</p>
                          <Button variant="outline" className="mt-3 w-full">
                            <Phone className="w-4 h-4 mr-2" />
                            Call Now
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Additional Resources</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    National Health Portal - Water Safety Guidelines
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    WHO Water Quality Guidelines
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Central Pollution Control Board
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Ministry of Health & Family Welfare
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}