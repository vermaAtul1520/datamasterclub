import { stats } from "@/lib/site-config";
import { SafeLogo } from "@/components/safe-logo";

export function StatsBand() {
  return (
    <section className="border-y border-border/60 bg-card/40">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-4 py-8 sm:px-6 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse gap-1">
            <dt className="text-sm text-muted-foreground">{stat.label}</dt>
            <dd className="flex items-center gap-2 font-heading text-2xl font-semibold text-foreground sm:text-3xl">
              {"logo" in stat && stat.logo && (
                <SafeLogo
                  src={stat.logo}
                  alt=""
                  width={stat.logoWidth}
                  height={stat.logoHeight}
                />
              )}
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
