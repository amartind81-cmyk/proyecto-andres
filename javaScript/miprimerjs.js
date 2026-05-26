//mi primer archivo js
let myName='Marisol';
console.log(myName);
console.log(typeof(myName));
let edad=7;
console.log(typeof(edad));
let strEdad=String(edad); //realizo la operacion de Casting
console.log('He cambiado el tipo de la variable');
console.log(edad);
console.log(typeof(strEdad));
const pi=3.1416;
function saludar (){
    console.log("Hola");
   /* window.alert("Hola")
    document.write("Hola");*/
}
saludar();

//funcion auto invocada que hace la suma de dos parámetros
(function(a,b=2,c){
    let resultado=a+b+c;
    console.log(resultado);
})(5,undefined,3);


/*function sumar(a,b){
    return a+b;
}

let resultado=sumar(5,3);

console.log(resultado);*/


