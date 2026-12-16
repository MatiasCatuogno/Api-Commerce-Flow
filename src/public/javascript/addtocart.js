document.addEventListener("DOMContentLoaded", () => {
 const button = document.getElementById("addtocart");
 
 button.addEventListener("click", async (e) => {
  e.preventDefault();
 
  const cid = button.dataset.cartId;
  const pid = button.dataset.productId;
 
  if (!cid || !pid) {
   alert("Faltan datos para agregar al carrito");
   return;
  }
  try {
   const response = await fetch(`/api/carts/${cid}/product/${pid}`, {
    method: "POST",
    headers: {
     "Content-Type": "application/json",
    },
    body: JSON.stringify({ quantity: 1 }),
   });
   if (response.ok) {
    const result = await response.json();
    alert("Producto agregado al carrito correctamente");
   } else {
    alert("Error al agregar el producto al carrito");
   }
  } catch (error) {
   console.error("Error al realizar la solicitud:", error);
   alert("Hubo un problema al agregar el producto al carrito");
  }
 });
});