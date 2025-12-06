export function createPage(titulo, contenido){
    let html = ""
    html += '<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">'
    html += '<meta name="viewport" content="width=device-width, initial-scale=1.0">'
    html += `<title>${titulo}</title>`
    html += `<link rel="stylesheet" href="/estilos/estilos.css">`
    html += '</head><body>'
    html += '<header><nav>'
    html += '<a href="/">Home</a>  |   '
    html += '<a href="/proyectos/section/mobile">Mobile</a> |   '
    html += '<a href="/proyectos/section/landing">Landing Page</a>  |   '
    html += '<a href="/proyectos/section/webapp">Web App</a>    |   '
    html += '<a href="/proyectos/section/ecommerce">E-Commerce</a>  |   '
    html += '<a href="/proyectos/section/game">Games</a>   |   '
    html += '<a href="/clientes">Clientes</a>'
    html += '</nav></header>'
    html += `<main>${contenido}</main>`
    html += '<footer><p>© 2025 Aplicaciones Híbridas</p></footer>'
    html += "</body></html>"
    return html
}