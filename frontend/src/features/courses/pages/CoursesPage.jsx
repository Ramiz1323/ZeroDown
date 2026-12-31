import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import {
  createCourse,
  deleteCourse,
  enrollInCourse,
  fetchCourses,
} from "../courses.slice";
import { CourseForm } from "../components/CourseForm";
import CourseList from "../components/CourseList";
import { SkeletonHandoff } from "../../../shared/ui/LiquidPrimitives";

const CoursesPage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items, servedBy, statusMessage, error, loading } = useSelector(
    (state) => state.courses,
  );

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  async function handleCreateCourse(payload) {
    const action = await dispatch(createCourse(payload));
    return createCourse.fulfilled.match(action);
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium tracking-widest text-slate-400 uppercase">
            CURRICULUM
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Courses
          </h2>
        </div>

        {servedBy && (
          <span className="rounded-full border border-white/[0.08] bg-[#1c2230] px-3 py-1 font-mono text-[11px] text-slate-300">
            served by <strong className="font-semibold text-white">{servedBy}</strong>
          </span>
        )}
      </div>

      {user && (
        <CourseForm onCreate={handleCreateCourse} loading={loading.create} />
      )}

      {statusMessage && (
        <p
          role="status"
          className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-300"
        >
          {statusMessage}
        </p>
      )}
      {error && (
        <p
          role="alert"
          className="rounded-md border border-rose-500/30 bg-rose-500/15 px-4 py-2.5 text-xs font-medium text-rose-300"
        >
          {error}
        </p>
      )}

      <SkeletonHandoff
        loading={loading.list}
        skeleton={
          <div className="grid gap-4 md:grid-cols-2">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="stitch-card rounded-2xl p-5">
                <Skeleton height={18} width="60%" />
                <div className="mt-3 space-y-1.5">
                  <Skeleton height={12} />
                  <Skeleton height={12} width="82%" />
                </div>
                <div className="mt-5 flex gap-2">
                  <Skeleton height={28} width={68} />
                  <Skeleton height={28} width={68} />
                </div>
              </div>
            ))}
          </div>
        }
      >
        <CourseList
          courses={items}
          isAuthenticated={Boolean(user)}
          onEnroll={(id) => dispatch(enrollInCourse(id))}
          onDelete={(id) => dispatch(deleteCourse(id))}
        />
      </SkeletonHandoff>
    </section>
  );
};

export default CoursesPage;
