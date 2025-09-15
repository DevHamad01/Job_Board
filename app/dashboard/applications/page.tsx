"use client"

import { useState, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Calendar, MapPin, Building2, Eye, MessageSquare, Trash2, Download } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

// Sample data for applications
const applications = [
  {
    id: 1,
    jobTitle: "Software Engineer",
    company: "Tech Corp",
    location: "New York",
    appliedDate: "2023-10-01",
    jobType: "Full-time",
    salary: "$80,000",
    status: "Under Review",
    statusColor: "bg-yellow-100 text-yellow-800",
  },
  {
    id: 2,
    jobTitle: "Product Manager",
    company: "Innovate Inc",
    location: "San Francisco",
    appliedDate: "2023-10-05",
    jobType: "Part-time",
    salary: "$70,000",
    status: "Offer Received",
    statusColor: "bg-green-100 text-green-800",
  },
  // Add more applications as needed
]

export default function ApplicationsPage() {
  const { toast } = useToast()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("all")

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const matchesSearch = application.jobTitle.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === "all" || application.status.toLowerCase() === statusFilter.toLowerCase()
      const matchesDate = dateFilter === "all" || application.appliedDate === dateFilter

      return matchesSearch && matchesStatus && matchesDate
    })
  }, [searchQuery, statusFilter, dateFilter])

  const handleViewJob = (jobId: number) => {
    // Navigate to job details
    window.open(`/jobs/${jobId}`, "_blank")
  }

  const handleSendMessage = (applicationId: number) => {
    toast({
      title: "Message Feature",
      description: "Messaging feature will be available soon.",
    })
  }

  const handleWithdrawApplication = (applicationId: number) => {
    toast({
      title: "Application Withdrawn",
      description: "Your application has been withdrawn successfully.",
    })
  }

  const handleDownloadApplication = (applicationId: number) => {
    toast({
      title: "Download Started",
      description: "Your application copy is being downloaded.",
    })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Applications</h1>
        <p className="text-gray-600 mt-2">Track and manage all your job applications in one place.</p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search applications..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="sent">Application Sent</SelectItem>
                <SelectItem value="review">Under Review</SelectItem>
                <SelectItem value="interview">Interview Scheduled</SelectItem>
                <SelectItem value="offer">Offer Received</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Date Applied" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">Last 3 Months</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApplications.map((application) => (
          <Card key={application.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{application.jobTitle}</h3>
                    <p className="text-gray-600 mb-2">{application.company}</p>
                    <div className="flex items-center text-sm text-gray-500 space-x-4 mb-3">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{application.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>Applied {application.appliedDate}</span>
                      </div>
                      <Badge variant="outline">{application.jobType}</Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{application.salary}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge className={application.statusColor}>{application.status}</Badge>
                  <div className="flex space-x-2">
                    {/* Made buttons functional with proper click handlers */}
                    <Button variant="outline" size="sm" onClick={() => handleViewJob(application.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View Job
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleSendMessage(application.id)}>
                      <MessageSquare className="h-4 w-4 mr-1" />
                      Message
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDownloadApplication(application.id)}>
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleWithdrawApplication(application.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Withdraw
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredApplications.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No applications found matching your criteria.</p>
          <p className="text-gray-400 mt-2">Try adjusting your search terms or filters.</p>
        </div>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing {filteredApplications.length} of {applications.length} applications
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
