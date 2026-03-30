import React, { useContext } from "react";
import { FaGithub } from "react-icons/fa";

import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../../provider/AuthProvider";

const SocialLogin = () => {
  const { loginWithGoogle } = useContext(AuthContext);
  const handleGoogleLog = () => {
    loginWithGoogle()
      .then((result) => {
        // console.log(result.user);
      })
      .catch((err) => {
        console.log(err.message);
      });
  };

  return (
    <div>
      <h2 className="font-bold">Login With</h2>
      <div className="mt-5 flex flex-col gap-3">
        <button
          onClick={handleGoogleLog}
          className="btn btn-secondary w-full btn-outline"
        >
          <FcGoogle size={30} />
          Login With Google
        </button>
        <button className="btn btn-primary w-full btn-outline">
          <FaGithub size={30} />
          Login With Github
        </button>
      </div>
    </div>
  );
};

export default SocialLogin;
