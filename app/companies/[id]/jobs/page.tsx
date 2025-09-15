"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb } from "@/components/breadcrumb"
import { Search, Filter, MapPin, Users, Briefcase, Clock, Heart, Share2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { useJobs } from "@/contexts/jobs-context"
import { LoadingSpinner } from "@/components/loading-spinner"

// Mock company data
const company = {
  id: 1,
  name: "TechCorp Solutions",
  logo: "/abstract-tech-logo.png",
  location: "San Francisco, CA",
  totalJobs: 12,
}

// Mock jobs data for this company
const jobs = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "San Francisco, CA",
    type: "Full-time",
    workMode: "Hybrid",
    salary: "$120,000 - $150,000",
    postedDate: "2 days ago",
    applicants: 45,
    description:
      "Join our frontend team to build cutting-edge user interfaces using React, TypeScript, and modern web technologies.",
    requirements: ["5+ years React experience", "TypeScript proficiency", "Modern CSS frameworks"],
  },
  {
    id: 2,
    title: "Product Manager",
    department: "Product",
    location: "Remote",
    type: "Full-time",
    workMode: "Remote",
    salary: "$130,000 - $160,000",
    postedDate: "1 week ago",
    applicants: 32,
    description:
      "Lead product strategy and execution for our core platform, working closely with engineering and design teams.",
    requirements: ["3+ years product management", "Technical background", "Data-driven approach"],
  },
  {
    id: 3,
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Austin, TX",
    type: "Full-time",
    workMode: "On-site",
    salary: "$110,000 - $140,000",
    postedDate: "1 week ago",
    applicants: 28,
    description: "Build and maintain our cloud infrastructure, CI/CD pipelines, and deployment automation systems.",
    requirements: ["AWS/GCP experience", "Kubernetes", "Infrastructure as Code"],
  },
  {
    id: 4,
    title: "UX Designer",
    department: "Design",
    location: "San Francisco, CA",
    type: "Full-time",
    workMode: "Hybrid",
    salary: "$95,000 - $125,000",
    postedDate: "2 weeks ago",
    applicants: 67,
    description:
      "Design intuitive user experiences for our enterprise software platform, conducting user research and creating prototypes.",
    requirements: ["4+ years UX design", "Figma expertise", "User research experience"],
  },
  {
    id: 5,
    title: "Backend Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    workMode: "Remote",
    salary: "$115,000 - $145,000",
    postedDate: "3 weeks ago",
    applicants: 89,
    description: "Develop scalable backend services and APIs using Node.js, Python, and cloud technologies.",
    requirements: ["Node.js or Python", "Database design", "Microservices architecture"],
  },
  {
    id: 6,
    title: "Data Scientist",
    department: "Data",
    location: "San Francisco, CA",
    type: "Full-time",
    workMode: "Hybrid",
    salary: "$125,000 - $155,000",
    postedDate: "1 month ago",
    applicants: 156,
    description: "Apply machine learning and statistical analysis to drive business insights and product improvements.",
    requirements: ["Python/R proficiency", "ML frameworks", "Statistics background"],
  },
]

