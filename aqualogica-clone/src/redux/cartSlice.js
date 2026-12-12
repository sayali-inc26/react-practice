
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cartItems: []
};

const cartSlice = createSlice({

    name: "cart",

    initialState,

    reducers: {

        // Add product to cart
        addToCart: (state, action) => {

            const {
                product,
                size,
                sizeLabel,
                unitPrice,
                originalPrice,
                weight
            } = action.payload;

            const cartId = `${product.id || product.title}-${size}`;

            const existingProduct = state.cartItems.find(
                (item) => item.cartId === cartId
            );

            if (existingProduct) {

                // Increase quantity if product already exists
                existingProduct.quantity += 1;

            } else {

                // Add new product
                state.cartItems.push({

                    cartId,

                    productId: product.id || product.title,

                    title: product.title,

                    image: product.image,

                    size,

                    sizeLabel,

                    weight,

                    unitPrice,

                    originalPrice,

                    quantity: 1

                });

            }

        },


        // Increase quantity
        increaseQuantity: (state, action) => {

            const item = state.cartItems.find(
                (item) => item.cartId === action.payload
            );

            if (item) {
                item.quantity += 1;
            }

        },


        // Decrease quantity
        decreaseQuantity: (state, action) => {

            const item = state.cartItems.find(
                (item) => item.cartId === action.payload
            );

            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }

        },


        // Remove product
        removeFromCart: (state, action) => {

            state.cartItems = state.cartItems.filter(
                (item) => item.cartId !== action.payload
            );

        },


        // Clear cart
        clearCart: (state) => {

            state.cartItems = [];

        }

    }

});

export const {
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
