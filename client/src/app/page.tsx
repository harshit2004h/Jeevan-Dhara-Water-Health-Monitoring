"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NAVBAR_HEIGHT } from "@/lib/constants";
import { useGetAuthUserQuery } from "@/state/api";
import { signOut } from "aws-amplify/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Droplets,
  Activity,
  Shield,
  Users,
  BarChart3,
  Heart,
  AlertTriangle,
  MapPin,
  CheckCircle,
  Globe,
} from "lucide-react";
import Image from "next/image";

interface HeaderProps {
  authUser: any;
  router: any;
  handleSignOut: () => void;
}

const Header = ({ authUser, router, handleSignOut }: HeaderProps) => (
  <div
    className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm"
    style={{ height: `${NAVBAR_HEIGHT}px` }}
  >
    <div className="flex justify-between items-center w-full py-3 px-8">
      <div className="items-center flex gap-4 md:gap-6">
        <Link
          href="/"
          className="cursor-pointer hover:opacity-80 transition-opacity"
          scroll={false}
        >
          <div className="flex items-center gap-3">
            <Image src="/Logo.jpg" alt="Jeevan Dhara" width={40} height={50} className="rounded-lg" />
            <Image
              src="/LogoOnlyText.jpg"
              alt="Jeevan Dhara"
              width={170}
              height={150}
            />
          </div>
        </Link>
        {/* Government Badge */}
        <div className="hidden md:flex items-center gap-2 bg-blue-50 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold border border-blue-200">
          <Shield className="w-3 h-3" />
          SIH 2025 • Govt. of India
        </div>
      </div>

      <div className="flex items-center gap-5">
        {authUser ? (
          <>
            <div
              className="cursor-pointer hover:text-primary-600 font-semibold text-sm"
              onClick={() => {
                router.push(`/${authUser.userRole}/home`, { scroll: false });
              }}
            >
              Dashboard
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-2 focus:outline-none">
                <Avatar>
                  <AvatarImage src="https://avatar.iran.liara.run/public" />
                  <AvatarFallback className="bg-primary-600 text-white">
                    {authUser?.name?.[0]?.toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <p className="text-gray-700 hidden md:block font-medium">
                  {authUser.userFullName}
                </p>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white">
                <DropdownMenuItem
                  className="cursor-pointer hover:bg-primary-50"
                  onClick={() =>
                    router.push(`/${authUser.userRole}/home`, {
                      scroll: false,
                    })
                  }
                >
                  Go to Dashboard
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="cursor-pointer hover:bg-primary-50"
                  onClick={() =>
                    router.push(`/${authUser.userRole}/settings`, {
                      scroll: false,
                    })
                  }
                >
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer hover:bg-red-50 text-red-600"
                  onClick={handleSignOut}
                >
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        ) : (
          <>
            <Link href="/signin">
              <Button
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold"
              >
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                <Heart className="w-4 h-4 mr-2" />
                Join Mission
              </Button>
            </Link>
          </>
        )}
      </div>
    </div>
  </div>
);

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700">
    {/* Wave Pattern Background */}
    <div className="absolute inset-0 opacity-10">
      <svg className="w-full h-full" viewBox="0 0 1440 320" fill="none">
        <path d="M0,64L48,80C96,96,192,128,288,128C384,128,480,96,576,90.7C672,85,768,107,864,122.7C960,139,1056,149,1152,144C1248,139,1344,117,1392,106.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" fill="currentColor"/>
      </svg>
    </div>
    
    <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full text-sm font-semibold mb-8 border border-white/30">
          <Shield className="w-4 h-4" />
          Smart India Hackathon 2025 • Government of India Initiative
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          Fighting Water-Borne Diseases in
          <span className="text-teal-300 block mt-2">North-East India</span>
        </h1>
        <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-4xl mx-auto leading-relaxed">
          An AI-powered early detection and prevention system targeting CHOLERA, TYPHOID, and diarrheal diseases 
          in Assam, Manipur, Meghalaya, and neighboring states through community health monitoring.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
        <Link href="/signup">
          <Button
            size="lg"
            className="bg-teal-500 hover:bg-teal-600 text-white px-10 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Activity className="w-5 h-5 mr-2" />
            Start Health Monitoring
          </Button>
        </Link>
        <Button
          size="lg"
          variant="outline"
          className="border-2 border-white text-gray-700 hover:bg-white/10 px-10 py-4 text-lg font-semibold rounded-lg backdrop-blur-sm transition-all duration-300"
        >
          <Heart className="w-5 h-5 mr-2" />
          View Impact Dashboard
        </Button>
      </div>

      {/* Impact Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {[
          { number: "8", label: "North-Eastern States Covered", suffix: "States" },
          { number: "2.5M+", label: "Population Under Monitoring" },
          { number: "85%", label: "Early Detection Accuracy" },
          { number: "1000+", label: "Health Workers Connected" },
        ].map((stat, index) => (
          <div key={index} className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <div className="text-2xl md:text-3xl font-bold text-teal-300 mb-1">
              {stat.number}
            </div>
            <div className="text-xs md:text-sm text-blue-200 leading-tight">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ProblemSection = () => (
  <section className="py-20 bg-gray-50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Critical Health Challenges in North-East India
        </h2>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Water-borne diseases pose a significant threat to public health in the North-Eastern states, 
          requiring immediate attention and innovative solutions.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {[
          {
            icon: <Droplets className="w-12 h-12" />,
            title: "CHOLERA Outbreaks",
            description: "Severe DEHYDRATION and death within hours if untreated. Endemic in flood-prone areas of Assam and Manipur.",
            stats: "15,000+ cases annually",
            severity: "Critical",
            color: "bg-red-100 border-red-200 text-red-800",
            iconBg: "bg-red-500"
          },
          {
            icon: <Activity className="w-12 h-12" />,
            title: "TYPHOID Fever",
            description: "High fever, headache, and abdominal pain. Common in areas with poor sanitation infrastructure.",
            stats: "25,000+ cases annually",
            severity: "High",
            color: "bg-orange-100 border-orange-200 text-orange-800",
            iconBg: "bg-orange-500"
          },
          {
            icon: <AlertTriangle className="w-12 h-12" />,
            title: "Diarrheal Diseases",
            description: "Leading cause of child mortality. Affects 40% of children under 5 in rural areas.",
            stats: "60,000+ cases annually",
            severity: "High",
            color: "bg-yellow-100 border-yellow-200 text-yellow-800",
            iconBg: "bg-yellow-500"
          },
        ].map((problem, index) => (
          <Card key={index} className={`border-2 ${problem.color.split(' ')[1]} hover:shadow-lg transition-all duration-300`}>
            <CardHeader>
              <div className={`w-16 h-16 rounded-full ${problem.iconBg} flex items-center justify-center text-white mb-4 mx-auto`}>
                {problem.icon}
              </div>
              <CardTitle className="text-xl font-bold text-center text-gray-900">
                {problem.title}
              </CardTitle>
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold mx-auto ${problem.color}`}>
                {problem.severity} Risk
              </div>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-700 mb-4 leading-relaxed">
                {problem.description}
              </p>
              <div className="bg-white rounded-lg p-3 border">
                <div className="text-2xl font-bold text-gray-900">{problem.stats}</div>
                <div className="text-sm text-gray-600">Reported cases per year</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const SolutionSection = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Our AI-Powered Solution Pipeline
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          A comprehensive 4-step approach combining technology, community engagement, 
          and healthcare expertise to combat water-borne diseases.
        </p>
      </div>

      {/* Solution Flow */}
      <div className="relative">
        {/* Connection Line */}
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-teal-500 to-green-500 transform -translate-y-1/2 z-0"></div>
        
        <div className="grid lg:grid-cols-4 gap-8 relative z-10">
          {[
            {
              step: "01",
              title: "Early Detection",
              description: "AI-powered symptom analysis and water quality monitoring through IoT sensors and community reporting.",
              icon: <Activity className="w-8 h-8" />,
              color: "bg-blue-600",
              features: ["Symptom pattern recognition", "Water quality sensors", "Mobile health reports"]
            },
            {
              step: "02", 
              title: "Community Awareness",
              description: "Real-time alerts and educational content delivered to communities in local languages.",
              icon: <Users className="w-8 h-8" />,
              color: "bg-teal-600",
              features: ["Multi-language alerts", "Health education", "Community dashboards"]
            },
            {
              step: "03",
              title: "Prevention Measures", 
              description: "Targeted interventions and resource allocation based on risk assessment and predictive modeling.",
              icon: <Shield className="w-8 h-8" />,
              color: "bg-green-600",
              features: ["Risk-based resource allocation", "Preventive care protocols", "Water treatment guidance"]
            },
            {
              step: "04",
              title: "Treatment Coordination",
              description: "Connect patients with healthcare providers and track treatment outcomes for continuous improvement.",
              icon: <Heart className="w-8 h-8" />,
              color: "bg-emerald-600", 
              features: ["Healthcare provider network", "Treatment tracking", "Outcome analysis"]
            },
          ].map((solution, index) => (
            <div key={index} className="text-center">
              <div className={`w-20 h-20 ${solution.color} rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-lg`}>
                {solution.icon}
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="text-3xl font-bold text-gray-400 mb-2">{solution.step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{solution.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{solution.description}</p>
                <ul className="space-y-2">
                  {solution.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const RolesSection = () => (
  <section className="py-20 bg-gray-50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Join Based on Your Role
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Whether you&apos;re a community member, volunteer, health official, or
          administrator, we have tools designed for your specific needs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            role: "Community User",
            icon: <Users className="w-8 h-8" />,
            color: "bg-blue-500",
            description:
              "Report water quality issues and access health information in your area",
            features: [
              "Submit water quality reports",
              "Receive local alerts",
              "Track personal health",
              "Access community data",
            ],
          },
          {
            role: "Volunteer",
            icon: <Heart className="w-8 h-8" />,
            color: "bg-green-500",
            description:
              "Collect data, assist communities, and help with monitoring efforts",
            features: [
              "Field data collection",
              "Community outreach",
              "Equipment monitoring",
              "Educational support",
            ],
          },
          {
            role: "Health Official",
            icon: <Shield className="w-8 h-8" />,
            color: "bg-purple-500",
            description:
              "Analyze health data, manage alerts, and coordinate response efforts",
            features: [
              "Health data analysis",
              "Alert management",
              "Response coordination",
              "Policy recommendations",
            ],
          },
          {
            role: "Admin",
            icon: <Globe className="w-8 h-8" />,
            color: "bg-red-500",
            description:
              "Oversee the entire platform, manage users, and configure system settings",
            features: [
              "User management",
              "System configuration",
              "Data oversight",
              "Platform administration",
            ],
          },
        ].map((roleInfo, index) => (
          <Card
            key={index}
            className="water-card hover:scale-105 transition-transform text-center"
          >
            <CardHeader>
              <div
                className={`w-16 h-16 rounded-full ${roleInfo.color} flex items-center justify-center text-white mx-auto mb-4`}
              >
                {roleInfo.icon}
              </div>
              <CardTitle className="text-xl font-semibold">
                {roleInfo.role}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <CardDescription className="text-gray-600">
                {roleInfo.description}
              </CardDescription>
              <ul className="space-y-2 text-sm">
                {roleInfo.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center gap-2 text-gray-600"
                  >
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/signup">
                <Button className="w-full mt-4 bg-primary-600 hover:bg-primary-700">
                  Get Started
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const ImpactSection = () => (
  <section className="py-20 bg-gradient-to-br from-blue-50 to-teal-50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Projected Impact & Results
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Our solution aims to significantly reduce water-borne disease incidents across 
          North-Eastern India through early detection and prevention.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Impact Metrics */}
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-6">
            {[
              { 
                value: "60%", 
                label: "Reduction in Disease Cases",
                description: "Expected decrease in water-borne disease incidents within 2 years",
                color: "text-blue-600"
              },
              { 
                value: "48hrs", 
                label: "Faster Response Time", 
                description: "Early detection enabling rapid healthcare intervention",
                color: "text-teal-600"
              },
              { 
                value: "85%", 
                label: "Community Coverage",
                description: "Population reached through our monitoring network",
                color: "text-green-600"
              },
              { 
                value: "₹50L", 
                label: "Healthcare Savings",
                description: "Estimated annual cost reduction through prevention",
                color: "text-emerald-600"
              },
            ].map((metric, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className={`text-4xl font-bold ${metric.color} mb-2`}>{metric.value}</div>
                <div className="text-lg font-semibold text-gray-900 mb-2">{metric.label}</div>
                <div className="text-sm text-gray-600 leading-relaxed">{metric.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart Placeholder */}
        <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Disease Reduction Timeline</h3>
          
          {/* Mock Chart */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">2024 (Baseline)</span>
              <div className="flex-1 mx-4 bg-gray-200 rounded-full h-3">
                <div className="bg-red-500 h-3 rounded-full" style={{width: '100%'}}></div>
              </div>
              <span className="text-sm font-semibold text-red-600">100%</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">2025 (Year 1)</span>
              <div className="flex-1 mx-4 bg-gray-200 rounded-full h-3">
                <div className="bg-orange-500 h-3 rounded-full" style={{width: '70%'}}></div>
              </div>
              <span className="text-sm font-semibold text-orange-600">70%</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">2026 (Year 2)</span>
              <div className="flex-1 mx-4 bg-gray-200 rounded-full h-3">
                <div className="bg-green-500 h-3 rounded-full" style={{width: '40%'}}></div>
              </div>
              <span className="text-sm font-semibold text-green-600">40%</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">2027 (Year 3)</span>
              <div className="flex-1 mx-4 bg-gray-200 rounded-full h-3">
                <div className="bg-blue-500 h-3 rounded-full" style={{width: '25%'}}></div>
              </div>
              <span className="text-sm font-semibold text-blue-600">25%</span>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              * Projected reduction in water-borne disease cases relative to 2024 baseline
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const TeamSection = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Smart India Hackathon 2025
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Developed as part of the Government of India's Smart India Hackathon initiative, 
          addressing critical healthcare challenges in North-Eastern states.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            title: "Problem Statement",
            description: "SIH-2025-HC-001: Early detection and prevention of water-borne diseases in North-Eastern India",
            icon: <AlertTriangle className="w-8 h-8" />,
            color: "bg-red-50 border-red-200 text-red-800"
          },
          {
            title: "Government Partnership",
            description: "Collaboration with Ministry of Health, AIIMS, and North-Eastern state health departments",
            icon: <Shield className="w-8 h-8" />,
            color: "bg-blue-50 border-blue-200 text-blue-800"
          },
          {
            title: "Technology Stack",
            description: "AI/ML, IoT sensors, React/Next.js, AWS cloud infrastructure, mobile-first design",
            icon: <BarChart3 className="w-8 h-8" />,
            color: "bg-green-50 border-green-200 text-green-800"
          },
          {
            title: "Target Beneficiaries",
            description: "2.5M+ population across Assam, Manipur, Meghalaya, Mizoram, Nagaland, Tripura, Arunachal Pradesh",
            icon: <Users className="w-8 h-8" />,
            color: "bg-purple-50 border-purple-200 text-purple-800"
          },
          {
            title: "Healthcare Integration",
            description: "Integration with existing healthcare systems, PHCs, and ASHA worker networks",
            icon: <Heart className="w-8 h-8" />,
            color: "bg-pink-50 border-pink-200 text-pink-800"
          },
          {
            title: "Sustainability Model",
            description: "Self-sustaining through government adoption and community health worker training programs",
            icon: <Globe className="w-8 h-8" />,
            color: "bg-teal-50 border-teal-200 text-teal-800"
          },
        ].map((item, index) => (
          <Card key={index} className={`border-2 ${item.color.split(' ')[1]} hover:shadow-lg transition-all duration-300`}>
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-700 mb-4">
                {item.icon}
              </div>
              <CardTitle className="text-xl font-semibold text-gray-900">
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                {item.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const CTASection = () => (
  <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 relative">
    {/* Background Pattern */}
    <div className="absolute inset-0 opacity-10">
      <svg className="w-full h-full" viewBox="0 0 1440 320" fill="none">
        <path d="M0,256L48,240C96,224,192,192,288,186.7C384,181,480,203,576,208C672,213,768,203,864,186.7C960,171,1056,149,1152,154.7C1248,160,1344,192,1392,208L1440,224L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z" fill="currentColor"/>
      </svg>
    </div>
    
    <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Join the Fight Against Water-Borne Diseases
      </h2>
      <p className="text-xl mb-8 text-blue-100 leading-relaxed">
        Be part of India's most impactful healthcare innovation. Help us protect communities 
        across North-Eastern India through technology-driven health monitoring.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/signup">
          <Button
            size="lg"
            className="bg-teal-500 hover:bg-teal-600 text-white px-10 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Heart className="w-5 h-5 mr-2" />
            Start Monitoring Now
          </Button>
        </Link>
        <Button
          size="lg"
          variant="outline"
          className="border-2 border-white text-white hover:bg-white/10 px-10 py-4 text-lg font-semibold rounded-lg backdrop-blur-sm transition-all duration-300"
        >
          <Users className="w-5 h-5 mr-2" />
          Contact Our Team
        </Button>
      </div>
      
      <div className="mt-12 pt-8 border-t border-white/20">
        <div className="flex flex-wrap justify-center items-center gap-8 text-blue-200">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            <span className="text-sm">Government of India</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            <span className="text-sm">Smart India Hackathon 2025</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5" />
            <span className="text-sm">Ministry of Health & Family Welfare</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default function Home() {
  const { data: authUser } = useGetAuthUserQuery();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    window.location.href = "/";
  };

  return (
    <>
      <Header
        authUser={authUser}
        router={router}
        handleSignOut={handleSignOut}
      />
      <main style={{ paddingTop: `${NAVBAR_HEIGHT}px` }}>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <ImpactSection />
        <RolesSection />
        <TeamSection />
        <CTASection />
      </main>
    </>
  );
}
