"use client"

import { useState, useMemo } from "react"
import { JobCard } from "@/components/job-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, MapPin, Briefcase } from "lucide-react"
import { usePreferences } from "@/contexts/preferences-context"
import { LoadingSpinner } from "@/components/loading-spinner"

// Mock job data
const jobs = [
  {
    id: "1",
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$120,000 - $160,000",
    description:
      "We are looking for a Senior Frontend Developer to join our growing team. You will be responsible for building user-facing features using React and TypeScript.",
    requirements: ["5+ years React experience", "TypeScript proficiency", "Experience with Next.js"],
    postedDate: "2 days ago",
    logo: "/abstract-tech-logo.png",
  },
]

export default function HomePage() {
  const { addRecentSearch } = usePreferences()
  const [searchQuery, setSearchQuery] = useState("")
  const [locationQuery, setLocationQuery] = useState("")
  const [jobTypeFilter, setJobTypeFilter] = useState("all")
  const [isLoading, setIsLoading] = useState(false)

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        searchQuery === "" ||
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesLocation = locationQuery === "" || job.location.toLowerCase().includes(locationQuery.toLowerCase())

      const matchesType =
        jobTypeFilter === "all" ||
        job.type.toLowerCase() === jobTypeFilter.toLowerCase() ||
        (jobTypeFilter === "remote" && job.location.toLowerCase().includes("remote"))

      return matchesSearch && matchesLocation && matchesType
    })
  }, [searchQuery, locationQuery, jobTypeFilter])

  const handleSearch = async () => {
    if (searchQuery.trim()) {
      addRecentSearch(searchQuery.trim())
    }

    setIsLoading(true)
    // Simulate search delay
    await new Promise((resolve) => setTimeout(resolve, 500))
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">Find Your Dream Job</h1>
            <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
              Discover thousands of job opportunities from top companies. Start your career journey today.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mt-8 max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Job title, keywords, or company"
                  className="pl-10 h-12"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                />
              </div>
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Location"
                  className="pl-10 h-12"
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                />
              </div>
              <Button size="lg" className="h-12 px-8" onClick={handleSearch} disabled={isLoading}>
                {isLoading ? <LoadingSpinner size="sm" /> : "Search Jobs"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Latest Jobs</h2>
            <p className="text-gray-600 mt-1">{filteredJobs.length} jobs available</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-gray-400" />
              <Select value={jobTypeFilter} onValueChange={setJobTypeFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="full-time">Full-time</SelectItem>
                  <SelectItem value="part-time">Part-time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="remote">Remote</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="py-12">
            <LoadingSpinner size="lg" text="Searching for jobs..." />
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}

        {!isLoading && filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No jobs found matching your criteria.</p>
            <p className="text-gray-400 mt-2">Try adjusting your search terms or filters.</p>
          </div>
        )}
      </section>
    </div>
  )
}
