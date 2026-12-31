import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { ArrowLeft } from "lucide-react";
import { enrollInCourse, fetchCourseById } from "../courses.slice";
import {
  LiquidHeartButton,
  ProgressButton,
  SkeletonHandoff,
} from "../../../shared/ui/LiquidPrimitives";

const CourseDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { selected, servedBy, statusMessage, loading } = useSelector(
    (state) => state.courses,
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchCourseById(id));
    }
  }, [id, dispatch]);

  return (
    <section className="max-w-3xl space-y-5">
      <Link
        to="/courses"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Courses</span>
      </Link>

      <div className="stitch-card rounded-2xl p-6 sm:p-8">
        <SkeletonHandoff
          loading={!selected || loading.detail}
          skeleton={
            <div className="space-y-4">
              <Skeleton height={26} width="55%" />
              <Skeleton height={14} count={3} />
              <div className="flex gap-3 pt-2">
                <Skeleton height={20} width={90} />
                <Skeleton height={20} width={140} />
              </div>
              <Skeleton height={36} width={110} />
            </div>
          }
        >
          {selected && (
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium tracking-widest text-slate-400 uppercase">
                    COURSE OVERVIEW
                  </p>
                  <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
                    {selected.title}
                  </h2>
                </div>
                <LiquidHeartButton className="h-9 w-9 shrink-0 border-white/15 bg-[#1e2432]" />
              </div>

              <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">
                {selected.description}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-white/[0.08] py-3.5 text-xs text-slate-400">
                <span>
                  Level:{" "}
                  <strong className="font-medium text-slate-100">
                    {selected.level}
                  </strong>
                </span>
                <span>
                  Instructor:{" "}
                  <strong className="font-medium text-slate-100">
                    {selected.instructor}
                  </strong>
                </span>
                {servedBy && (
                  <span>
                    Instance:{" "}
                    <code className="font-mono text-[11px] text-slate-200">
                      {servedBy}
                    </code>
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {user && (
                  <ProgressButton
                    type="button"
                    loading={loading.enroll}
                    loadingText="Enrolling..."
                    onClick={() => dispatch(enrollInCourse(selected._id))}
                    className="rounded-md bg-white px-4 py-2 text-xs font-semibold text-[#0d1016] hover:bg-slate-200"
                  >
                    {selected.isEnrolled ? "Enrolled" : "Enroll Now"}
                  </ProgressButton>
                )}

                {statusMessage && (
                  <p className="text-xs font-medium text-emerald-400">
                    {statusMessage}
                  </p>
                )}
              </div>
            </div>
          )}
        </SkeletonHandoff>
      </div>
    </section>
  );
};

export default CourseDetailPage;
