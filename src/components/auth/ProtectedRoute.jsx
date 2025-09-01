import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { hasPermission } from "../../utils/roleUtils";

const ProtectedRoute = ({ children, requiredPermission }) => {
  const accountDetails = useSelector((state) => state.account.accountDetails);
  const userRole = useSelector((state) => state.account.userRole);
  
  if (!accountDetails?.email) {
    alert("Kindly log in to your account to continue.");
    return <Navigate to="/" replace />;
  }

  // Check if user has required permission for this route
  if (requiredPermission && !hasPermission(userRole, requiredPermission)) {
    alert("You are not authorized to access this feature.");
    return <Navigate to="/main" replace />;
  }

  return children;
};

export default ProtectedRoute;