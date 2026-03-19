import { useFormik } from "formik";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { ADMIN_ROUTE, USER_ROUTE } from "../Constant/RouteConstant";
import { ROLES } from "../Constant/CommonConstant";
import { Button, TextField } from "@mui/material";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { STORAGE_KEYS } from "../Constant/StorageConstant";

function Login(props) {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Email is required"),

      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    }),
    onSubmit: (values) => {
      const users = JSON.parse(localStorage.getItem("_users")) || [];
      const user = users.find(
        (u) => u.email === values.email && u.password === values.password,
      );
      if (!user) {
        toast.error("Invalid email or password ❌");
        return;
      }
      // localStorage.setItem("_login_flag", JSON.stringify(true));
      // localStorage.setItem("_login_user", JSON.stringify(user));

      localStorage.setItem(STORAGE_KEYS.LOGIN_FLAG, JSON.stringify(true));
      localStorage.setItem(STORAGE_KEYS.LOGIN_USER, JSON.stringify(user))
      toast.success("Login successful ✅");
      navigate(
        user?.role === ROLES.ADMIN ? ADMIN_ROUTE.DASHBOARD : USER_ROUTE.HOME,
      );
    },
  });
  return (
    <div className="container vh-100 d-flex justify-content-center align-item-center">
      <div
        className="card shadow p-4"
        style={{ width: "100%", maxWidth: "420px" }}
      >
        <h2 className="text-center fw-bold mb-2">
          <span className="text-success">F</span>
          <span className="text-warning">oo</span>
          <span className="text-success">dy</span>
        </h2>

        <p className="text-center text-muted mb-4">
          Welcome back! Please login
        </p>
        <form onSubmit={formik.handleSubmit}>
          <div>
            <TextField
              fullWidth
              variant="outlined"
              label="Email Address"
              type="email"
              name="email"
              sx={{ mb: 3 }}
              size="medium"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
            />
          </div>
          <div>
            <TextField
              fullWidth
              variant="outlined"
              label="Password Address"
              type="password"
              name="password"
              sx={{ mb: 3 }}
              size="medium"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
            />
          </div>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            className="login-btn"
            sx={{ height: "50px" }}
          >
            Login
          </Button>
          <p className="extra mt-4 text-center">
            {" "}
            Don't have an account?{" "}
            <Link to="/register" className="register-link">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
export default Login;
