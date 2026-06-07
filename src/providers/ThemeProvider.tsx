import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type ForgeTheme = "light" | "dark";

type ThemeContextValue = {
    theme: ForgeTheme;
    setTheme: (theme: ForgeTheme) => void;
    toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

type ThemeProviderProps = {
    defaultTheme?: ForgeTheme;
    children: ReactNode;
};

export function ThemeProvider({ defaultTheme = "light", children }: ThemeProviderProps) {
    const [theme, setTheme] = useState<ForgeTheme>(defaultTheme);

    const value = useMemo(() => ({
        theme,
        setTheme,
        toggleTheme: () => {
            setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"))
        },
    }), [theme]);

    return (
      <ThemeContext.Provider value={value}>
        <div data-forge-theme={theme}>
          {children}
        </div>
      </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if(!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }

    return context;
}