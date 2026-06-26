class Tarea {
    constructor(id, titulo, completada = false) {
        this.id = id;
        this.titulo = titulo;
        this.completada = completada;
    }


    toggleEstado() {
        this.completada = !this.completada;
    }
}


class GestorTareas {
    constructor() {
        this.tareas = [];
    }

    agregarTarea(titulo) {
        if (!titulo || titulo.trim() === "") {
            console.log("⚠️ El título no puede estar vacío.");
            return;
        }

        const nuevoId = this.tareas.length + 1;
        const nuevaTarea = new Tarea(nuevoId, titulo.trim());
        this.tareas.push(nuevaTarea);
    }


    listarTareas() {
        if (this.tareas.length === 0) {
            console.log("No hay tareas cargadas.");
            return;
        }

        this.tareas.forEach((tarea) => {
            const estado = tarea.completada ? "✅ Completada" : "❌ Pendiente";
            console.log(`${tarea.id}. ${tarea.titulo} - ${estado}`);
        });
    }


    buscarPorTitulo(titulo) {
        return this.tareas.find((tarea) => tarea.titulo === titulo);
    }


    listarCompletadas() {
        return this.tareas.filter((tarea) => tarea.completada === true);
    }
}

function cargarTareas() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const tareasIniciales = [
                new Tarea(1, "Sacar a pasear a lobo", true),
                new Tarea(2, "Comprar comida para lobo", false),
                new Tarea(3, "No procastinar en youtube", false),
            ];
            resolve(tareasIniciales);
        }, 2000);
    });
}


function cargarUsuarios() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const usuarios = ["Bruno", "Emanuel", "Pablo"];
            resolve(usuarios);
        }, 2000);
    });
}


function mostrarTitulos(gestor) {
    const titulos = gestor.tareas.map((tarea) => tarea.titulo);
    console.log("\n Títulos de las tareas:");
    console.log(titulos);
}


function mostrarCompletadas(gestor) {
    console.log("\n Tareas completadas:");
    const completadas = gestor.listarCompletadas();
    completadas.forEach((tarea) => {
        console.log(`- ${tarea.titulo}`);
    });
}



function mostrarLista(tareas) {
    tareas.forEach((tarea) => {
        const estado = tarea.completada ? "✅ Completada" : "❌ Pendiente";
        console.log(`${tarea.id}. ${tarea.titulo} - ${estado}`);
    });
}



async function main() {
    const gestor = new GestorTareas();

    console.log("⏳ Cargando tareas...");

    const [tareasIniciales, usuarios] = await Promise.all([
        cargarTareas(),
        cargarUsuarios(),
    ]);

    gestor.tareas = tareasIniciales;
    const listaInicial = [...tareasIniciales];

    console.log(" Tareas cargadas correctamente");

    console.log("\n Usuarios:", usuarios);

    console.log("\n--- Lista inicial de tareas ---");
    mostrarLista(listaInicial);

    gestor.agregarTarea("Subir el proyecto a GitHub");

    console.log("\n--- Lista actualizada de tareas ---");
    gestor.listarTareas();

    mostrarCompletadas(gestor);
    mostrarTitulos(gestor);


    console.log("\n--- Buscar tarea por título ---");
    const encontrada = gestor.buscarPorTitulo("Comprar comida para lobo");
    console.log("Tarea encontrada:", encontrada);


    console.log("\n--- Cambiar estado de la tarea encontrada ---");
    encontrada.toggleEstado();
    gestor.listarTareas();
}

main();
