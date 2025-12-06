import { createPage } from "../pages/utils.js";
export { createPage };

export function createProyectosListPage(proyectos) {
    let html = "<h2>Listado de Proyectos</h2><ul>";
    proyectos.forEach(p => {
        html += `<li>
            <strong>${p.name}</strong> (${p.section})
            <a href="/proyectos/${p.id}">Ver</a> |
            <a href="/proyectos/editar/${p.id}">Editar</a> |
            <a href="/proyectos/borrar/${p.id}">Borrar</a>
        </li>`;
    });
    html += "</ul><a href='/proyectos/nuevo'>Crear nuevo proyecto</a>";
    return createPage("Proyectos", html);
}

export function createDetailPage(p) {
    const tecnologias = Array.isArray(p.technologies) ? p.technologies.join(", ") : '';
    const cliente = p.idCliente && p.idCliente !== 0
        ? `<p><strong>Cliente:</strong> ${p.clienteName || 'Desconocido'}</p>`
        : `<p><strong>Cliente:</strong> Sin cliente</p>`;
    return createPage(p.name || "Proyecto", `
        <h2>${p.name || ''}</h2>
        <img src="${p.img || ''}" width="400"/>
        <p><strong>Descripción:</strong> ${p.description || ''}</p>
        <p><strong>Tecnologías:</strong> ${tecnologias}</p>
        <p><strong>Sección:</strong> ${p.section || ''}</p>
        ${cliente}
        <p><a href="${p.link || '#'}" target="_blank">Link al proyecto</a></p>
        <a href="/proyectos">Volver</a>
    `);
}

export function createProyectosClientePage(cliente, proyectos) {
    let html = `<h2>Proyectos de ${cliente.name}</h2>`;
    if (proyectos.length > 0) {
        html += "<ul>";
        proyectos.forEach(p => {
            html += `<li>
                <strong>${p.name}</strong> (${p.section})
                <a href="/proyectos/${p.id}">Ver</a> |
                <a href="/proyectos/editar/${p.id}">Editar</a> |
                <a href="/proyectos/borrar/${p.id}">Borrar</a>
            </li>`;
        });
        html += "</ul>";
    } else {
        html += "<p>Este cliente no tiene proyectos</p>";
    }
    html += `<a href="/clientes">Volver a clientes</a>`;
    return createPage(`Proyectos de ${cliente.name}`, html);
}

export function errorPage() {
    return createPage("404", "<h2>No se encontró el proyecto</h2>");
}

export function formularioNuevoProyecto(clientes = []) {
    if (clientes.length === 0) clientes = [{ id: 0, name: "Sin cliente" }];

    return createPage("Nuevo Proyecto", `
        <h2>Nuevo Proyecto</h2>
        <form id="formNuevo">
            <div id="mensajeError" style="color:red; text-align:center; margin-bottom:10px;"></div>
            <input type="text" name="name" placeholder="Nombre" required />
            <textarea name="description" placeholder="Descripción" required></textarea>
            <input type="text" name="link" placeholder="Enlace" required />
            <input type="text" name="img" placeholder="Imagen URL" required />
            <input type="text" name="technologies" placeholder="Tecnologías, separadas por coma" />
            <select name="section" required>
                <option value="mobile">Mobile</option>
                <option value="landing">Landing Page</option>
                <option value="webapp">Web App</option>
                <option value="ecommerce">E-Commerce</option>
                <option value="game">Games</option>
            </select>
            <select name="idCliente">
                <option value="0" selected>-- Sin cliente --</option>
                ${clientes.map(c => `<option value="${c.id}">${c.name}</option>`).join("")}
            </select>
            <button type="submit">Guardar</button>
        </form>
        <a href="/proyectos">Volver</a>
        <script>
            const formNuevo = document.getElementById("formNuevo");
            const mensajeErrorNuevo = document.getElementById("mensajeError");

            formNuevo.addEventListener("submit", async e => {
                e.preventDefault();
                mensajeErrorNuevo.textContent = "";

                const data = Object.fromEntries(new FormData(formNuevo));

                data.name = data.name.trim();
                data.description = data.description.trim();
                data.link = data.link.trim();
                data.img = data.img.trim();
                data.technologies = data.technologies
                    ? data.technologies.split(",").map(t => t.trim()).filter(t => t.length > 0)
                    : [];
                data.idCliente = Number(data.idCliente);

                if (!data.name) return mensajeErrorNuevo.textContent = "Completa correctamente el nombre";
                if (!data.description) return mensajeErrorNuevo.textContent = "Completa correctamente la descripción";
                if (!data.link) return mensajeErrorNuevo.textContent = "Completa correctamente el enlace";
                if (!data.img) return mensajeErrorNuevo.textContent = "Completa correctamente la URL de la imagen";
                if (data.technologies.length === 0) return mensajeErrorNuevo.textContent = "Ingresa al menos una tecnología válida";

                try {
                    const res = await fetch("/api/proyectos", {
                        method: "POST",
                        headers: {"Content-Type": "application/json"},
                        body: JSON.stringify(data)
                    });
                    if (!res.ok) throw new Error("Error al guardar proyecto");
                    window.location.href = "/proyectos";
                } catch(err) {
                    mensajeErrorNuevo.textContent = "Ocurrió un error al guardar el proyecto";
                    console.error(err);
                }
            });
        </script>
    `);
}

