import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';

type Theme = 'light' | 'dark';

interface AppearanceContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const AppearanceContext = createContext<AppearanceContextType | undefined>(undefined);

/**
 * Custom hook to easily access the appearance context.
 */
export const useAppearance = () => {
    const context = useContext(AppearanceContext);
    if (!context) {
        throw new Error('useAppearance must be used within an AppearanceProvider');
    }
    return context;
};

interface AppearanceProviderProps {
  children: ReactNode;
}

/**
 * Provides the appearance state to its children. It allows any component
 * to read or update the current theme.
 */
export const AppearanceProvider: React.FC<AppearanceProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('light');

  return (
    <AppearanceContext.Provider value={{ theme, setTheme }}>
      {children}
    </AppearanceContext.Provider>
  );
};
