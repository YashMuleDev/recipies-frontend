import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AuthProvider from './context/AuthContext.jsx'
import { ThemeProvider } from '@mui/material/styles';
import { lightTheme, darkTheme } from './theme';
import React, { useState, createContext } from 'react';

export const ThemeModeContext = createContext({ toggleTheme: () => {}, mode: 'light' });

const Main = () => {
  const [mode, setMode] = useState('light');
  const toggleTheme = () => setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  return (
    <ThemeModeContext.Provider value={{ toggleTheme, mode }}>
      <ThemeProvider theme={mode === 'light' ? lightTheme : darkTheme}>
        <BrowserRouter>
          <AuthProvider>
            <App />
          </AuthProvider>
        </BrowserRouter>
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
};

createRoot(document.getElementById('root')).render(<Main />);
