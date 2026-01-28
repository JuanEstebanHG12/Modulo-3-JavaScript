const inpNotas = document.getElementById('nombreNota')
const btnNotas = document.getElementById('agregarNota')
const listaNotas = document.getElementById('listaNotas')
const texto = document.getElementById('empty')

console.log(inpNotas);
console.log(btnNotas);
console.log(listaNotas);


let notas = JSON.parse(localStorage.getItem('notas')) || []

notas.forEach(element => {
    const li = document.createElement('li')
    li.textContent = element
    li.style.margin = '20px 0px'
    listaNotas.appendChild(li)
});

inpNotas.addEventListener('keyup', (e) => {
    if (!e.target.value.trim()) {
        texto.textContent = 'Ingresa un nombre'
    }
    else {
        texto.textContent = ''
    }

})
btnNotas.addEventListener('click', () => {
    if (inpNotas.value.trim()) {
        const li = document.createElement('li')
        li.textContent = inpNotas.value
        li.style.margin = '20px 0px'
        listaNotas.appendChild(li)
        console.log('Se agregó la nota con nombre: ', inpNotas.value);
        notas.push(inpNotas.value)
        localStorage.setItem('notas', JSON.stringify(notas))

        inpNotas.value = ''
        inpNotas.focus()

    } else {
        alert('No puedes agregar una nota sin nombre')
    }
})

listaNotas.addEventListener('click', (e) => {
    if (e.target.tagName == 'LI') {
        

        console.log('Se eliminó nota: ', e.target.value)
        
        listaNotas.removeChild(e.target)
    }
})


