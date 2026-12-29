
import { createSlice } from '@reduxjs/toolkit'

const profileSlice = createSlice({
  name: 'profile',

  initialState: {
    profile: null,
    loading: false,
    updating: false,
    error: null
  },

  reducers: {
    setProfile: (state, action) => {
      state.profile = action.payload
    },

    updateProfile: (state, action) => {
      state.profile = {
        ...state.profile,
        ...action.payload
      }
    },

    clearProfile: (state) => {
      state.profile = null
    }
  }
})

export const {
  setProfile,
  updateProfile,
  clearProfile
} = profileSlice.actions

export default profileSlice.reducer
