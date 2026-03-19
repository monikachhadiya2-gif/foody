import { Button, TextField } from "@mui/material";
import { useFormik } from "formik";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as Yup from "yup";
import "react-toastify/dist/ReactToastify.css";
import { ROLES } from "../Constant/CommonConstant";
import { AUTH_ROUTE } from "../Constant/RouteConstant";

function Register(props) {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      fullName: Yup.string()
        .min(3, "Name must be at least 3 characters")
        .required("Full Name is required"),

      email: Yup.string()
        .email("Invalid email format")
        .required("Email is required"),

      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),

      confirmPassword: Yup.string()

        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required("Confirm Password is required"),
    }),

    onSubmit: (values, { resetForm }) => {
      const users = JSON.parse(localStorage.getItem("_users")) || [];

      // check if email already exists
      const isExist = users.find((user) => user.email === values.email);

      if (isExist) {
        toast.error("Email already registered ❌");
        return;
      }

      // const { cpassword, ...userData } = values;

      users.push({ ...values, role: ROLES.USER });
      localStorage.setItem("_users", JSON.stringify(users));

      toast.success("Registration successful 🎉");
      navigate(AUTH_ROUTE.LOGIN);
      resetForm();
    },
  });

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div
        className="card shadow p-4"
        style={{ width: "100%", maxWidth: "420px" }}
      >
        <h2 className="text-center fw-bold mb-2">
          <span className="text-success">F</span>
          <span className="text-warning">oo</span>
          <span className="text-success">dy</span>
        </h2>

        <p className="text-center text-muted mb-4">Create your account</p>

        <form onSubmit={formik.handleSubmit}>
          <TextField
            fullWidth
            label="Full Name"
            name="fullName"
            sx={{ mb: 3 }}
            value={formik.values.fullName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.fullName && Boolean(formik.errors.fullName)}
            helperText={formik.touched.fullName && formik.errors.fullName}
          />

          <TextField
            fullWidth
            label="Email Address"
            name="email"
            type="email"
            sx={{ mb: 3 }}
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            sx={{ mb: 3 }}
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.password && Boolean(formik.errors.password)}
            helperText={formik.touched.password && formik.errors.password}
          />

          <TextField
            fullWidth
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            sx={{ mb: 3 }}
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.confirmPassword &&
              Boolean(formik.errors.confirmPassword)
            }
            helperText={
              formik.touched.confirmPassword && formik.errors.confirmPassword
            }
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            sx={{ height: "50px" }}
          >
            Register
          </Button>

          <p className="text-center mt-3 mb-0">
            Already have an account?{" "}
            <Link to="/" className="text-success fw-bold">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
