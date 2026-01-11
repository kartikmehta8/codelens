import { Metadata } from 'next';
import { Users, Target, Heart, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about CodeLens, our mission, and the team behind the product.',
};

const values = [
  {
    icon: Target,
    title: 'Mission-Driven',
    description: 'We believe every developer deserves tools that help them write better code.',
  },
  {
    icon: Users,
    title: 'Developer-First',
    description: 'Built by developers, for developers. We understand your workflow.',
  },
  {
    icon: Heart,
    title: 'Quality Obsessed',
    description: 'We are committed to building the most accurate code review tool.',
  },
  {
    icon: Zap,
    title: 'Speed Matters',
    description: 'Fast feedback loops mean faster shipping. We optimize for speed.',
  },
];

const team = [
  { name: 'Alex Chen', role: 'CEO & Co-founder', initials: 'AC' },
  { name: 'Sarah Kim', role: 'CTO & Co-founder', initials: 'SK' },
  { name: 'Marcus Johnson', role: 'Head of Engineering', initials: 'MJ' },
  { name: 'Emily Rodriguez', role: 'Head of Product', initials: 'ER' },
  { name: 'David Park', role: 'Head of AI', initials: 'DP' },
  { name: 'Lisa Wang', role: 'Head of Design', initials: 'LW' },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold">About CodeLens</h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            We are on a mission to help development teams ship better code, faster. Founded in 2023,
            CodeLens uses advanced AI to automate code reviews and catch issues before they reach
            production.
          </p>
        </div>

        <section className="mb-16">
          <h2 className="mb-8 text-center text-2xl font-bold">Our Story</h2>
          <div className="text-muted-foreground space-y-4">
            <p>
              CodeLens was born out of frustration. As engineers at fast-growing startups, our
              founders experienced firsthand the pain of slow code reviews, missed bugs, and the
              constant pressure to ship faster without sacrificing quality.
            </p>
            <p>
              We realized that while AI was revolutionizing many industries, code review remained
              largely manual and time-consuming. So we set out to build the tool we wished we had:
              an AI-powered code reviewer that could provide instant, intelligent feedback on every
              pull request.
            </p>
            <p>
              Today, CodeLens helps thousands of developers write better code. Our AI has reviewed
              millions of lines of code, finding bugs and security vulnerabilities that would have
              otherwise slipped into production.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-8 text-center text-2xl font-bold">Our Values</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((value) => (
              <Card key={value.title}>
                <CardContent className="flex gap-4 pt-6">
                  <div className="bg-primary/10 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                    <value.icon className="text-primary h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-8 text-center text-2xl font-bold">Our Team</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <div key={member.name} className="flex items-center gap-4 rounded-lg border p-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {member.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{member.name}</p>
                  <p className="text-muted-foreground text-sm">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
