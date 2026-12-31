import { Link } from "react-router-dom";
import {
  HoldToConfirmButton,
  LiquidHeartButton,
  MagneticButton,
} from "../../../shared/ui/LiquidPrimitives";

const CourseList = ({ courses, isAuthenticated, onEnroll, onDelete }) => {
  if (courses.length === 0) {
    return (
      <div className="stitch-card rounded-2xl p-8 text-center text-xs text-slate-400">
        No courses available yet.
      </div>
    );
  }

  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {courses.map((course) => (
        <li key={course._id}>
          <div className="stitch-card flex h-full flex-col justify-between rounded-2xl p-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <Link
                  to={`/courses/${course._id}`}
                  className="text-sm font-semibold tracking-tight text-white transition-colors hover:text-slate-300"
                >
                  {course.title}
                </Link>
                <LiquidHeartButton className="h-7 w-7 shrink-0 border-0 bg-transparent hover:bg-white/[0.06]" />
              </div>

              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                {course.description}
              </p>

              {(course.level || course.instructor) && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {course.level && (
                    <span className="rounded bg-[#1e2432] px-2 py-0.5 text-[11px] font-medium text-slate-300">
                      {course.level}
                    </span>
                  )}
                  {course.instructor && (
                    <span className="text-[11px] text-slate-400">
                      by {course.instructor}
                    </span>
                  )}
                </div>
              )}
            </div>

            {isAuthenticated && (
              <div className="mt-4 flex items-center gap-2 border-t border-white/[0.07] pt-3.5">
                <MagneticButton
                  type="button"
                  onClick={() => onEnroll(course._id)}
                  className="rounded-md border border-white/[0.08] bg-[#262e3d] px-3.5 py-1.5 text-xs font-medium text-slate-100 hover:bg-[#313b4e]"
                >
                  {course.isEnrolled ? "Enrolled" : "Enroll"}
                </MagneticButton>

                <HoldToConfirmButton
                  onConfirm={() => onDelete(course._id)}
                  className="rounded-md border border-rose-500/25 bg-rose-950/60 px-3.5 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-900/60"
                >
                  <span>Delete</span>
                </HoldToConfirmButton>
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default CourseList;
