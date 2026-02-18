
function saludar(nombre) {
  console.log("Hola " + nombre);
}
function procesarEntradaUsuario(callback) {
  var nombre = "Usuario"; 
  callback(nombre); 
}

procesarEntradaUsuario(saludar); 
