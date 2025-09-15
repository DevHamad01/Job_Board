"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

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

interface Application {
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

interface JobsContextType {
  savedJobs: Job[]
  applications: Application[]
  isJobSaved: (jobId: string) => boolean
  saveJob: (job: Job) => void
  unsaveJob: (jobId: string) => void
  addApplication: (application: Omit<Application, "id" | "appliedDate">) => void
  updateApplicationStatus: (applicationId: string, status: Application["status"]) => void
  withdrawApplication: (applicationId: string) => void
}

const JobsContext = createContext<JobsContextType | undefined>(undefined)

export function JobsProvider({ children }: { children: React.ReactNode }) {
  const [savedJobs, setSavedJobs] = useState<Job[]>([])
  const [applications, setApplications] = useState<Application[]>([])

  useEffect(() => {
    // Load saved data from localStorage
    const savedJobsData = localStorage.getItem("savedJobs")
    const applicationsData = localStorage.getItem("applications")

    if (savedJobsData) {
      setSavedJobs(JSON.parse(savedJobsData))
    }

    if (applicationsData) {
      setApplications(JSON.parse(applicationsData))
    }
  }, [])

  const isJobSaved = (jobId: string) => {
    return savedJobs.some((job) => job.id === jobId)
  }

  const saveJob = (job: Job) => {
    if (!isJobSaved(job.id)) {
      const updatedSavedJobs = [...savedJobs, job]
      setSavedJobs(updatedSavedJobs)
      localStorage.setItem("savedJobs", JSON.stringify(updatedSavedJobs))
    }
  }

  const unsaveJob = (jobId: string) => {
    const updatedSavedJobs = savedJobs.filter((job) => job.id !== jobId)
    setSavedJobs(updatedSavedJobs)
    localStorage.setItem("savedJobs", JSON.stringify(updatedSavedJobs))
  }

  const addApplication = (applicationData: Omit<Application, "id" | "appliedDate">) => {
    const newApplication: Application = {
      ...applicationData,
      id: Date.now().toString(),
      appliedDate: new Date().toISOString().split("T")[0],
      status: "sent",
    }

    const updatedApplications = [...applications, newApplication]
    setApplications(updatedApplications)
    localStorage.setItem("applications", JSON.stringify(updatedApplications))
  }

  const updateApplicationStatus = (applicationId: string, status: Application["status"]) => {
    const updatedApplications = applications.map((app) => (app.id === applicationId ? { ...app, status } : app))
    setApplications(updatedApplications)
    localStorage.setItem("applications", JSON.stringify(updatedApplications))
  }

  const withdrawApplication = (applicationId: string) => {
    const updatedApplications = applications.filter((app) => app.id !== applicationId)
    setApplications(updatedApplications)
    localStorage.setItem("applications", JSON.stringify(updatedApplications))
  }

  const value: JobsContextType = {
    savedJobs,
    applications,
    isJobSaved,
    saveJob,
    unsaveJob,
    addApplication,
    updateApplicationStatus,
    withdrawApplication,
  }

  return <JobsContext.Provider value={value}>{children}</JobsContext.Provider>
}

export function useJobs() {
  const context = useContext(JobsContext)
  if (context === undefined) {
    throw new Error("useJobs must be used within a JobsProvider")
  }
  return context
}
