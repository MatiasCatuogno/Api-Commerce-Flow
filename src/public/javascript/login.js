const form = document.getElementById("loginForm");

form.addEventListener("submit", e => {
 e.preventDefault();

 const dataForm = new FormData(form);
 const object = {};

 dataForm.forEach((value, key) => {object[key] = value});

 fetch("/api/sessions/login", {
  method: "POST",
  body: JSON.stringify(object),
  headers: {
   "Content-Type": "application/json",
  },
 }).then((result) => {
  if (result.status === 200) {
   result.json()
   .then(json => {
    console.log(json);
    console.log("Cookies Generadas");
    console.log(document.cookie);

    alert("Login realizado con éxito");
   });

   window.location.replace("/users");
  } else if (result.status === 401) {
   console.log(result);
   alert("Login inválido revisa tus credenciales!");
  }
 });
});