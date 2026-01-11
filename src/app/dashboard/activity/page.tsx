'use client';

import { useState } from 'react';
import {
  FileSearch,
  AlertTriangle,
  Lightbulb,
  MessageSquare,
  Plug,
  Users,
  Filter,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { MOCK_ACTIVITY } from '@/lib/constants';
import type { ActivityItem } from '@/types';

const typeConfig = {
  review: { icon: FileSearch, label: 'Review', color: 'bg-blue-100 text-blue-700' },
  issue: { icon: AlertTriangle, label: 'Issue', color: 'bg-red-100 text-red-700' },
  suggestion: { icon: Lightbulb, label: 'Suggestion', color: 'bg-yellow-100 text-yellow-700' },
  comment: { icon: MessageSquare, label: 'Comment', color: 'bg-green-100 text-green-700' },
  integration: { icon: Plug, label: 'Integration', color: 'bg-purple-100 text-purple-700' },
  team: { icon: Users, label: 'Team', color: 'bg-cyan-100 text-cyan-700' },
};

export default function ActivityPage() {
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filteredActivity = MOCK_ACTIVITY.filter(
    (item) => typeFilter === 'all' || item.type === typeFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Activity</h1>
          <p className="text-muted-foreground">Track all events across your repositories</p>
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All activity</SelectItem>
            <SelectItem value="review">Reviews</SelectItem>
            <SelectItem value="issue">Issues</SelectItem>
            <SelectItem value="suggestion">Suggestions</SelectItem>
            <SelectItem value="integration">Integrations</SelectItem>
            <SelectItem value="team">Team</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="divide-y pt-6">
          {filteredActivity.map((item) => (
            <ActivityItemRow key={item.id} item={item} />
          ))}
          {filteredActivity.length === 0 && (
            <div className="text-muted-foreground py-12 text-center">No activity found</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ActivityItemRow({ item }: { item: ActivityItem }) {
  const config = typeConfig[item.type];
  const Icon = config.icon;
  const timeAgo = getTimeAgo(item.timestamp);

  return (
    <div className="flex gap-4 py-4 first:pt-0 last:pb-0">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${config.color}`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-medium">{item.title}</p>
            <p className="text-muted-foreground text-sm">{item.description}</p>
            {item.repository && (
              <Badge variant="outline" className="mt-2">
                {item.repository}
              </Badge>
            )}
          </div>
          <span className="text-muted-foreground shrink-0 text-sm">{timeAgo}</span>
        </div>
      </div>
    </div>
  );
}

function getTimeAgo(timestamp: string): string {
  const now = new Date();
  const date = new Date(timestamp);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}
