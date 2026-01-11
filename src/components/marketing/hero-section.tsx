import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="from-accent/30 absolute inset-0 -z-10 bg-gradient-to-b to-transparent" />

      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-6">
            Trusted by 50,000+ developers
          </Badge>

          <h1 className="text-foreground mb-6 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            AI-Powered Code Reviews in{' '}
            <span className="from-primary to-primary/60 bg-gradient-to-r bg-clip-text text-transparent">
              Seconds
            </span>
          </h1>

          <p className="text-muted-foreground mx-auto mb-8 max-w-2xl text-lg md:text-xl">
            Catch bugs, security vulnerabilities, and code smells before they reach production. Get
            instant, intelligent feedback on every pull request.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild className="w-full sm:w-auto">
              <Link href="/signup">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
              <Link href="#demo">
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </Link>
            </Button>
          </div>

          <p className="text-muted-foreground mt-4 text-sm">
            No credit card required. Free plan available.
          </p>
        </div>

        <div className="mt-16 md:mt-20">
          <HeroImage />
        </div>
      </div>
    </section>
  );
}

function HeroImage() {
  return (
    <div className="relative mx-auto max-w-5xl">
      <div className="from-primary/20 via-primary/10 to-primary/20 absolute -inset-4 rounded-xl bg-gradient-to-r blur-3xl" />
      <div className="bg-card relative overflow-hidden rounded-xl border shadow-2xl">
        <div className="bg-muted/50 flex items-center gap-2 border-b px-4 py-3">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500/80" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <div className="h-3 w-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-muted-foreground ml-2 text-sm">Pull Request #234</span>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <ReviewComment
              type="issue"
              file="src/auth/login.ts"
              line={42}
              message="Security: Password is being logged to console. Remove this line before production."
            />
            <ReviewComment
              type="suggestion"
              file="src/utils/helpers.ts"
              line={18}
              message="Consider using optional chaining here to prevent potential null reference errors."
            />
            <ReviewComment
              type="improvement"
              file="src/components/Button.tsx"
              line={7}
              message="This component could benefit from memoization to prevent unnecessary re-renders."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

interface ReviewCommentProps {
  type: 'issue' | 'suggestion' | 'improvement';
  file: string;
  line: number;
  message: string;
}

function ReviewComment({ type, file, line, message }: ReviewCommentProps) {
  const colors = {
    issue: 'border-l-red-500 bg-red-50',
    suggestion: 'border-l-yellow-500 bg-yellow-50',
    improvement: 'border-l-blue-500 bg-blue-50',
  };

  const labels = {
    issue: 'Issue',
    suggestion: 'Suggestion',
    improvement: 'Improvement',
  };

  return (
    <div className={`rounded-lg border-l-4 p-4 ${colors[type]}`}>
      <div className="mb-2 flex items-center gap-2">
        <Badge variant="secondary" className="text-xs">
          {labels[type]}
        </Badge>
        <span className="text-muted-foreground font-mono text-xs">
          {file}:{line}
        </span>
      </div>
      <p className="text-foreground text-sm">{message}</p>
    </div>
  );
}
