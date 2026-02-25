import { createContext, useContext } from "react";

export const ThemeContext = createContext({
    themeMode: "light",
    darkTheme: () => {},
    lightTheme: () => {},
}) //default values are given..it can also be function

export const ThemeProvider = ThemeContext.Provider

export default function useTheme(){
    return useContext(ThemeContext) 
}