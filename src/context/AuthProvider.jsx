import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, getIdToken, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';

const AuthProvider = ({children}) => {
    const [loading, setLoading]=useState(true);
    const [user, setUser] = useState(null)

    const GoogleProvider = new GoogleAuthProvider()

    const createUser = (email, password)=> {
        setLoading(true);
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const signUser = (email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }
    const singOut=()=>{
        setLoading(true)
        return signOut(auth)
    }

    const signInWithGoogle = ()=>{
         setLoading(true)
         return signInWithPopup(auth,GoogleProvider);
    }

    useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
        });
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const logout = () => auth.signOut();

  const getFreshToken = async () => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      return await getIdToken(currentUser);
    } else {
      throw new Error('User not authenticated');
    }
  };

    const authInfo ={
        createUser,
        signUser,
        singOut,
        signInWithGoogle,
        loading,
        user,
        setUser,
        logout,
        getFreshToken
    }
    
    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;