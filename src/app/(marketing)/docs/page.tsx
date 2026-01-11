import { Metadata } from 'next';
import Link from 'next/link';
import { Book, Rocket, Settings, Code, Shield, Users, Plug, HelpCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export const metadata: Metadata = {
  title: 'Documentation',
  description: 'Learn how to use CodeLens with our comprehensive documentation.',
};

const sections = [
  {
    icon: Rocket,
    title: 'Getting Started',
    description: 'Quick start guide to set up CodeLens in minutes',
    links: [
      { href: '#', label: 'Installation' },
      { href: '#', label: 'Connect your first repository' },
      { href: '#', label: 'Understanding reviews' },
    ],
  },
  {
    icon: Settings,
    title: 'Configuration',
    description: 'Customize CodeLens to match your workflow',
    links: [
      { href: '#', label: 'Review settings' },
      { href: '#', label: 'Custom rules' },
      { href: '#', label: 'Ignore patterns' },
    ],
  },
  {
    icon: Plug,
    title: 'Integrations',
    description: 'Connect with your favorite tools',
    links: [
      { href: '#', label: 'GitHub' },
      { href: '#', label: 'GitLab' },
      { href: '#', label: 'Bitbucket' },
      { href: '#', label: 'Slack' },
    ],
  },
  {
    icon: Code,
    title: 'API Reference',
    description: 'Build custom integrations with our API',
    links: [
      { href: '/api', label: 'API Overview' },
      { href: '#', label: 'Authentication' },
      { href: '#', label: 'Endpoints' },
    ],
  },
  {
    icon: Users,
    title: 'Team Management',
    description: 'Manage your team and permissions',
    links: [
      { href: '#', label: 'Inviting members' },
      { href: '#', label: 'Roles & permissions' },
      { href: '#', label: 'SSO setup' },
    ],
  },
  {
    icon: Shield,
    title: 'Security',
    description: 'Learn about our security practices',
    links: [
      { href: '/security', label: 'Security overview' },
      { href: '#', label: 'Data handling' },
      { href: '#', label: 'Compliance' },
    ],
  },
];

export default function DocsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">Documentation</h1>
          <p className="text-muted-foreground mb-8 text-lg">
            Everything you need to get started with CodeLens.
          </p>
          <div className="mx-auto max-w-md">
            <Input placeholder="Search documentation..." className="h-12 text-base" />
          </div>
        </div>

        <div className="bg-primary/5 mb-12 rounded-lg border p-6">
          <div className="flex items-start gap-4">
            <div className="bg-primary/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
              <Book className="text-primary h-5 w-5" />
            </div>
            <div>
              <h2 className="mb-1 font-semibold">New to CodeLens?</h2>
              <p className="text-muted-foreground mb-3 text-sm">
                Follow our quickstart guide to set up your first repository in under 5 minutes.
              </p>
              <Link href="#" className="text-primary text-sm font-medium hover:underline">
                Start the quickstart guide →
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <Card key={section.title}>
              <CardHeader>
                <div className="bg-muted mb-2 flex h-10 w-10 items-center justify-center rounded-lg">
                  <section.icon className="text-muted-foreground h-5 w-5" />
                </div>
                <CardTitle className="text-lg">{section.title}</CardTitle>
                <CardDescription>{section.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-muted-foreground hover:text-foreground text-sm hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 rounded-lg border p-6 text-center">
          <HelpCircle className="text-muted-foreground mx-auto mb-3 h-8 w-8" />
          <h2 className="mb-2 font-semibold">Need help?</h2>
          <p className="text-muted-foreground mb-4 text-sm">
            Can&apos;t find what you&apos;re looking for? Our support team is here to help.
          </p>
          <Link href="/support" className="text-primary text-sm font-medium hover:underline">
            Contact support →
          </Link>
        </div>
      </div>
    </div>
  );
}
