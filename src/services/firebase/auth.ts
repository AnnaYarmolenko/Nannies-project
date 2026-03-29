import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";
import { ref, set, get } from "firebase/database";
import { db } from "./firebase";

type userProps={
  name?: string;
  email: string;
  password: string;
}

type DBUser = {
  name?: string;
  email: string;
};

export const registerUser = async ({ name, email, password }: userProps) => {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  const user = userCredential.user;

  await set(ref(db, `users/${user.uid}`), {
    name,
    email,
  });

  return user;
};

export const loginUser = async ({email, password}: userProps) => {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );
  return userCredential.user;
};

export const getUserData = async (uid: string): Promise<DBUser | null> => {
  const snapshot = await get(ref(db, `users/${uid}`));

  if (!snapshot.exists()) return null;

  return snapshot.val() as DBUser;
};