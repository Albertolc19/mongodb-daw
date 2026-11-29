const fs = require("fs");

// Seleccionar la base de datos espacio
const baseDatos = db.getSiblingDB("espacio");

// Ruta donde se guardará la copia de seguridad
const carpetaBackup = "D:/Tarde/Alberto NO TOCAR/Cosas importantes no borrar/Se quien eres no entres que te vas a arrepentir";
const archivoBackup = carpetaBackup + "/backup_investigacion.json";

// Comprobar si existe la colección
if (!baseDatos.getCollectionNames().includes("investigacion")) {
    print("ERROR: La colección investigacion no existe.");
} else {
    try {
        // Obtener todos los documentos
        const datosInvestigacion = baseDatos.investigacion.find().toArray();

        // Validar la estructura de los documentos
        const estructuraValida = datosInvestigacion.length > 0 &&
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
            print("ERROR: La estructura de los datos no es válida.");
        } else {
            // Crear la carpeta de destino si no existe
            if (!fs.existsSync(carpetaBackup)) {
                fs.mkdirSync(carpetaBackup, { recursive: true });
                print("Carpeta de backup creada correctamente.");
            }

            // Comprobar si el archivo ya existe
            if (fs.existsSync(archivoBackup)) {
                print("ERROR: El archivo de backup ya existe. No se sobrescribirá.");
                print("No se eliminará la colección.");
            } else {
                // Guardar la copia en formato JSON
                fs.writeFileSync(
                    archivoBackup,
                    JSON.stringify(datosInvestigacion, null, 2),
                    "utf8"
                );

                print("Copia de seguridad guardada correctamente en:");
                print(archivoBackup);

                // Eliminar la colección solo después de guardar la copia
                if (fs.existsSync(archivoBackup)) {
                    const eliminada = baseDatos.investigacion.drop();

                    if (eliminada) {
                        print("Colección investigacion eliminada correctamente.");
                    } else {
                        print("ERROR: No se pudo eliminar la colección.");
                    }
                } else {
                    print("ERROR: No se ha podido verificar el archivo. No se eliminará la colección.");
                }
            }
        }
    } catch (error) {
        print("ERROR durante el proceso: " + error.message);
        print("Si ha fallado la copia, la colección no se eliminará.");
    }
}
