import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb } from "@/components/breadcrumb"
import {
  MapPin,
  Users,
  Calendar,
  Globe,
  Heart,
  Share2,
  Star,
  Briefcase,
  Award,
  Coffee,
  Wifi,
  Car,
  GraduationCap,
} from "lucide-react"

// Mock company data - in real app this would come from API based on [id]
const company = {
  id: 1,
  name: "TechCorp Solutions",
  logo: "/abstract-tech-logo.png",
  coverImage: "/modern-office-collaboration.png",
  industry: "Technology",
  location: "San Francisco, CA",
  size: "201-500 employees",
  founded: 2015,
  website: "https://techcorp.com",
  description:
    "TechCorp Solutions is a leading provider of innovative software solutions for enterprise clients worldwide. We specialize in cloud computing, artificial intelligence, and digital transformation services that help businesses scale and succeed in the digital age.",
  mission:
    "To empower businesses with cutting-edge technology solutions that drive growth, efficiency, and innovation in an increasingly digital world.",
  culture:
    "We foster a collaborative, inclusive environment where creativity thrives. Our team values continuous learning, work-life balance, and making a meaningful impact through technology.",
  specialties: ["Software Development", "Cloud Computing", "AI/ML", "Digital Transformation"],
  benefits: [
    { icon: Coffee, title: "Free meals & snacks", description: "Catered lunch and fully stocked kitchen" },
    { icon: GraduationCap, title: "Learning & development", description: "$3,000 annual learning budget" },
    { icon: Car, title: "Commuter benefits", description: "Transit passes and parking allowance" },
    { icon: Wifi, title: "Remote work", description: "Flexible hybrid work arrangements" },
  ],
  stats: {
    rating: 4.8,
    reviews: 127,
    openJobs: 12,
    employees: 350,
  },
  offices: [
    { city: "San Francisco", address: "123 Tech Street, San Francisco, CA 94105", employees: 200 },
    { city: "Austin", address: "456 Innovation Blvd, Austin, TX 78701", employees: 100 },
    { city: "Remote", address: "Work from anywhere", employees: 50 },
  ],
}

// Mock recent jobs from this company
const recentJobs = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$120,000 - $150,000",
    postedDate: "2 days ago",
    applicants: 45,
  },
  {
    id: 2,
    title: "Product Manager",
    department: "Product",
    location: "Remote",
    type: "Full-time",
    salary: "$130,000 - $160,000",
    postedDate: "1 week ago",
    applicants: 32,
  },
  {
    id: 3,
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$110,000 - $140,000",
    postedDate: "1 week ago",
    applicants: 28,
  },
]

export default function CompanyProfilePage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Companies", href: "/companies" },
            { label: company.name, href: `/companies/${params.id}` },
          ]}
        />

        {/* Company Header */}
        <Card className="mb-8 overflow-hidden">
          {/* Cover Image */}
          <div className="relative h-48 w-full">
            <Image src={company.coverImage || "/placeholder.svg"} alt="Company cover" fill className="object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-20" />
          </div>

          <CardContent className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-start space-x-6">
                <div className="relative -mt-16 h-24 w-24 rounded-lg overflow-hidden bg-white p-2 shadow-lg">
                  <Image src={company.logo || "/placeholder.svg"} alt={company.name} fill className="object-cover" />
                </div>
                <div className="mt-2">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{company.name}</h1>
                  <div className="flex items-center space-x-4 text-gray-600 mb-3">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{company.location}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      <span>{company.size}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>Founded {company.founded}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span className="font-medium">{company.stats.rating}</span>
                      <span className="text-gray-600 ml-1">({company.stats.reviews} reviews)</span>
                    </div>
                    <Badge variant="secondary">{company.industry}</Badge>
                  </div>
                </div>
              </div>
              <div className="flex space-x-3">
                <Button variant="outline">
                  <Heart className="h-4 w-4 mr-2" />
                  Follow
                </Button>
                <Button variant="outline">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button asChild>
                  <Link href={`/companies/${params.id}/jobs`}>
                    <Briefcase className="h-4 w-4 mr-2" />
                    View Jobs ({company.stats.openJobs})
                  </Link>
                </Button>
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed">{company.description}</p>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <Card>
              <CardHeader>
                <CardTitle>About {company.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Our Mission</h3>
                  <p className="text-gray-700">{company.mission}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Company Culture</h3>
                  <p className="text-gray-700">{company.culture}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Specialties</h3>
                  <div className="flex flex-wrap gap-2">
                    {company.specialties.map((specialty) => (
                      <Badge key={specialty} variant="outline">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Benefits & Perks */}
            <Card>
              <CardHeader>
                <CardTitle>Benefits & Perks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {company.benefits.map((benefit) => (
                    <div key={benefit.title} className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <benefit.icon className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-1">{benefit.title}</h4>
                        <p className="text-sm text-gray-600">{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Jobs */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Recent Job Openings</CardTitle>
                  <Button variant="outline" asChild>
                    <Link href={`/companies/${params.id}/jobs`}>View All Jobs</Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentJobs.map((job) => (
                    <div key={job.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">{job.title}</h4>
                          <div className="flex items-center text-sm text-gray-600 space-x-4 mb-2">
                            <span>{job.department}</span>
                            <span>•</span>
                            <span>{job.location}</span>
                            <span>•</span>
                            <span>{job.type}</span>
                          </div>
                          <p className="text-sm font-medium text-gray-900 mb-2">{job.salary}</p>
                          <div className="flex items-center text-xs text-gray-500">
                            <span>Posted {job.postedDate}</span>
                            <span className="mx-2">•</span>
                            <span>{job.applicants} applicants</span>
                          </div>
                        </div>
                        <div className="flex space-x-2 ml-4">
                          <Button size="sm" variant="outline" asChild>
                            <Link href={`/jobs/${job.id}`}>View</Link>
                          </Button>
                          <Button size="sm" asChild>
                            <Link href={`/jobs/${job.id}/apply`}>Apply</Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Company Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Company Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Company Rating</span>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 mr-1" />
                    <span className="font-medium">{company.stats.rating}/5</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Employee Reviews</span>
                  <span className="font-medium">{company.stats.reviews}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Open Positions</span>
                  <span className="font-medium">{company.stats.openJobs}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Employees</span>
                  <span className="font-medium">{company.stats.employees}</span>
                </div>
              </CardContent>
            </Card>

            {/* Office Locations */}
            <Card>
              <CardHeader>
                <CardTitle>Office Locations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {company.offices.map((office) => (
                  <div key={office.city} className="border-b last:border-b-0 pb-4 last:pb-0">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{office.city}</h4>
                      <Badge variant="secondary" className="text-xs">
                        {office.employees} employees
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">{office.address}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href={company.website} target="_blank" rel="noopener noreferrer">
                    <Globe className="h-4 w-4 mr-2" />
                    Company Website
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href={`/companies/${params.id}/jobs`}>
                    <Briefcase className="h-4 w-4 mr-2" />
                    All Job Openings
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Award className="h-4 w-4 mr-2" />
                  Company Reviews
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
