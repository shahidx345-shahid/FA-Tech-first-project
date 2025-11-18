import PageHeader from "@/components/page-header"
import Link from "next/link"

export default function TermsPage() {
  return (
    <>
      <PageHeader />
      <div className="min-h-screen bg-background pt-16">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-12">
          <h1 className="text-3xl font-bold text-foreground mb-8">Terms and Conditions</h1>

          <div className="space-y-6 text-foreground">
            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">1. Introduction</h2>
              <p className="text-muted-foreground">
                These Terms and Conditions govern your use of the PokerFinder platform. By accessing and using
                PokerFinder, you accept and agree to be bound by the terms and provision of this agreement.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">2. User Accounts</h2>
              <p className="text-muted-foreground">
                You are responsible for maintaining the confidentiality of your account information and password. You
                agree to accept responsibility for all activities that occur under your account. You must notify us
                immediately of any unauthorized use of your account.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">3. Acceptable Use</h2>
              <p className="text-muted-foreground">
                You agree not to use the PokerFinder platform for any illegal or unauthorized purposes. You must comply
                with all laws and regulations applicable to your use of the platform.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">4. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                PokerFinder shall not be liable for any indirect, incidental, special, consequential, or punitive
                damages resulting from your use of the platform.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">5. Changes to Terms</h2>
              <p className="text-muted-foreground">
                We reserve the right to modify these terms at any time. Your continued use of PokerFinder following the
                posting of revised terms means that you accept and agree to the changes.
              </p>
            </section>
          </div>

          <Link href="/legal" className="inline-block mt-8 text-primary hover:text-accent font-semibold">
            ← Back to Legal
          </Link>
        </div>
      </div>
    </>
  )
}
