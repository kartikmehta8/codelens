import { Logo } from '@/components/ui/logo';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <div className="bg-primary hidden w-1/2 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Logo className="text-primary-foreground [&_span]:text-primary-foreground" />
        <div className="space-y-4">
          <blockquote className="text-primary-foreground text-xl font-medium">
            &ldquo;CodeLens has transformed our development workflow. We catch bugs before they
            become problems and ship with confidence.&rdquo;
          </blockquote>
          <div>
            <p className="text-primary-foreground font-medium">Sarah Chen</p>
            <p className="text-primary-foreground/70">Engineering Lead, TechCorp</p>
          </div>
        </div>
        <p className="text-primary-foreground/60 text-sm">
          &copy; {new Date().getFullYear()} CodeLens. All rights reserved.
        </p>
      </div>
      <div className="flex w-full flex-col items-center justify-center p-8 lg:w-1/2">
        <div className="mb-8 lg:hidden">
          <Logo size="lg" />
        </div>
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
