/*
//¿que es catacode? es

//esta es una función normal, tiene un nombre

function getCopyRight(name,year){
    let copyright = name +"-" + year;
    return copyright;
}

let result = getCopyRight("Andres",2023);
console.log(result);
*/

/*
//esta es una función anónima, no tiene nombre, se asigna a una variable

let result = function(name, year = 2023) {
    let copyright = name +"-" + year;
    return copyright;
};
console.log(result("Andres"));
*/

/*
//esta es una función de orden superior, recibe otra función como argumento
let result = function(name, year, formatter) {
    let copyright = formatter(name, year);
    return copyright;
};

let formatter = function(name, year) {
    return name +" | " + year;
}

console.log(result("Andres",2023, formatter));
*/

//Este es un ejemplo de función autoejecutable, se ejecuta inmediatamente después de ser definida
(function(name, year) {
    console.log("OK");
})();


let hasPizza = false;

if (hasPizza == false) {
    console.log("No tengo pizza");
} else if (hasPizza == true) {
    console.log("Tengo pizza");
} else {
    console.log(hasPizza); 
}


let year = false;

if (year != true) {
    console.log("OK");
}


let company = "Openwebinars";
const year = 2023;

function getAcademyInfo() {
    let format = "From " + company;

    if (!year) {
        let format = "Make in " + company;
        return format;
    }

    return format;
}


let name = "Juan";

if (true) {
    let text = "Un texto cualquiera";
}
    
console.log(surname);
    


