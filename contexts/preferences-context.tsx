"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface SearchFilters {
  jobType: string
  workMode: string
  experienceLevel: string
  salaryRange: [number, number]
  location: string
}

interface UserPreferences {
  theme: "light" | "dark" | "system"
  emailNotifications: boolean
  jobAlerts: boolean
  searchFilters: SearchFilters
  recentSearches: string[]
  followedCompanies: string[]
}

interface PreferencesContextType {
  preferences: UserPreferences
  updatePreferences: (updates: Partial<UserPreferences>) => void
  addRecentSearch: (query: string) => void
  followCompany: (companyId: string) => void
  unfollowCompany: (companyId: string) => void
  isCompanyFollowed: (companyId: string) => boolean
  clearRecentSearches: () => void
}

const defaultPreferences: UserPreferences = {
  theme: "system",
  emailNotifications: true,
  jobAlerts: true,
  searchFilters: {
    jobType: "all",
    workMode: "all",
    experienceLevel: "all",
    salaryRange: [0, 200000],
    location: "",
  },
  recentSearches: [],
  followedCompanies: [],
}

const PreferencesContext = createContext<PreferencesContextType | undefined>(undefined)

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences)

  useEffect(() => {
    // Load preferences from localStorage
    const savedPreferences = localStorage.getItem("userPreferences")
    if (savedPreferences) {
      setPreferences({ ...defaultPreferences, ...JSON.parse(savedPreferences) })
    }
  }, [])

  const updatePreferences = (updates: Partial<UserPreferences>) => {
    const updatedPreferences = { ...preferences, ...updates }
    setPreferences(updatedPreferences)
    localStorage.setItem("userPreferences", JSON.stringify(updatedPreferences))
  }

  const addRecentSearch = (query: string) => {
    if (!query.trim()) return

    const updatedSearches = [query, ...preferences.recentSearches.filter((search) => search !== query)].slice(0, 10) // Keep only last 10 searches

    updatePreferences({ recentSearches: updatedSearches })
  }

  const followCompany = (companyId: string) => {
    if (!preferences.followedCompanies.includes(companyId)) {
      const updatedFollowed = [...preferences.followedCompanies, companyId]
      updatePreferences({ followedCompanies: updatedFollowed })
    }
  }

  const unfollowCompany = (companyId: string) => {
    const updatedFollowed = preferences.followedCompanies.filter((id) => id !== companyId)
    updatePreferences({ followedCompanies: updatedFollowed })
  }

  const isCompanyFollowed = (companyId: string) => {
    return preferences.followedCompanies.includes(companyId)
  }

  const clearRecentSearches = () => {
    updatePreferences({ recentSearches: [] })
  }

  const value: PreferencesContextType = {
    preferences,
    updatePreferences,
    addRecentSearch,
    followCompany,
    unfollowCompany,
    isCompanyFollowed,
    clearRecentSearches,
  }

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}

export function usePreferences() {
  const context = useContext(PreferencesContext)
  if (context === undefined) {
    throw new Error("usePreferences must be used within a PreferencesProvider")
  }
  return context
}
