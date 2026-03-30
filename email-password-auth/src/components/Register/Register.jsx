import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../../firebase/firebase.init";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";

const Register = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(" ");
  const [showPass, setShowPass] = useState(false);

  const handleRegister = (event) => {
    event.preventDefault();
    const nam = event.target.nam.value;
    const photo = event.target.photo.value;
    const email = event.target.email.value;
    const password = event.target.password.value;
    const terms = event.target.terms.checked;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).*$/;

    setError("");
    setSuccess(false);
    if (!passwordRegex.test(password)) {
      setError(
        "Your password must be at least one Uppercase, one lowercase, one special charecter"
      );
      return;
    }
    if (!terms) {
      setError("Please accept our terms & conditions.");
    }
    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log("after creation of a new user", result.user);
        setSuccess(true);
        event.target.reset();

        //update your profile
        const profile = {
          displayName: nam,
          photoURL: photo,
        };
        updateProfile(result.user, profile)
          .then(() => {})
          .catch();

        sendEmailVerification(result.user)
          .then(() => {
            alert("please verify your email address.");
          })
          .catch((error) => {});
      })
      .catch((error) => {
        console.log(error);
        setError(error.message);
      });
  };

  const handlePasswordShow = () => {
    setShowPass(!showPass);
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleRegister}>
              <fieldset className="fieldset">
                <label className="label">Name</label>
                <input
                  type="text"
                  name="nam"
                  className="input"
                  placeholder="Your Name"
                />
                <label className="label">Photo</label>
                <input
                  type="text"
                  name="photo"
                  className="input"
                  placeholder="photo link"
                />
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input"
                  placeholder="Email"
                />
                <label className="label">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    name="password"
                    className="input"
                    placeholder="Password"
                  />
                  <button
                    onClick={handlePasswordShow}
                    className="absolute top-3 right-6"
                  >
                    {showPass ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                <div>
                  <label className="label">
                    <input type="checkbox" name="terms" className="checkbox" />
                    Accept our terms and conditions!
                  </label>
                </div>
                <button className="btn btn-neutral mt-4">Register</button>
              </fieldset>
              {success && (
                <p className="text-md text-green-500">
                  Succesfully registered!
                </p>
              )}

              {error && <p className="text-md text-red-500">{error}</p>}
            </form>
            <p>
              Already have an account? Please{" "}
              <Link className="link text-blue-600" to="/login">
                Login
              </Link>{" "}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
