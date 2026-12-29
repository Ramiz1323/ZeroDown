import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createCourse, deleteCourse, enrollInCourse, fetchCourses } from "../courses.slice";
import { CourseForm } from "../components/CourseForm";
import CourseList from "../components/CourseList";

const CoursesPage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items, servedBy, statusMessage, error } = useSelector(
    (state) => state.courses,
  );

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  return (
    <section>
      <h2>Courses {servedBy && <small>(served by {servedBy})</small>}</h2>
      {user && (
        <CourseForm onCreate={(payload) => dispatch(createCourse(payload))} />
      )}

      {statusMessage && <p>{statusMessage}</p>}
      {error && <p>{error}</p>}

      <CourseList
        courses={items}
        isAuthenticated={Boolean(user)}
        onEnroll={(id) => dispatch(enrollInCourse(id))}
        onDelete={(id) => dispatch(deleteCourse(id))}
      />
    </section>
  );
};

export default CoursesPage;
