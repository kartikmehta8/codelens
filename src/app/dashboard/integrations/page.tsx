'use client';

import { Github, Check, X, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MOCK_INTEGRATIONS } from '@/lib/constants';
import type { Integration } from '@/types';

const integrationDetails = {
  github: {
    name: 'GitHub',
    description: 'Connect your GitHub repositories for automatic code reviews on pull requests.',
    icon: Github,
    color: 'bg-gray-900',
  },
  gitlab: {
    name: 'GitLab',
    description: 'Integrate with GitLab to review merge requests automatically.',
    icon: GitLabIcon,
    color: 'bg-orange-600',
  },
  bitbucket: {
    name: 'Bitbucket',
    description: 'Connect Bitbucket Cloud to enable code reviews on your repositories.',
    icon: BitbucketIcon,
    color: 'bg-blue-600',
  },
  slack: {
    name: 'Slack',
    description: 'Get notified about code review results directly in your Slack channels.',
    icon: SlackIcon,
    color: 'bg-purple-600',
  },
  jira: {
    name: 'Jira',
    description: 'Link code review issues to Jira tickets for better tracking.',
    icon: JiraIcon,
    color: 'bg-blue-700',
  },
};

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Integrations</h1>
        <p className="text-muted-foreground">
          Connect your development tools for a seamless workflow
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {MOCK_INTEGRATIONS.map((integration) => (
          <IntegrationCard key={integration.id} integration={integration} />
        ))}
      </div>
    </div>
  );
}

function IntegrationCard({ integration }: { integration: Integration }) {
  const details = integrationDetails[integration.provider];
  const Icon = details.icon;

  const handleConnect = () => {
    toast.info(`Connecting to ${details.name}...`, {
      description: 'This would redirect to OAuth flow in production.',
    });
  };

  const handleDisconnect = () => {
    toast.success(`${details.name} disconnected`, {
      description: 'You can reconnect at any time.',
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-start gap-4 space-y-0">
        <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${details.color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">{details.name}</CardTitle>
            <Badge variant={integration.status === 'connected' ? 'default' : 'secondary'}>
              {integration.status === 'connected' ? (
                <>
                  <Check className="mr-1 h-3 w-3" />
                  Connected
                </>
              ) : (
                <>
                  <X className="mr-1 h-3 w-3" />
                  Not connected
                </>
              )}
            </Badge>
          </div>
          <CardDescription className="mt-1">{details.description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {integration.status === 'connected' ? (
          <div className="flex items-center justify-between">
            <div className="text-muted-foreground text-sm">
              Connected as <span className="font-medium">{integration.accountName}</span>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <ExternalLink className="mr-2 h-4 w-4" />
                Manage
              </Button>
              <Button variant="outline" size="sm" onClick={handleDisconnect}>
                Disconnect
              </Button>
            </div>
          </div>
        ) : (
          <Button onClick={handleConnect} className="w-full">
            Connect {details.name}
          </Button>
        )}
      </CardContent>
    </Card>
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

function SlackIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M5.042 15.165a2.528 2.528 0 01-2.52 2.523A2.528 2.528 0 010 15.165a2.527 2.527 0 012.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 012.521-2.52 2.527 2.527 0 012.521 2.52v6.313A2.528 2.528 0 018.834 24a2.528 2.528 0 01-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 01-2.521-2.52A2.528 2.528 0 018.834 0a2.528 2.528 0 012.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 012.521 2.521 2.528 2.528 0 01-2.521 2.521H2.522A2.528 2.528 0 010 8.834a2.528 2.528 0 012.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 012.522-2.521A2.528 2.528 0 0124 8.834a2.528 2.528 0 01-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 01-2.523 2.521 2.527 2.527 0 01-2.52-2.521V2.522A2.527 2.527 0 0115.165 0a2.528 2.528 0 012.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 012.523 2.522A2.528 2.528 0 0115.165 24a2.527 2.527 0 01-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 01-2.52-2.523 2.526 2.526 0 012.52-2.52h6.313A2.527 2.527 0 0124 15.165a2.528 2.528 0 01-2.522 2.523h-6.313z" />
    </svg>
  );
}

function JiraIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M11.571 11.513H0a5.218 5.218 0 005.232 5.215h2.13v2.057A5.215 5.215 0 0012.575 24V12.518a1.005 1.005 0 00-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 005.215 5.214h2.129v2.058a5.218 5.218 0 005.215 5.214V6.758a1.001 1.001 0 00-1.001-1.001zM23.013 0H11.455a5.215 5.215 0 005.215 5.215h2.129v2.057A5.215 5.215 0 0024 12.483V1.005A1.001 1.001 0 0023.013 0z" />
    </svg>
  );
}
