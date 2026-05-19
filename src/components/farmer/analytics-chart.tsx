export const FarmerAnalyticsChart = ({
  title,
  points,
  prefix = ""
}: {
  title: string;
  points: Array<{ label: string; value: number }>;
  prefix?: string;
}) => {
  const max = Math.max(...points.map((point) => point.value), 1);

  return (
    <div className="card-surface space-y-5 p-6">
      <h3 className="text-xl font-semibold text-slate-950">{title}</h3>
      <div className="grid h-64 grid-cols-6 items-end gap-3">
        {points.map((point) => (
          <div key={point.label} className="flex h-full flex-col items-center justify-end gap-3">
            <div className="text-xs font-semibold text-slate-500">
              {prefix}
              {point.value}
            </div>
            <div className="relative flex h-full w-full items-end rounded-t-[24px] bg-emerald-50">
              <div
                className="w-full rounded-t-[24px] bg-gradient-to-t from-emerald-600 to-lime-300"
                style={{ height: `${(point.value / max) * 100}%` }}
              />
            </div>
            <div className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              {point.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
