// Esta función revisa que el producto tenga un ID, un nombre y que el precio no sea menor a 0
function validar(id, nombre, precio) {
    if (!id || !nombre || precio === undefined) return false;
    if (typeof precio !== 'number' || precio < 0) return false;
    return true;
}

// Creamos un objeto vacío para guardar los productos válidos
const productos = {};

// Agregando productos manualmente con la validación de arriba
if (validar("01", "Monitor Gamer 24", 180)) {
    productos["01"] = { nombre: "Monitor Gamer 24\"", precio: 180 };
}
if (validar("02", "Teclado Mecánico RGB", 55)) {
    productos["02"] = { nombre: "Teclado Mecánico RGB", precio: 55 };
}
if (validar("03", "Fuente de Poder 650W", 75)) {
    productos["03"] = { nombre: "Fuente de Poder 650W", precio: 75 };
}
// Este de abajo no se va a agregar al objeto porque el precio es negativo y la validación da false
if (validar("04", "Mouse Gamer", -10)) {
    productos["04"] = { nombre: "Mouse Gamer", precio: -10 };
}

// Creamos un Set con números repetidos para ver cómo JavaScript borra los duplicados solo
const numeros = new Set([10, 20, 10, 30, 40, 20, 50]);
console.log("Set original:", numeros);

// Metemos el número 60 al Set usando .add
numeros.add(60);
console.log("Con el 60 agregado:", numeros);

// Con .has revisamos si el número 30 está guardado en el Set (devuelve true o false)
console.log("¿Existe el 30?:", numeros.has(30));

// Borramos el número 40 del Set usando .delete
numeros.delete(40);
console.log("Sin el 40:", numeros);

// Usamos un bucle for...of para recorrer el Set y mostrar cada número en la consola
console.log("Recorriendo el Set con for...of:");
for (const num of numeros) {
    console.log("Valor:", num);
}

// Creamos un Map para relacionar una categoría (clave) con un producto específico (valor)
const categorias = new Map();
categorias.set("Monitores", "Monitor Gamer 24");
categorias.set("Periféricos", "Teclado Mecánico RGB");
categorias.set("Componentes", "Fuente de Poder 650W");

console.log(" MOSTRANDO LOS DATOS");

// Recorremos el objeto de productos usando for...in para sacar las claves (IDs) y sus datos
console.log("Productos en el objeto:");
for (const id in productos) {
    console.log(`ID: ${id} - ${productos[id].nombre} ($${productos[id].precio})`);
}

// Recorremos otra vez el Set con for...of para mostrar los números únicos finales
console.log("Números únicos en el Set:");
for (const n of numeros) {
    console.log("Número:", n);
}

// Usamos forEach para recorrer el Map y mostrar de forma clara qué producto va en qué categoría
console.log("Categorías en el Map:");
categorias.forEach((producto, categoria) => {
    console.log(`Categoría: ${categoria} -> Producto: ${producto}`);
});

console.log("Pruebas con métodos de Object:");
// Object.keys saca solo los IDs (las llaves del objeto)
console.log("Claves:", Object.keys(productos));
// Object.values saca solo la información de los productos (los valores)
console.log("Valores:", Object.values(productos));
// Object.entries convierte el objeto en un array de pares [clave, valor]
console.log("Entradas:", Object.entries(productos));