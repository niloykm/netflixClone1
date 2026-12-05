import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);

const app = isFirebaseConfigured ? initializeApp(firebaseConfig) : null;
const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;

function formatAuthError(error) {
  if (error?.code && typeof error.code === "string") {
    return error.code.includes("/")
      ? error.code.split("/")[1].replaceAll("-", " ")
      : error.code;
  }
  return error?.message || "Authentication failed";
}

const signup = async (name, email, password) => {
  if (!auth || !db) {
    toast.error("Firebase authentication is not configured.");
    return false;
  }
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(collection(db, "user"), {
      uid: user.uid,
      name,
      email,
      authProvider: "local",
    });
    return true;
  } catch (error) {
    toast.error(formatAuthError(error));
    return false;
  }
};

const login = async (email, password) => {
  if (!auth) {
    toast.error("Firebase authentication is not configured.");
    return false;
  }
  try {
    await signInWithEmailAndPassword(auth, email, password);
    return true;
  } catch (error) {
    toast.error(formatAuthError(error));
    return false;
  }
};

const logout = async () => {
  if (!auth) {
    return;
  }
  try {
    await signOut(auth);
  } catch (error) {
    toast.error(formatAuthError(error));
  }
};

export { auth, db, isFirebaseConfigured, login, logout, signup };
