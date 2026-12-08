import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getApiErrorMessage } from '../services/api.js'
import { reservasService } from '../services/reservasService.js'

export function reservationsOverlap(first, second) {
  return first.startTime < second.endTime && first.endTime > second.startTime
}

function hasReservationConflict(reservations, reservation, ignoredId) {
  return reservations.some((item) =>
    item.id !== ignoredId &&
    item.date === reservation.date &&
    Number(item.table) === Number(reservation.table) &&
    reservationsOverlap(item, reservation),
  )
}

export const fetchReservations = createAsyncThunk(
  'reservations/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const { reservations } = await reservasService.list()
      return reservations
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

export const createReservation = createAsyncThunk(
  'reservations/create',
  async (reservation, { getState, rejectWithValue }) => {
    const currentReservations = getState().reservations.items
    if (hasReservationConflict(currentReservations, reservation)) {
      return rejectWithValue('Esa mesa ya está reservada en ese horario. Elige otra mesa u hora.')
    }

    try {
      const { reservation: savedReservation } = await reservasService.create(reservation)
      return savedReservation
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

export const updateReservation = createAsyncThunk(
  'reservations/update',
  async ({ id, changes }, { getState, rejectWithValue }) => {
    const currentReservations = getState().reservations.items
    if (hasReservationConflict(currentReservations, changes, id)) {
      return rejectWithValue('Esa mesa ya está reservada en ese horario. Elige otra mesa u hora.')
    }

    try {
      await reservasService.update(id, changes)
      return { id, changes }
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

export const removeReservation = createAsyncThunk(
  'reservations/remove',
  async (id, { rejectWithValue }) => {
    try {
      await reservasService.remove(id)
      return id
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

const reservasSlice = createSlice({
  name: 'reservations',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    lastCreatedReservation: null,
  },
  reducers: {
    reservationsLoaded: (state, action) => {
      state.items = action.payload
      state.status = 'succeeded'
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReservations.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchReservations.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchReservations.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
      .addCase(createReservation.fulfilled, (state, action) => {
        state.items.push(action.payload)
        state.lastCreatedReservation = action.payload
      })
      .addCase(updateReservation.fulfilled, (state, action) => {
        state.items = state.items.map((reservation) =>
          reservation.id === action.payload.id
            ? { ...reservation, ...action.payload.changes }
            : reservation,
        )
      })
      .addCase(removeReservation.fulfilled, (state, action) => {
        state.items = state.items.filter((reservation) => reservation.id !== action.payload)
      })
  },
})

export const { reservationsLoaded } = reservasSlice.actions
export const reservasReducer = reservasSlice.reducer
export default reservasSlice.reducer
