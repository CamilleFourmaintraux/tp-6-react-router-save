<img src="images/readme/header-small.jpg" >

# A. Préparatifs <!-- omit in toc -->

Vous commencez maintenant à avoir l'habitude, je ne rentrerai donc pas dans les détails mais voici les différentes étapes pour le lancement du projet en mode [TL;DR](https://en.wiktionary.org/wiki/tl;dr)

1. **Commencez par fork le TP sur https://framagit.org/cours-react/tp6/-/forks/new**

	- **placé dans VOTRE profil utilisateur** (`namespace`)
	- **en mode "private"** (`Visibility Level`)
	- ⚠️ **ajoutez-moi en `"reporter"`** ⚠️

2. **Tapez dans un terminal :**
	```bash
	cd chemin/vers/votre/workspace
	git clone https://framagit.org/<votre-username>/tp6.git
	codium tp6
	```
3. **Puis dans 2 [terminaux splittés](https://code.visualstudio.com/docs/terminal/basics#_groups-split-panes)** (_côte à côte`_) :
	```bash
	npm i
	npm start
	```
	et :
	```bash
	npx tsc --watch
	```

	> ℹ️ _Si vous souhaitez plus de précisions sur les commandes précédentes et l'installation  / configuration du projet, vous pouvez vous référer au chapitre [A. Préparatifs](https://framagit.org/cours-react/tp2/-/blob/master/A-preparatifs.md) du TP2 ou simplement me demander de l'aide_ 😄

3. **Lancez l'API REST/JSON** dans un autre terminal intégré de VSCodium :
	```bash
	cd chemin/vers/votre/workspace/api-server && npm start
	```
	> ℹ️ _Pas besoin de lancer le serveur dans un terminal splitté, il n'affiche rien d'intéressant dans le terminal, donc pas besoin de garder un oeil dessus contrairement au compilateur `tsc` et à `vite`._

4. **Lancez votre site en mode "debug dans vscode"** : tapez <kbd>CTRL</kbd>+<kbd>SHIFT</kbd>+<kbd>P</kbd> puis sélectionnez `"Debug: Select and start debugging"` ou appuyez simplement sur la touche <kbd>F5</kbd>.

	Le résultat attendu est le suivant :

	<img src="images/readme/screen-00.png" >

## Étape suivante <!-- omit in toc -->
Si tout fonctionne, vous pouvez passer à l'étape suivante : [B. Navigation simple](B-navigation-simple.md)
