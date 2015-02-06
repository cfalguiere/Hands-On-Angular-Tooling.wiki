#Lab 9 - Coder la vue Game

## Objectif

Coder la vue Game du jeu

Vous allez :

- Utiliser yeoman pour créer le squelette
- Utiliser Karma en autotest
- Coder une factory et un service
- Utiliser des mocks pour les tests
 
## Préparation

Allez dans le dossier */vagrant/yeomanlab*.

## documentation 

- https://github.com/yeoman/generator-angular
- http://jasmine.github.io/2.1/introduction.html



## Le jeu

Le jeu présente des cartes par paires sur une grille. Le joueur doit supprimer les cartes en sélectionnant deux cartes identiques jusqu'à ce que toutes les cartes aient disparues.

- Au début du jeu, les paires cartes sont affichées sur un plateau 4x3. Les cartes sont mélangées;
- Lorsqu'une carte est sélectionnée, elle est surlignée.
- Si la même carte est recliquée, elle est désélectionnée
- Si une autre carte avec la même image et la même couleur est sélectionnée, les deux cartes sont retirées
- Le jeu est gagné quand il n'y a plus de cartes sur le plateau

[[images/Game.png]]



## Créer la route game

Utilisez yeoman et le générateur angular:route game pour créer la vue, le contrôleur et la route. 

Le but de ce lab est de travailler sur l'implémentation des services, des tests et des mocks.

Le code de la vue (game.html) et la feuille de style (game.css) vous sont fournis dans les samples Lab9. Un contrôleur de base (game.js) vous est aussi fourni pour faire fonctionner le jeu a minima. Son test est aussi fourni.

Copiez ces 4 éléments de /vagrant/samples/lab9-init dans l'application pour compléter le code généré par Yeoman.

La vue Game doit s'afficher lorsque l'on utilise l'url http://localhost:9000/#/game. 

Le scafolding n'a pas modifié le menu. Ajoutez une ligne dans le menu pour accéder à la vue depuis la page d'accueil.

Ce contrôleur n'implémente pas correctement les règles du jeu (tout click supprime la carte) et initialise le plateau. Nous allons déplacer ces éléments dans une factory et un service.

## Le modèle

Pour faciliter la mise au point nous allos isoler les responsabilités de la manière suivante :

Les **cartes** portent l'information sur la forme et la couleur à afficher. Les formes sont des glyphicons bootstrap http://getbootstrap.com/components/. Bootstrap gère les classes associées aux formes. Un style card-* est défini dans game.js pour chaque couleur de carte. Pour des raisons pratiques chaque carte à un id unique.

Le **plateau** comporte des cellules qui accueillent chacune une carte. La cellule a un id, un état et un objet Card. Les états sont placed, selected, et removed. Il y un style CSS pour chaque état. Dans ce prototype, le plateau à une taille fixe 4x3.

La **vue** crée le layout du plateau et positionne les cellules dans une table. Elle génère la liste des classes CSS de chaque cellule. Ce code vous est fourni.

Le **contrôleur** devrait seulement fournir à la vue 
	- le plateau, 
	- la cellule précédemment sélectionnée (selectedCell)
	- l'état du jeu (completed)
	- la réponse à l'action du joueur de cliquer sur la carte

Dans la version initialement fourni, il implémente ce qu'il faut pour la mise au point de la vue mais de manière incorrecte.

La logique de l'application sera dans des services et une factory

- **CardFactory** renvoie une liste de cartes
- **BoardService** gère le plateau 
- **GameService** implémente l'initialisation du jeu et les règles du jeu 

Comme le plateau est mélangé, nous allons utiliser des mocks pour générer un plateau non mélangé et plus facile à gérer dans les tests de GameService et GameCtrl.

[[images/model.png]]
  
## Créer la factory Card

Cette factory génère la liste des cartes. Chaque carte existe une seule fois. Les cartes sont définies par un id, une forme (un des noms de glyphicon), une couleur (une des couleurs de game.css)

Utilisez yeoman et le générateur angular:factory CardFactory pour créer la factory Card.

