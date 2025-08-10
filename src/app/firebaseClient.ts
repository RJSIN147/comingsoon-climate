import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { firebaseConfig } from "./firebaseConfig";

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export async function saveEmailToFirestore(email: string): Promise<boolean> {
  try {
    await addDoc(collection(db, "email_subscribers"), {
      email,
      timestamp: serverTimestamp(),
      status: "subscribed",
    });
    return true;
  } catch (error) {
    console.error("Error adding email:", error);
    return false;
  }
}
