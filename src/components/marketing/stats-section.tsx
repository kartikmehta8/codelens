import { STATS } from '@/lib/constants';

export function StatsSection() {
  return (
    <section className="bg-muted/30 border-y py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-primary text-3xl font-bold md:text-4xl">{stat.value}</p>
              <p className="text-muted-foreground mt-1 text-sm md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
