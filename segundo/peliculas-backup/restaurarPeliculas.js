
// Script: restaurarPeliculas.js
// Este script restaura la colección "peliculas" en la base de datos "cine"
// a partir del archivo JSON de copia de seguridad creado previamente.

// --- Seleccionar la base de datos ---
const cine = db.getSiblingDB("cine");

// --- Dependencias de Node.js disponibles en mongosh ---
const fs = require("fs");
const path = require("path");

// --- Ruta del backup ---
const rutaBackup = path.resolve("./backup_peliculas.json");

// --- Comprobar si el archivo existe ---
if (!fs.existsSync(rutaBackup)) {
  print(`❌ No se encontró el archivo de copia de seguridad en: ${rutaBackup}`);
  print("ℹ️ No se ha realizado ninguna restauración.");
  quit(0);
}

// --- Leer y parsear el archivo JSON ---
let peliculas;
try {
  const contenido = fs.readFileSync(rutaBackup, { encoding: "utf8" });
  peliculas = JSON.parse(contenido);

  if (!Array.isArray(peliculas) || peliculas.length === 0) {
    print("⚠️ El archivo de backup está vacío o no contiene un array válido.");
    quit(0);
  }
} catch (err) {
  print(`❌ Error al leer o interpretar el archivo de backup: ${err.message}`);
  quit(1);
}

// --- Restaurar los documentos ---
try {
  const resultado = cine.peliculas.insertMany(peliculas);
  const numInsertados = Object.keys(resultado.insertedIds).length;

  print(`✅ Restauración completada. Documentos insertados: ${numInsertados}`);
} catch (err) {
  print(`❌ Error al insertar los documentos: ${err.message}`);
}
    