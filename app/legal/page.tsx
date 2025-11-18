import PageHeader from "@/components/page-header"
import Link from "next/link"

export default function LegalPage() {
  return (
    <>
      <PageHeader />
      <div className="min-h-screen bg-background w-full pt-16">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-8 py-6 sm:py-8 md:py-12">
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {/* Terms and Conditions */}
            <Link href="/legal/terms" className="group">
              <div className="bg-card border border-border rounded-lg p-4 sm:p-5 md:p-6 hover:border-primary/50 transition-colors cursor-pointer">
                <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  Terms and Conditions
                </h2>
                <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-4">
                  Read our terms and conditions governing your use of the PokerFinder platform.
                </p>
                <span className="text-primary text-xs sm:text-sm font-semibold">View → </span>
              </div>
            </Link>

            {/* Privacy Policy */}
            <Link href="/legal/privacy" className="group">
              <div className="bg-card border border-border rounded-lg p-4 sm:p-5 md:p-6 hover:border-primary/50 transition-colors cursor-pointer">
                <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  Privacy Policy
                </h2>
                <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-4">
                  Learn how we collect, use, and protect your personal information.
                </p>
                <span className="text-primary text-xs sm:text-sm font-semibold">View → </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
