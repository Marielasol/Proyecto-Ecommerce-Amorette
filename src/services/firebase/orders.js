import { collection, addDoc } from "firebase/firestore";
import { db } from "./config";

const ordersRef = collection(db, "orders");

export async function createOrder({ buyer, items, total, email, phone }) {
  try{const docRef = await addDoc(ordersRef, {
      buyer,
      items,
      total,
      email,
      phone,
      timestamp: new Date()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error al crear la orden:", error);
    return null;
  }
}
