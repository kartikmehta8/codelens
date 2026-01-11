'use client';

import { useState } from 'react';
import {
  Search,
  Filter,
  Clock,
  CheckCircle2,
  Loader2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { MOCK_REVIEWS } from '@/lib/constants';
import type { Review } from '@/types';

const statusConfig = {
  pending: { icon: Clock, label: 'Pending', variant: 'secondary' as const },
  in_progress: { icon: Loader2, label: 'In Progress', variant: 'default' as const },
  completed: { icon: CheckCircle2, label: 'Completed', variant: 'secondary' as const },
  failed: { icon: AlertCircle, label: 'Failed', variant: 'destructive' as const },
};

export default function ReviewsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredReviews = MOCK_REVIEWS.filter((review) => {
    const matchesSearch = review.pullRequestTitle.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || review.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Reviews</h1>
        <p className="text-muted-foreground">View and manage all code reviews</p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
          <Input
            placeholder="Search reviews..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pull Request</TableHead>
              <TableHead className="hidden md:table-cell">Repository</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden sm:table-cell">Issues</TableHead>
              <TableHead className="hidden sm:table-cell">Suggestions</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredReviews.map((review) => (
              <ReviewRow key={review.id} review={review} />
            ))}
          </TableBody>
        </Table>
      </div>

      {filteredReviews.length === 0 && (
        <div className="text-muted-foreground py-12 text-center">No reviews found</div>
      )}
    </div>
  );
}

function ReviewRow({ review }: { review: Review }) {
  const config = statusConfig[review.status];
  const StatusIcon = config.icon;

  return (
    <TableRow>
      <TableCell>
        <div>
          <p className="font-medium">{review.pullRequestTitle}</p>
          <p className="text-muted-foreground text-sm md:hidden">{review.repositoryName}</p>
        </div>
      </TableCell>
      <TableCell className="hidden md:table-cell">
        <span className="font-mono text-sm">{review.repositoryName}</span>
        <span className="text-muted-foreground ml-1">#{review.pullRequestNumber}</span>
      </TableCell>
      <TableCell>
        <Badge variant={config.variant}>
          <StatusIcon
            className={`mr-1 h-3 w-3 ${review.status === 'in_progress' ? 'animate-spin' : ''}`}
          />
          {config.label}
        </Badge>
      </TableCell>
      <TableCell className="hidden sm:table-cell">{review.issuesFound}</TableCell>
      <TableCell className="hidden sm:table-cell">{review.suggestionsCount}</TableCell>
      <TableCell className="text-right">
        <Button variant="ghost" size="sm">
          <ExternalLink className="h-4 w-4" />
        </Button>
      </TableCell>
    </TableRow>
  );
}
