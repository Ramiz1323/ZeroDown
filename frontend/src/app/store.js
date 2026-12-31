import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/auth.slice'
import coursesReducer from '../features/courses/courses.slice'
import dashboardReducer from '../features/dashboard/dashboard.slice'
import notificationsReducer from '../features/notifications/notifications.slice'

export const store = configureStore({
    reducer:{
        auth: authReducer,
        courses: coursesReducer,
        dashboard: dashboardReducer,
        notifications: notificationsReducer,
    }
})