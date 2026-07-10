import React, { createContext, useEffect, useState } from "react"
import {
    createUserWithEmailAndPassword, getAuth, GoogleAuthProvider,
    signInWithEmailAndPassword, onAuthStateChanged, signInWithPopup, updateProfile,
    signOut
} from "firebase/auth"
import app from "../firebase/firebase.config";
import axios from "axios";

export const AuthContext = createContext();
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [accessToken, setAccessToken] = useState(localStorage.getItem("access-token"));
    const [loading, setLoading] = useState(true)
    const [wishlist, setWishlist] = useState(() => {
        if (typeof window === "undefined") return [];
        const savedWishlist = localStorage.getItem("wishlist");
        return savedWishlist ? JSON.parse(savedWishlist) : [];
    });

    useEffect(() => {
        if (typeof window !== "undefined") {
            localStorage.setItem("wishlist", JSON.stringify(wishlist));
        }
    }, [wishlist]);

    const toggleWishlist = (item) => {
        setWishlist((prev) => {
            const exists = prev.some((wishlistItem) => wishlistItem._id === item._id);
            if (exists) {
                return prev.filter((wishlistItem) => wishlistItem._id !== item._id);
            }
            return [...prev, item];
        });
    };

    const isWishlisted = (id) => wishlist.some((item) => item._id === id);

    // create an account
    const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password)
    }

    // sign up with gmail
    const signUpWithGmail = () => {
        setLoading(true);
        return signInWithPopup(auth, googleProvider);
    }

    // login with email & password
    const login = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password)
    }
    // logout
    const logOut = () => {
        setLoading(true);
        return signOut(auth);
    }
    // update
    const updateUserProfile = (name, photoURL) => {
        return updateProfile(auth.currentUser, {
            displayName: name, photoURL: photoURL
        }).then(() => {
            setUser({ ...auth.currentUser });
        });
    }
    // check user signedin
    useEffect(() => {

        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {

            setUser(currentUser);
            if (currentUser) {
                const userInfo = { email: currentUser.email }

                axios.post("https://foodapp-server-fs7m.onrender.com/jwt", userInfo)
                    .then((response) => {
                        // console.log(response.data.token);

                        if (response.data.token) {
                            localStorage.setItem('access-token', response.data.token);
                            setAccessToken(response.data.token);
                        }
                    })
                    .finally(() => setLoading(false));
            } else {
                localStorage.removeItem("access-token");
                setAccessToken(null);
                setLoading(false);
            }
        });
        return () => {
            return unsubscribe();
        }
    }, [])
    const authInfo = {
        user,
        createUser,
        signUpWithGmail,
        login,
        logOut,
        updateUserProfile,
        loading,
        accessToken,
        wishlist,
        toggleWishlist,
        isWishlisted
    }
    return (
        <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
    )
}
export default AuthProvider
