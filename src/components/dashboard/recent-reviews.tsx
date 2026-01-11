import Link from 'next/link';
import { Clock, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MOCK_REVIEWS } from '@/lib/constants';
import type { Review } from '@/types';

const statusConfig = {
  pending: { icon: Clock, label: 'Pending', variant: 'secondary' as const },
  in_progress: { icon: Loader2, label: 'In Progress', variant: 'default' as const },
  completed: { icon: CheckCircle2, label: 'Completed', variant: 'secondary' as const },
  failed: { icon: AlertCircle, label: 'Failed', variant: 'destructive' as const },
};

export function RecentReviews() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Reviews</CardTitle>
        <CardDescription>Latest code reviews across your repositories</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {MOCK_REVIEWS.map((review) => (
          <ReviewItem key={review.id} review={review} />
        ))}
        <Link
          href="/dashboard/reviews"
          className="text-primary block text-center text-sm hover:underline"
        >
          View all reviews
        </Link>
      </CardContent>
    </Card>
  );
}

function ReviewItem({ review }: { review: Review }) {
  const config = statusConfig[review.status];
  const StatusIcon = config.icon;

  return (
    <div className="flex items-start justify-between gap-4 rounded-lg border p-4">
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center gap-2">
          <span className="text-muted-foreground font-mono text-sm">{review.repositoryName}</span>
          <span className="text-muted-foreground">#{review.pullRequestNumber}</span>
        </div>
        <p className="truncate font-medium">{review.pullRequestTitle}</p>
        {review.status === 'completed' && (
          <p className="text-muted-foreground mt-1 text-sm">
            {review.issuesFound} issues, {review.suggestionsCount} suggestions
          </p>
        )}
      </div>
      <Badge variant={config.variant} className="shrink-0">
        <StatusIcon
          className={`mr-1 h-3 w-3 ${review.status === 'in_progress' ? 'animate-spin' : ''}`}
        />
        {config.label}
      </Badge>
    </div>
  );
}
