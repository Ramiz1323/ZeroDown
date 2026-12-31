import Skeleton from "react-loading-skeleton";
import { SkeletonHandoff } from "../../../shared/ui/LiquidPrimitives";

export function InfraOutput({ result, loading }) {
  if (!result && !loading) {
    return (
      <div className="stitch-card flex min-h-[120px] items-center rounded-2xl p-6 text-xs text-slate-400">
        Select an endpoint above to inspect live instance telemetry.
      </div>
    );
  }

  return (
    <div className="stitch-card rounded-2xl p-6">
      <div className="mb-3 flex items-center justify-between border-b border-white/[0.08] pb-2.5">
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${
              loading ? "animate-pulse bg-amber-400" : "bg-emerald-400"
            }`}
          />
          <span className="text-xs font-medium text-slate-200">
            {loading ? "Probing endpoint..." : "JSON Payload"}
          </span>
        </div>
        <span className="font-mono text-[11px] text-slate-500">
          application/json
        </span>
      </div>

      <SkeletonHandoff
        loading={loading}
        skeleton={
          <div className="space-y-2 py-1">
            <Skeleton height={14} width="35%" />
            <Skeleton height={14} width="65%" />
            <Skeleton height={14} width="52%" />
            <Skeleton height={14} width="78%" />
          </div>
        }
      >
        <pre className="overflow-x-auto rounded-lg border border-white/[0.06] bg-[#0d1016] p-4 font-mono text-xs leading-relaxed text-slate-200">
          {JSON.stringify(result, null, 2)}
        </pre>
      </SkeletonHandoff>
    </div>
  );
}
