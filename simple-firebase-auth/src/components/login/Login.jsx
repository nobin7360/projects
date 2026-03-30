import React, { useState } from "react";
import { auth } from "../../firebase/firebase.init";
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const googleProvider = new GoogleAuthProvider();

const Login = () => {
  const [user, setUser] = useState(null);
  const handleGoogleSignIn = () => {
    // console.log("google buttn cliked");
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        console.log(result.user);
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        console.log("Sign out succefully");
        setUser(null);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div>
      <h1>This is a login page</h1>
      {user ? (
        <button onClick={handleSignOut}>SignOut</button>
      ) : (
        <button onClick={handleGoogleSignIn}>Sign In with Google</button>
      )}

      {user && <h1>{user?.displayName}</h1>}
    </div>
  );
};

export default Login;
