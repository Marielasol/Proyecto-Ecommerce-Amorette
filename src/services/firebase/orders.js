export async function createOrder({ buyer, items, total }) {
  const order = {
    buyer,
    items: items.map(i => ({
      id: i.id,
      title: i.name,
      price: i.price,
      qty: i.qty,
    })),
    total,
    createdAt: serverTimestamp(),
    status: "generated",
  };
  const ref = await addDoc(collection(db, "orders"), order);
  return ref.id;
}