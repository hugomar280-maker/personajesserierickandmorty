document.addEventListener('DOMContentLoaded', () => {
    cargarPersonajes();
})

function cargarPersonajes(personajes) {
    const listaPersonajes = document.getElementById('listaPersonajes')
    fetch('https://rickandmortyapi.com/api/character')
        .then(respuesta => respuesta.json())
        .then(personajes => {
            console.log(personajes);
            listaPersonajes.innerHTML = '';
            personajes.results.forEach(personajes => {
                const targetaPersonajes = document.createElement('div');
                targetaPersonajes.classList.add('card');
                targetaPersonajes.innerHTML = `
                    <img src="${personajes.image}">
                    <div class="text">
                        <h3>${personajes.name}</h3>
                        <p>${personajes.status}</p>
                        <p>${personajes.species}</p>
                        <p>${personajes.type}</p>
                        <p>${personajes.gender}</p>
                        <p>${personajes.created}</p>
                    </div>
                `;
                listaPersonajes.appendChild(targetaPersonajes);
            })
            console.log(personajes);
        })
}