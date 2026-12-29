import { Link } from "react-router-dom";

const CourseList = ({ courses, isAuthenticated, onEnroll, onDelete }) => {
  return (
    <ul>
      {courses.map((course) => (
        <li key={course._id}>
          <Link to={`/courses/${course._id}`}>
            <strong>{course.title}</strong>
          </Link>
          <span> - {course.description}</span>
          {isAuthenticated && (
            <>
              <button type="button" onClick={() => onEnroll(course._id)}>
                Enroll
              </button>
              <button type="button" onClick={() => onDelete(course._id)}>
                Delete
              </button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
};

export default CourseList;
