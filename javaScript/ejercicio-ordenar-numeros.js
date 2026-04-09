function obtenerNumeros() {
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    let n3 = parseFloat(document.getElementById("num3").value);

    return [n1, n2, n3];
}

function mostrarMayor() {
    let nums = obtenerNumeros();
    let mayor = Math.max(...nums);
    document.getElementById("resultado").textContent = "Mayor: " + mayor;
}

function mostrarMenor() {
    let nums = obtenerNumeros();
    let menor = Math.min(...nums);
    document.getElementById("resultado").textContent = "Menor: " + menor;
}

function ordenarNumeros() {
    let nums = obtenerNumeros();
    nums.sort((a, b) => a - b);
    document.getElementById("resultado").textContent = "Ordenados de menor a mayor: " + nums.join(", ");
}

function ordenarDescendente() {
    let nums = obtenerNumeros();
    nums.sort((a, b) => b - a);
    document.getElementById("resultado").textContent = "Ordenados de mayor a menor: " + nums.join(", ");
}