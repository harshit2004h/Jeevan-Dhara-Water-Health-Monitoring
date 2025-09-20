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

interface HeaderProps {
  authUser: any;
  router: any;
  handleSignOut: () => void;
}

const Header = ({ authUser, router, handleSignOut }: HeaderProps) => (
  <div
    className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b"
    style={{ height: `${NAVBAR_HEIGHT}px` }}
  >
    <div className="flex justify-between items-center w-full py-3 px-8">
      <div className="items-center flex gap-4 md:gap-6">
        <Link
          href="/"
          className="cursor-pointer hover:opacity-80"
          scroll={false}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg water-gradient flex items-center justify-center">
              <Droplets className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-primary-700">
              Jeevan Dhara
            </div>
          </div>
        </Link>
      </div>

      <div className="flex items-center gap-5">
        {authUser ? (
          <>
            <div
              className="cursor-pointer hover:text-primary-600 font-semibold text-sm"
              onClick={() => {
                const roleRoute =
                  authUser.role === "COMMUNITY_USER"
                    ? "communityUser"
                    : authUser.role === "HEALTH_OFFICIAL"
                    ? "healthOfficial"
                    : authUser.role === "VOLUNTEER"
                    ? "volunteer"
                    : authUser.role === "ADMIN"
                    ? "admin"
                    : "";
                router.push(`/${roleRoute}`, { scroll: false });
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
                className="border-primary-600 text-primary-600 hover:bg-primary-50"
              >
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-primary-600 hover:bg-primary-700 text-white">
                Sign Up
              </Button>
            </Link>
          </>
        )}
      </div>
    </div>
  </div>
);

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center hero-pattern">
    <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-secondary-50/50"></div>
    <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Droplets className="w-4 h-4" />
          Water Health Monitoring Platform
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
          Protecting Community Health Through
          <span className="text-primary-600"> Water Quality</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto">
          Advanced monitoring, real-time alerts, and community-driven health
          protection. Join thousands safeguarding water quality across India.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
        <Link href="/signup">
          <Button
            size="lg"
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 text-lg"
          >
            Start Monitoring
          </Button>
        </Link>
        <Button
          size="lg"
          variant="outline"
          className="border-primary-600 text-primary-600 hover:bg-primary-50 px-8 py-4 text-lg"
        >
          Learn More
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
        {[
          { number: "50K+", label: "Water Sources Monitored" },
          { number: "1M+", label: "Health Reports Generated" },
          { number: "500+", label: "Communities Protected" },
          { number: "99.9%", label: "Alert Accuracy" },
        ].map((stat, index) => (
          <div key={index} className="text-center">
            <div className="text-3xl font-bold text-primary-700">
              {stat.number}
            </div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FeaturesSection = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Comprehensive Water Health Monitoring
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Our platform combines advanced technology with community engagement to
          ensure safe water for everyone.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            icon: <Activity className="w-8 h-8" />,
            title: "Real-time Monitoring",
            description:
              "Continuous water quality tracking with instant data updates and trend analysis.",
          },
          {
            icon: <AlertTriangle className="w-8 h-8" />,
            title: "Smart Alerts",
            description:
              "Immediate notifications about water quality issues and health risks in your area.",
          },
          {
            icon: <Heart className="w-8 h-8" />,
            title: "Health Reports",
            description:
              "Track water-related health symptoms and predict potential disease outbreaks.",
          },
          {
            icon: <MapPin className="w-8 h-8" />,
            title: "Location-based Insights",
            description:
              "Geographic clustering and location-specific water quality data and recommendations.",
          },
          {
            icon: <BarChart3 className="w-8 h-8" />,
            title: "Advanced Analytics",
            description:
              "AI-powered predictions and comprehensive reporting for health officials.",
          },
          {
            icon: <Users className="w-8 h-8" />,
            title: "Community Network",
            description:
              "Connect volunteers, residents, and health officials for collective action.",
          },
        ].map((feature, index) => (
          <Card
            key={index}
            className="water-card hover:scale-105 transition-transform"
          >
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600 mb-4">
                {feature.icon}
              </div>
              <CardTitle className="text-xl font-semibold">
                {feature.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600">
                {feature.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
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

const CTASection = () => (
  <section className="py-20 water-gradient">
    <div className="max-w-4xl mx-auto px-6 text-center text-white">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Ready to Protect Your Community?
      </h2>
      <p className="text-xl mb-8 opacity-90">
        Join the movement to ensure safe, clean water for everyone. Start
        monitoring, reporting, and protecting your community today.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/signup">
          <Button
            size="lg"
            className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 text-lg"
          >
            Sign Up Now
          </Button>
        </Link>
        <Button
          size="lg"
          variant="outline"
          className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg"
        >
          Contact Us
        </Button>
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
        <FeaturesSection />
        <RolesSection />
        <CTASection />
      </main>
    </>
  );
}
