'use client';

import { useState } from 'react';
import { Plus, Search, Github, MoreVertical, Lock, Globe } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { MOCK_REPOSITORIES } from '@/lib/constants';
import type { Repository } from '@/types';

const providerIcons = {
  github: Github,
  gitlab: GitLabIcon,
  bitbucket: BitbucketIcon,
};

export default function RepositoriesPage() {
  const [search, setSearch] = useState('');

  const filteredRepos = MOCK_REPOSITORIES.filter((repo) =>
    repo.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Repositories</h1>
          <p className="text-muted-foreground">Manage your connected repositories</p>
        </div>
        <AddRepositoryDialog />
      </div>

      <div className="relative max-w-sm">
        <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
        <Input
          placeholder="Search repositories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredRepos.map((repo) => (
          <RepositoryCard key={repo.id} repository={repo} />
        ))}
      </div>

      {filteredRepos.length === 0 && (
        <Card className="py-12 text-center">
          <CardContent>
            <p className="text-muted-foreground">No repositories found</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function RepositoryCard({ repository }: { repository: Repository }) {
  const ProviderIcon = providerIcons[repository.provider];

  const handleRemove = () => {
    toast.success('Repository removed', {
      description: `${repository.fullName} has been disconnected.`,
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div className="flex items-center gap-2">
          <ProviderIcon className="text-muted-foreground h-5 w-5" />
          <div>
            <CardTitle className="text-base">{repository.name}</CardTitle>
            <CardDescription>{repository.fullName}</CardDescription>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>View details</DropdownMenuItem>
            <DropdownMenuItem>Configure rules</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive" onClick={handleRemove}>
              Remove
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2">
          {repository.isPrivate ? (
            <Badge variant="secondary">
              <Lock className="mr-1 h-3 w-3" />
              Private
            </Badge>
          ) : (
            <Badge variant="outline">
              <Globe className="mr-1 h-3 w-3" />
              Public
            </Badge>
          )}
        </div>
        <div className="text-muted-foreground mt-4 flex justify-between text-sm">
          <span>{repository.reviewCount} reviews</span>
          <span>{repository.issueCount} issues</span>
        </div>
      </CardContent>
    </Card>
  );
}

function AddRepositoryDialog() {
  const handleAdd = () => {
    toast.success('Repository connected!', {
      description: 'Your repository is now being monitored for pull requests.',
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Repository
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Repository</DialogTitle>
          <DialogDescription>
            Connect a repository to enable automatic code reviews.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 pt-4">
          <div className="space-y-2">
            {['acme/new-project', 'acme/api-v2', 'acme/docs'].map((repo) => (
              <button
                key={repo}
                onClick={handleAdd}
                className="hover:bg-muted flex w-full items-center gap-3 rounded-lg border p-3 text-left"
              >
                <Github className="text-muted-foreground h-5 w-5" />
                <span className="font-medium">{repo}</span>
              </button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function GitLabIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 01-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 014.82 2a.43.43 0 01.58 0 .42.42 0 01.11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0118.6 2a.43.43 0 01.58 0 .42.42 0 01.11.18l2.44 7.51L23 13.45a.84.84 0 01-.35.94z" />
    </svg>
  );
}

function BitbucketIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M2.65 3C2.3 3 2 3.3 2 3.65v.12l2.73 16.5c.07.42.43.73.85.73h13.05c.31 0 .59-.22.64-.52L22 3.77v-.12c0-.35-.3-.65-.65-.65H2.65zM14.1 15H9.9L8.85 9h6.3l-1.05 6z" />
    </svg>
  );
}
