products = [
    {
        id: 1,
        nombre: "Bolso",
        precio: 1000,

    },
    {
        id: 2,
        nombre: "Cartera",
        precio: 1000,

    },
    {
        id: 3,
        nombre: "Nevera",
        precio: 1000,

    },
]

const list = new Set([1,2,3,3,2,1,2,5,6,7,6,7])
list.add(8)
console.log(list);
console.log("Existe el 8? ", list.has(8));
list.delete(6)
console.log('Se elimina el 6 ', list);

for (const element of list) {
    console.log(element);
    
}


productsByCategory = new Map()




