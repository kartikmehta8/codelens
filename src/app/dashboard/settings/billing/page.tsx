'use client';

import { CreditCard, Download, Check } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { PRICING_PLANS } from '@/lib/constants';

export default function BillingSettingsPage() {
  const currentPlan = PRICING_PLANS[1];

  const handleUpgrade = () => {
    toast.info('Upgrade flow', {
      description: 'This would open the payment modal in production.',
    });
  };

  const handleDownload = () => {
    toast.success('Invoice downloaded', {
      description: 'Your invoice has been downloaded.',
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>You are currently on the {currentPlan.name} plan</CardDescription>
            </div>
            <Badge variant="default">{currentPlan.name}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">${currentPlan.price}</span>
            <span className="text-muted-foreground">/{currentPlan.interval}</span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span>Reviews used this month</span>
                <span className="font-medium">847 / Unlimited</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span>Repositories connected</span>
                <span className="font-medium">12 / Unlimited</span>
              </div>
              <Progress value={60} className="h-2" />
            </div>
          </div>

          <div className="flex gap-3">
            <Button onClick={handleUpgrade}>Upgrade to Enterprise</Button>
            <Button variant="outline">Manage Subscription</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payment Method</CardTitle>
          <CardDescription>Manage your payment information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="flex items-center gap-3">
              <div className="bg-muted flex h-10 w-10 items-center justify-center rounded-lg">
                <CreditCard className="text-muted-foreground h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">Visa ending in 4242</p>
                <p className="text-muted-foreground text-sm">Expires 12/2025</p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Update
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Billing History</CardTitle>
          <CardDescription>Download your past invoices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="divide-y">
            {[
              { date: 'Jan 1, 2024', amount: '$29.00', status: 'Paid' },
              { date: 'Dec 1, 2023', amount: '$29.00', status: 'Paid' },
              { date: 'Nov 1, 2023', amount: '$29.00', status: 'Paid' },
            ].map((invoice) => (
              <div
                key={invoice.date}
                className="flex items-center justify-between py-4 first:pt-0 last:pb-0"
              >
                <div>
                  <p className="font-medium">{invoice.date}</p>
                  <p className="text-muted-foreground text-sm">{invoice.amount}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary">
                    <Check className="mr-1 h-3 w-3" />
                    {invoice.status}
                  </Badge>
                  <Button variant="ghost" size="icon" onClick={handleDownload}>
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
