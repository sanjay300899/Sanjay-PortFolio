import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  windowWidth: null,
  drawerOpen: null,
  selectedSection: "Home",
  theme: "Light",
};

const appSlice = createSlice({
    name: "app",
    initialState: initialState,
    reducers: {
        setWindowWidth: (state, action) => {
            state.windowWidth = action.payload.windowWidth
        },
        setDrawerOpen: (state, action) =>{
            state.drawerOpen = action.payload.drawerOpen
        },
        setSelectedSection: (state, action) => {
            state.selectedSection = action.payload.selectedSection
        },
        setTheme: (state, action) => {
            state.theme = action.payload.theme
        }
    }
})

export const { setWindowWidth, setDrawerOpen,setSelectedSection, setTheme } = appSlice.actions
export default appSlice.reducer