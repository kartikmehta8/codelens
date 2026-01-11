import { Metadata } from 'next';
import { Shield, Lock, Eye, Server, Key, FileCheck } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Security',
  description: 'Learn about the security measures CodeLens uses to protect your code and data.',
};

const securityFeatures = [
  {
    icon: Lock,
    title: 'Encryption',
    description: 'All data is encrypted at rest using AES-256 and in transit using TLS 1.3.',
  },
  {
    icon: Eye,
    title: 'Code Privacy',
    description:
      'Your code is processed in memory and never stored. Only review results are retained.',
  },
  {
    icon: Server,
    title: 'Infrastructure',
    description: 'Hosted on SOC 2 Type II certified infrastructure with 24/7 monitoring.',
  },
  {
    icon: Key,
    title: 'Access Control',
    description: 'Role-based access control and audit logs for all administrative actions.',
  },
  {
    icon: Shield,
    title: 'Vulnerability Testing',
    description: 'Regular penetration testing and vulnerability assessments by third parties.',
  },
  {
    icon: FileCheck,
    title: 'Compliance',
    description: 'GDPR compliant with data processing agreements available on request.',
  },
];

export default function SecurityPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">Security</h1>
          <p className="text-muted-foreground text-lg">
            We take the security of your code seriously. Learn about the measures we take to protect
            your data.
          </p>
        </div>

        <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {securityFeatures.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <div className="bg-primary/10 mb-2 flex h-12 w-12 items-center justify-center rounded-lg">
                  <feature.icon className="text-primary h-6 w-6" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-8">
          <Section title="How We Protect Your Code">
            <p>
              When you connect a repository to CodeLens, we only access the code necessary to
              perform reviews. We do not store your source code on our servers. Code is processed in
              isolated, ephemeral containers that are destroyed after each review.
            </p>
            <p>
              Review results, comments, and suggestions are stored securely but do not contain
              complete source code. We use tokenization and reference-based storage to minimize data
              exposure.
            </p>
          </Section>

          <Section title="Authentication & Access">
            <p>We support secure authentication methods including:</p>
            <ul>
              <li>OAuth 2.0 integration with GitHub, GitLab, and Bitbucket</li>
              <li>Two-factor authentication (2FA) for all accounts</li>
              <li>Single Sign-On (SSO) for Enterprise plans</li>
              <li>API keys with granular permissions and expiration</li>
            </ul>
          </Section>

          <Section title="Data Centers">
            <p>
              Our infrastructure is hosted in secure, SOC 2 Type II certified data centers. We use
              multiple availability zones to ensure high availability and data redundancy. All data
              centers are located in the United States and European Union.
            </p>
          </Section>

          <Section title="Incident Response">
            <p>
              We have a comprehensive incident response plan in place. In the event of a security
              incident, we will notify affected customers within 72 hours as required by GDPR. Our
              security team is available 24/7 to respond to potential threats.
            </p>
          </Section>

          <Section title="Responsible Disclosure">
            <p>
              We welcome security researchers to report vulnerabilities through our responsible
              disclosure program. Please report security issues to{' '}
              <a href="mailto:security@codelens.dev" className="text-primary hover:underline">
                security@codelens.dev
              </a>
              . We commit to acknowledging reports within 24 hours and providing updates on
              remediation progress.
            </p>
          </Section>

          <Section title="Questions?">
            <p>
              If you have questions about our security practices or need additional documentation
              for your compliance requirements, please contact our security team at{' '}
              <a href="mailto:security@codelens.dev" className="text-primary hover:underline">
                security@codelens.dev
              </a>
              .
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
      <div className="text-muted-foreground space-y-4 [&_li]:ml-4 [&_ul]:list-disc [&_ul]:space-y-1">
        {children}
      </div>
    </section>
  );
}
