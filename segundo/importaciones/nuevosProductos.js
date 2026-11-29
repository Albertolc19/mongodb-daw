
db.getCollection("productos 2027!").insertMany([
    {
        nombre: "Monitor 4K",
        precio: 299.99,
        categoria: "Pantalla",
        stock: 15,
        disponible: true
    },
    {
        nombre: "Auriculares Bluetooth",
        precio: 49.99,
        categoria: "Accesorio",
        stock: 30,
        disponible: true
    }
]);

print("Productos insertados correctamente");
