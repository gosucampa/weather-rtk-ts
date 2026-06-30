import {createSlice} from "@reduxjs/toolkit";
import {fetchWeather} from "../api/weatherApi.ts";
import type {WeatherInfo} from "../../utils/types.ts";

const weatherSlice = createSlice({
    name: "weather",
    initialState: {} as WeatherInfo,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchWeather.fulfilled,(_state, action) => action.payload)
    }
})

export default weatherSlice.reducer;