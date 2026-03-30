import {
  GithubAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import "./App.css";
import { useState } from "react";
import { auth } from "./firebase.init";
const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();
function App() {
  const [user, setUser] = useState(null);
  const handleLoginGoogle = () => {
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        console.log(result.user);
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleLoginGithub = () => {
    signInWithPopup(auth, githubProvider)
      .then((result) => {
        console.log(result.user);
        // const gitProvider=result.user;
        // if(!gitProvider.displayName){
        //   if(gitProvider.reloadUserInfo){
        //     const data=gitProvider.reloadUserInfo
        //   }
        // }
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleSignOut = () => {
    setUser(null);
  };
  return (
    <>
      <h1>Sipmle Dimple Auth</h1>
      {user ? (
        <button onClick={handleSignOut}>Sign out</button>
      ) : (
        <>
          <button onClick={handleLoginGoogle}>Google Sign In</button>
          <button onClick={handleLoginGithub}>Github sign in</button>
        </>
      )}
      {user && (
        <>
          <h1>{user.displayName}</h1>
          <h1>{user.email}</h1>
          <img src={user.photoURL} alt="Use avatar" />
        </>
      )}
    </>
  );
}

export default App;
