import { useDispatch, useSelector } from "react-redux";
import { runInfraProbe } from "../dashboard.slice";
import { InfraOutput } from "../components/InfraOutput";
import { ProgressButton } from "../../../shared/ui/LiquidPrimitives";

const PROBES = [
  { path: "/instance", label: "GET /api/instance" },
  { path: "/health", label: "GET /api/health" },
  { path: "/readiness", label: "GET /api/readiness" },
  { path: "/slow?ms=2000", label: "GET /api/slow (2s delay)" },
  { path: "/test-error", label: "GET /api/test-error" },
];

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { lastResult, loading } = useSelector((state) => state.dashboard);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium tracking-widest text-slate-400 uppercase">
            RUNTIME TELEMETRY
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            DevOps Infrastructure Inspector
          </h2>
          <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
            Probe live backend instances, readiness checks, and simulated delays.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Zero-Downtime Ready
        </span>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {PROBES.map(({ path, label }) => (
          <ProgressButton
            key={path}
            type="button"
            loading={loading}
            loadingText="Probing..."
            onClick={() => dispatch(runInfraProbe(path))}
            className="rounded-md border border-white/[0.1] bg-[#161b24] px-3.5 py-2 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-[#1c2230] hover:text-white"
          >
            {label}
          </ProgressButton>
        ))}
      </div>

      <InfraOutput result={lastResult} loading={loading} />
    </section>
  );
};

export default DashboardPage;
