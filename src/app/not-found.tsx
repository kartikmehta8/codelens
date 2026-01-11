'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft, Bug, Sparkles, GitBranch, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Logo } from '@/components/ui/logo';

const codeLines = [
  { num: 1, content: 'async function findPage(url: string) {', type: 'normal' },
  { num: 2, content: '  const routes = await fetchRoutes();', type: 'normal' },
  { num: 3, content: '  const page = routes.find(r => r.path === url);', type: 'normal' },
  { num: 4, content: '', type: 'normal' },
  { num: 5, content: '  if (!page) {', type: 'highlight' },
  { num: 6, content: "    throw new Error('PAGE_NOT_FOUND');", type: 'error' },
  { num: 7, content: '  }', type: 'highlight' },
  { num: 8, content: '', type: 'normal' },
  { num: 9, content: '  return page;', type: 'normal' },
  { num: 10, content: '}', type: 'normal' },
];

const reviewSteps = [
  { icon: Bug, text: 'Bug detected: Page not found', status: 'complete' },
  { icon: GitBranch, text: 'Tracing request path...', status: 'complete' },
  { icon: AlertTriangle, text: 'Error: Route does not exist', status: 'complete' },
  { icon: Sparkles, text: 'Generating suggestions...', status: 'active' },
];

const suggestions = [
  'Check if the URL was typed correctly',
  'The page may have been moved or deleted',
  'Try searching from the homepage',
  'Contact support if you believe this is an error',
];

export default function NotFound() {
  const [progress, setProgress] = useState(0);
  const [typedText, setTypedText] = useState('');

  const analysisText = 'Analyzing route configuration...';

  // Derive currentStep and showSuggestions from progress
  const currentStep = useMemo(() => {
    if (progress < 25) return 0;
    if (progress < 50) return 1;
    if (progress < 75) return 2;
    return 3;
  }, [progress]);

  const showSuggestions = progress >= 100;

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    if (progress < 100) {
      const textInterval = setInterval(() => {
        setTypedText((prev) => {
          if (prev.length >= analysisText.length) {
            return '';
          }
          return analysisText.slice(0, prev.length + 1);
        });
      }, 50);
      return () => clearInterval(textInterval);
    }
  }, [progress]);

  return (
    <div className="bg-background flex min-h-screen flex-col">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center px-4">
          <Logo />
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          <div className="mb-8 text-center">
            <div className="bg-destructive/10 text-destructive mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2">
              <Bug className="h-5 w-5" />
              <span className="font-mono text-sm">Error 404</span>
            </div>
            <h1 className="mb-2 text-4xl font-bold tracking-tight md:text-5xl">
              Oops! We found a bug.
            </h1>
            <p className="text-muted-foreground text-lg">
              Don&apos;t worry, our AI is already on the case.
            </p>
          </div>

          <div className="bg-card mb-8 overflow-hidden rounded-xl border shadow-lg">
            <div className="bg-muted/50 flex items-center justify-between border-b px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <span className="text-muted-foreground ml-2 font-mono text-sm">router.ts</span>
              </div>
              <Badge variant="destructive" className="animate-pulse">
                <AlertTriangle className="mr-1 h-3 w-3" />
                Issue Found
              </Badge>
            </div>

            <div className="grid md:grid-cols-2">
              <div className="border-r-0 border-b p-4 md:border-r md:border-b-0">
                <div className="mb-3 flex items-center gap-2">
                  <span className="text-sm font-medium">Source Code</span>
                </div>
                <div className="overflow-x-auto rounded-lg bg-slate-950 p-4">
                  <pre className="font-mono text-sm">
                    {codeLines.map((line) => (
                      <div
                        key={line.num}
                        className={`flex ${
                          line.type === 'error'
                            ? '-mx-4 bg-red-500/20 px-4'
                            : line.type === 'highlight'
                              ? '-mx-4 bg-yellow-500/10 px-4'
                              : ''
                        }`}
                      >
                        <span className="mr-4 w-6 text-right text-slate-500 select-none">
                          {line.num}
                        </span>
                        <span className={line.type === 'error' ? 'text-red-400' : 'text-slate-300'}>
                          {line.content}
                        </span>
                      </div>
                    ))}
                  </pre>
                </div>
              </div>

              <div className="p-4">
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles className="text-primary h-4 w-4" />
                  <span className="text-sm font-medium">AI Analysis</span>
                </div>

                <div className="mb-4">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground font-mono">
                      {progress < 100 ? typedText : 'Analysis complete!'}
                      {progress < 100 && <span className="animate-pulse">|</span>}
                    </span>
                    <span className="font-medium">{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>

                <div className="space-y-3">
                  {reviewSteps.map((step, index) => (
                    <div
                      key={index}
                      className={`flex items-center gap-3 rounded-lg border p-3 transition-all ${
                        index <= currentStep
                          ? 'border-primary/50 bg-primary/5'
                          : 'bg-muted/50 border-transparent opacity-50'
                      }`}
                    >
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full ${
                          index < currentStep
                            ? 'bg-green-100 text-green-600'
                            : index === currentStep
                              ? 'bg-primary/10 text-primary'
                              : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {index < currentStep ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <step.icon
                            className={`h-4 w-4 ${index === currentStep ? 'animate-pulse' : ''}`}
                          />
                        )}
                      </div>
                      <span className="text-sm">{step.text}</span>
                    </div>
                  ))}
                </div>

                {showSuggestions && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 mt-4 duration-500">
                    <div className="border-primary/50 bg-primary/5 rounded-lg border p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <Sparkles className="text-primary h-4 w-4" />
                        <span className="text-sm font-medium">AI Suggestions</span>
                      </div>
                      <ul className="space-y-2">
                        {suggestions.map((suggestion, i) => (
                          <li
                            key={i}
                            className="text-muted-foreground flex items-start gap-2 text-sm"
                          >
                            <CheckCircle2 className="text-primary mt-0.5 h-4 w-4 shrink-0" />
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Homepage
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/support">Get Help</Link>
            </Button>
          </div>

          <p className="text-muted-foreground mt-8 text-center text-sm">
            Fun fact: Even the best code reviewers encounter 404s. The key is handling them
            gracefully.
          </p>
        </div>
      </main>
    </div>
  );
}
