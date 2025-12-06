import { createPage } from "../pages/utils.js";
export { createPage };

export function homePage() {
    return createPage("Home", `
        <h1>Bienvenido al Sistema</h1>
        <p>Seleccioná una sección:</p>
        <div style="margin-top: 20px;">
            <a href="/proyectos" style="margin-right: 10px; padding: 10px 20px; background-color: #4CAF50; color: white; text-decoration: none; border-radius: 5px;">Proyectos</a>
            <a href="/clientes" style="padding: 10px 20px; background-color: #2196F3; color: white; text-decoration: none; border-radius: 5px;">Clientes</a>
        </div>
    `);
}
