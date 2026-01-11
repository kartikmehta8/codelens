'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { PRICING_PLANS } from '@/lib/constants';

export function PricingSection() {
  return (
    <section id="pricing" className="bg-muted/30 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="text-muted-foreground text-lg">
            Start free and scale as you grow. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface PricingCardProps {
  plan: (typeof PRICING_PLANS)[number];
}

function PricingCard({ plan }: PricingCardProps) {
  return (
    <Card
      className={cn(
        'relative flex flex-col',
        plan.highlighted && 'border-primary shadow-primary/10 shadow-lg'
      )}
    >
      {plan.highlighted && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most Popular</Badge>
      )}
      <CardHeader className="text-center">
        <CardTitle className="text-xl">{plan.name}</CardTitle>
        <CardDescription className="min-h-[48px]">{plan.description}</CardDescription>
        <div className="pt-4">
          <span className="text-4xl font-bold">${plan.price}</span>
          {plan.price > 0 && <span className="text-muted-foreground">/{plan.interval}</span>}
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <ul className="mb-6 flex-1 space-y-3">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check className="text-primary mt-0.5 h-5 w-5 shrink-0" />
              <span className="text-muted-foreground text-sm">{feature}</span>
            </li>
          ))}
        </ul>
        <Button asChild variant={plan.highlighted ? 'default' : 'outline'} className="w-full">
          <Link href={plan.id === 'enterprise' ? '/contact' : '/signup'}>{plan.cta}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
