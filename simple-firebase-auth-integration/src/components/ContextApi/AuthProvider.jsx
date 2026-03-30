import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "../../firebase.init";

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signInUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signWithGoogle = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };

  const signOutUser = () => {
    setLoading(true);
    return signOut(auth);
  };

  // useEffect(() => {
  //   //stp-01: setting observer
  //   //stp-02: set in a variable
  //   //stp-03: return and call the variable so that you can clear the ref
  // }, []);

  useEffect(() => {
    //set the observer on mount
    const unsubscribe = onAuthStateChanged(auth, (currentuser) => {
      console.log("current user in auth state change", currentuser);
      setUser(currentuser);
      setLoading(false);
    });
    //clear the obseerver on unmount
    return () => {
      unsubscribe();
    };
  }, []);

  //get current user info through observer
  // onAuthStateChanged(auth, (currentUser) => {
  //   if (currentUser) {
  //     console.log("inside observer", currentUser);
  //   } else {
  //     console.log("Outside the observer", currentUser);
  //   }
  // });

  const authInfo = {
    user,
    loading,
    createUser,
    signInUser,
    signWithGoogle,
    signOutUser,
  };
  // const authInfo = {
  //   user: "Nobin",
  // };

  return (
    <div>
      <AuthContext value={authInfo}>{children}</AuthContext>
    </div>
  );
};

export default AuthProvider;
