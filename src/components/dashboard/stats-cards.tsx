import { GitBranch, FileSearch, AlertTriangle, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const stats = [
  {
    title: 'Total Repositories',
    value: '12',
    change: '+2 this month',
    icon: GitBranch,
  },
  {
    title: 'Reviews This Week',
    value: '47',
    change: '+12% from last week',
    icon: FileSearch,
  },
  {
    title: 'Issues Found',
    value: '23',
    change: '-8% from last week',
    icon: AlertTriangle,
  },
  {
    title: 'Issues Resolved',
    value: '19',
    change: '83% resolution rate',
    icon: CheckCircle,
  },
];

export function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-muted-foreground text-sm font-medium">
              {stat.title}
            </CardTitle>
            <stat.icon className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-muted-foreground text-xs">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
