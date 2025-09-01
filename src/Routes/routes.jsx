import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import Home from "../pages/Home";
import Main from "../components/Main";
import ImageTraining from "../pages/ImageTraining";
import UserManagementPage from "../pages/UserManagementPage";

const MainRoutes = () => {
  return (
    <Routes>
      <Route
        path="/main"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="/main/image-query"
        element={
          <ProtectedRoute requiredPermission="imageQuery">
            <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="/main/video-query"
        element={
          <ProtectedRoute requiredPermission="videoQuery">
           <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="/main/image-training"
        element={
          <ProtectedRoute requiredPermission="imageTraining">
           <ImageTraining/>
          </ProtectedRoute>
        }
      />
      <Route
        path="/main/manage-users"
        element={
          <ProtectedRoute requiredPermission="manageUsers">
           <UserManagementPage/>
          </ProtectedRoute>
        }
      />
     
    </Routes>
  );
};

export default MainRoutes;