export default function CompanyJobsPage({ params }: { params: { id: string } }) {
  const { toast } = useToast()
  const { isJobSaved, saveJob, unsaveJob } = useJobs()
  const [searchQuery, setSearchQuery] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [workModeFilter, setWorkModeFilter] = useState("all")
  const [isLoading, setIsLoading] = useState(false)

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        searchQuery === "" ||
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.requirements.some((req) => req.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesDepartment =
        departmentFilter === "all" || job.department.toLowerCase() === departmentFilter.toLowerCase()

      const matchesWorkMode =
        workModeFilter === "all" ||
        job.workMode.toLowerCase().replace("-", "").includes(workModeFilter.toLowerCase().replace("-", ""))

      return matchesSearch && matchesDepartment && matchesWorkMode
    })
  }, [searchQuery, departmentFilter, workModeFilter])

  const handleSaveJob = (job: any) => {
    const jobData = {
      id: job.id.toString(),
      title: job.title,
      company: company.name,
      location: job.location,
      type: job.type,
      salary: job.salary,
      description: job.description,
      requirements: job.requirements,
      postedDate: job.postedDate,
      logo: company.logo,
    }

    const isSaved = isJobSaved(job.id.toString())

    if (isSaved) {
      unsaveJob(job.id.toString())
      toast({
        title: "Job Removed",
        description: `${job.title} has been removed from your saved jobs.`,
      })
    } else {
      saveJob(jobData)
      toast({
        title: "Job Saved",
        description: `${job.title} has been saved to your profile.`,
      })
    }
  }

  const handleShareJob = async (job: any) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${job.title} at ${company.name}`,
          text: job.description,
          url: `${window.location.origin}/jobs/${job.id}`,
        })
      } else {
        await navigator.clipboard.writeText(`${window.location.origin}/jobs/${job.id}`)
        toast({
          title: "Link Copied",
          description: "Job link has been copied to your clipboard.",
        })
      }
    } catch (error) {
      toast({
        title: "Share Failed",
        description: "Unable to share this job. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleSearch = async () => {
    setIsLoading(true)
    // Simulate search delay
    await new Promise((resolve) => setTimeout(resolve, 300))
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Companies", href: "/companies" },
            { label: company.name, href: `/companies/${params.id}` },
            { label: "Jobs", href: `/companies/${params.id}/jobs` },
          ]}
        />

        {/* Company Header */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative h-16 w-16 rounded-lg overflow-hidden bg-gray-100">
                  <Image src={company.logo || "/placeholder.svg"} alt={company.name} fill className="object-cover" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{company.name} Jobs</h1>
                  <div className="flex items-center text-gray-600 mt-1">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>{company.location}</span>
                    <span className="mx-2">•</span>
                    <span>{filteredJobs.length} open positions</span>
                  </div>
                </div>
              </div>
              <Button variant="outline" asChild>
                <Link href={`/companies/${params.id}`}>View Company Profile</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search jobs..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                />
              </div>
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="engineering">Engineering</SelectItem>
                  <SelectItem value="product">Product</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="data">Data</SelectItem>
                </SelectContent>
              </Select>
              <Select value={workModeFilter} onValueChange={setWorkModeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Work Mode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Modes</SelectItem>
                  <SelectItem value="remote">Remote</SelectItem>
                  <SelectItem value="on-site">On-site</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={handleSearch} disabled={isLoading}>
                <Filter className="h-4 w-4 mr-2" />
                {isLoading ? <LoadingSpinner size="sm" /> : "More Filters"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Jobs List */}
        {isLoading ? (
          <div className="py-12">
            <LoadingSpinner size="lg" text="Searching jobs..." />
          </div>
        ) : (
          <div className="space-y-6">
            {filteredJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                          <div className="flex items-center text-sm text-gray-600 space-x-4 mb-3">
                            <Badge variant="secondary">{job.department}</Badge>
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-1" />
                              <span>{job.location}</span>
                            </div>
                            <Badge variant="outline">{job.type}</Badge>
                            <Badge variant="outline">{job.workMode}</Badge>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 ml-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleSaveJob(job)}
                            className={`${isJobSaved(job.id.toString()) ? "text-red-600 hover:text-red-700" : "text-gray-400 hover:text-gray-600"}`}
                          >
                            <Heart className={`h-4 w-4 ${isJobSaved(job.id.toString()) ? "fill-current" : ""}`} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleShareJob(job)}
                            className="text-gray-400 hover:text-gray-600"
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <p className="text-lg font-semibold text-gray-900 mb-3">{job.salary}</p>
                      <p className="text-gray-700 mb-4 line-clamp-2">{job.description}</p>

                      <div className="mb-4">
                        <h4 className="font-medium text-gray-900 mb-2">Key Requirements:</h4>
                        <div className="flex flex-wrap gap-2">
                          {job.requirements.map((req) => (
                            <Badge key={req} variant="outline" className="text-xs">
                              {req}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500 space-x-4">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            <span>Posted {job.postedDate}</span>
                          </div>
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            <span>{job.applicants} applicants</span>
                          </div>
                        </div>
                        <div className="flex space-x-3">
                          <Button variant="outline" asChild>
                            <Link href={`/jobs/${job.id}`}>View Details</Link>
                          </Button>
                          <Button asChild>
                            <Link href={`/jobs/${job.id}/apply`}>
                              <Briefcase className="h-4 w-4 mr-2" />
                              Apply Now
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {!isLoading && filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No jobs found matching your criteria.</p>
            <p className="text-gray-400 mt-2">Try adjusting your search terms or filters.</p>
          </div>
        )}

        {/* Load More */}
        {!isLoading && filteredJobs.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Jobs
            </Button>
            <p className="text-gray-600 mt-4">
              Showing {filteredJobs.length} of {company.totalJobs} jobs
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
