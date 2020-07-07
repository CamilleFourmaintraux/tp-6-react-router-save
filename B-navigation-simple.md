<img src="images/readme/header-small.jpg" >

# B. Navigation  <!-- omit in toc -->

## Sommaire <!-- omit in toc -->
- [B.1. Installation de React Router](#b1-installation-de-react-router)
- [B.2. Configuration Redux](#b2-configuration-redux)
- [B.3. Adaptation du Navigator](#b3-adaptation-du-navigator)
- [B.4. Les composants `<Link>`](#b4-les-composants-link)
- [B.5. Lien liste -> détail](#b5-lien-liste-détail)
- [B.6. Deeplinking](#b6-deeplinking)

## B.1. Installation de React Router

1. **Commencez par installer `react-router` :**
	```bash
	npm i react-router
	```
2. Comme React Router peut s'utiliser aussi bien côté dev mobile (React Native) que web (React), on va avoir besoin d'une lib spécialisée pour simplifier l'intégration de React Router dans le DOM.<br>
	**Installez donc `react-router-dom` :**
	```bash
	npm i react-router-dom
	```
3. Enfin, puisqu'on va connecter le state de React Router à Redux, installez `connected-react-router` :
	```bash
	npm i connected-react-router
	```

## B.2. Configuration Redux
Maintenant que tous les paquets nécessaires ont été installés, attaquons-nous à l'intégration de React Router dans Redux.

***NB :** Notez que cette intégration est facultative, React Router peut tout à fait fonctionner sans Redux, ou à côté. Et pour être tout à fait clair, l'équipe de React Router [n'encourage pas spécialement cette pratique](https://reacttraining.com/react-router/web/guides/deep-redux-integration). En effet, cette intégration nécessite une configuration plus complexe et bon nombre d'issues qui étaient remontées à l'équipe de React Router concernait l'intégration avec Redux plutôt que la librairie en elle-même.<br>**Néanmoins, cette intégration est selon moi intéressante** car elle permet de centraliser tout le state de l'application (y compris la nav donc) dans Redux, de simplifier le debug (time travel) et de calquer le déclenchement d'actions de navigation sur le déclenchement d'actions Redux classiques. Par ailleurs même s'il est vrai que la configuration n'est pas simple la première fois, **une fois cette config faite sur un projet, il est très facile de la répliquer sur un autre**.*


1. **Dans le fichier `src/app.js`, créez le browserHistory et envoyez le au store :**
	```js
	import { createBrowserHistory } from 'history';

	const browserHistory = createBrowserHistory();
	const store = configureStore(browserHistory);
	```
2. **Toujours dans le `src/app.js`, ajoutez le composant `<ConnectedRouter>` à l'intérieur du `<Provider>`** (*n'oubliez pas de lui passer le `browserHistory`*) :
	```js
	import { ConnectedRouter } from 'connected-react-router';
	//...
	render(
		<Provider store={store}>
			<ConnectedRouter history={browserHistory}>
				<Navigator />
			</ConnectedRouter>
		</Provider>,
		document.querySelector('.appContainer')
	);
	```

3. **Transformez le reducer de manière à lui permettre de gérer le state de react-router**.<br>
	au lieu de retourner le résultat de `combineReducers`, retournez une fonction qui reoit un paramètre `history` et qui **elle** retourne le `combineReducers`.<br>
	Ajoutez également le sous-reducer **connectRouter** :
	```js
	// autres imports
	import { connectRouter } from 'connected-react-router'

	export default history => combineReducers({
		router: connectRouter( history ),
		// mes sous-reducers...
	})
	```
4. **Enfin, modifiez le store pour le rendre capable de gérer le state de react-router** : envoyez l'history reçu en paramètre, au reducer. Ajoutez également le `routerMiddleware` de `connected-react-router` dans les middlewares du store :
	```js
	// autres imports...
	import createReducer from '../reducer';
	import { routerMiddleware } from 'connected-react-router';

	export default function configureStore( browserHistory ) {
		const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
		const store = createStore(
			createReducer( browserHistory ),
			composeEnhancers(
				applyMiddleware(
					thunk,
					routerMiddleware( browserHistory )
				)
			)
		);
		return store;
	}
	```

**A ce stade votre application doit compiler et se lancer normalement comme avant.**


## B.3. Adaptation du Navigator

Maintenant que `react-router` est intégré dans notre application on va transformer le `Navigator`. En effet, plutôt que de gérer nous-même la page à afficher, on va s'appuyer sur les composant fournis par React Router.

1. **Commencez par remplacer le contenu du `Navigator` :** dans la méthode `render()` utilisez les composants `<Switch>` et `<Route>` de react-router pour configurer le routing de l'application :
	- une **Route** d'URL **"/"** associée à `VideoList`
	- une **Route** d'URL **"/videos/:id"** associée à `VideoDetail`
	- une **Route** d'URL **"/videos/new"** associée à `VideoForm`
2. **Supprimez maintenant toute trace de notre gestion "custom" de la navigation :**
	- Supprimez le reducer **navigation** (`src/reducer/navigation.js`)
	- Supprimez l'action creator de **navigation** (`src/actions/navigation.js`)
	- Commentez les appels à l'action creator `push` (*que vous venez de supprimer*) dans `VideoList`, `VideoDetail` et `VideoForm` (*on aura besoin de reprendre des choses plus tard*)

Rechargez la page, par défaut la `VideoList` doit s'afficher.

En revanche la navigation de page en page ne fonctionne plus. :(


## B.4. Les composants `<Link>`
On va maintenant remettre en place la navigation `VideoList <-> VideoDetail` :

1. **Modifiez le composant `Menu` pour permettre à l'utilisateur de changer de page lorsqu'il clique sur les liens du menu** grâce au composant `<Link>` de `react-router-dom`.

	Notez que vous pouvez maintenant passer de la page liste au formulaire d'ajout de vidéo en cliquant sur les liens du menu !

	Notez également que quand vous changez de page, l'URL de la page change ! Incroyable :)

	Notez enfin que la navigation avec les boutons "précédent"/"suivant" du navigateur fonctionne aussi !

2. **Remplacez les composants `<Link>` du Menu par des [`<NavLink>`](https://reacttraining.com/react-router/web/api/NavLink) et observez le résultat :** Les liens restent maintenant activés lorsqu'on se trouve sur la page correspondante.

	Utilisez les boutons précédent/suivant du navigateur, les boutons se mettent à jour tout seul !

## B.5. Lien liste -> détail

1. **Modifiez le composant `VideoThumbnail` pour permettre à l'utilisateur, lorsqu'il clique sur une vignette, d'afficher la page détail de la vidéo associée** grâce au compostant `<Link>`.

2. **Dans `VideoDetail`, récupérez l'id de la vidéo demandée** via les paramètres de l'URL et la prop `this.props.match.params` (cf. pdf du cours)

3. **Enfin, dans `VideoDetail`, transformez le `backButton` en un composant `<Link>`** qui permette de retourner à la page liste.

## B.6. Deeplinking
Vous remarquerez que si vous vous rendez sur http://localhost:8000/videos/2, à la place de la page de détail, on a une erreur 404.

En effet, lorsque vous lancez la requête, le serveur http lancé avec `npx serve` cherche à trouver un fichier html le formulaire d'ajout de vidéo doit s'afficher.

Heureusement `serve` dispose d'une option (`-s`) qui permet de rediriger toutes les 404 vers l'index.
1. Stoppez le serveur HTTP `npx serve` et relancez le avec la commande :
	```bash
	npx serve -s -l 8000
	```
2. Rechargez la page, cette fois vous n'avez plus une 404 en revanche le site est cassé. En effet si vous regardez dans la console vous aurez une erreur sur le fichier `app.bundle.js`. C'est normal parce que la page charge ses fichiers css et js en relatif :
	```html
	<link rel="icon" type="image/png" href="images/icon.png" />
	<link rel="stylesheet" type="text/css" href="css/main.css" />
	<link rel="stylesheet" href="css/header.css">
	<link rel="stylesheet" href="css/videoList.css">
	<link rel="stylesheet" href="css/videoDetail.css">
	<link rel="stylesheet" href="css/videoForm.css">
	<script src="build/app.bundle.js" defer></script>
	```
	De fait, quand vous accédez à http://localhost:8000/videos/2, le navigateur va chercher les css dans http://localhost:8000/videos/css/main.css. Hors sur le serveur il n'y a pas de dossier `/public/videos/css` on récupère donc une 404 mais avec l'option `-s` que l'on vient d'ajouter, c'est en fait le fichier `index.html` qui est retourné ! Corrigeons ça.
3. **Corrigez tous les liens du fichier `index.html` en les passant en absolu** (*ils doivent commencer par un `/`*)
4. **Corrigez l'url de chargement de la vidéo**

A partir de maintenant, vous pouvez en principe charger le site depuis n'importe quelle URL ! youpi.

## Étape suivante <!-- omit in toc -->
Si tout fonctionne, vous pouvez passer à l'étape suivante : [Les action creators de navigation](C-action-creators.md)
