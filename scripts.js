import checkComplete from "./component/checkComplete.js";
import deleteIcon from "./component/deleteIcon.js";

(() => {
    const btn = document.querySelector("[data-form-btn]");
    const input = document.querySelector("[data-form-input]");
    const list = document.querySelector("[data-list]");

    // Crear contador si no existe
    let contador = document.getElementById("contador");
    if (!contador) {
        contador = document.createElement("h3");
        contador.id = "contador";
        contador.textContent = "Tareas: 0";
        list.parentElement.insertBefore(contador, list);
    }

    // Actualizar contador
    const actualizarContador = () => {
        const tareas = document.querySelectorAll(".card");
        contador.textContent = `Tareas: ${tareas.length}`;
    };

    // Guardar tareas en localStorage
    const guardarTareas = () => {
        const tareas = [];

        document.querySelectorAll(".card").forEach((task) => {
            const texto = task.querySelector(".task")?.innerText || "";
            const icono = task.querySelector(".fa-check-square");
            const completada = icono?.classList.contains("completeIcon") || false;

            tareas.push({
                texto,
                completada
            });
        });

        localStorage.setItem("tasks", JSON.stringify(tareas));
    };

    // Aplicar estado completado
    const aplicarEstadoCompletado = (icono, texto, completada) => {
        if (completada) {
            icono.classList.remove("far");
            icono.classList.add("fas", "completeIcon");
            icono.style.color = "#22c55e";
            texto.style.textDecoration = "line-through";
            texto.style.opacity = "0.7";
        } else {
            icono.classList.remove("fas", "completeIcon");
            icono.classList.add("far");
            icono.style.color = "#6C63FF";
            texto.style.textDecoration = "none";
            texto.style.opacity = "1";
        }
    };

    // Crear una tarea
    const crearElementoTarea = (value, completada = false) => {
        const task = document.createElement("li");
        task.classList.add("card");

        const contTask = document.createElement("div");
        const titleTask = document.createElement("span");

        titleTask.classList.add("task");
        titleTask.innerText = value;

        // Editar con doble click
        titleTask.addEventListener("dblclick", () => {
            const nuevoTexto = prompt("Editar tarea:", titleTask.innerText);

            if (nuevoTexto === null) return;

            const textoLimpio = nuevoTexto.trim();

            if (textoLimpio === "") {
                alert("No puede dejar la tarea vacía");
                return;
            }

            // validar repetidos al editar
            const repetida = [...document.querySelectorAll(".task")].some(
                (t) => t !== titleTask && t.innerText.toLowerCase() === textoLimpio.toLowerCase()
            );

            if (repetida) {
                alert("Esa tarea ya existe");
                return;
            }

            titleTask.innerText = textoLimpio;
            guardarTareas();
        });

        const check = checkComplete();
        const trash = deleteIcon();

        contTask.appendChild(check);
        contTask.appendChild(titleTask);

        task.appendChild(contTask);
        task.appendChild(trash);

        // Estado inicial completado o no
        aplicarEstadoCompletado(check, titleTask, completada);

        // Animación al agregar
        task.style.opacity = "0";
        task.style.transform = "translateY(10px)";
        task.style.transition = "all 0.3s ease";

        setTimeout(() => {
            task.style.opacity = "1";
            task.style.transform = "translateY(0)";
        }, 10);

        return task;
    };

    // Crear tarea desde input
    const createTask = (evento) => {
        evento.preventDefault();

        const value = input.value.trim();

        // Validar vacío
        if (value === "") {
            alert("Espacio vacío, por favor ingrese algunos datos");
            input.focus();
            return;
        }

        // Validar repetidos
        const tareasExistentes = document.querySelectorAll(".task");
        for (let tarea of tareasExistentes) {
            if (tarea.innerText.toLowerCase() === value.toLowerCase()) {
                alert("Esta tarea ya existe");
                input.focus();
                return;
            }
        }

        const task = crearElementoTarea(value, false);
        list.appendChild(task);

        input.value = "";
        input.focus();

        actualizarContador();
        guardarTareas();
    };

    // Cargar tareas guardadas
    const cargarTareas = () => {
        const tareasGuardadas = JSON.parse(localStorage.getItem("tasks")) || [];

        tareasGuardadas.forEach((tarea) => {
            const task = crearElementoTarea(tarea.texto, tarea.completada);
            list.appendChild(task);
        });

        actualizarContador();
    };

    // Botón agregar
    btn.addEventListener("click", createTask);

    // Agregar con Enter
    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            btn.click();
        }
    });

    // Escuchar cambios de completar o eliminar
    list.addEventListener("click", (e) => {
        const elemento = e.target;

        // Si hace click en el check
        if (elemento.classList.contains("fa-check-square")) {
            const texto = elemento.nextElementSibling;

            setTimeout(() => {
                const completada = elemento.classList.contains("completeIcon");
                aplicarEstadoCompletado(elemento, texto, completada);
                guardarTareas();
            }, 0);
        }

        // Si hace click en el basurero
        if (elemento.classList.contains("fa-trash-alt")) {
            setTimeout(() => {
                actualizarContador();
                guardarTareas();
            }, 0);
        }
    });

    cargarTareas();
})();