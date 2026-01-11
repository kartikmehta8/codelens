'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Mail, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

export default function VerifyEmailPage() {
  const router = useRouter();
  const [isResending, setIsResending] = useState(false);

  const handleResend = async () => {
    setIsResending(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success('Email sent!', {
      description: 'A new verification email has been sent.',
    });
    setIsResending(false);
  };

  const handleContinue = () => {
    toast.success('Email verified!', {
      description: 'Your account is now active.',
    });
    router.push('/dashboard');
  };

  return (
    <div className="space-y-6 text-center">
      <div className="bg-primary/10 mx-auto flex h-16 w-16 items-center justify-center rounded-full">
        <Mail className="text-primary h-8 w-8" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">Verify your email</h1>
        <p className="text-muted-foreground">
          We&apos;ve sent a verification link to your email address. Please click the link to verify
          your account.
        </p>
      </div>

      <div className="space-y-3">
        <Button onClick={handleContinue} className="w-full">
          I&apos;ve verified my email
        </Button>

        <Button variant="outline" className="w-full" onClick={handleResend} disabled={isResending}>
          {isResending ? (
            <>
              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            'Resend verification email'
          )}
        </Button>
      </div>

      <p className="text-muted-foreground text-sm">
        Wrong email?{' '}
        <Link href="/signup" className="text-primary hover:underline">
          Sign up with a different email
        </Link>
      </p>
    </div>
  );
}
