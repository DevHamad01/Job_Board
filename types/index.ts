export interface ApplyPageProps {
  params: {
    id: string
  }
}

export interface FormErrors {
  [key: string]: string
}

export interface Job {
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

export interface Application {
  id: string
  jobId: string
  jobTitle: string
  company: string
  location: string
  appliedDate: string
  status: "sent" | "review" | "interview" | "offer" | "rejected"
  salary: string
  jobType: string
}

export interface Company {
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

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  avatar?: string
  accountType: "job-seeker" | "employer"
  isVerified: boolean
}