export function formularioEditarProyecto(p, clientes = []) {
    if (!p) return createPage("Error", "<h2>Proyecto no encontrado</h2><a href='/proyectos'>Volver</a>");
    if (clientes.length === 0) clientes = [{ id: 0, name: "Sin cliente" }];

    const tecnologias = Array.isArray(p.technologies) ? p.technologies.join(",") : '';

    return createPage("Editar Proyecto", `
        <h2>Editar Proyecto</h2>
        <form id="formEditar">
            <div id="mensajeError" style="color:red; text-align:center; margin-bottom:10px;"></div>
            <input type="text" name="name" value="${p.name || ''}" required />
            <textarea name="description" required>${p.description || ''}</textarea>
            <input type="text" name="link" value="${p.link || ''}" required />
            <input type="text" name="img" value="${p.img || ''}" required />
            <input type="text" name="technologies" value="${tecnologias}" placeholder="Tecnologías, separadas por coma" />
            <select name="section" required>
                <option value="mobile" ${p.section === "mobile" ? "selected" : ""}>Mobile</option>
                <option value="landing" ${p.section === "landing" ? "selected" : ""}>Landing Page</option>
                <option value="webapp" ${p.section === "webapp" ? "selected" : ""}>Web App</option>
                <option value="ecommerce" ${p.section === "ecommerce" ? "selected" : ""}>E-Commerce</option>
                <option value="game" ${p.section === "game" ? "selected" : ""}>Games</option>
            </select>
            <select name="idCliente">
                <option value="0" ${!p.idCliente ? "selected" : ""}>-- Sin cliente --</option>
                ${clientes.map(c => `<option value="${c.id}" ${p.idCliente === c.id ? "selected" : ""}>${c.name}</option>`).join("")}
            </select>
            <button type="submit">Actualizar</button>
        </form>
        <a href="/proyectos">Volver</a>
        <script>
            const formEditar = document.getElementById("formEditar");
            const mensajeErrorEditar = document.getElementById("mensajeError");

            formEditar.addEventListener("submit", async e => {
                e.preventDefault();
                mensajeErrorEditar.textContent = "";

                const data = Object.fromEntries(new FormData(formEditar));

                data.name = data.name.trim();
                data.description = data.description.trim();
                data.link = data.link.trim();
                data.img = data.img.trim();
                data.technologies = data.technologies
                    ? data.technologies.split(",").map(t => t.trim()).filter(t => t.length > 0)
                    : [];
                data.idCliente = Number(data.idCliente);

                if (!data.name) return mensajeErrorEditar.textContent = "Completa correctamente el nombre";
                if (!data.description) return mensajeErrorEditar.textContent = "Completa correctamente la descripción";
                if (!data.link) return mensajeErrorEditar.textContent = "Completa correctamente el enlace";
                if (!data.img) return mensajeErrorEditar.textContent = "Completa correctamente la URL de la imagen";
                if (data.technologies.length === 0) return mensajeErrorEditar.textContent = "Ingresa al menos una tecnología válida";

                try {
                    const res = await fetch("/api/proyectos/${p.id}", {
                        method: "PUT",
                        headers: {"Content-Type": "application/json"},
                        body: JSON.stringify(data)
                    });
                    if (!res.ok) throw new Error("Error al actualizar proyecto");
                    window.location.href = "/proyectos";
                } catch(err) {
                    mensajeErrorEditar.textContent = "Ocurrió un error al actualizar el proyecto";
                    console.error(err);
                }
            });
        </script>
    `);
}

export function formularioBorrarProyecto(p) {
    return createPage("Eliminar Proyecto", `
        <h2>Eliminar Proyecto</h2>
        <p>¿Estás seguro que querés eliminar <strong>${p.name}</strong>?</p>
        <button id="btnEliminar">Eliminar</button>
        <a href="/proyectos">Cancelar</a>
        <script>
            document.getElementById("btnEliminar").addEventListener("click", async () => {
                try {
                    const res = await fetch("/api/proyectos/${p.id}", { method: "DELETE" });
                    if (!res.ok) throw new Error("Error al eliminar proyecto");
                    window.location.href = "/proyectos";
                } catch(err) {
                    console.error(err);
                }
            });
        </script>
    `);
}
