import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/auth.slice'
import coursesReducer from '../features/courses/courses.slice'

export const store = configureStore({
    reducer:{
        auth: authReducer,
        courses: coursesReducer

    }
})