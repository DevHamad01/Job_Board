"use client"

import { useState, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, MapPin, Calendar, Heart, ExternalLink, Trash2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

// Mock saved jobs data
const savedJobs = [
  {
    id: 1,
    title: "Senior Full Stack Developer",
    company: "TechCorp Solutions",
    logo: "/abstract-tech-logo.png",
    location: "San Francisco, CA",
    salary: "$120,000 - $150,000",
    jobType: "Full-time",
    workMode: "Hybrid",
    savedDate: "2024-01-16",
    postedDate: "3 days ago",
    description: "Join our team to build scalable web applications using modern technologies...",
  },
  {
    id: 2,
    title: "Product Designer",
    company: "Creative Studios",
    logo: "/design-studio-logo.png",
    location: "New York, NY",
    salary: "$90,000 - $120,000",
    jobType: "Full-time",
    workMode: "Remote",
    savedDate: "2024-01-14",
    postedDate: "1 week ago",
    description: "Design beautiful and intuitive user experiences for our digital products...",
  },
  {
    id: 3,
    title: "DevOps Engineer",
    company: "CloudTech Systems",
    logo: "/cloud-tech-logo.png",
    location: "Seattle, WA",
    salary: "$110,000 - $140,000",
    jobType: "Full-time",
    workMode: "On-site",
    savedDate: "2024-01-12",
    postedDate: "2 weeks ago",
    description: "Build and maintain cloud infrastructure and deployment pipelines...",
  },
]

export default function SavedJobsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [jobTypeFilter, setJobTypeFilter] = useState("all")
  const [workModeFilter, setWorkModeFilter] = useState("all")

  const filteredJobs = useMemo(() => {
    return savedJobs.filter((job) => {
      const matchesSearch =
        searchQuery === "" ||
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesJobType =
        jobTypeFilter === "all" ||
        job.jobType.toLowerCase().replace("-", "").includes(jobTypeFilter.toLowerCase().replace("-", ""))

      const matchesWorkMode =
        workModeFilter === "all" ||
        job.workMode.toLowerCase().replace("-", "").includes(workModeFilter.toLowerCase().replace("-", ""))

      return matchesSearch && matchesJobType && matchesWorkMode
    })
  }, [searchQuery, jobTypeFilter, workModeFilter])

  const handleRemoveJob = (jobId: number) => {
    // In a real app, this would remove the job from the saved list
    console.log("Removing job:", jobId)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Saved Jobs</h1>
        <p className="text-gray-600 mt-2">Keep track of jobs you're interested in and apply when ready.</p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search saved jobs..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={jobTypeFilter} onValueChange={setJobTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Job Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="full-time">Full-time</SelectItem>
                <SelectItem value="part-time">Part-time</SelectItem>
                <SelectItem value="contract">Contract</SelectItem>
                <SelectItem value="freelance">Freelance</SelectItem>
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
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Saved Jobs List */}
      <div className="space-y-6">
        {filteredJobs.map((job) => (
          <Card key={job.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    <Image
                      src={job.logo || "/placeholder.svg"}
                      alt={`${job.company} logo`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">{job.title}</h3>
                        <p className="text-gray-600 mb-2">{job.company}</p>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => handleRemoveJob(job.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                          <Heart className="h-4 w-4 fill-current" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center text-sm text-gray-500 space-x-4 mb-3">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{job.location}</span>
                      </div>
                      <Badge variant="outline">{job.jobType}</Badge>
                      <Badge variant="secondary">{job.workMode}</Badge>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>Posted {job.postedDate}</span>
                      </div>
                    </div>

                    <p className="text-lg font-semibold text-gray-900 mb-3">{job.salary}</p>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{job.description}</p>

                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-500">Saved on {job.savedDate}</p>
                      <div className="flex space-x-3">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/jobs/${job.id}`}>
                            <ExternalLink className="h-4 w-4 mr-1" />
                            View Details
                          </Link>
                        </Button>
                        <Button size="sm" asChild>
                          <Link href={`/jobs/${job.id}/apply`}>Apply Now</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredJobs.length === 0 && savedJobs.length > 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No saved jobs found matching your criteria.</p>
          <p className="text-gray-400 mt-2">Try adjusting your search terms or filters.</p>
        </div>
      )}

      {/* Empty State (if no saved jobs) */}
      {savedJobs.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No saved jobs yet</h3>
            <p className="text-gray-600 mb-6">Start browsing jobs and save the ones you're interested in.</p>
            <Button asChild>
              <Link href="/">Browse Jobs</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing {filteredJobs.length} of {savedJobs.length} saved jobs
        </p>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm" disabled>
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
