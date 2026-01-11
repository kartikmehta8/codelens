import { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Clock, ArrowRight, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Join the CodeLens team and help us revolutionize code review.',
};

const openings = [
  {
    id: 1,
    title: 'Senior Full-Stack Engineer',
    department: 'Engineering',
    location: 'Remote (US/EU)',
    type: 'Full-time',
    description:
      'Build and scale our core platform. Work with Next.js, TypeScript, and PostgreSQL.',
  },
  {
    id: 2,
    title: 'Machine Learning Engineer',
    department: 'AI',
    location: 'Remote (US/EU)',
    type: 'Full-time',
    description: 'Improve our AI models for code analysis. Experience with LLMs required.',
  },
  {
    id: 3,
    title: 'Product Designer',
    department: 'Design',
    location: 'Remote (US/EU)',
    type: 'Full-time',
    description: 'Design intuitive experiences for developers. Strong portfolio required.',
  },
  {
    id: 4,
    title: 'Developer Advocate',
    department: 'Marketing',
    location: 'Remote (US/EU)',
    type: 'Full-time',
    description: 'Create content, speak at conferences, and engage with our developer community.',
  },
];

const perks = [
  'Competitive salary',
  'Unlimited PTO',
  'Remote-first culture',
  'Health, dental & vision',
  '$1,500 home office budget',
  'Learning budget',
  'Quarterly team retreats',
  'Parental leave',
];

export default function CareersPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold">Join Our Team</h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            We are building the future of code review. Join us and help developers everywhere write
            better code.
          </p>
        </div>

        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-bold">Why CodeLens?</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((perk) => (
              <div key={perk} className="bg-muted/50 rounded-lg border p-4 text-center">
                <p className="text-sm font-medium">{perk}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Open Positions</h2>
            <Badge variant="secondary">{openings.length} openings</Badge>
          </div>

          <div className="space-y-4">
            {openings.map((job) => (
              <Card key={job.id}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl">{job.title}</CardTitle>
                      <CardDescription className="mt-1">{job.description}</CardDescription>
                    </div>
                    <Button asChild>
                      <Link href={`/careers/${job.id}`}>
                        Apply
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-muted-foreground flex flex-wrap gap-4 text-sm">
                    <span className="flex items-center gap-1">
                      <Briefcase className="h-4 w-4" />
                      {job.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {job.type}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-muted/50 mt-16 rounded-lg p-8 text-center">
          <h2 className="mb-2 text-xl font-bold">Don&apos;t see a perfect fit?</h2>
          <p className="text-muted-foreground mb-4">
            We&apos;re always looking for talented people. Send us your resume and we&apos;ll keep
            you in mind.
          </p>
          <Button variant="outline" asChild>
            <Link href="mailto:careers@codelens.dev">Send General Application</Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
