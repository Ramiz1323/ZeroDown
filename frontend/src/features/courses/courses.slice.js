import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { coursesApi } from "./courses.api";

export const fetchCourses = createAsyncThunk(
  "courses/fetchCourses",
  async (_, { rejectWithValue }) => {
    try {
      return await coursesApi.list();
    } catch (error) {
      return rejectWithValue(error.message || "Failed to fetch courses");
    }
  }
);

export const fetchCourseById = createAsyncThunk(
  "courses/fetchCourseById",
  async (id, { rejectWithValue }) => {
    try {
      return await coursesApi.getById(id);
    } catch (error) {
      return rejectWithValue(error.message || "Failed to fetch course");
    }
  }
);

export const createCourse = createAsyncThunk(
  "courses/createCourse",
  async (payload, { rejectWithValue }) => {
    try {
      return await coursesApi.create(payload);
    } catch (err) {
      return rejectWithValue(err.message || "Failed to create course");
    }
  }
);

export const deleteCourse = createAsyncThunk(
  "courses/deleteCourse",
  async (id, { rejectWithValue }) => {
    try {
      await coursesApi.remove(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to delete course");
    }
  }
);

export const enrollInCourse = createAsyncThunk(
  "courses/enrollInCourse",
  async (courseId, { rejectWithValue }) => {
    try {
      return await coursesApi.enroll(courseId);
    } catch (err) {
      return rejectWithValue(err.message || "Failed to enroll in course");
    }
  }
);

const initialState = {
  items: [],
  selected: null,
  servedBy: "",
  statusMessage: "",
  error: null,
  loading: {
    list: false,
    detail: false,
    create: false,
    delete: false,
    enroll: false,
  },
};

const coursesSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    clearCourseError(state) {
      state.error = null;
    },
    clearStatusMessage(state) {
      state.statusMessage = "";
    },
    clearSelectedCourse(state) {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchCourses
      .addCase(fetchCourses.pending, (state) => {
        state.loading.list = true;
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading.list = false;
        const payload = action.payload;
        state.items = Array.isArray(payload) ? payload : payload?.items ?? payload?.courses ?? [];
        state.servedBy = payload?.servedBy ?? "";
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading.list = false;
        state.error = action.payload ?? action.error.message;
      })

      // fetchCourseById
      .addCase(fetchCourseById.pending, (state) => {
        state.loading.detail = true;
        state.error = null;
      })
      .addCase(fetchCourseById.fulfilled, (state, action) => {
        state.loading.detail = false;
        const payload = action.payload;
        state.selected = payload?.course ?? payload ?? null;
        state.servedBy = payload?.servedBy ?? state.servedBy;
      })
      .addCase(fetchCourseById.rejected, (state, action) => {
        state.loading.detail = false;
        state.error = action.payload ?? action.error.message;
      })

      // createCourse
      .addCase(createCourse.pending, (state) => {
        state.loading.create = true;
        state.error = null;
        state.statusMessage = "";
      })
      .addCase(createCourse.fulfilled, (state, action) => {
        state.loading.create = false;
        const created = action.payload?.course ?? action.payload;
        if (created) {
          state.items.unshift(created);
        }
        state.statusMessage = action.payload?.message || "Course created";
      })
      .addCase(createCourse.rejected, (state, action) => {
        state.loading.create = false;
        state.error = action.payload ?? action.error.message;
      })

      // deleteCourse
      .addCase(deleteCourse.pending, (state) => {
        state.loading.delete = true;
        state.error = null;
        state.statusMessage = "";
      })
      .addCase(deleteCourse.fulfilled, (state, action) => {
        state.loading.delete = false;
        const deletedId = action.payload;
        state.items = state.items.filter(
          (item) => (item._id ?? item.id) !== deletedId
        );
        if ((state.selected?._id ?? state.selected?.id) === deletedId) {
          state.selected = null;
        }
        state.statusMessage = "Course deleted";
      })
      .addCase(deleteCourse.rejected, (state, action) => {
        state.loading.delete = false;
        state.error = action.payload ?? action.error.message;
      })

      // enrollInCourse
      .addCase(enrollInCourse.pending, (state) => {
        state.loading.enroll = true;
        state.error = null;
        state.statusMessage = "";
      })
      .addCase(enrollInCourse.fulfilled, (state, action) => {
        state.loading.enroll = false;
        const payload = action.payload;
        const updated = payload?.course ?? payload;
        const targetId = updated?._id ?? updated?.id ?? action.meta.arg;

        if (updated && typeof updated === "object") {
          state.items = state.items.map((item) =>
            (item._id ?? item.id) === targetId ? { ...item, ...updated } : item
          );
          if ((state.selected?._id ?? state.selected?.id) === targetId) {
            state.selected = { ...state.selected, ...updated };
          }
        } else {
          state.items = state.items.map((item) =>
            (item._id ?? item.id) === targetId ? { ...item, isEnrolled: true } : item
          );
          if ((state.selected?._id ?? state.selected?.id) === targetId) {
            state.selected = { ...state.selected, isEnrolled: true };
          }
        }

        state.statusMessage = payload?.message || "Enrolled in course";
      })
      .addCase(enrollInCourse.rejected, (state, action) => {
        state.loading.enroll = false;
        state.error = action.payload ?? action.error.message;
      });
  },
});

export default coursesSlice.reducer;