const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Mi Contenedor Docker</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                background-color: #f4f4f4;
                text-align: center;
                margin: 0;
                padding: 40px;
            }

            .contenedor {
                background: white;
                padding: 30px;
                border-radius: 10px;
                box-shadow: 0px 0px 10px rgba(0,0,0,0.2);
                max-width: 800px;
                margin: auto;
            }

            img {
                width: 400px;
                border-radius: 10px;
                margin-top: 20px;
            }

            h1 {
                color: #0078D7;
            }
        </style>
    </head>
    <body>
        <div class="contenedor">
            <h1>Mi Contenedor Docker</h1>

            <h2>Desarrollado con Node.js y Docker</h2>

            <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800" alt="Tecnología">

            <h3>Nombre:</h3>
            <p><strong>VILLORDO VIDAL VALERIA </strong></p>
        </div>
    </body>
    </html>
    `);
});

app.listen(3000, () => {
    console.log('Servidor ejecutándose en puerto 3000');
});