Implémentez le service pour qu'il réponde à ces spécifications. 

La factory retourne une liste d'objets Card.

Pour le test vérifiez 
- que vous avez bien une liste de cartes, 
- qu'une des cartes a un id, une couleur et une forme
- que la première carte générée a l'id 1

**Conseils :**

Pour faciliter la création des cartes vous pouvez créer un objet en utilisant new Card(id, shape, color). Pour cela il faut définir la fonction ci-dessous dans la factory :

```javascript
    function Card(anId, aShape, aColor) {
       this.id = anId;
       this.shape = aShape;
       this.color = aColor;
    }
```

Vous pouvez utiliser les listes de couleurs et de formes suivantes :

```javascript
    var colors = [ 'cyan', 'green', 'blue', 'orange', 'purple', 'pink', ]; 
    var shapes = [ 'heart', 'star', 'music', 'cloud', 'flag', 'headphones' ];
```

Vous pouvez ajouter une carte à la liste cards en utilisant la fonction push de la liste 
 
```javascript
	cards.push( new Card(i, shape, color );
```  
    

**Solution :**

Vous trouverez l'ensemble du code sous /vagrant/solutions/yeomanlab-lab9



## Créer le service Board

Ce service crée le plateau en combinant les cartes de CardFactory et fournit divers services concernant le plateau.

Utilisez yeoman et le générateur angular:service BoardService pour créer le service.

Le service permet les opérations suivantes :

- deal : mélange les cartes et les orgaise en plateau. La taille est fixée à 4x3
- sortedCellsByCardId : retourne la liste des cellules triées par id de carte
- getCellAt : retourne la cellule à la ligne, colonne indiquée

Vous devez implémenter les tests du service et le mock de CardFactory.

**Conseils :**

C'est assez long de tout implémenter. Vous pouvez trouver le code du service et une classe de tests partiellement implémentée dans /vagrant/samples/lab9-init/. Il manque le mock


**Solution :**

Vous trouverez l'ensemble du code sous /vagrant/solutions/yeomanlab-lab9




## Créer le service Game

Ce service gère les règles du jeu.

Utilisez yeoman et le générateur angular:service GameService pour créer le service Game.

Le service permet les opérations suivantes :

- reset : initialise le jeu
- getBoard : retourne le plateau
- playCell : modifie l'état en fonction de la cellule jouée et de la cellule précédemment sélectionnée
- getSelectedCell : retourne la cellule sélectionnée
- isCompleted : retourne l'état completed

**Conseils :**

C'est assez long de tout implémenter. Vous pouvez trouver le code du service et une classe de tests partiellement implémentée dans /vagrant/samples/lab9-init/. Il manque le mock et une partie des beforeEach.

**Solution :**

Vous trouverez l'ensemble du code sous /vagrant/solutions/yeomanlab-lab9



## Intégrer le controleur avec GameService

Nous allons modifier le contrôleur en utilisant le test et un mock du service. 

Vous pouvez reprendre l'initialisation du board dans le contrôleur pour en faire le mock de BoardService. 

Pour le mock de GameService, faites une traitement très simple qui accepte n'importe quelle combinaison de carte et détermine que le jeu est terminé quand il y a eu autant de clicks que de cellules.

Rajoutez les 2 specs suivantes 

```javascript
  describe('When user clicks a card', function () {
    
    it('has a selectedCell', function () {

    });

  });

  describe('When user removed all cards', function () {

    it('game is completed', function () {
    
    });
  });
```

Modifier le contrôleur pour qu'il fasse appel à GameService pour l'initialisation et la gesion des règles du jeu.


## (facultatif) Créer le filtre render

Utilisez angular:filter render pour créer un filtre qui remplace la liste de classes dans la vue. Implémentez le test et modifiez la vue pour utiliser le filtre.

**Solution :**

Vous trouverez l'ensemble du code sous /vagrant/solutions/yeomanlab-lab9


## Tester le jeu

Une fois que les tests passent, testez que le jeu fonctionne dans le navigateur.

