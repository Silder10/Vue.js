// URL de una API REST de prueba.
// La utilizamos para demostrar cómo Vue puede
// consumir información externa.
const API_URL = "https://jsonplaceholder.typicode.com";

// Obtiene tareas desde la API.
export async function obtenerTareasAPI() {
    const respuesta = await fetch(
        `${API_URL}/todos?_limit=5`
    );

    // Convertimos la respuesta a JSON.
    const datos = await respuesta.json();

    return datos;
}