
import { createSlice } from "@reduxjs/toolkit";

const doctorSlice = createSlice({
    name: "doctor",

    initialState: {
        selectedDoctor: null
    },

    reducers: {
        setSelectedDoctor: (state, action) => {
            state.selectedDoctor = action.payload;
        }
    }
});

export const { setSelectedDoctor } = doctorSlice.actions;

export default doctorSlice.reducer;
