const fs = require("fs");

// Seleccionar la base de datos espacio
const baseDatos = db.getSiblingDB("espacio");

// Ruta del archivo JSON de la copia de seguridad
const archivoBackup = "D:/Tarde/Alberto NO TOCAR/Cosas importantes no borrar/Se quien eres no entres que te vas a arrepentir/backup_investigacion.json";

try {
    // Comprobar si existe el archivo
    if (!fs.existsSync(archivoBackup)) {
        print("ERROR: No existe el archivo de backup.");
    } else {
        // Leer el contenido del archivo
        const contenido = fs.readFileSync(archivoBackup, "utf8");

        if (!contenido.trim()) {
            print("ERROR: El archivo de backup está vacío.");
        } else {
            // Convertir el JSON en datos JavaScript
            const datosInvestigacion = JSON.parse(contenido);

            // Validar la estructura
            const estructuraValida = Array.isArray(datosInvestigacion) &&
                datosInvestigacion.length > 0 &&
                datosInvestigacion.every(doc =>
                    doc &&
                    Array.isArray(doc.materiales) &&
                    doc.materiales.every(material =>
                        material &&
                        typeof material.nombre === "string" &&
                        typeof material.prioridad === "number"
                    )
                );

            if (!estructuraValida) {
                print("ERROR: La estructura del archivo JSON no es válida.");
            } else if (baseDatos.getCollectionNames().includes("investigacion")) {
                print("ERROR: La colección investigacion ya existe.");
                print("No se restaurará para evitar sobrescribir datos.");
            } else {
                const resultado = baseDatos.investigacion.insertMany(datosInvestigacion);
                print("Restauración realizada correctamente.");
                print("Documentos restaurados: " + Object.keys(resultado.insertedIds).length);
            }
        }
    }
} catch (error) {
    print("ERROR durante la restauración: " + error.message);
}
