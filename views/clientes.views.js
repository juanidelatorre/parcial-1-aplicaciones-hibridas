import { createPage } from "../pages/utils.js";
export { createPage };

export function createClientesListPage(clientes) {
    let html = "<h2>Listado de Clientes</h2><ul>";
    clientes.forEach(c => {
        html += `<li>
            <strong>${c.name}</strong>
            <a href="/clientes/${c.id}">Ver</a> |
            <a href="/clientes/${c.id}/proyectos">Ver proyectos</a> |
            <a href="/clientes/editar/${c.id}">Editar</a> |
            <a href="/clientes/borrar/${c.id}">Borrar</a>
        </li>`;
    });
    html += "</ul><a href='/clientes/nuevo'>Crear nuevo cliente</a>";
    return createPage("Clientes", html);
}

export function createClienteDetailPage(cliente, proyectos = []) {
    let proyectosHtml = "<p>Este cliente no tiene proyectos</p>";
    if (proyectos.length > 0) {
        proyectosHtml = "<ul>";
        proyectos.forEach(p => {
            proyectosHtml += `<li>
                <strong>${p.name}</strong> (${p.section})
                <a href="/proyectos/${p.id}">Ver</a> |
                <a href="/proyectos/editar/${p.id}">Editar</a> |
                <a href="/proyectos/borrar/${p.id}">Borrar</a>
            </li>`;
        });
        proyectosHtml += "</ul>";
    }

    return createPage(cliente.name || "Cliente", `
        <h2>${cliente.name}</h2>
        ${cliente.photo ? `<img src="${cliente.photo}" width="200" />` : ""}
        <p><strong>Descripción:</strong> ${cliente.description || ""}</p>
        <h3>Proyectos del cliente</h3>
        ${proyectosHtml}
        <a href="/clientes">Volver</a>
    `);
}

export function formularioNuevoCliente() {
    return createPage("Nuevo Cliente", `
        <h2>Nuevo Cliente</h2>
        <form id="formNuevoCliente">
            <div id="mensajeError" style="color:red; text-align:center; margin-bottom:10px;"></div>
            <input type="text" name="name" placeholder="Nombre" required />
            <input type="text" name="photo" placeholder="URL Foto" required />
            <textarea name="description" placeholder="Descripción" required></textarea>
            <button type="submit">Guardar</button>
        </form>
        <a href="/clientes">Volver</a>

        <script>
            const form = document.getElementById("formNuevoCliente");
            const mensajeError = document.getElementById("mensajeError");

            form.addEventListener("submit", async (e) => {
                e.preventDefault();
                mensajeError.textContent = "";

                const data = Object.fromEntries(new FormData(form));

                Object.keys(data).forEach(k => {
                    if (typeof data[k] === "string") data[k] = data[k].trim();
                });

                if (!data.name) return mensajeError.textContent = "El nombre no puede estar vacío ni contener solo espacios";
                if (!data.photo) return mensajeError.textContent = "La URL de la foto no puede estar vacía ni contener solo espacios";
                if (!data.description) return mensajeError.textContent = "La descripción no puede ser enviada vacía o solo con espacios";

                try {
                    const res = await fetch("/api/clientes", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(data)
                    });

                    const json = await res.json().catch(() => ({}));

                    if (!res.ok) {
                        mensajeError.textContent = json.message || "Hubo un problema al guardar el cliente";
                        return;
                    }

                    window.location.href = "/clientes/" + json.id;
                } catch(err) {
                    mensajeError.textContent = "Error de conexión o servidor: " + err.message;
                    console.error(err);
                }
            });
        </script>
    `);
}

export function formularioEditarCliente(cliente) {
    return createPage("Editar Cliente", `
        <h2>Editar Cliente</h2>
        <form id="formEditarCliente">
            <div id="mensajeError" style="color:red; text-align:center; margin-bottom:10px;"></div>
            <input type="text" name="name" value="${cliente.name}" required />
            <input type="text" name="photo" value="${cliente.photo || ''}" required />
            <textarea name="description" required>${cliente.description || ''}</textarea>
            <button type="submit">Actualizar</button>
        </form>
        <a href="/clientes">Volver</a>

        <script>
            const form = document.getElementById("formEditarCliente");
            const mensajeError = document.getElementById("mensajeError");

            form.addEventListener("submit", async (e) => {
                e.preventDefault();
                mensajeError.textContent = "";

                const data = Object.fromEntries(new FormData(form));

                Object.keys(data).forEach(k => {
                    if (typeof data[k] === "string") data[k] = data[k].trim();
                });

                if (!data.name) return mensajeError.textContent = "El nombre no puede estar vacío ni contener solo espacios";
                if (!data.photo) return mensajeError.textContent = "La URL de la foto no puede estar vacía ni contener solo espacios";
                if (!data.description) return mensajeError.textContent = "La descripción no puede ser enviada vacía o solo con espacios";

                try {
                    const res = await fetch("/api/clientes/${cliente.id}", {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(data)
                    });

                    const json = await res.json().catch(() => ({}));

                    if (!res.ok) {
                        mensajeError.textContent = json.message || "Hubo un problema al actualizar el cliente";
                        return;
                    }

                    window.location.href = "/clientes/" + json.id;
                } catch(err) {
                    mensajeError.textContent = "Error de conexión o servidor: " + err.message;
                    console.error(err);
                }
            });
        </script>
    `);
}

export function formularioBorrarCliente(cliente) {
    return createPage("Eliminar Cliente", `
        <h2>Eliminar Cliente</h2>
        <p>¿Estás seguro que querés eliminar <strong>${cliente.name}</strong>?</p>
        <button id="btnEliminar">Eliminar</button>
        <a href="/clientes/${cliente.id}">Cancelar</a>

        <script>
            const btn = document.getElementById("btnEliminar");
            btn.addEventListener("click", async () => {
                try {
                    const res = await fetch("/clientes/borrar/${cliente.id}", { method: "POST" });
                    if (!res.ok) throw new Error("Hubo un problema al eliminar el cliente");
                    const html = await res.text();
                    document.open();
                    document.write(html);
                    document.close();
                } catch(err) {
                    console.error(err);
                }
            });
        </script>
    `);
}

export function borrarClienteExito(id) {
    return createPage("Cliente eliminado", `
        <p>Cliente ${id} eliminado correctamente</p>
        <a href="/clientes">Volver al listado</a>
    `);
}
