import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB5N7eoZuNtQoS0qiRHHQUTL-FwOUQPWXI",
  authDomain: "nanny-services-bd826.firebaseapp.com",
  databaseURL: "https://nanny-services-bd826-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "nanny-services-bd826",
  storageBucket: "nanny-services-bd826.firebasestorage.app",
  messagingSenderId: "818369158299",
  appId: "1:818369158299:web:978cd63a6cdad0e1883a3e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);
