const nombre = prompt('Ingresa nombre')
const edad = Number(prompt('Ingresar edad'))

if (isNaN(edad)){
    console.error('Error: Por favor, ingresa una edad válida en números.')
}
else{
    
    edad < 18 ? alert(`Hola ${nombre}, eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`) : alert(`Hola ${nombre}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`)

}
