import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "./config";

const colRef = collection(db, "services");

export async function getServices() {
  const snap = await getDocs(colRef);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getServicesByCategory(categoryId) {
  const q = query(colRef, where("category", "==", categoryId));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getServicesById(id) {
  const snap = await getDoc(doc(db, "services", id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}