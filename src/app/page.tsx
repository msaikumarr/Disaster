import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, ShieldCheck, Bell, User, Phone, MapPin, Users, Globe, Clock, Award } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Government Header */}
      <div className="bg-orange-600 text-white py-2 px-4">
        <div className="container mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <span>Government of India</span>
            <span>•</span>
            <span>National Disaster Management Authority</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>Last Updated: {new Date().toLocaleDateString('en-IN')}</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white shadow-lg border-b-4 border-orange-500">
        <div className="container mx-auto flex items-center justify-between p-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-800 p-3 rounded-lg">
                <ShieldCheck className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-blue-900">Suraksha</h1>
                <p className="text-sm text-gray-600">National Emergency Response Portal</p>
              </div>
            </div>
          </div>
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="#" className="text-gray-700 hover:text-blue-800 font-medium">Home</Link>
            <Link href="#" className="text-gray-700 hover:text-blue-800 font-medium">Services</Link>
            <Link href="#" className="text-gray-700 hover:text-blue-800 font-medium">Resources</Link>
            <Link href="#" className="text-gray-700 hover:text-blue-800 font-medium">Contact</Link>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Globe className="h-4 w-4" />
              <select className="bg-transparent border-none text-sm">
                <option>English</option>
                <option>हिंदी</option>
                <option>తెలుగు</option>
              </select>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-blue-50 to-white py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="inline-block bg-blue-800 p-6 rounded-2xl shadow-lg">
                <ShieldCheck className="h-16 w-16 text-white mx-auto" />
              </div>
              
              <h1 className="text-5xl font-bold text-blue-900 leading-tight">
                Suraksha Portal
              </h1>
              
              <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                Official Emergency Response and Disaster Management System by the Government of India. 
                Ensuring citizen safety through technology and coordinated response mechanisms.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button asChild size="lg" className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-4 text-lg font-semibold">
                  <Link href="/login">
                    <User className="mr-2 h-5 w-5" />
                    Citizen Login
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-blue-800 text-blue-800 hover:bg-blue-50 px-8 py-4 text-lg font-semibold">
                  <Link href="/admin/login">
                    <ShieldCheck className="mr-2 h-5 w-5" />
                    Official Access
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Comprehensive emergency response services designed to protect and serve our citizens
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <ServiceCard
                icon={<AlertTriangle className="h-12 w-12 text-red-600" />}
                title="Emergency SOS"
                description="Immediate alert system to notify emergency services with precise location and incident details for rapid response."
              />
              <ServiceCard
                icon={<ShieldCheck className="h-12 w-12 text-green-600" />}
                title="Safety Status"
                description="Real-time safety confirmation system allowing citizens to update their status during emergencies and disasters."
              />
              <ServiceCard
                icon={<Bell className="h-12 w-12 text-blue-600" />}
                title="Alert System"
                description="Government-issued emergency alerts, weather warnings, and safety advisories delivered instantly to registered users."
              />
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Impact & Reach</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              <StatCard icon={<Users className="h-8 w-8 text-blue-600" />} number="2.5M+" label="Registered Citizens" />
              <StatCard icon={<MapPin className="h-8 w-8 text-green-600" />} number="735" label="Districts Covered" />
              <StatCard icon={<Clock className="h-8 w-8 text-orange-600" />} number="24x7" label="Emergency Support" />
              <StatCard icon={<Award className="h-8 w-8 text-purple-600" />} number="99.8%" label="Response Rate" />
            </div>
          </div>
        </section>

        {/* Quick Access Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Quick Access</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <QuickAccessCard title="Register Now" description="Join the national emergency response network" link="/register" />
              <QuickAccessCard title="Emergency Helpline" description="Call 112 for immediate assistance" link="tel:112" />
              <QuickAccessCard title="Download App" description="Get mobile app for instant access" link="/download" />
              <QuickAccessCard title="Training Resources" description="Learn emergency preparedness" link="/resources" />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <ShieldCheck className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Suraksha</h3>
                  <p className="text-gray-400 text-sm">Government of India</p>
                </div>
              </div>
              <p className="text-gray-400">
                National Emergency Response Portal ensuring citizen safety through coordinated disaster management.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-gray-400">
                <div><Link href="#" className="hover:text-white">Emergency Contacts</Link></div>
                <div><Link href="#" className="hover:text-white">Disaster Guidelines</Link></div>
                <div><Link href="#" className="hover:text-white">Safety Resources</Link></div>
                <div><Link href="#" className="hover:text-white">Regional Offices</Link></div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Information</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>Emergency: 112</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>Helpline: 1070</span>
                </div>
                <div>Email: support@suraksha.gov.in</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Government of India. All rights reserved. | National Disaster Management Authority</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="text-center pb-4">
        <div className="flex items-center justify-center h-20 w-20 bg-gray-50 rounded-xl mx-auto mb-4">
          {icon}
        </div>
        <CardTitle className="text-xl font-bold text-gray-900">{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}

function StatCard({ icon, number, label }: { icon: React.ReactNode, number: string, label: string }) {
  return (
    <div className="text-center bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center justify-center h-12 w-12 bg-gray-100 rounded-lg mx-auto mb-4">
        {icon}
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-1">{number}</div>
      <div className="text-gray-600 text-sm">{label}</div>
    </div>
  );
}

function QuickAccessCard({ title, description, link }: { title: string, description: string, link: string }) {
  return (
    <Card className="bg-blue-50 border border-blue-200 hover:bg-blue-100 transition-colors duration-300 cursor-pointer">
      <CardContent className="p-6 text-center">
        <Link href={link}>
          <CardTitle className="text-lg font-semibold text-blue-900 mb-2">{title}</CardTitle>
          <p className="text-blue-700 text-sm">{description}</p>
        </Link>
      </CardContent>
    </Card>
  );
}