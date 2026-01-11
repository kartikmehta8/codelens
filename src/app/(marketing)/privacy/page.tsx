import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Learn how CodeLens collects, uses, and protects your personal information.',
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <h1 className="mb-8 text-4xl font-bold">Privacy Policy</h1>
      <p className="text-muted-foreground mb-8">Last updated: January 15, 2024</p>

      <div className="prose prose-gray max-w-none">
        <Section title="Introduction">
          <p>
            At CodeLens, we take your privacy seriously. This Privacy Policy explains how we
            collect, use, disclose, and safeguard your information when you use our code review
            service.
          </p>
        </Section>

        <Section title="Information We Collect">
          <h3>Information You Provide</h3>
          <ul>
            <li>Account information (name, email, password)</li>
            <li>Profile information (avatar, bio, preferences)</li>
            <li>Payment information (processed securely by our payment provider)</li>
            <li>Repository access tokens (encrypted and stored securely)</li>
          </ul>

          <h3>Information Collected Automatically</h3>
          <ul>
            <li>Usage data (features used, pages visited)</li>
            <li>Device information (browser type, operating system)</li>
            <li>Log data (IP address, access times)</li>
          </ul>

          <h3>Code and Repository Data</h3>
          <p>
            We access your code only to perform code reviews. We do not store your code permanently
            and process it in memory. Review results are stored but code content is not retained
            after analysis.
          </p>
        </Section>

        <Section title="How We Use Your Information">
          <ul>
            <li>Provide and maintain our service</li>
            <li>Process code reviews and generate insights</li>
            <li>Send notifications about review results</li>
            <li>Improve our AI models (using anonymized, aggregated data only)</li>
            <li>Communicate about updates and new features</li>
            <li>Provide customer support</li>
          </ul>
        </Section>

        <Section title="Data Sharing">
          <p>We do not sell your personal information. We may share data with:</p>
          <ul>
            <li>Service providers (hosting, analytics, payment processing)</li>
            <li>Legal authorities when required by law</li>
            <li>Business partners with your consent</li>
          </ul>
        </Section>

        <Section title="Data Security">
          <p>
            We implement industry-standard security measures including encryption at rest and in
            transit, regular security audits, and access controls. However, no method of
            transmission over the Internet is 100% secure.
          </p>
        </Section>

        <Section title="Your Rights">
          <p>You have the right to:</p>
          <ul>
            <li>Access your personal data</li>
            <li>Correct inaccurate data</li>
            <li>Delete your account and data</li>
            <li>Export your data</li>
            <li>Opt-out of marketing communications</li>
          </ul>
        </Section>

        <Section title="Contact Us">
          <p>
            If you have questions about this Privacy Policy, please contact us at{' '}
            <a href="mailto:privacy@codelens.dev" className="text-primary hover:underline">
              privacy@codelens.dev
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
      <div className="text-muted-foreground [&_h3]:text-foreground space-y-4 [&_h3]:mt-4 [&_h3]:font-medium [&_li]:ml-4 [&_ul]:list-disc [&_ul]:space-y-1">
        {children}
      </div>
    </section>
  );
}
