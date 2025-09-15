"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, DollarSign, Building, Heart, Share2 } from "lucide-react"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"
import { useJobs } from "@/contexts/jobs-context"

interface Job {
  id: string
  title: string
  company: string
  location: string
  type: string
  salary: string
  description: string
  requirements: string[]
  postedDate: string
  logo: string
}

interface JobCardProps {
  job: Job
}

export function JobCard({ job }: JobCardProps) {
  const { toast } = useToast()
  const { isJobSaved, saveJob, unsaveJob } = useJobs()
  const [isSharing, setIsSharing] = useState(false)

  const isSaved = isJobSaved(job.id)

  const handleSaveJob = async () => {
    if (isSaved) {
      unsaveJob(job.id)
      toast({
        title: "Job Removed",
        description: `${job.title} has been removed from your saved jobs.`,
      })
    } else {
      saveJob(job)
      toast({
        title: "Job Saved",
        description: `${job.title} has been saved to your profile.`,
      })
    }
  }

  const handleShareJob = async () => {
    setIsSharing(true)
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${job.title} at ${job.company}`,
          text: job.description,
          url: `${window.location.origin}/jobs/${job.id}`,
        })
      } else {
        // Fallback to clipboard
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
    } finally {
      setIsSharing(false)
    }
  }

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-gray-100">
              <Image src={job.logo || "/placeholder.svg"} alt={`${job.company} logo`} fill className="object-cover" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600">
                <Link href={`/jobs/${job.id}`}>{job.title}</Link>
              </h3>
              <div className="flex items-center text-gray-600 mt-1">
                <Building className="h-4 w-4 mr-1" />
                <span className="text-sm">{job.company}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary">{job.type}</Badge>
            {/* Updated save button to use context state */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSaveJob}
              className={`${isSaved ? "text-red-600 hover:text-red-700" : "text-gray-400 hover:text-gray-600"}`}
            >
              <Heart className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShareJob}
              disabled={isSharing}
              className="text-gray-400 hover:text-gray-600"
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-4">
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{job.description}</p>

        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-1" />
            {job.location}
          </div>
          <div className="flex items-center">
            <DollarSign className="h-4 w-4 mr-1" />
            {job.salary}
          </div>
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            {job.postedDate}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {job.requirements.slice(0, 3).map((req, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {req}
            </Badge>
          ))}
          {job.requirements.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{job.requirements.length - 3} more
            </Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-4 border-t">
        <div className="flex justify-between items-center w-full">
          <Link href={`/jobs/${job.id}`}>
            <Button variant="outline" size="sm">
              View Details
            </Button>
          </Link>
          <Link href={`/jobs/${job.id}/apply`}>
            <Button size="sm">Apply Now</Button>
          </Link>
        </div>
      </CardFooter>
    </Card>
  )
}
