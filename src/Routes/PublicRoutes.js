import React from 'react';
import { checkLogin,  getLoggedInUserRole } from '../helper/AuthHelper';
import { Navigate, Outlet } from 'react-router-dom';
import { ROLES } from '../Constant/CommonConstant';
import { ADMIN_ROUTE, USER_ROUTE } from '../Constant/RouteConstant';

function PublicRoutes(props) {
    const isLoggedIn = checkLogin();
    const userRole = getLoggedInUserRole();

    if(isLoggedIn) return <Navigate to={userRole === ROLES.ADMIN ? ADMIN_ROUTE.DASHBOARD : USER_ROUTE.HOME} replace /> 
    return (
       <Outlet/>
    );
}

export default PublicRoutes;