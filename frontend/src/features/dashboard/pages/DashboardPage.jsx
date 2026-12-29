import { useDispatch, useSelector } from "react-redux";
import { runInfraProbe } from "../dashboard.slice";
import { InfraOutput } from "../components/InfraOutput";

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { lastResult, loading } = useSelector((state) => state.dashboard);

  return (
    <section>
      <h2>DevOps Infrastructure Inspector</h2>
      <div>
        <button
          type="button"
          disabled={loading}
          onClick={() => dispatch(runInfraProbe("/instance"))}
        >
          GET /api/instance
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => dispatch(runInfraProbe("/health"))}
        >
          GET /api/health
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => dispatch(runInfraProbe("/readiness"))}
        >
          GET /api/readiness
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => dispatch(runInfraProbe("/slow?ms=2000"))}
        >
          GET /api/slow (2s delay)
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => dispatch(runInfraProbe("/test-error"))}
        >
          GET /api/test-error
        </button>
      </div>
      <InfraOutput result={lastResult} loading={loading} />
    </section>
  );
};

export default DashboardPage;
