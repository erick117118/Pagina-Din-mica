async function cargarDatos() {

    const respuestaJSON = await fetch("carta.json");
    const datosJSON = await respuestaJSON.json();

    const respuestaXML = await fetch("carta.xml");
    const textoXML = await respuestaXML.text();

    const parser = new DOMParser();
    const xml = parser.parseFromString(textoXML, "application/xml");

    const nombre = xml.querySelector("nombre").textContent;
    const apellidos = xml.querySelector("apellidos").textContent;
    const departamento = xml.querySelector("departamento").textContent;

    const fecha = new Date().toLocaleDateString();

    document.getElementById("contenedor").innerHTML = `

        <div class="carta">

            <!-- LOGO -->
            <div class="logo">
                <img src="${datosJSON.logo}" alt="Logo empresa">
            </div>

            <!-- INFORMACIÓN -->
            <div class="info">

                <p>
                    <strong>Fecha:</strong> ${fecha}
                </p>

                <p>
                    Estimado(a)
                    <strong>${nombre} ${apellidos}</strong>.
                </p>

                <p>
                    Departamento:
                    <strong>${departamento}</strong>.
                </p>

            </div>

            <!-- TITULO -->
            <h1>${datosJSON.titulo}</h1>

            <!-- CONTENIDO -->
            <div class="contenido">

            

                <p>
                    ${datosJSON.mensaje}
                </p>

            </div>

            <!-- DESPEDIDA -->
            <div class="despedida">

                <p>Atentamente:</p>

                <strong>${datosJSON.emisor}</strong>

            </div>

            <!-- FIRMA -->
            <div class="firma">
                <img src="${datosJSON.firma}" alt="Firma">
            </div>

        </div> 

    `;
}

cargarDatos(); 