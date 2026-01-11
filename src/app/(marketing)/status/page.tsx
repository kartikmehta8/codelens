import { Metadata } from 'next';
import { CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

export const metadata: Metadata = {
  title: 'Status',
  description: 'Check the current status of CodeLens services.',
};

const services = [
  { name: 'API', status: 'operational', uptime: 99.99 },
  { name: 'Web Application', status: 'operational', uptime: 99.98 },
  { name: 'Code Review Engine', status: 'operational', uptime: 99.95 },
  { name: 'GitHub Integration', status: 'operational', uptime: 99.99 },
  { name: 'GitLab Integration', status: 'operational', uptime: 99.97 },
  { name: 'Bitbucket Integration', status: 'operational', uptime: 99.96 },
  { name: 'Webhooks', status: 'operational', uptime: 99.94 },
  { name: 'Notifications', status: 'operational', uptime: 99.99 },
];

const incidents = [
  {
    date: 'January 10, 2024',
    title: 'Increased API latency',
    status: 'resolved',
    description: 'We experienced elevated API response times due to a database issue. Resolved.',
    duration: '23 minutes',
  },
  {
    date: 'December 28, 2023',
    title: 'GitLab integration delays',
    status: 'resolved',
    description: 'Some GitLab webhook events were delayed. All events have been processed.',
    duration: '45 minutes',
  },
];

const statusConfig = {
  operational: { icon: CheckCircle, label: 'Operational', color: 'text-green-600' },
  degraded: { icon: AlertCircle, label: 'Degraded', color: 'text-yellow-600' },
  outage: { icon: AlertCircle, label: 'Outage', color: 'text-red-600' },
  resolved: { icon: CheckCircle, label: 'Resolved', color: 'text-green-600' },
};

export default function StatusPage() {
  const allOperational = services.every((s) => s.status === 'operational');

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">System Status</h1>
          <p className="text-muted-foreground text-lg">
            Current status of CodeLens services and infrastructure.
          </p>
        </div>

        <Card
          className={`mb-8 ${allOperational ? 'border-green-200 bg-green-50' : 'border-yellow-200 bg-yellow-50'}`}
        >
          <CardContent className="flex items-center gap-4 pt-6">
            <CheckCircle
              className={`h-8 w-8 ${allOperational ? 'text-green-600' : 'text-yellow-600'}`}
            />
            <div>
              <p className="font-semibold">
                {allOperational ? 'All Systems Operational' : 'Some Systems Degraded'}
              </p>
              <p className="text-muted-foreground text-sm">
                Last updated: {new Date().toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Services</CardTitle>
            <CardDescription>Current status of all CodeLens services</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {services.map((service) => {
              const config = statusConfig[service.status as keyof typeof statusConfig];
              const StatusIcon = config.icon;
              return (
                <div key={service.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <StatusIcon className={`h-5 w-5 ${config.color}`} />
                    <span className="font-medium">{service.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-muted-foreground text-sm">{service.uptime}% uptime</span>
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      {config.label}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>90-Day Uptime</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-2 flex justify-between text-sm">
              <span>Overall</span>
              <span className="font-medium">99.97%</span>
            </div>
            <Progress value={99.97} className="h-3" />
            <p className="text-muted-foreground mt-2 text-sm">
              We maintain 99.9% uptime SLA for all paid plans.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Incidents</CardTitle>
            <CardDescription>Past incidents and their resolution status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {incidents.map((incident, index) => {
              const config = statusConfig[incident.status as keyof typeof statusConfig];
              return (
                <div key={index} className="border-muted border-l-2 pl-4">
                  <div className="mb-1 flex items-center gap-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      {config.label}
                    </Badge>
                    <span className="text-muted-foreground text-sm">{incident.date}</span>
                  </div>
                  <h3 className="font-medium">{incident.title}</h3>
                  <p className="text-muted-foreground text-sm">{incident.description}</p>
                  <p className="text-muted-foreground mt-1 flex items-center gap-1 text-xs">
                    <Clock className="h-3 w-3" />
                    Duration: {incident.duration}
                  </p>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
