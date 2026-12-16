const form = document.getElementById("registerForm");

form.addEventListener("submit", e => {
 e.preventDefault();

 const dataForm = new FormData(form);
 const object = {};

 dataForm.forEach((value, key) => {object[key] = value});

 fetch("/api/sessions/register",{
  method: "POST",
  body: JSON.stringify(object),
  headers: {
   "Content-Type": "application/json",
  }
 }).then(result => {
  if (result.status === 201) {
   result.json();
   alert("Usuario creado con éxito!");
   window.location.replace("/users/login");
  } else {
   alert("No se pudo crear el usuario!");
  }
 }).then(
  json => console.log(json));
});