"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb } from "@/components/breadcrumb"
import { CheckCircle, Zap, Shield, TrendingUp } from "lucide-react"

const jobTypes = ["Full-time", "Part-time", "Contract", "Freelance", "Internship"]
const experienceLevels = ["Entry Level", "Mid Level", "Senior Level", "Executive"]
const workModes = ["On-site", "Remote", "Hybrid"]

const pricingPlans = [
  {
    name: "Basic",
    price: "$99",
    duration: "30 days",
    features: ["Single job posting", "Basic applicant tracking", "Email support"],
    popular: false,
  },
  {
    name: "Professional",
    price: "$199",
    duration: "60 days",
    features: ["Featured job posting", "Advanced filtering", "Priority support", "Company branding"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$399",
    duration: "90 days",
    features: ["Premium placement", "Unlimited edits", "Dedicated account manager", "Analytics dashboard"],
    popular: false,
  },
]

export default function PostJobPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedPlan, setSelectedPlan] = useState("Professional")
  const [formData, setFormData] = useState({
    jobTitle: "",
    company: "",
    location: "",
    jobType: "",
    workMode: "",
    experienceLevel: "",
    salaryMin: "",
    salaryMax: "",
    description: "",
    requirements: "",
    benefits: "",
    applicationDeadline: "",
    contactEmail: "",
  })

  const totalSteps = 4

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Post a Job", href: "/post-job" },
          ]}
        />

        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Post a Job</h1>
            <p className="text-xl text-gray-600">Find the perfect candidate for your team</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= currentStep ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {step < currentStep ? <CheckCircle className="h-4 w-4" /> : step}
                  </div>
                  {step < 4 && (
                    <div className={`h-1 w-24 mx-2 ${step < currentStep ? "bg-blue-600" : "bg-gray-200"}`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Job Details</span>
              <span>Description</span>
              <span>Requirements</span>
              <span>Pricing</span>
            </div>
          </div>

          <Card>
            <CardContent className="p-8">
              {/* Step 1: Job Details */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Job Details</h2>
                    <p className="text-gray-600 mb-6">Let's start with the basic information about your job opening.</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="jobTitle">Job Title *</Label>
                      <Input
                        id="jobTitle"
                        placeholder="e.g. Senior Software Engineer"
                        value={formData.jobTitle}
                        onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company Name *</Label>
                      <Input
                        id="company"
                        placeholder="e.g. TechCorp Solutions"
                        value={formData.company}
                        onChange={(e) => handleInputChange("company", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="location">Location *</Label>
                      <Input
                        id="location"
                        placeholder="e.g. San Francisco, CA"
                        value={formData.location}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Job Type *</Label>
                      <Select onValueChange={(value) => handleInputChange("jobType", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select job type" />
                        </SelectTrigger>
                        <SelectContent>
                          {jobTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Work Mode *</Label>
                      <Select onValueChange={(value) => handleInputChange("workMode", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select work mode" />
                        </SelectTrigger>
                        <SelectContent>
                          {workModes.map((mode) => (
                            <SelectItem key={mode} value={mode}>
                              {mode}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Experience Level *</Label>
                      <Select onValueChange={(value) => handleInputChange("experienceLevel", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select experience level" />
                        </SelectTrigger>
                        <SelectContent>
                          {experienceLevels.map((level) => (
                            <SelectItem key={level} value={level}>
                              {level}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-medium">Salary Range (USD)</Label>
                    <div className="grid md:grid-cols-2 gap-4 mt-2">
                      <div className="space-y-2">
                        <Label htmlFor="salaryMin">Minimum</Label>
                        <Input
                          id="salaryMin"
                          placeholder="50,000"
                          value={formData.salaryMin}
                          onChange={(e) => handleInputChange("salaryMin", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="salaryMax">Maximum</Label>
                        <Input
                          id="salaryMax"
                          placeholder="80,000"
                          value={formData.salaryMax}
                          onChange={(e) => handleInputChange("salaryMax", e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Job Description */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Job Description</h2>
                    <p className="text-gray-600 mb-6">Describe the role and what makes it exciting.</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Job Description *</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe the role, responsibilities, and what makes this opportunity unique..."
                      className="min-h-[200px]"
                      value={formData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                    />
                    <p className="text-sm text-gray-500">
                      Be specific about day-to-day responsibilities and growth opportunities.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="benefits">Benefits & Perks</Label>
                    <Textarea
                      id="benefits"
                      placeholder="Health insurance, flexible PTO, remote work options, professional development budget..."
                      className="min-h-[120px]"
                      value={formData.benefits}
                      onChange={(e) => handleInputChange("benefits", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="applicationDeadline">Application Deadline</Label>
                    <Input
                      id="applicationDeadline"
                      type="date"
                      value={formData.applicationDeadline}
                      onChange={(e) => handleInputChange("applicationDeadline", e.target.value)}
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Requirements */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Requirements & Qualifications</h2>
                    <p className="text-gray-600 mb-6">What skills and experience are you looking for?</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="requirements">Required Qualifications *</Label>
                    <Textarea
                      id="requirements"
                      placeholder="• Bachelor's degree in Computer Science or related field&#10;• 3+ years of experience with React and Node.js&#10;• Strong problem-solving skills&#10;• Experience with cloud platforms (AWS, GCP, Azure)"
                      className="min-h-[200px]"
                      value={formData.requirements}
                      onChange={(e) => handleInputChange("requirements", e.target.value)}
                    />
                    <p className="text-sm text-gray-500">List the must-have qualifications and skills.</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Contact Email *</Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      placeholder="hiring@company.com"
                      value={formData.contactEmail}
                      onChange={(e) => handleInputChange("contactEmail", e.target.value)}
                    />
                    <p className="text-sm text-gray-500">Applications will be sent to this email address.</p>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-base font-medium">Additional Options</Label>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="urgent" />
                        <Label htmlFor="urgent">Mark as urgent hiring</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="remote-friendly" />
                        <Label htmlFor="remote-friendly">Remote-friendly position</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="visa-sponsorship" />
                        <Label htmlFor="visa-sponsorship">Visa sponsorship available</Label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Pricing */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Choose Your Plan</h2>
                    <p className="text-gray-600 mb-6">Select the plan that best fits your hiring needs.</p>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    {pricingPlans.map((plan) => (
                      <Card
                        key={plan.name}
                        className={`relative cursor-pointer transition-all ${
                          selectedPlan === plan.name ? "ring-2 ring-blue-600 shadow-lg" : "hover:shadow-md"
                        }`}
                        onClick={() => setSelectedPlan(plan.name)}
                      >
                        {plan.popular && (
                          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                            <Badge className="bg-blue-600">Most Popular</Badge>
                          </div>
                        )}
                        <CardHeader className="text-center">
                          <CardTitle className="text-xl">{plan.name}</CardTitle>
                          <div className="text-3xl font-bold text-blue-600">{plan.price}</div>
                          <CardDescription>{plan.duration} listing</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {plan.features.map((feature) => (
                              <li key={feature} className="flex items-center text-sm">
                                <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                          <RadioGroup value={selectedPlan} className="mt-4">
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value={plan.name} id={plan.name} />
                              <Label htmlFor={plan.name}>Select {plan.name}</Label>
                            </div>
                          </RadioGroup>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Separator />

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
                    <div className="flex justify-between items-center mb-2">
                      <span>Plan: {selectedPlan}</span>
                      <span className="font-semibold">{pricingPlans.find((p) => p.name === selectedPlan)?.price}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
                      <span>Duration: {pricingPlans.find((p) => p.name === selectedPlan)?.duration}</span>
                    </div>
                    <Separator className="my-4" />
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>Total</span>
                      <span>{pricingPlans.find((p) => p.name === selectedPlan)?.price}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t">
                <Button variant="outline" onClick={prevStep} disabled={currentStep === 1}>
                  Previous
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline">Save Draft</Button>
                  {currentStep < totalSteps ? (
                    <Button onClick={nextStep}>Next Step</Button>
                  ) : (
                    <Button className="bg-blue-600 hover:bg-blue-700">Publish Job & Pay</Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Benefits Section */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <Card className="text-center p-6">
              <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Reach Top Talent</h3>
              <p className="text-gray-600 text-sm">Access our network of 50,000+ qualified professionals</p>
            </Card>
            <Card className="text-center p-6">
              <Zap className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Fast Results</h3>
              <p className="text-gray-600 text-sm">Get quality applications within 24 hours of posting</p>
            </Card>
            <Card className="text-center p-6">
              <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-gray-600 text-sm">Pre-screened candidates and spam protection included</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
