'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Book, MessageSquare, Mail, FileQuestion, Zap, Shield, Users } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const categories = [
  { icon: Book, title: 'Documentation', description: 'Browse our guides', href: '/docs' },
  { icon: MessageSquare, title: 'Community', description: 'Join discussions', href: '#' },
  { icon: Mail, title: 'Email Support', description: 'Get in touch', href: '/contact' },
  { icon: FileQuestion, title: 'FAQ', description: 'Common questions', href: '#faq' },
];

const faqs = [
  {
    question: 'How do I connect my first repository?',
    answer:
      'After signing up, go to your dashboard and click "Add Repository". You will be prompted to authorize CodeLens with your Git provider (GitHub, GitLab, or Bitbucket). Once authorized, select the repositories you want to monitor.',
  },
  {
    question: 'What programming languages are supported?',
    answer:
      'CodeLens supports all major programming languages including JavaScript, TypeScript, Python, Java, Go, Ruby, PHP, C#, and many more. Our AI is trained on a diverse codebase and continuously improves.',
  },
  {
    question: 'How is my code kept secure?',
    answer:
      'We take security seriously. Your code is processed in isolated containers and never stored on our servers. Only review results are retained. All data is encrypted in transit and at rest. See our Security page for more details.',
  },
  {
    question: 'Can I customize the review rules?',
    answer:
      'Yes! Pro and Enterprise plans include custom review rules. You can enable/disable specific checks, set severity levels, and even write custom rules that match your team coding standards.',
  },
  {
    question: 'How do I cancel my subscription?',
    answer:
      'You can cancel your subscription anytime from your dashboard Settings > Billing. Your access will continue until the end of your billing period. We do not offer refunds for partial months.',
  },
  {
    question: 'Do you offer discounts for open source projects?',
    answer:
      'Yes! We offer free Pro plans for qualifying open source projects. Contact our team at opensource@codelens.dev with details about your project.',
  },
];

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    toast.info('Search functionality coming soon!');
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">How can we help?</h1>
          <p className="text-muted-foreground mb-8 text-lg">
            Search our knowledge base or browse categories below.
          </p>
          <form onSubmit={handleSearch} className="mx-auto max-w-xl">
            <div className="relative">
              <Search className="text-muted-foreground absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2" />
              <Input
                placeholder="Search for help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12 pl-10 text-base"
              />
            </div>
          </form>
        </div>

        <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.title} href={category.href}>
              <Card className="hover:bg-muted/50 h-full transition-colors">
                <CardContent className="flex flex-col items-center pt-6 text-center">
                  <category.icon className="text-primary mb-3 h-8 w-8" />
                  <h3 className="font-medium">{category.title}</h3>
                  <p className="text-muted-foreground text-sm">{category.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">Popular Topics</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <TopicCard
              icon={Zap}
              title="Getting Started"
              links={['Quick setup', 'First review', 'Dashboard tour']}
            />
            <TopicCard
              icon={Shield}
              title="Security"
              links={['Data handling', 'Compliance', 'Access control']}
            />
            <TopicCard
              icon={Users}
              title="Team"
              links={['Inviting members', 'Permissions', 'SSO setup']}
            />
          </div>
        </section>

        <section id="faq">
          <h2 className="mb-6 text-2xl font-bold">Frequently Asked Questions</h2>
          <Card>
            <CardContent className="pt-6">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </section>

        <Card className="mt-12">
          <CardHeader className="text-center">
            <CardTitle>Still need help?</CardTitle>
            <CardDescription>Our support team typically responds within 24 hours.</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center gap-4">
            <Button asChild>
              <Link href="/contact">Contact Support</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/docs">Browse Docs</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

interface TopicCardProps {
  icon: React.ElementType;
  title: string;
  links: string[];
}

function TopicCard({ icon: Icon, title, links }: TopicCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="bg-muted mb-2 flex h-10 w-10 items-center justify-center rounded-lg">
          <Icon className="text-muted-foreground h-5 w-5" />
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {links.map((link) => (
            <li key={link}>
              <Link
                href="#"
                className="text-muted-foreground hover:text-foreground text-sm hover:underline"
              >
                {link}
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
