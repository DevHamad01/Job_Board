import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Job Not Found</h1>
        <p className="text-gray-600 mb-8">
          Sorry, we couldn't find the job you're trying to apply for. It may have been removed or the link might be
          incorrect.
        </p>
        <Link href="/">
          <Button>Back to Job Listings</Button>
        </Link>
      </div>
    </div>
  )
}
