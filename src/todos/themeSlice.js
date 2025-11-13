import { createSlice } from '@reduxjs/toolkit'
import React from 'react'

const themeSlice = createSlice({
    name: "theme",
    initialState: "light", //default theme
    reducers: {
        toggleTheme: (state) => (state === "light" ? "dark" : "light"), //toggle between light and dark
    },
});

export const { toggleTheme } = themeSlice.actions
export default themeSlice.reducer