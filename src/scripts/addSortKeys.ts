import { ref, get, update } from "firebase/database";
import { db } from "../services/firebase/firebase";

type Updates = Record<string, unknown>;

export async function addSortKeys() {
  const snap = await get(ref(db, "nannies"));

  if (!snap.exists()) return;

  const updates: Updates = {};

  snap.forEach((child) => {
    const data = child.val();
    const id = child.key;

    if (!id) return;

    updates[`nannies/${id}/price_sortKey`] =
      `${data.price_per_hour}_${id}`;

    updates[`nannies/${id}/rating_sortKey`] =
      `${data.rating}_${id}`;
  });

  await update(ref(db), updates);
  console.log("SORT KEYS ADDED ✅");
}