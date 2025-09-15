import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb } from "@/components/breadcrumb"
import { MapPin, Clock, DollarSign, Building, Users, Share2, Bookmark } from "lucide-react"

// Mock job data (in a real app, this would come from a database)
const jobs = [
  {
    id: "1",
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$120,000 - $160,000",
    description:
      "We are looking for a Senior Frontend Developer to join our growing team. You will be responsible for building user-facing features using React and TypeScript. This role offers the opportunity to work on cutting-edge projects and collaborate with a talented team of engineers and designers.",
    fullDescription: `
      <h3>About the Role</h3>
      <p>As a Senior Frontend Developer at TechCorp Inc., you'll be at the forefront of creating exceptional user experiences. You'll work closely with our product and design teams to bring innovative ideas to life, while mentoring junior developers and contributing to our technical architecture decisions.</p>
      
      <h3>Key Responsibilities</h3>
      <ul>
        <li>Develop and maintain high-quality React applications using TypeScript</li>
        <li>Collaborate with designers to implement pixel-perfect UI components</li>
        <li>Optimize applications for maximum speed and scalability</li>
        <li>Mentor junior developers and conduct code reviews</li>
        <li>Participate in technical architecture discussions</li>
        <li>Stay up-to-date with the latest frontend technologies and best practices</li>
      </ul>
      
      <h3>What We Offer</h3>
      <ul>
        <li>Competitive salary and equity package</li>
        <li>Comprehensive health, dental, and vision insurance</li>
        <li>Flexible work arrangements and remote work options</li>
        <li>Professional development budget</li>
        <li>Modern office space in downtown San Francisco</li>
        <li>Catered meals and snacks</li>
      </ul>
    `,
    requirements: [
      "5+ years React experience",
      "TypeScript proficiency",
      "Experience with Next.js",
      "Strong CSS and HTML skills",
      "Experience with state management (Redux, Zustand)",
      "Knowledge of testing frameworks (Jest, React Testing Library)",
      "Familiarity with CI/CD pipelines",
      "Excellent communication skills",
    ],
    niceToHave: [
      "Experience with GraphQL",
      "Knowledge of Node.js",
      "Familiarity with Docker",
      "Experience with design systems",
      "Previous startup experience",
    ],
    postedDate: "2 days ago",
    logo: "/abstract-tech-logo.png",
    companySize: "50-100 employees",
    industry: "Technology",
    founded: "2018",
    companyDescription:
      "TechCorp Inc. is a fast-growing technology company focused on building innovative solutions for modern businesses. We're passionate about creating products that make a real difference in people's lives.",
  },
  {
    id: "2",
    title: "Product Manager",
    company: "StartupXYZ",
    location: "New York, NY",
    type: "Full-time",
    salary: "$100,000 - $140,000",
    description:
      "Join our product team to drive the vision and strategy for our core platform. Work closely with engineering and design teams.",
    fullDescription: `
      <h3>About the Role</h3>
      <p>We're looking for a Product Manager to join our growing team and help shape the future of our platform. You'll work closely with engineering, design, and business stakeholders to define and execute our product roadmap.</p>
      
      <h3>Key Responsibilities</h3>
      <ul>
        <li>Define product strategy and roadmap</li>
        <li>Gather and prioritize product requirements</li>
        <li>Work closely with engineering teams to deliver features</li>
        <li>Analyze user feedback and data to inform decisions</li>
        <li>Collaborate with design team on user experience</li>
      </ul>
    `,
    requirements: ["3+ years product management", "Agile methodology", "Data-driven decision making"],
    niceToHave: ["Technical background", "B2B SaaS experience"],
    postedDate: "1 week ago",
    logo: "/abstract-startup-logo.png",
    companySize: "10-50 employees",
    industry: "SaaS",
    founded: "2020",
    companyDescription:
      "StartupXYZ is revolutionizing how businesses manage their operations with our innovative SaaS platform.",
  },
  // Add other jobs with similar structure...
]

interface JobDetailPageProps {
  params: {
    id: string
  }
}

export default function JobDetailPage({ params }: JobDetailPageProps) {
  const job = jobs.find((j) => j.id === params.id)

  if (!job) {
    notFound()
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: "Jobs", href: "/" }, { label: job.title }]} />

      {/* Job Header */}
      <Card className="mb-8">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex items-start space-x-4">
              <div className="relative h-16 w-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                <Image src={job.logo || "/placeholder.svg"} alt={`${job.company} logo`} fill className="object-cover" />
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h1>
                <div className="flex items-center text-gray-600 mb-3">
                  <Building className="h-4 w-4 mr-1" />
                  <span className="font-medium">{job.company}</span>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {job.location}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {job.postedDate}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {job.companySize}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Button variant="outline" size="sm">
                <Bookmark className="h-4 w-4 mr-2" />
                Save Job
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <Badge variant="secondary">{job.type}</Badge>
            <Badge variant="outline">{job.industry}</Badge>
            <div className="flex items-center text-green-600 font-semibold">
              <DollarSign className="h-4 w-4 mr-1" />
              {job.salary}
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Job Description */}
          <Card>
            <CardHeader>
              <CardTitle>Job Description</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: job.fullDescription }} />
            </CardContent>
          </Card>

          {/* Requirements */}
          <Card>
            <CardHeader>
              <CardTitle>Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.map((req, index) => (
                      <Badge key={index} variant="default" className="text-xs">
                        {req}
                      </Badge>
                    ))}
                  </div>
                </div>

                {job.niceToHave && job.niceToHave.length > 0 && (
                  <>
                    <Separator />
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">Nice to Have</h4>
                      <div className="flex flex-wrap gap-2">
                        {job.niceToHave.map((skill, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Apply Card */}
          <Card>
            <CardContent className="pt-6">
              <Link href={`/jobs/${job.id}/apply`}>
                <Button size="lg" className="w-full mb-4">
                  Apply for this Job
                </Button>
              </Link>
              <p className="text-sm text-gray-500 text-center">Application takes about 5 minutes</p>
            </CardContent>
          </Card>

          {/* Company Info */}
          <Card>
            <CardHeader>
              <CardTitle>About {job.company}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">{job.companyDescription}</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Industry:</span>
                  <span className="font-medium">{job.industry}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Company Size:</span>
                  <span className="font-medium">{job.companySize}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Founded:</span>
                  <span className="font-medium">{job.founded}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Job Details */}
          <Card>
            <CardHeader>
              <CardTitle>Job Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Job Type:</span>
                  <Badge variant="secondary">{job.type}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Location:</span>
                  <span className="font-medium">{job.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Salary:</span>
                  <span className="font-medium text-green-600">{job.salary}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Posted:</span>
                  <span className="font-medium">{job.postedDate}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
