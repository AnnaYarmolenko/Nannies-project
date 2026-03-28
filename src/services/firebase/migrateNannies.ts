import { ref, push } from "firebase/database";
import { db } from "./firebase";
import data from "./babysitters.json"; 

const nanniesRef = ref(db, "nannies");

export async function migrateNannies() {
  for (const nanny of data) {
    await push(nanniesRef, nanny);
  }
  console.log("DONE ✅");
}