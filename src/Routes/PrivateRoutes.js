// import React, { useEffect } from "react";
// import { checkLogin, getLoggedInUser } from "../helper/AuthHelper";
// import { toast } from "react-toastify";
// import { Navigate, Outlet } from "react-router-dom";
// import { ADMIN_ROUTE, AUTH_ROUTE, USER_ROUTE } from "../Constant/RouteConstant";
// import { ROLES } from "../Constant/CommonConstant";

// function PrivateRoutes({role}) {
//   const isLoggedIn = checkLogin();
//   const userRole = getLoggedInUser();

//   useEffect(() => {
//     if (isLoggedIn) {
//       toast.warning("Please login to continue ⚠️");
//     }
//   }, [isLoggedIn]);
//   return <Navigate to={AUTH_ROUTE.LOGIN} replace />;

//   if (role && userRole !== role) {
//     <Navigate
//       to={userRole === ROLES.ADMIN ? ADMIN_ROUTE.DASHBOARD : USER_ROUTE.HOME}
//       replace
//     />;
//   }
//   return <Outlet />;

// }

// export default PrivateRoutes;

import React, { useEffect } from "react";
import { checkLogin, getLoggedInUser } from "../helper/AuthHelper";
import { toast } from "react-toastify";
import { Navigate, Outlet } from "react-router-dom";
import { ADMIN_ROUTE, AUTH_ROUTE, USER_ROUTE } from "../Constant/RouteConstant";
import { ROLES } from "../Constant/CommonConstant";

function PrivateRoutes({ role }) {
  const isLoggedIn = checkLogin();
  const user = getLoggedInUser();
  const userRole = user?.role;

  useEffect(() => {
    if (!isLoggedIn) {
      toast.warning("Please login to continue ⚠️");
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return <Navigate to={AUTH_ROUTE.LOGIN} replace />;
  }

  if (role && userRole !== role) {
    return (
      <Navigate
        to={userRole === ROLES.ADMIN ? ADMIN_ROUTE.DASHBOARD : USER_ROUTE.HOME}
        replace
      />
    );
  }

  return <Outlet />;
}

export default PrivateRoutes;
