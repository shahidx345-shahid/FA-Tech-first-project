import PageHeader from "@/components/page-header"
import Link from "next/link"

export default function PrivacyPage() {
  return (
    <>
      <PageHeader />
      <div className="min-h-screen bg-background pt-16">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-12">
          <h1 className="text-3xl font-bold text-foreground mb-8">Privacy Policy</h1>

          <div className="space-y-6 text-foreground">
            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">1. Information We Collect</h2>
              <p className="text-muted-foreground">
                We collect information you provide directly to us, such as when you create an account, register for
                events, or contact us. This may include your name, email address, phone number, and location
                information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">2. How We Use Your Information</h2>
              <p className="text-muted-foreground">
                We use the information we collect to provide, maintain, and improve our services, process transactions,
                send you technical notices and support messages, and respond to your inquiries.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">3. Information Security</h2>
              <p className="text-muted-foreground">
                We implement appropriate technical and organizational measures to protect your personal information
                against unauthorized access, alteration, disclosure, or destruction.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">4. Third-Party Services</h2>
              <p className="text-muted-foreground">
                Our platform may contain links to third-party websites and services. We are not responsible for the
                privacy practices of these external services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">5. Contact Us</h2>
              <p className="text-muted-foreground">
                If you have any questions about this Privacy Policy or our privacy practices, please contact us at
                privacy@pokerfinder.com.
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
