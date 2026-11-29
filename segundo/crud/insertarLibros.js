
db.libros.insertMany([
    {
        titulo: "El Hobbit",
        autor: "J.R.R. Tolkien",
        anyo: 1937,
        generos: ["Fantasía", "Aventura"],
        prestado: false
    },
    {
        titulo: "1984",
        autor: "George Orwell",
        anyo: 1949,
        generos: ["Distopía", "Ciencia ficción"],
        prestado: true
    }
]);
