<!DOCTYPE html>
<html lang="es">

<head>

	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">

	<title>Manga World</title>

	<style>

		* {
			margin: 0;
			padding: 0;
			box-sizing: border-box;
		}
		html {
			scroll-behavior: smooth;
		}

		body {
			font-family: Arial, sans-serif;
			background-color: #111;
			color: white;
			line-height: 1.6;
		}

		header {
			background: #1b1b1b;
			padding: 20px;
			position: sticky;
			top: 0;
			z-index: 1000;
			border-bottom: 2px solid #e63946;
			animation: aparecerArriba 0.7s ease both;
		}

		nav {
			display: flex;
			justify-content: space-between;
			align-items: center;
			width: 90%;
			margin: auto;
		}

		.logo {
			font-size: 3rem;
			font-weight: bold;
			color: #e63946;
			text-decoration: none;
			transition: 0.3s;
		}

		.logo:hover {
			color: #ff4d5a;
		}

		nav ul {
			display: flex;
			list-style: none;
			gap: 20px;
		}

		nav ul li a {
			color: white;
			text-decoration: none;
			transition: 0.3s;
			font-weight: bold;
		}

		nav ul li a:hover {
			color: #e63946;
		}

		#inicio {
			height: 100vh;
			position: relative;
			overflow: hidden;
			display: flex;
			justify-content: center;
			align-items: center;
			text-align: center;
			padding: 20px;
		}

		#inicio::before {
			content: "";
			position: absolute;
			inset: 0;
			background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7));
			z-index: 1;
		}

		.imagen-inicio {
			position: absolute;
			inset: 0;
			width: 100%;
			height: 100%;
			object-fit: cover;
			object-position: center;
			z-index: 0;
			transition: transform 1s ease;
		}

		#inicio:hover .imagen-inicio {
			transform: scale(1.04);
		}

		.contenido-inicio {
			position: relative;
			z-index: 2;
			animation: aparecer 0.9s ease both;
		}

		.contenido-inicio h1 {
			font-size: 4rem;
			margin-bottom: 20px;
		}

		.contenido-inicio p {
			font-size: 1.2rem;
			max-width: 700px;
			margin: auto;
		}

		.btn {
			display: inline-block;
			margin-top: 20px;
			padding: 12px 25px;
			background: #e63946;
			color: white;
			text-decoration: none;
			border-radius: 8px;
			transition: 0.3s;
		}

		.btn:hover {
			background: #ff4d5a;
			transform: scale(1.05);
		}

		section {
			padding: 80px 5%;
		}

		section h2 {
			text-align: center;
			margin-bottom: 40px;
			font-size: 2.5rem;
			color: #e63946;
		}

		.contenido-principal {
			display: flex;
			gap: 30px;
			align-items: flex-start;
			animation: aparecer 0.9s ease both;
		}

		.mangas-area {
			width: 75%;
		}

		.grid-mangas {
			display: grid;
			grid-template-columns: repeat(5, 1fr);
			gap: 25px;
		}

		.card-link {
			text-decoration: none;
			color: inherit;
			display: block;
		}

		.card {
			background: #1e1e1e;
			border-radius: 12px;
			overflow: hidden;
			transition: 0.3s;
			box-shadow: 0 0 10px rgba(0,0,0,0.5);
			height: 100%;
		}

		.card:hover {
			transform: translateY(-10px);
		}

		.card img {
			width: 100%;
			height: 180px;
			object-fit: cover;
			display: block;
			transition: transform 0.5s ease;
		}

		.card:hover img {
			transform: scale(1.04);
		}

		.card-content {
			padding: 20px;
		}

		.card-content h3 {
			margin-bottom: 10px;
			color: #e63946;
		}

		.card-content p {
			color: #ccc;
		}

		.sidebar {
			width: 25%;
			background: #1b1b1b;
			padding: 20px;
			border-radius: 12px;
			position: sticky;
			top: 120px;
		}

		.sidebar h3 {
			text-align: center;
			margin-bottom: 20px;
			color: #e63946;
		}

		.recomendacion-link {
			text-decoration: none;
			color: inherit;
			display: block;
		}

		.recomendacion {
			background: #252525;
			border-radius: 10px;
			padding: 10px;
			margin-bottom: 15px;
			transition: 0.3s;
		}

		.recomendacion:hover {
			transform: scale(1.03);
			background: #303030;
		}

		.recomendacion img {
			width: 100%;
			height: 120px;
			object-fit: cover;
			border-radius: 8px;
			margin-bottom: 10px;
			display: block;
		}

		.recomendacion p {
			text-align: center;
		}

		.chat-global {
			margin-top: 30px;
			background: #252525;
			padding: 15px;
			border-radius: 10px;
		}

		.chat-global h4 {
			text-align: center;
			color: #e63946;
			margin-bottom: 15px;
		}

		.mensajes-chat {
			background: #111;
			height: 250px;
			overflow-y: auto;
			border-radius: 8px;
			padding: 10px;
			margin-bottom: 10px;
		}

		.mensaje {
			background: #1f1f1f;
			padding: 8px;
			border-radius: 6px;
			margin-bottom: 10px;
			animation: aparecerMensaje 0.3s ease both;
		}

		.mensaje span {
			color: #e63946;
			font-weight: bold;
		}

		.form-chat {
			width: 100%;
		}

		.chat-global input {
			width: 100%;
			padding: 10px;
			border: none;
			border-radius: 8px;
			outline: none;
		}

		.btn-chat {
			width: 100%;
			margin-top: 10px;
			padding: 10px;
			border: none;
			border-radius: 8px;
			background: #e63946;
			color: white;
			cursor: pointer;
			transition: 0.3s;
		}

		.btn-chat:hover {
			background: #ff4d5a;
		}

		#contacto {
			background: #1b1b1b;
			text-align: center;
		}

		.contacto-boton {
			display: flex;
			justify-content: center;
			align-items: center;
		}

		.btn-correo {
			background: #e63946;
			color: white;
			padding: 15px 30px;
			border-radius: 10px;
			text-decoration: none;
			font-size: 1.2rem;
			transition: 0.3s;
		}

		.btn-correo:hover {
			background: #ff4d5a;
			transform: scale(1.05);
		}

		footer {
			background: #000;
			text-align: center;
			padding: 20px;
			color: #aaa;
		}

		@keyframes aparecer {
			from {
				opacity: 0;
				transform: translateY(18px);
			}

			to {
				opacity: 1;
				transform: translateY(0);
			}
		}

		@keyframes aparecerArriba {
			from {
				opacity: 0;
				transform: translateY(-18px);
			}

			to {
				opacity: 1;
				transform: translateY(0);
			}
		}

		@keyframes aparecerMensaje {
			from {
				opacity: 0;
				transform: translateY(8px);
			}

			to {
				opacity: 1;
				transform: translateY(0);
			}
		}

		@media(max-width: 1200px) {

			.grid-mangas {
				grid-template-columns: repeat(2, 1fr);
			}

			.contenido-principal {
				flex-direction: column;
			}

			.mangas-area,
			.sidebar {
				width: 100%;
			}

			.sidebar {
				position: static;
			}

		}

		@media(max-width: 768px) {

			nav {
				flex-direction: column;
				gap: 15px;
			}

			nav ul {
				flex-wrap: wrap;
				justify-content: center;
			}

			.logo {
				font-size: 2.2rem;
			}

			.contenido-inicio h1 {
				font-size: 2.5rem;
			}

			.contenido-inicio p {
				font-size: 1rem;
			}

			section {
				padding: 55px 3%;
			}

			.contenido-principal {
				display: grid;
				grid-template-columns:repeat(3, minmax(0, 1fr));
				gap: 12px;
				align-items: flex-start;
			}

			.mangas-area {
				grid-column: 1 / 3;
				width: 100%;
			}

			.grid-mangas {
				grid-template-columns:repeat(2, minmax(0, 1fr));
				gap: 10px;
			}

			.sidebar {
				grid-column: 3;
				width: 100%;
				padding: 10px;
				border-radius: 8px;
				position: sticky;
				top: 105px;
			}

			.card {
				border-radius: 8px;
			}

			.card img {
				height: 105px;
			}

			.card-content {
				padding: 9px;
			}

			.card-content h3 {
				font-size: 0.78rem;
				line-height: 1.15;
				margin-bottom: 6px;
			}

			.card-content p {
				font-size: 0.68rem;
				line-height: 1.25;
			}

			.sidebar h3 {
				font-size: 1rem;
				margin-bottom: 10px;
				line-height: 1.1;
				overflow-wrap: anywhere;
			}

			.recomendacion {
				padding: 6px;
				margin-bottom: 10px;
				border-radius: 8px;
			}

			.recomendacion img {
				height: 70px;
				margin-bottom: 6px;
			}

			.recomendacion p {
				font-size: 0.8rem;
				line-height: 1.2;
				overflow-wrap: anywhere;
			}

			.chat-global {
				margin-top: 18px;
				padding: 8px;
				border-radius: 8px;
			}

			.chat-global h4 {
				font-size: 1rem;
				margin-bottom: 10px;
			}

			.mensajes-chat {
				height: 120px;
				padding: 6px;
			}

			.chat-global input {
				padding: 7px;
				font-size: 0.8rem;
			}

			.btn-chat {
				padding: 7px;
				font-size: 0.8rem;
			}

		}
        /* RESPONSIVE_TEXT_FIX */
        @media(max-width:768px){

            .sidebar h3,
            .recomendaciones h3,
            .chat-global h4,
            .recomendacion p,
            .card-content h3,
            .card-content p,
            .hero-overlay h1,
            .hero-overlay p,
            .descripcion-manga h2,
            .descripcion-manga p{
                overflow-wrap:anywhere;
                word-break:normal;
            }

            .sidebar h3,
            .recomendaciones h3,
            .chat-global h4{
                line-height:1.1;
            }

        }
	</style>

