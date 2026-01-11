import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Read the terms and conditions for using the CodeLens service.',
};

export default function TermsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <h1 className="mb-8 text-4xl font-bold">Terms of Service</h1>
      <p className="text-muted-foreground mb-8">Last updated: January 15, 2024</p>

      <div className="prose prose-gray max-w-none">
        <Section title="1. Agreement to Terms">
          <p>
            By accessing or using CodeLens, you agree to be bound by these Terms of Service. If you
            disagree with any part of these terms, you may not access our service.
          </p>
        </Section>

        <Section title="2. Description of Service">
          <p>
            CodeLens provides AI-powered code review services that analyze your code for bugs,
            security vulnerabilities, and best practice violations. Our service integrates with
            version control platforms to automatically review pull requests.
          </p>
        </Section>

        <Section title="3. User Accounts">
          <ul>
            <li>You must provide accurate and complete registration information</li>
            <li>You are responsible for maintaining the security of your account</li>
            <li>You must notify us immediately of any unauthorized access</li>
            <li>You may not share your account credentials with others</li>
          </ul>
        </Section>

        <Section title="4. Acceptable Use">
          <p>You agree not to:</p>
          <ul>
            <li>Use the service for any unlawful purpose</li>
            <li>Attempt to gain unauthorized access to our systems</li>
            <li>Interfere with or disrupt the service</li>
            <li>Upload malicious code or content</li>
            <li>Violate any applicable laws or regulations</li>
            <li>Resell or redistribute the service without authorization</li>
          </ul>
        </Section>

        <Section title="5. Intellectual Property">
          <p>
            You retain all rights to your code. We do not claim ownership of any code you submit for
            review. Our service, including our AI models, algorithms, and interface, remain our
            exclusive property.
          </p>
        </Section>

        <Section title="6. Payment Terms">
          <ul>
            <li>Paid plans are billed in advance on a monthly or annual basis</li>
            <li>All fees are non-refundable except as required by law</li>
            <li>We may change pricing with 30 days notice</li>
            <li>Failed payments may result in service suspension</li>
          </ul>
        </Section>

        <Section title="7. Service Availability">
          <p>
            We strive for 99.9% uptime but do not guarantee uninterrupted service. We may modify,
            suspend, or discontinue features with reasonable notice. Scheduled maintenance will be
            communicated in advance.
          </p>
        </Section>

        <Section title="8. Limitation of Liability">
          <p>
            CodeLens is provided &quot;as is&quot; without warranties of any kind. We are not liable
            for any indirect, incidental, or consequential damages. Our total liability is limited
            to the amount you paid us in the past 12 months.
          </p>
        </Section>

        <Section title="9. Termination">
          <p>
            Either party may terminate this agreement at any time. Upon termination, your right to
            use the service ceases immediately. We may retain certain data as required by law or for
            legitimate business purposes.
          </p>
        </Section>

        <Section title="10. Changes to Terms">
          <p>
            We may update these terms from time to time. We will notify you of significant changes
            via email or through the service. Continued use after changes constitutes acceptance of
            the new terms.
          </p>
        </Section>

        <Section title="11. Contact">
          <p>
            For questions about these Terms, contact us at{' '}
            <a href="mailto:legal@codelens.dev" className="text-primary hover:underline">
              legal@codelens.dev
            </a>
          </p>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
      <div className="text-muted-foreground space-y-4 [&_li]:ml-4 [&_ul]:list-disc [&_ul]:space-y-1">
        {children}
      </div>
    </section>
  );
}
