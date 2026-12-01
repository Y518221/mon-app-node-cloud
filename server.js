const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send(`<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Mon application Node.js sur le Cloud</title>
</head>
<body>
    <main>
        <h1>Bienvenue sur mon site Node.js hébergé sur le Cloud</h1>
        <p>Nom : Yassine Selmi</p>
        <p>Déploiement réalisé avec GitHub et Render.</p>
    </main>
</body>
</html>`);
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Application démarrée sur le port ${port}`);
});
