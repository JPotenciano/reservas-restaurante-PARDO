import { configureStore } from '@reduxjs/toolkit'
import reservasReducer from './reservasSlice.js'

export const store = configureStore({
  reducer: {
    reservations: reservasReducer,
  },
})
