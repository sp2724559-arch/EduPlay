
import { signOut } from "firebase/auth";
import { auth } from "./firebase";

export const logoutUser = async () => {
  try {
    await signOut(auth);
    return true;
  } catch (error) {
    console.error("Logout error:", error);
    throw error;
  }
};
