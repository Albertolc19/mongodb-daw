// Script: eliminarPeliculas.js
// Este script realiza una copia de seguridad de la colección "peliculas"
// y luego la elimina de la base de datos "cine" usando APIs de Node (fs).

// --- Seleccionar la base de datos ---
/*
  En mongosh, puedes usar:
    use("cine")
  o, si prefieres ser explícito en scripts:
    const cine = db.getSiblingDB("cine");
    // y luego usar cine.peliculas ...
*/
const cine = db.getSiblingDB("cine");

// --- Dependencias de Node.js disponibles en mongosh ---
const fs = require("fs");
const path = require("path");

// --- Ruta del backup ---
const rutaBackup = path.resolve("./backup_peliculas.json");

// --- Obtener documentos ---
const peliculas = cine.peliculas.find().toArray();

// --- Guardar copia de seguridad (si hay algo que guardar) ---
if (peliculas.length > 0) {
  try {
    const dir = path.dirname(rutaBackup);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (fs.existsSync(rutaBackup)) {
      print(`⚠️ El archivo ${rutaBackup} ya existe. Se sobrescribirá.`);
    }

    fs.writeFileSync(
      rutaBackup,
      JSON.stringify(peliculas, null, 2),
      { encoding: "utf8" }
    );

    print(`✅ Copia de seguridad guardada en ${rutaBackup}`);
    print(`ℹ️ Películas exportadas: ${peliculas.length}`);
  } catch (err) {
    print(`❌ Error al guardar la copia de seguridad: ${err.message}`);
    // Si falla el backup, puedes decidir abortar aquí:
    // quit(1);
  }
} else {
  print("ℹ️ No se encontraron películas para guardar.");
}

// --- Eliminar la colección ---
try {
  const result = cine.peliculas.drop(); // devuelve true si elimina o si no existe en mongosh suele lanzar, por eso try/catch
  if (result) {
    print("🗑️ Colección 'peliculas' eliminada correctamente.");
  } else {
    print("⚠️ No se pudo eliminar la colección (puede que no exista).");
  }
} catch (err) {
  // Si ocurre un error al eliminar la colección, comprobamos si es porque
  // la colección no existe (mensajes como "ns not found" o "namespace not found").
  // En ese caso, mostramos un mensaje informativo y no interrumpimos el script.
  if (err && /ns not found|namespace not found/i.test(err.message)) {
    print("ℹ️ La colección 'peliculas' no existe. Nada que eliminar.");
  } else {
    print(`❌ Error al eliminar la colección: ${err.message}`);
  }
}