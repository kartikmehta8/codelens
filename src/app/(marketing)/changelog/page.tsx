import { Metadata } from 'next';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export const metadata: Metadata = {
  title: 'Changelog',
  description: 'See what is new in CodeLens. Latest updates, features, and improvements.',
};

const changelog = [
  {
    version: '2.4.0',
    date: 'January 10, 2024',
    tag: 'Latest',
    changes: [
      { type: 'feature', text: 'Added support for Bitbucket Cloud integration' },
      { type: 'feature', text: 'New team analytics dashboard with custom date ranges' },
      { type: 'improvement', text: 'Improved AI model accuracy for TypeScript projects' },
      { type: 'fix', text: 'Fixed issue with large PR reviews timing out' },
    ],
  },
  {
    version: '2.3.0',
    date: 'December 15, 2023',
    changes: [
      { type: 'feature', text: 'Custom review rules configuration' },
      { type: 'feature', text: 'Slack integration for review notifications' },
      { type: 'improvement', text: 'Faster review processing (avg 40% reduction)' },
      { type: 'fix', text: 'Fixed duplicate comments on amended commits' },
    ],
  },
  {
    version: '2.2.0',
    date: 'November 20, 2023',
    changes: [
      { type: 'feature', text: 'GitLab integration now available' },
      { type: 'feature', text: 'API keys for programmatic access' },
      { type: 'improvement', text: 'Better security vulnerability detection' },
      { type: 'improvement', text: 'Updated dashboard UI with new charts' },
    ],
  },
  {
    version: '2.1.0',
    date: 'October 25, 2023',
    changes: [
      { type: 'feature', text: 'Team roles and permissions' },
      { type: 'feature', text: 'SSO support for Enterprise plans' },
      { type: 'improvement', text: 'Reduced false positives by 35%' },
      { type: 'fix', text: 'Fixed webhook delivery issues' },
    ],
  },
  {
    version: '2.0.0',
    date: 'September 15, 2023',
    tag: 'Major',
    changes: [
      { type: 'feature', text: 'Completely redesigned dashboard' },
      { type: 'feature', text: 'New AI engine with GPT-4 integration' },
      { type: 'feature', text: 'Real-time review status updates' },
      { type: 'improvement', text: 'Support for monorepo configurations' },
      { type: 'improvement', text: '10x faster initial repository scanning' },
    ],
  },
];

const typeStyles = {
  feature: 'bg-green-100 text-green-700',
  improvement: 'bg-blue-100 text-blue-700',
  fix: 'bg-orange-100 text-orange-700',
};

const typeLabels = {
  feature: 'New',
  improvement: 'Improved',
  fix: 'Fixed',
};

export default function ChangelogPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">Changelog</h1>
          <p className="text-muted-foreground text-lg">
            See what&apos;s new in CodeLens. We ship updates regularly.
          </p>
        </div>

        <div className="space-y-12">
          {changelog.map((release, index) => (
            <div key={release.version}>
              <div className="mb-4 flex items-center gap-3">
                <h2 className="text-2xl font-bold">v{release.version}</h2>
                {release.tag && (
                  <Badge variant={release.tag === 'Latest' ? 'default' : 'secondary'}>
                    {release.tag}
                  </Badge>
                )}
              </div>
              <p className="text-muted-foreground mb-4 text-sm">{release.date}</p>
              <ul className="space-y-3">
                {release.changes.map((change, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Badge
                      className={`mt-0.5 shrink-0 ${typeStyles[change.type as keyof typeof typeStyles]}`}
                    >
                      {typeLabels[change.type as keyof typeof typeLabels]}
                    </Badge>
                    <span className="text-muted-foreground">{change.text}</span>
                  </li>
                ))}
              </ul>
              {index < changelog.length - 1 && <Separator className="mt-8" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