</head>

<body>

	<header>

		<nav>

			<a href="#inicio" class="logo">
				Manga World
			</a>

			<ul>
				<li><a href="#inicio">Inicio</a></li>
				<li><a href="#mangas">Novedades</a></li>
				<li><a href="#contacto">Contacto</a></li>
			</ul>

		</nav>

	</header>

	<main>

		<section id="inicio">

			<img class="imagen-inicio" src="Galeria/Banner.jpg" alt="Banner principal de Manga World">

			<div class="contenido-inicio">

				<h1>
					Explora el Mundo del Manga
				</h1>

				<p>
					Descubre historias épicas, personajes increíbles y los mejores mangas de acción, aventura y fantasía.
				</p>

				<a href="#mangas" class="btn">
					Ver Mangas
				</a>

			</div>

		</section>

		<section id="mangas">

			<h2>
				Novedades
			</h2>

			<div class="contenido-principal">

				<div class="mangas-area">

					<div class="grid-mangas">

						<a href="indexfairytail/indexfairytail.html" class="card-link">
							<div class="card">
								<img src="Galeria/Fairy.jpg" alt="Portada de Fairy Tail: 100 Years Quest">
								<div class="card-content">
									<h3>Fairy Tail: 100 Years Quest</h3>
									<p>Después de superar la amenaza de Acnología y Zeref, Fairy Tail se ha vuelto más fuerte y enérgico.</p>
								</div>
							</div>
						</a>

						<a href="indexsword/indexsword.html" class="card-link">
							<div class="card">
								<img src="Galeria/Sword.jpg" alt="Portada de +C: Sword and Cornett Appendix">
								<div class="card-content">
									<h3>+C: Sword and Cornett Appendix</h3>
									<p>El manga se centra en las secuelas del principal conflicto político.</p>
								</div>
							</div>
						</a>

						<a href="indexshangri/indexshangri.html" class="card-link">
							<div class="card">
								<img src="Galeria/Shangr.jpg" alt="Portada de Shangri-La Frontier">
								<div class="card-content">
									<h3>Shangri-La Frontier ~ Kusoge Hunter, Kamige ni Idoman to su~</h3>
									<p>La serie destaca por su enfoque en la aventura, la acción VRMMORPG y el humor.</p>
								</div>
							</div>
						</a>

						<a href="indexmydarling/indexmydarling.html" class="card-link">
							<div class="card">
								<img src="Galeria/Darling.jpg" alt="Portada de My Darling Devilish Daughter">
								<div class="card-content">
									<h3>My Darling Devilish Daughter</h3>
									<p>La historia sigue a un hombre humano que intenta criar solo a su pequeña hija, Sami-chan, quien es mitad demonio.</p>
								</div>
							</div>
						</a>

						<a href="indexdandadan/indexdandadan.html" class="card-link">
							<div class="card">
								<img src="Galeria/Dan.jpg" alt="Portada de Dandadan">
								<div class="card-content">
									<h3>Dandadan</h3>
									<p>Dandadan mezcla comedia romántica, acción, ciencia ficción y terror sobrenatural.</p>
								</div>
							</div>
						</a>

						<a href="indexspy/indexspy.html" class="card-link">
							<div class="card">
								<img src="Galeria/Spy.jpg" alt="Portada de SPY x FAMILY">
								<div class="card-content">
									<h3>SPY x FAMILY</h3>
									<p>Sigue al maestro espía Twilight, quien debe formar una familia falsa para infiltrarse en una escuela de élite.</p>
								</div>
							</div>
						</a>

						<a href="indexkanan/indexkanan.html" class="card-link">
							<div class="card">
								<img src="Galeria/Kanan.jpg" alt="Portada de Kanan-sama Is Easy as Hell!">
								<div class="card-content">
									<h3>Kanan-sama Is Easy as Hell!</h3>
									<p>Una comedia romántica sobre Kanan, una demonio gourmet que baja al mundo humano para devorar almas dulces.</p>
								</div>

							</div>
						</a>

						<a href="indexgoddess/indexgoddess.html" class="card-link">
							<div class="card">
								<img src="Galeria/Goddess.jpg" alt="Portada de Starting Today, You are the Snake Goddess' Son">
								<div class="card-content">
									<h3>Starting Today, You are the Snake Goddess' Son</h3>
									<p>Una historia de prosperidad, amor interespecie y trato con poderosas serpientes.</p>
								</div>
							</div>
						</a>

						<a href="indexknights/indexknights.html" class="card-link">
							<div class="card">
								<img src="Galeria/knights.jpg" alt="Portada de Four Knights of the Apocalypse">
								<div class="card-content">
									<h3>Four Knights of the Apocalypse</h3>
									<p>Tras la muerte de su abuelo, Percival descubre que está destinado a ser uno de los cuatro caballeros profetizados.</p>
								</div>
							</div>
						</a>

						<a href="indexjojos/indexjojos.html" class="card-link">
							<div class="card">
								<img src="Galeria/Jojo.png" alt="Portada de JoJo's Bizarre Adventure Part 9 - The JOJOLands">
								<div class="card-content">
									<h3>JoJo's Bizarre Adventure Part 9 - The JOJOLands</h3>
									<p>Ambientada en la actualidad, la historia mezcla crimen y fantasía con Jodio Joestar.</p>
								</div>
							</div>
						</a>

					</div>

				</div>

				<aside class="sidebar">

					<h3>
						Recomendaciones
					</h3>

					<a href="indexfairytail/indexfairytail.html" class="recomendacion-link">
						<div class="recomendacion">
							<img src="Galeria/Fairylogo.png" alt="Logo de Fairy Tail: 100 Years Quest">
							<p>Fairy Tail</p>
						</div>
					</a>

					<a href="indexshangri/indexshangri.html" class="recomendacion-link">
						<div class="recomendacion">
							<img src="Galeria/Shangri.png" alt="Banner de Shangri-La Frontier">
							<p>Shangri-La Frontier</p>
						</div>
					</a>

					<a href="indexmydarling/indexmydarling.html" class="recomendacion-link">
						<div class="recomendacion">
							<img src="Galeria/Mydarling.jpg" alt="Banner de My Darling Devilish Daughter">
							<p>My Darling Devilish</p>
						</div>
					</a>

					<div class="chat-global">

						<h4>
							Chat Global
						</h4>

						<div class="mensajes-chat" id="mensajesChat" aria-live="polite">

						</div>

						<form class="form-chat" id="formChat">

							<input
								type="text"
								id="inputChat"
								name="mensaje"
								placeholder="Escribe un mensaje..."
								autocomplete="off"
							>

							<button class="btn-chat" type="submit">
								Enviar
							</button>

						</form>

					</div>

				</aside>

			</div>

		</section>

		<section id="contacto">

			<h2>
				Contacto
			</h2>

			<div class="contacto-boton">

				<a href="mailto:tucorreo@gmail.com" class="btn-correo">
					Enviar Correo
				</a>

			</div>

		</section>

	</main>

	<footer>

		<p>
			© 2026 Manga World - Todos los derechos reservados
		</p>

	</footer>

	<script>

		const formChat =
		document.getElementById("formChat");

		const inputChat =
		document.getElementById("inputChat");

		const mensajes =
		document.getElementById("mensajesChat");

		formChat.addEventListener("submit", function(event){

			event.preventDefault();

			const textoMensaje =
			inputChat.value.trim();

			if(textoMensaje !== ""){

				const nuevoMensaje =
				document.createElement("div");

				nuevoMensaje.classList.add("mensaje");

				const usuario =
				document.createElement("span");

				usuario.textContent =
				"Tú:";

				nuevoMensaje.appendChild(usuario);

				nuevoMensaje.appendChild(
					document.createTextNode(" " + textoMensaje)
				);

				mensajes.appendChild(nuevoMensaje);

				mensajes.scrollTop =
				mensajes.scrollHeight;

				inputChat.value = "";

			}

		});

	</script>

</body>

</html>


