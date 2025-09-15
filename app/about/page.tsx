import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb } from "@/components/breadcrumb"
import { Users, Building2, Target, Heart, Award, Globe, TrendingUp, Shield, Zap, CheckCircle } from "lucide-react"

const stats = [
  { label: "Active Job Seekers", value: "50K+", icon: Users },
  { label: "Partner Companies", value: "2,500+", icon: Building2 },
  { label: "Jobs Posted Monthly", value: "10K+", icon: TrendingUp },
  { label: "Successful Placements", value: "25K+", icon: Award },
]

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "We're committed to connecting talented individuals with meaningful career opportunities.",
  },
  {
    icon: Shield,
    title: "Trust & Transparency",
    description: "We maintain the highest standards of integrity in all our interactions and processes.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "We continuously evolve our platform to provide the best experience for job seekers and employers.",
  },
  {
    icon: Heart,
    title: "People-First",
    description: "Every decision we make is centered around improving lives and building better careers.",
  },
]

const team = [
  {
    name: "Sarah Johnson",
    role: "CEO & Founder",
    image: "/professional-woman-ceo.png",
    bio: "Former VP of Talent at Fortune 500 companies with 15+ years in HR and recruitment.",
  },
  {
    name: "Michael Chen",
    role: "CTO",
    image: "/professional-cto.png",
    bio: "Ex-Google engineer with expertise in building scalable platforms and AI-driven matching systems.",
  },
  {
    name: "Emily Rodriguez",
    role: "Head of Product",
    image: "/professional-woman-product-manager.png",
    bio: "Product leader with 10+ years designing user-centric experiences at top tech companies.",
  },
  {
    name: "David Kim",
    role: "VP of Sales",
    image: "/professional-sales-executive.png",
    bio: "Sales veteran who has helped hundreds of companies build their dream teams.",
  },
]

const features = [
  "AI-powered job matching",
  "Real-time application tracking",
  "Comprehensive company profiles",
  "Salary insights and benchmarking",
  "Career development resources",
  "Direct messaging with recruiters",
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "About", href: "/about" },
          ]}
        />

        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Connecting Talent with Opportunity</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            We're on a mission to transform how people find jobs and how companies discover talent. Our platform brings
            together cutting-edge technology with human insight to create meaningful connections.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg">Join Our Community</Button>
            <Button variant="outline" size="lg">
              Partner With Us
            </Button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center p-6">
              <CardContent className="p-0">
                <stat.icon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Founded in 2020, JobBoard started with a simple observation: the job search process was broken for both
                candidates and employers. Traditional job boards were cluttered, impersonal, and inefficient.
              </p>
              <p>
                We set out to build something different - a platform that uses intelligent matching, provides
                transparent insights, and puts human connections at the center of the hiring process.
              </p>
              <p>
                Today, we're proud to serve thousands of companies and job seekers, facilitating meaningful career moves
                and helping businesses build exceptional teams.
              </p>
            </div>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden">
            <Image src="/modern-office-collaboration.png" alt="Our team at work" fill className="object-cover" />
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These core principles guide everything we do and shape how we build our platform and serve our community.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <Card key={value.title} className="text-center p-6">
                <CardContent className="p-0">
                  <value.icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're a diverse group of professionals passionate about transforming the future of work.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <Card key={member.name} className="text-center overflow-hidden">
                <div className="relative h-64 w-full">
                  <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <Badge variant="secondary" className="mb-3">
                    {member.role}
                  </Badge>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-lg shadow-sm border p-8 mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose JobBoard?</h2>
              <div className="space-y-3">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Button size="lg">Get Started Today</Button>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image src="/job-search-dashboard.png" alt="JobBoard platform features" fill className="object-cover" />
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-blue-600 text-white rounded-lg p-12">
          <Globe className="h-16 w-16 mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Career?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of professionals who have found their dream jobs through our platform.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" variant="secondary">
              Browse Jobs
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600"
            >
              Post a Job
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
