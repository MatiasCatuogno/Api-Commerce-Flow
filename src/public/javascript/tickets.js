document.addEventListener("DOMContentLoaded", () => {
 const button = document.getElementById("tickets");

 button.addEventListener("click", async (e) => {
  e.preventDefault();

  const tid = button.dataset.tid;

  if (!cid) {
   alert("No se encuentra el carrito");
   return;
  }

  try {
   const response = await fetch(`/users/ticket/${tid}/`, {
    method: "GET",
    headers: {
     "Content-Type": "application/json",
    },
   });
   if (response.redirected) {
    window.location.href = response.url;
   } else {
    alert("Error al realizar la compra del carrito");
   }
  } catch (error) {
   console.error("Error al realizar la solicitud:", error);
   alert("Hubo un problema al realizar la compra del carrito");
  }
 });
});