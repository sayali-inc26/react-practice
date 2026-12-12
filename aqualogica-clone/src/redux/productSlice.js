import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({

    name: "product",

    initialState: {
        selectedProduct:""
    },

    reducers: {

        setProduct: (state,action) =>{
            state.selectedProduct = action.payload;
        }

    }
});

export const { setProduct } = productSlice.actions;

export default productSlice.reducer;