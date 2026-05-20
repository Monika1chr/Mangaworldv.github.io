<!DOCTYPE html>
<html lang="es">

<head>

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Manga World - Shangri-La Frontier ~ Kusoge Hunter, Kamige ni Idoman to su~</title>

    <style>

        *{
            margin:0;
            padding:0;
            box-sizing:border-box;
        }
        html{
            scroll-behavior:smooth;
        }

        body{
            font-family:Arial, sans-serif;
            background:#111;
            color:white;
            line-height:1.6;
        }

        header{

            background:#1b1b1b;
            padding:20px;
            position:sticky;
            top:0;
            z-index:1000;
            border-bottom:2px solid #e63946;
            animation:aparecerArriba 0.7s ease both;

        }

        nav{

            width:95%;
            margin:auto;

            display:flex;
            justify-content:space-between;
            align-items:center;

        }

        .logo{

            font-size:3rem;
            font-weight:bold;
            color:#e63946;
            text-decoration:none;
            transition:0.3s;

        }

        .logo:hover{

            color:#ff4d5a;

        }

        nav ul{

            display:flex;
            list-style:none;
            gap:20px;

        }

        nav ul li a{

            color:white;
            text-decoration:none;
            font-weight:bold;
            transition:0.3s;

        }

        nav ul li a:hover{

            color:#e63946;

        }

        /* HERO */

        .hero-manga{

            width:100%;
            height:320px;

            position:relative;
            overflow:hidden;

            margin-top:40px;
            animation:aparecer 0.9s ease both;

        }

        .hero-manga::before{

            content:"";
            position:absolute;
            inset:0;

            background:linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.55));
            z-index:1;
            pointer-events:none;

        }

        .imagen-hero-manga{

            position:absolute;
            top:0;
            left:0;

            width:100%;
            height:100%;

            object-fit:cover;
            object-position:center;

            z-index:0;
            transition:transform 0.8s ease;

        }

        .hero-manga:hover .imagen-hero-manga{

            transform:scale(1.04);

        }

        .hero-overlay{

            position:absolute;
            inset:0;

            display:flex;
            flex-direction:column;
            justify-content:flex-end;

            padding:40px;

            z-index:2;
            pointer-events:none;

        }

        .hero-overlay h1{

            font-size:3.2rem;
            color:#e63946;
            margin-bottom:10px;

        }

        .hero-overlay p{

            max-width:700px;
            color:#ddd;
            font-size:1.1rem;

        }

        /* CONTENIDO */

        .contenido-principal{

            width:95%;
            margin:40px auto;

            display:flex;
            gap:30px;

            align-items:flex-start;
            animation:aparecer 0.9s ease both;

        }

        /* INFO DEL MANGA */

        .info-manga{

            flex:1;

        }

        .detalle-manga{

            display:flex;
            gap:30px;
            align-items:flex-start;

            margin-bottom:25px;

        }

        .imagen-manga{

            width:350px;
            flex-shrink:0;
            overflow:hidden;

        }

        .imagen-manga img{

            width:100%;
            height:500px;
            object-fit:cover;
            display:block;
            transition:transform 0.5s ease;

        }

        .imagen-manga:hover img{

            transform:scale(1.03);

        }

        .descripcion-manga{

            flex:1;

        }

        .descripcion-manga h2{

            color:#e63946;
            font-size:2.5rem;
            margin-bottom:20px;

        }

        .descripcion-manga p{

            color:#ccc;
            margin-bottom:20px;
            font-size:1.05rem;

        }

        /* GENEROS */

        .generos{

            display:flex;
            flex-wrap:nowrap;
            gap:8px;
            align-items:center;

        }

        .genero{

            background:#e63946;
            padding:8px 10px;
            font-weight:bold;
            font-size:0.85rem;
            text-align:center;
            white-space:nowrap;
            transition:0.3s;

        }

        .genero:hover{

            background:#ff4d5a;
            transform:translateY(-2px);

        }

        /* SIDEBAR */

        .sidebar{

            width:340px;

            display:flex;
            flex-direction:column;
            gap:25px;

            flex-shrink:0;

        }

        /* RECOMENDACIONES */

        .recomendaciones{

            background:#1b1b1b;
            padding:20px;

        }

        .recomendaciones h3{

            text-align:center;
            margin-bottom:20px;
            color:#e63946;
            font-size:1.7rem;

        }

        .recomendacion-link{

            text-decoration:none;
            color:inherit;
            display:block;

        }

        .recomendacion{

            background:#252525;
            padding:10px;
            margin-bottom:15px;
            transition:0.3s;

        }

        .recomendacion:hover{

            background:#303030;
            transform:scale(1.03);

        }

        .recomendacion img{

            width:100%;
            height:120px;
            object-fit:cover;
            margin-bottom:10px;
            display:block;

        }

        .recomendacion p{

            text-align:center;

        }

        /* CHAT */

        .chat-global{

            background:#1b1b1b;
            padding:20px;

        }

        .chat-global h4{

            text-align:center;
            color:#e63946;
            margin-bottom:15px;
            font-size:1.5rem;

        }

        .mensajes-chat{

            background:#111;
            height:250px;

            overflow-y:auto;

            padding:10px;
            margin-bottom:10px;

        }

        .mensaje{

            background:#1f1f1f;
            padding:8px;
            margin-bottom:10px;
            animation:aparecerMensaje 0.3s ease both;

        }

        .mensaje span{

            color:#e63946;
            font-weight:bold;

        }

        .form-chat{

            width:100%;

        }

        .chat-global input{

            width:100%;
            padding:10px;
            border:none;
            outline:none;

        }

        .btn-chat{

            width:100%;
            margin-top:10px;
            padding:10px;

            border:none;

            background:#e63946;
            color:white;

            cursor:pointer;
            transition:0.3s;

        }

        .btn-chat:hover{

            background:#ff4d5a;

        }

        footer{

            background:#000;
            text-align:center;
            padding:20px;
            color:#aaa;
            margin-top:50px;

        }

        @keyframes aparecer{

            from{
                opacity:0;
                transform:translateY(18px);
            }

            to{
                opacity:1;
                transform:translateY(0);
            }

        }

        @keyframes aparecerArriba{

            from{
                opacity:0;
                transform:translateY(-18px);
            }

            to{
                opacity:1;
                transform:translateY(0);
            }

        }

        @keyframes aparecerMensaje{

            from{
                opacity:0;
                transform:translateY(8px);
            }

            to{
                opacity:1;
                transform:translateY(0);
            }

        }

        @media(max-width:1200px){

            .contenido-principal{

                display:grid;
                grid-template-columns:1fr 1fr 1fr;
                gap:20px;

            }

            .info-manga{

                grid-column:1 / 4;
                display:grid;
                grid-template-columns:1fr 2fr;
                gap:15px;
                align-items:start;

            }

            .detalle-manga{

                display:contents;

            }

            .imagen-manga{

                width:100%;
                grid-column:1;

            }

            .imagen-manga img{

                height:360px;

            }

            .descripcion-manga{

                grid-column:2 / 4;

            }

            .descripcion-manga h2{

                font-size:2rem;

            }

            .descripcion-manga p{

                font-size:1rem;

            }

            .generos{

                grid-column:1 / 4;
                gap:8px;

            }

            .genero{

                padding:8px 10px;
                font-size:0.85rem;

            }

            .sidebar{

                grid-column:3;
                width:100%;
                gap:18px;

            }

        }

        @media(max-width:768px){

            nav{

                flex-direction:column;
                gap:15px;

            }

            nav ul{

                flex-wrap:wrap;
                justify-content:center;

            }

            .logo{

                font-size:2.2rem;

            }

            .hero-manga{

                height:250px;

            }

            .hero-overlay{

                padding:25px;

            }

            .hero-overlay h1{

                font-size:2rem;

            }

            .contenido-principal{

                grid-template-columns:1fr 1fr 1fr;
                gap:12px;
                width:96%;
                margin:25px auto;

            }

            .info-manga{

                grid-column:1 / 4;
                grid-template-columns:1fr 2fr;
                gap:10px;

            }

            .imagen-manga img{

                height:250px;

            }

            .descripcion-manga{

                grid-column:2 / 4;

            }

            .descripcion-manga h2{

                font-size:1.25rem;
                margin-bottom:10px;

            }

            .descripcion-manga p{

                font-size:0.82rem;
                line-height:1.35;
                margin-bottom:10px;

            }

            .generos{

                grid-column:1 / 4;
                gap:5px;
                flex-wrap:nowrap;

            }

            .genero{

                padding:5px 6px;
                font-size:0.68rem;

            }

            .sidebar{

                grid-column:3;

            }

            .recomendaciones,
            .chat-global{

                padding:10px;

            }

            .recomendaciones h3{

                font-size:1rem;
                margin-bottom:10px;

            }

            .recomendacion{

                padding:6px;
                margin-bottom:10px;

            }

            .recomendacion img{

                height:70px;
                margin-bottom:6px;

            }

            .recomendacion p{

                font-size:0.8rem;
                line-height:1.2;

            }

            .chat-global h4{

                font-size:1rem;
                margin-bottom:10px;

            }

            .mensajes-chat{

                height:120px;
                padding:6px;

            }

            .chat-global input{

                padding:7px;
                font-size:0.8rem;

            }

            .btn-chat{

                padding:7px;
                font-size:0.8rem;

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

            <a href="../index.html" class="logo">
                Manga World
            </a>

            <ul>

                <li>
                    <a href="../index.html">
                        Inicio
                    </a>
                </li>

                <li>
                    <a href="../index.html#mangas">
                        Novedades
                    </a>
                </li>

            </ul>

        </nav>

    </header>

    <main>

        <!-- HERO -->

        <section class="hero-manga">

            <img class="imagen-hero-manga" src="../Galeria/Subbaner.png" alt="Banner de Shangri-La Frontier">

            <div class="hero-overlay">

                <h1>
                    Shangri-La Frontier ~ Kusoge Hunter, Kamige ni Idoman to su~
                </h1>

                <p>
                    La serie destaca por su enfoque en la aventura, la acción VRMMORPG y el humor de un protagonista que se niega a jugar de la manera convencional.
                </p>

            </div>

        </section>

        <!-- CONTENIDO -->

        <section class="contenido-principal">

            <!-- INFORMACION -->

            <div class="info-manga">

                <div class="detalle-manga">

                    <!-- IMAGEN -->

                    <div class="imagen-manga">

                        <img src="../Galeria/Shangr.jpg" alt="Portada de Shangri-La Frontier">

                    </div>

                    <!-- DESCRIPCION -->

                    <div class="descripcion-manga">

                        <h2>
                            Shangri-La Frontier ~ Kusoge Hunter, Kamige ni Idoman to su~
                        </h2>

                        <p>
                            Sigue a Rakurou Hizutome, un estudiante adicto a superar videojuegos de realidad virtual terribles, llamados kusoge, quien decide desafiar a un kamige, un juego divino masivo y de alto nivel llamado Shangri-La Frontier. Usando sus habilidades perfeccionadas en juegos basura, busca dominar este mundo virtual.
                        </p>

                        <p>
                            La serie destaca por su enfoque en la aventura, la acción VRMMORPG y el humor de un protagonista que se niega a jugar de la manera convencional.
                        </p>

                    </div>

                </div>

                <!-- GENEROS -->

                <div class="generos">

                    <div class="genero">
                        Acción
                    </div>

                    <div class="genero">
                        Romance
                    </div>

                    <div class="genero">
                        Shounen
                    </div>

                    <div class="genero">
                        Sci-Fi
                    </div>

                </div>

            </div>

            <!-- SIDEBAR -->

            <aside class="sidebar">

                <!-- RECOMENDACIONES -->

                <div class="recomendaciones">

                    <h3>
                        Recomendaciones
                    </h3>

                    <a href="../indexfairytail/indexfairytail.html" class="recomendacion-link">

                        <div class="recomendacion">

                            <img src="../Galeria/Fairylogo.png" alt="Logo de Fairy Tail: 100 Years Quest">

                            <p>
                                Fairy Tail
                            </p>

                        </div>

                    </a>

                    <a href="../indexshangri/indexshangri.html" class="recomendacion-link">

                        <div class="recomendacion">

                            <img src="../Galeria/Shangri.png" alt="Banner de Shangri-La Frontier">

                            <p>
                                Shangri-La Frontier
                            </p>

                        </div>

                    </a>

                    <a href="../indexmydarling/indexmydarling.html" class="recomendacion-link">

                        <div class="recomendacion">

                            <img src="../Galeria/Mydarling.jpg" alt="Banner de My Darling Devilish">

                            <p>
                                My Darling Devilish
                            </p>

                        </div>

                    </a>

                </div>

                <!-- CHAT -->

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



