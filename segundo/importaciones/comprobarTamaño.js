
const doc = { nombre: "Xana", ciudad: "Figareo" };

print("Tamaño del documento: " + bsonsize(doc) + " bytes");

const docs = [
    { nombre: "Xana", ciudad: "Figareo" },
    { nombre: "Pelayo", ciudad: "Lloreo" }
];

let totalSize = 0;
docs.forEach(d => totalSize += bsonsize(d));

print("Tamaño total del lote: " + totalSize + " bytes");
