import { db } from './firebase.js';
import { collection, getDocs } from 'https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js';

const getCines = async () => {
	const cinesCollection = collection(db, 'cines');
	const cinesSnapshot = await getDocs(cinesCollection);
	const cinesList = cinesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
	
	const contenidoInterno = document.getElementById('contenido-interno');
	let html = '<br/><h1>Nuestros Cines</h1><br/>';

	cinesList.forEach(cine => {
		html += `
			<div class="contenido-cine">
				<img src="img/cine/${cine.id}.1.jpg" width="227" height="170"/>
				<div class="datos-cine">
					<h4>${cine.RazonSocial}</h4><br/>
					<span>${cine.Direccion} - ${cine.Distrito}<br/><br/>Teléfono: ${cine.Telefonos}</span>
				</div>
				<br/>
				<a href="cine.html?id=${cine.id}" >
					<img src="img/varios/btn-mas-info.jpg" width="120" height="30" alt="Ver info"/>
				</a>
			</div>
		`;
	});
	contenidoInterno.innerHTML = html;
}

getCines();
