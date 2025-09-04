console.log("HOLA")

/*METODOS DEL OBJETO DOCUMENT PARA SELECCIONAR DOCUMENTOS DEL DOM*/
let mainTitle = document .getElementById ("main-title");
console.log(mainTitle);

console.log(mainTitle.innerText);

mainTitle.innerText = "TITULO CAMBIADO"
console.log(mainTitle.innerText);

console.log("SELECCIONA POR CLASE");
let mainTexts = document .getElementsByClassName("main-text");
console.log (mainTexts[0].innerText);
console.log (mainTexts[2].innerText);

mainTexts[1].innerText = "Lorem";
