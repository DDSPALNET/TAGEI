import { IMPACT_STATS, type ImpactMetric } from '../data/impactStats';
import { useInViewCountUp } from '../hooks/useInViewCountUp';

function MetricTile({ metric }: { metric: ImpactMetric }) {
  const { ref, value } = useInViewCountUp(metric.target);

  return (
    <div
      ref={ref}
      className="py-8 px-6 border border-white/15 bg-white/5 rounded-sm flex flex-col justify-between"
    >
      <div>
        <div className="font-heading text-4xl sm:text-5xl font-bold text-[#D4AF37] tabular-nums tracking-tight mb-2">
          {value}
          {metric.suffix}
        </div>
        <h3 className="font-heading text-base font-semibold text-white mb-2">
          {metric.label}
        </h3>
      </div>
      <p className="text-xs text-white/75 leading-relaxed">{metric.context}</p>
    </div>
  );
}

export function ImpactCounterSection() {
  return (
    <section
      aria-labelledby="impact-heading"
      className="bg-[#004b00] text-white py-16 lg:py-20 border-y border-[#003800]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37] mb-2">
            Statewide Scope
          </p>
          <h2 id="impact-heading" className="font-heading text-2xl sm:text-3xl font-bold text-white">
            Mobilizing Research and Institutions Across Kwara
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {IMPACT_STATS.map((metric) => (
            <MetricTile key={metric.id} metric={metric} />
          ))}
        </div>

        <p className="mt-6 text-xs text-white/65">
          Note: Scope figures reflect TAGEI’s institutional program design targets pending
          independent milestone verification and are editable in{' '}
          <code className="font-mono text-white/80">src/data/impactStats.ts</code>.
        </p>
      </div>
    </section>
  );
}
