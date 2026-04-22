document.getElementById("agregar").addEventListener("click", function() {
    
    let nombre = document.getElementById("nombre").value;
    let nota = document.getElementById("nota").value;

    //Validacion
    if (nombre === "" || nota === "") {
        alert("Por favor, complete ambos campos.");
        return;
    }

    //Validacion de nombre: solo letras y espacios
    let regexNombre = /^[a-zA-Z\s]+$/;
    if (!regexNombre.test(nombre)) {
        alert("El nombre solo puede contener letras y espacios.");
        return;
    }

     //Validacion de nota: solo numeros floats y
     let regexNota = /^(\d+)(\.\d+)?$/;
     if (!regexNota.test(nota)) {
         alert("La nota debe ser un número decimal.");
         return;
     }

    let fila = document.createElement("tr");
    let c1 = document.createElement("td");
    c1.textContent = nombre;

    let c2 = document.createElement("td");
    c2.textContent = nota;

    let c3 = document.createElement("td");

    //Logica de estado
    if (nota >= 4.0) {
        c3.textContent = "Aprobado";
        c3.style.color = "green";
    } else {
        c3.textContent = "Reprobado";
        c3.style.color = "red";
    }
    //no permitir escribir decimales menores a 1.0
    if (nota <= 0.9) {
        alert("La nota debe ser un decimal mayor o igual a 1.0");
        return;
    }

    //No permitir escribir decimales mayores a 7.0
    if (nota > 7.0) {
        alert("La nota debe ser un decimal menor o igual a 7.0");
        return;
    }
    fila.appendChild(c1);
    fila.appendChild(c2);
    fila.appendChild(c3);
    document.getElementById("tabla").appendChild(fila);

    //Limpiar campos
    document.getElementById("nombre").value = "";
    document.getElementById("nota").value = "";
});