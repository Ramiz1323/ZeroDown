import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { enrollInCourse, fetchCourseById } from "../courses.slice";

const CourseDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { selected, servedBy, statusMessage } = useSelector(
    (state) => state.courses,
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchCourseById(id));
    }
  }, [id, dispatch]);

  if (!selected) {
    return (
      <section>
        <p>Loading course details...</p>
        <Link to="/courses">Back to Courses</Link>
      </section>
    );
  }
  return (
    <section>
      <h2>{selected.title}</h2>
      <p>{selected.description}</p>
      <p>
        Level: <code>{selected.level}</code> | Instructor: {selected.instructor}
      </p>
      {servedBy && (
        <p>
          Served by Instance: <code>{servedBy}</code>
        </p>
      )}
      {user && (
        <button
          type="button"
          onClick={() => dispatch(enrollInCourse(selected._id))}
        >
          Enroll Now
        </button>
      )}
      {statusMessage && <p>{statusMessage}</p>}
      <p>
        <Link to="/courses">Back to Courses</Link>
      </p>
    </section>
  );
};

export default CourseDetailPage;
