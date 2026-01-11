import { FileSearch, AlertTriangle, Lightbulb, MessageSquare, Plug, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MOCK_ACTIVITY } from '@/lib/constants';
import type { ActivityItem } from '@/types';

const typeIcons = {
  review: FileSearch,
  issue: AlertTriangle,
  suggestion: Lightbulb,
  comment: MessageSquare,
  integration: Plug,
  team: Users,
};

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest events from your team</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {MOCK_ACTIVITY.map((item) => (
          <ActivityItemComponent key={item.id} item={item} />
        ))}
      </CardContent>
    </Card>
  );
}

function ActivityItemComponent({ item }: { item: ActivityItem }) {
  const Icon = typeIcons[item.type];
  const timeAgo = getTimeAgo(item.timestamp);

  return (
    <div className="flex gap-3">
      <div className="bg-muted flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
        <Icon className="text-muted-foreground h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-medium">{item.title}</p>
        <p className="text-muted-foreground truncate text-sm">{item.description}</p>
        <p className="text-muted-foreground mt-1 text-xs">{timeAgo}</p>
      </div>
    </div>
  );
}

function getTimeAgo(timestamp: string): string {
  const now = new Date();
  const date = new Date(timestamp);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
  return `${Math.floor(seconds / 86400)} days ago`;
}
