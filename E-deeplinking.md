<img src="images/readme/header-small.jpg" >

# E. Deeplinking  <!-- omit in toc -->

_**Notre application est presque terminée, à un détail près : l'absence de [deep linking](https://fr.wikipedia.org/wiki/Lien_profond).**_

En effet, si vous vous rendez directement sur http://localhost:8000/videos/2 dans votre navigateur (_sans passer par la racine_), le serveur vous retourne une erreur 404 à la place de la page de détail.

<img src="images/readme/404-error.png" />

En fait, lorsque vous lancez la requête en entrant cette URL dans la barre d'adresse du navigateur, le serveur http lancé avec `npx serve` cherche par défaut à trouver un fichier `2.html` dans le sous-dossier `/videos/` ou bien un fichier `index.html` dans un sous dossier `/videos/2/`. Autant dire que ça n'a aucune chance de fonctionner comme ça.

Heureusement `npx serve` dispose d'une option (`-s`) qui permet de rediriger toutes les 404 vers l'index : ainsi notre JS se chargera et React-router pourra déterminer -tout seul comme un grand- quelle page afficher grâce à l'URL courante.

1. **Stoppez le serveur HTTP `npx serve -l 8000` et relancez le avec cette fois l'option `-s` :**
	```bash
	npx serve -s -l 8000
	```
2. **Rechargez la page : la 404 a disparu, mais par contre le site est cassé...** En effet si vous regardez dans la console du navigateur vous verrez une erreur sur le fichier `app.bundle.js`.

	<img src="images/readme/appbundle-error.png" />

	Tout ça s'explique par le fait que notre page html charge ses fichiers css et js en relatif :
	```html
	<link rel="icon" type="image/png" href="images/icon.png" />
	<link rel="stylesheet" type="text/css" href="css/main.css" />
	<link rel="stylesheet" href="css/header.css">
	<link rel="stylesheet" href="css/videoList.css">
	<link rel="stylesheet" href="css/videoDetail.css">
	<link rel="stylesheet" href="css/videoForm.css">
	<script src="build/app.bundle.js" defer></script>
	```
	Du coup, quand vous accédez à http://localhost:8000/videos/2, le navigateur va aller chercher les css et js en relatif dans un sous-dossier `/videos`.

	Hors comme on l'a dit tout à l'heure, sur le serveur il n'y a pas de dossier `/videos/images/`, ni de dossiers `/videos/css/` ou `/videos/build/`, la commande `npx serve` traite donc toutes ces requêtes (_icon, css, et js_) comme des erreurs 404. Hors grâce à l'option `-s` que l'on vient d'ajouter, au lieu de retourner une 404, c'est le fichier `index.html` qui est renvoyé par le serveur !

	Et donc quand le navigateur charge `/videos/build/app.bundle.js` il reçoit en retour le contenu du `index.html`, **ce qui explique notre erreur JS dans la console**...

3. La solution est en fait assez simple : **remplacez toutes les URL relatives du fichier `index.html` par des URL absolues** (_elles doivent commencer par un `/`_)

A partir de maintenant, vous pouvez en principe charger le site depuis n'importe quelle URL ! youpi. Merci le deep linking !

<img src="images/readme/resultat-final.gif" />