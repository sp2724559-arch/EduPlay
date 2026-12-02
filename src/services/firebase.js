
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC1uV5Z6TZqDdpFEzj9LNtEOT0fo_NwsvQ",
  authDomain: "eduplay-8b494.firebaseapp.com",
  projectId: "eduplay-8b494",
  storageBucket: "eduplay-8b494.firebasestorage.app",
  messagingSenderId: "719566461882",
  appId: "1:719566461882:web:ca63ed5ac27d5a51e8db83"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export default app;
