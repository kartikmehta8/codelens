'use client';

import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const notificationSettings = [
  {
    category: 'Code Reviews',
    settings: [
      {
        id: 'review-complete',
        label: 'Review completed',
        description: 'When a code review finishes',
        enabled: true,
      },
      {
        id: 'issues-found',
        label: 'Issues found',
        description: 'When critical issues are detected',
        enabled: true,
      },
      {
        id: 'suggestions',
        label: 'New suggestions',
        description: 'When improvement suggestions are made',
        enabled: false,
      },
    ],
  },
  {
    category: 'Team',
    settings: [
      {
        id: 'member-joined',
        label: 'Member joined',
        description: 'When someone joins your team',
        enabled: true,
      },
      {
        id: 'member-left',
        label: 'Member left',
        description: 'When someone leaves your team',
        enabled: true,
      },
      {
        id: 'role-changed',
        label: 'Role changed',
        description: 'When a member role is updated',
        enabled: false,
      },
    ],
  },
  {
    category: 'Billing',
    settings: [
      {
        id: 'payment-success',
        label: 'Payment successful',
        description: 'When a payment is processed',
        enabled: true,
      },
      {
        id: 'payment-failed',
        label: 'Payment failed',
        description: 'When a payment fails',
        enabled: true,
      },
      {
        id: 'usage-limit',
        label: 'Usage limit warning',
        description: 'When approaching usage limits',
        enabled: true,
      },
    ],
  },
];

export default function NotificationSettingsPage() {
  const handleSave = () => {
    toast.success('Notification preferences saved', {
      description: 'Your notification settings have been updated.',
    });
  };

  return (
    <div className="space-y-6">
      {notificationSettings.map((category) => (
        <Card key={category.category}>
          <CardHeader>
            <CardTitle>{category.category}</CardTitle>
            <CardDescription>
              Configure notifications for {category.category.toLowerCase()}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {category.settings.map((setting) => (
              <div key={setting.id} className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor={setting.id}>{setting.label}</Label>
                  <p className="text-muted-foreground text-sm">{setting.description}</p>
                </div>
                <Switch id={setting.id} defaultChecked={setting.enabled} />
              </div>
            ))}
          </CardContent>
        </Card>
      ))}

      <Card>
        <CardHeader>
          <CardTitle>Email Digest</CardTitle>
          <CardDescription>Choose how often you want to receive email summaries</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Daily digest</Label>
              <p className="text-muted-foreground text-sm">
                Receive a daily summary of all activity
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Weekly report</Label>
              <p className="text-muted-foreground text-sm">Receive a weekly analytics report</p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave}>Save Preferences</Button>
    </div>
  );
}
