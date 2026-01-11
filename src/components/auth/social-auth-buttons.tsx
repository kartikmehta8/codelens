'use client';

import { Github } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

export function SocialAuthButtons() {
  const handleSocialAuth = (provider: string) => {
    toast.info(`${provider} authentication coming soon!`);
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      <Button variant="outline" onClick={() => handleSocialAuth('GitHub')} className="w-full">
        <Github className="mr-2 h-4 w-4" />
        GitHub
      </Button>
      <Button variant="outline" onClick={() => handleSocialAuth('GitLab')} className="w-full">
        <GitLabIcon className="mr-2 h-4 w-4" />
        GitLab
      </Button>
    </div>
  );
}

function GitLabIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 01-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 014.82 2a.43.43 0 01.58 0 .42.42 0 01.11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0118.6 2a.43.43 0 01.58 0 .42.42 0 01.11.18l2.44 7.51L23 13.45a.84.84 0 01-.35.94z" />
    </svg>
  );
}
