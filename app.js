// Proyecto Integrador Corto
fetch("https://jsonplaceholder.typicode.com/users")
    .then(resultado => resultado.json())
    .then(personas => {
        personas.forEach(cliente => {
            console.log(cliente.name);
        });
    })
    .catch(fallo => console.log(fallo));