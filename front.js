const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        nombre: document.getElementById("nombre").value,
        telefono: document.getElementById("telefono").value,
        correo: document.getElementById("correo").value,
        mensaje: document.getElementById("mensaje").value
    };

    try {
        const respuesta = await fetch("http://localhost:3000/enviar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const resultado = await respuesta.json();

        alert(resultado.mensaje);
        formulario.reset();
    } catch (error) {
        console.log(error);
    }
});

// const boton = formulario.querySelector("button");

// boton.disabled = true;
// boton.innerText = "Enviando...";