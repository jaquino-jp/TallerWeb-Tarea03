import { db } from './firebase.js';
import { collection, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js';

const getCine = async () => {
    const id = ( new URLSearchParams(window.location.search) ).get('id').trim();
    if (!id) return;
    
    try {
        const q = query(collection(db, "cines"), where("id", "==", id));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            const docSnap = querySnapshot.docs[0];
            const cine = { id: docSnap.id, ...docSnap.data() };

            let html = `
                <h2>${cine.RazonSocial}</h2>
                <div class="cine-info">
                    <div class="cine-info datos">
                        <p>${cine.Direccion} - ${cine.Detalle || ''}</p>
                        <p>Teléfono: ${cine.Telefonos || ''}</p>
                        <br/>
            `;

            if (cine.tarifas) {
                html += '<div class="tabla">';
                cine.tarifas.forEach((tarifa, index) => {
                    html += `
                        <div class="fila${index % 2 === 1 ? ' impar' : ''}">
                            <div class="celda-titulo">${tarifa.DiasSemana}</div>
                            <div class="celda">${tarifa.Precio}</div>
                        </div>
                    `;
                });
                html += `
                    </div>
                    <div class="aviso">
                        <p>A partir del 1ro de julio de 2016, Cinestar Multicines realizará el cobro de la comisión de S/. 1.00 adicional al tarifario vigente, a los usuarios que compren sus entradas por el aplicativo de Cine Papaya para Cine Star Comas, Excelsior, Las Américas, Benavides, Breña, San Juan, UNI, Aviación, Sur, Porteño, Tumbes y Tacna.</p>
                    </div>
                `;
            }
            html += `</div>
                    <img src="img/cine/${cine.id}.2.jpg"/>
                    <br/><br/><h4>Los horarios de cada función están sujetos a cambios sin previo aviso.</h4><br/>
            `;

            if (cine.peliculas) {
                html += '<div class="cine-info peliculas"><div class="tabla"><div class="fila"><div class="celda-cabecera">Películas</div><div class="celda-cabecera">Horarios</div></div>';
                cine.peliculas.forEach((pelicula, index) => {
                    html += `
                        <div class="fila${index % 2 === 1 ? '' : ' impar'}">
                            <div class="celda-titulo">${pelicula.Titulo}</div>
                            <div class="celda">${pelicula.Horarios}</div>
                        </div>
                    `;
                });
                html += '</div></div>';
            }

            html += `
                </div>
                <div>
                    <img style="float:left;" src="img/cine/${cine.id}.3.jpg" alt="Imagen del cine"/>
                    <span class="tx_gris">Precios de los juegos: desde S/1.00 en todos los Cine Star.<br/>
                        Horario de atención de juegos es de 12:00 m hasta las 10:30 pm. 
                        <br/><br/>
                        Visitános y diviértete con nosotros. 
                        <br/><br/>
                        <b>CINESTAR</b>, siempre pensando en tí. 
                    </span>
                </div>
            `;

            document.getElementById('contenido-interno').innerHTML = html;

        } 

    } catch (error) {
        console.error('Ocurrió un error al intentar obtener los datos del cine:', error);
    }
};

document.addEventListener('DOMContentLoaded', getCine);