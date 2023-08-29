<img src="images/readme/header-small.jpg" >

# E. Deeplinking  <!-- omit in toc -->

_**Notre application est presque terminée, à un détail près : l'absence de [deep linking](https://fr.wikipedia.org/wiki/Lien_profond).**_

En effet, si vous vous rendez directement sur http://localhost:8000/videos/2 dans votre navigateur (_sans passer par la racine_), **le serveur vous retourne une page "cassée"...** En effet si vous regardez dans la console du navigateur vous verrez plusieurs erreurs 404, sur les fichiers CSS, images, et JS !

<img src="images/readme/404-errors.png" />

Tout ça s'explique par le fait que notre page html charge tout ces fichiers CSS, images et JS en relatif :
```html
<link rel="icon" type="image/png" href="images/icon.png" />
<link rel="stylesheet" type="text/css" href="css/main.css" />
<link rel="stylesheet" href="css/header.css">
<link rel="stylesheet" href="css/videoList.css">
<link rel="stylesheet" href="css/videoDetail.css">
<link rel="stylesheet" href="css/videoForm.css">
<script type="module" src="src/app.jsx"></script>
```
Quand vous accédez à http://localhost:8000/videos/2, le navigateur va aller chercher les css et js **en relatif** dans un sous-dossier `/videos` : \
par exemple, pour le `app.jsx`, le navigateur va faire une requête vers http://localhost:8000/videos/src/app.bundle.js (_notez le sous-dossier `/videos/` en plein milieu de l'URL_)

Or comme on l'a dit tout à l'heure, sur le serveur il n'y a pas de dossier `/videos/src/`, ni de dossiers `/videos/css/` ou `/videos/images/`, la commande `npm start` traite du coup toutes ces requêtes (_icon, css, et js_) comme des **erreurs 404** !

Quand le navigateur charge `/videos/src/app.jsx` il reçoit donc en retour une erreur 404, **ce qui explique nos erreurs dans la console**...

Bref, le problème semblait compliqué mais la solution est en fait assez simple : **remplacez toutes les URL relatives indiquées dans le fichier `index.html` (_css, images, js_) par des URL absolues** (_elles doivent commencer par un `/`_)

A partir de maintenant, vous pouvez en principe charger le site depuis n'importe quelle URL ! youpi. Merci le deep linking !

<img src="images/readme/resultat-final.gif" />