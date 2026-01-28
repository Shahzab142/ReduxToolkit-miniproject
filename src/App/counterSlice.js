import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
    name: 'counter',
    initialState: {
        value: 0
    },
    reducers: {
        increaseby1: (state) => {
            state.value += 1;
        },
        decreaseby1: (state) => {
            state.value -= 1;
        },
        increaseby10: (state) => {
            state.value += 10;
        },
        decreaseby10:(state)=>{
            state.value-=10;
        },
        increasebyValue:(state,actions)=>{
            state.value+=actions.payload
        }
    }
});

// Export actions
export const {increaseby1,increasebyValue,decreaseby1,increaseby10,decreaseby10}=counterSlice.actions
export default counterSlice.reducer;