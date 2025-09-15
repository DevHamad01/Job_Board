"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { MapPin, Users, Calendar, ExternalLink, Briefcase, Heart, Share2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { usePreferences } from "@/contexts/preferences-context"

interface Company {
  id: number
  name: string
  logo: string
  industry: string
  location: string
  size: string
  description: string
  openJobs: number
  founded: number
  website: string
  specialties: string[]
}

interface CompanyCardProps {
  company: Company
}

export function CompanyCard({ company }: CompanyCardProps) {
  const { toast } = useToast()
  const { followCompany, unfollowCompany, isCompanyFollowed } = usePreferences()
  const [isSharing, setIsSharing] = useState(false)

  const isFollowing = isCompanyFollowed(company.id.toString())

  const handleFollowCompany = async () => {
    if (isFollowing) {
      unfollowCompany(company.id.toString())
      toast({
        title: "Unfollowed Company",
        description: `You are no longer following ${company.name}.`,
      })
    } else {
      followCompany(company.id.toString())
      toast({
        title: "Following Company",
        description: `You are now following ${company.name} for updates.`,
      })
    }
  }

  const handleShareCompany = async () => {
    setIsSharing(true)
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${company.name} - ${company.industry}`,
          text: company.description,
          url: `${window.location.origin}/companies/${company.id}`,
        })
      } else {
        // Fallback to clipboard
        await navigator.clipboard.writeText(`${window.location.origin}/companies/${company.id}`)
        toast({
          title: "Link Copied",
          description: "Company link has been copied to your clipboard.",
        })
      }
    } catch (error) {
      toast({
        title: "Share Failed",
        description: "Unable to share this company. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSharing(false)
    }
  }

  const handleVisitWebsite = () => {
    window.open(company.website, "_blank", "noopener,noreferrer")
  }

  return (
    <Card className="h-full hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-gray-100">
              <Image
                src={company.logo || "/placeholder.svg"}
                alt={`${company.name} logo`}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-gray-900 line-clamp-1">{company.name}</h3>
              <Badge variant="secondary" className="text-xs">
                {company.industry}
              </Badge>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            {/* Updated follow button to use context state */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleFollowCompany}
              className={`${isFollowing ? "text-blue-600 hover:text-blue-700" : "text-gray-400 hover:text-gray-600"}`}
            >
              <Heart className={`h-4 w-4 ${isFollowing ? "fill-current" : ""}`} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShareCompany}
              disabled={isSharing}
              className="text-gray-400 hover:text-gray-600"
            >
              <Share2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={handleVisitWebsite}>
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-4">
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{company.description}</p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
            <span>{company.location}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Users className="h-4 w-4 mr-2 flex-shrink-0" />
            <span>{company.size}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
            <span>Founded {company.founded}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Briefcase className="h-4 w-4 mr-2 flex-shrink-0" />
            <span>{company.openJobs} open positions</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {company.specialties.slice(0, 2).map((specialty) => (
            <Badge key={specialty} variant="outline" className="text-xs">
              {specialty}
            </Badge>
          ))}
          {company.specialties.length > 2 && (
            <Badge variant="outline" className="text-xs">
              +{company.specialties.length - 2} more
            </Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <div className="flex gap-2 w-full">
          <Button asChild className="flex-1">
            <Link href={`/companies/${company.id}`}>View Company</Link>
          </Button>
          <Button variant="outline" asChild className="flex-1 bg-transparent">
            <Link href={`/companies/${company.id}/jobs`}>View Jobs ({company.openJobs})</Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
