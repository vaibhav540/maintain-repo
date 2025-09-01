import React from "react";
import { BrowserRouter as Router, useLocation } from "react-router-dom";
import { CustomThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import Layout from "./components/layout/Layout";
import MainRoutes from "./Routes/routes";
import { CssBaseline } from "@mui/material";
import "./styles/main.css";
import HeroLoginScreen from "./components/auth/HeroLoginScreen";

const AppContent = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === "/";
  const isMainPage = location.pathname === "/main";

  React.useEffect(() => {
    // Allow normal page scrolling on main/query pages so users can view previous results
    if (isMainPage) {
      document.body.style.overflowY = 'auto';
    } else {
      document.body.style.overflowY = '';
    }
    return () => {
      document.body.style.overflowY = '';
    };
  }, [isMainPage]);

  return (
    <>
      <CssBaseline enableColorScheme />
      {isLoginPage ? (
        <HeroLoginScreen />
      ) : (
        <Layout>
          <MainRoutes />
        </Layout>
      )}
    </>
  );
};

const App = () => {
  return (
    <CustomThemeProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </CustomThemeProvider>
  );
};

export default App;
