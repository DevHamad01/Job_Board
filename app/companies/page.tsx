"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, Users, Building2, Filter } from "lucide-react"
import { CompanyCard } from "@/components/company-card"
import { Breadcrumb } from "@/components/breadcrumb"

// Mock company data
const companies = [
  {
    id: 1,
    name: "TechCorp Solutions",
    logo: "/abstract-tech-logo.png",
    industry: "Technology",
    location: "San Francisco, CA",
    size: "201-500 employees",
    description: "Leading provider of innovative software solutions for enterprise clients worldwide.",
    openJobs: 12,
    founded: 2015,
    website: "https://techcorp.com",
    specialties: ["Software Development", "Cloud Computing", "AI/ML"],
  },
  {
    id: 2,
    name: "InnovateLab",
    logo: "/abstract-startup-logo.png",
    industry: "Startup",
    location: "Austin, TX",
    size: "51-200 employees",
    description: "Fast-growing startup focused on revolutionary mobile applications and user experiences.",
    openJobs: 8,
    founded: 2019,
    website: "https://innovatelab.com",
    specialties: ["Mobile Development", "UX Design", "Product Management"],
  },
  {
    id: 3,
    name: "Creative Studios",
    logo: "/design-studio-logo.png",
    industry: "Design",
    location: "New York, NY",
    size: "11-50 employees",
    description: "Award-winning design agency creating beautiful digital experiences for global brands.",
    openJobs: 5,
    founded: 2012,
    website: "https://creativestudios.com",
    specialties: ["Graphic Design", "Web Design", "Branding"],
  },
  {
    id: 4,
    name: "CloudTech Systems",
    logo: "/cloud-tech-logo.png",
    industry: "Technology",
    location: "Seattle, WA",
    size: "501-1000 employees",
    description: "Enterprise cloud infrastructure and DevOps solutions for modern businesses.",
    openJobs: 15,
    founded: 2010,
    website: "https://cloudtech.com",
    specialties: ["Cloud Infrastructure", "DevOps", "Cybersecurity"],
  },
  {
    id: 5,
    name: "DataInsights Corp",
    logo: "/analytics-company-logo.png",
    industry: "Analytics",
    location: "Boston, MA",
    size: "101-200 employees",
    description: "Data analytics and business intelligence solutions for Fortune 500 companies.",
    openJobs: 7,
    founded: 2014,
    website: "https://datainsights.com",
    specialties: ["Data Science", "Business Intelligence", "Machine Learning"],
  },
  {
    id: 6,
    name: "BuildRight Infrastructure",
    logo: "/infrastructure-company-logo.png",
    industry: "Construction",
    location: "Denver, CO",
    size: "1001+ employees",
    description: "Leading construction and infrastructure development company with nationwide projects.",
    openJobs: 20,
    founded: 2005,
    website: "https://buildright.com",
    specialties: ["Construction Management", "Civil Engineering", "Project Planning"],
  },
]

export default function CompaniesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [industryFilter, setIndustryFilter] = useState("all")
  const [sizeFilter, setSizeFilter] = useState("all")

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      const matchesSearch =
        searchQuery === "" ||
        company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.specialties.some((specialty) => specialty.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesIndustry =
        industryFilter === "all" || company.industry.toLowerCase() === industryFilter.toLowerCase()

      const matchesSize = sizeFilter === "all" || company.size === sizeFilter

      return matchesSearch && matchesIndustry && matchesSize
    })
  }, [searchQuery, industryFilter, sizeFilter])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Companies", href: "/companies" },
          ]}
        />

        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Discover Companies</h1>
          <p className="text-xl text-gray-600 mb-6">Explore top companies and find your next career opportunity</p>

          {/* Search and Filter Section */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search companies..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              <Select value={industryFilter} onValueChange={setIndustryFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Industries</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="startup">Startup</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="analytics">Analytics</SelectItem>
                  <SelectItem value="construction">Construction</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sizeFilter} onValueChange={setSizeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Company Size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sizes</SelectItem>
                  <SelectItem value="1-10 employees">1-10 employees</SelectItem>
                  <SelectItem value="11-50 employees">11-50 employees</SelectItem>
                  <SelectItem value="51-200 employees">51-200 employees</SelectItem>
                  <SelectItem value="201-500 employees">201-500 employees</SelectItem>
                  <SelectItem value="501-1000 employees">501-1000 employees</SelectItem>
                  <SelectItem value="1001+ employees">1001+ employees</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
              <Badge variant="secondary">Remote Friendly</Badge>
              <Badge variant="secondary">Great Benefits</Badge>
              <Badge variant="secondary">Fast Growing</Badge>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border p-6 text-center">
            <Building2 className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{filteredCompanies.length}</div>
            <div className="text-gray-600">Companies</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border p-6 text-center">
            <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">
              {filteredCompanies.reduce((sum, company) => sum + company.openJobs, 0)}
            </div>
            <div className="text-gray-600">Open Positions</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border p-6 text-center">
            <MapPin className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">
              {new Set(filteredCompanies.map((c) => c.location.split(", ")[1])).size}
            </div>
            <div className="text-gray-600">Cities</div>
          </div>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>

        {filteredCompanies.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No companies found matching your criteria.</p>
            <p className="text-gray-400 mt-2">Try adjusting your search terms or filters.</p>
          </div>
        )}

        {/* Load More Section */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load More Companies
          </Button>
          <p className="text-gray-600 mt-4">Showing {filteredCompanies.length} of 150+ companies</p>
        </div>
      </div>
    </div>
  )
}
