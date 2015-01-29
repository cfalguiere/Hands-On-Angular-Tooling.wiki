#Lab 2 - Node et NPM

## Objectif

Apprendre à manipuler Node et NPM

## Lab Node

Vous allez :

- Lancer node en interactif et taper quelques commandes
- Ecrire un programme et le lancer avec Node
- Ecrire un module l’appeler

### Préparation

Connectez vous à la vm par *vagrant ssh*.

Allez dans le dossier */vagrant* et créez un dossier *nodelab*. Déplacez vous dans le dossier *nodelab*.

### Node en interactif

Entrez dans node et tapez quelques lignes de JavaScript.

```bash
$ node
```

Exemple de code

```javascript
var name = 'Alice';
console.log(name);
```

### Lancer un programme

Ecrivez un programme et l'executer avec node.

Exemple hello.js

```javascript
var name = "Alice";
console.log( "Hello " + name);
```

Pour lancer hello.js dans node

```bash 
$ node hello.js
```

Vous pouvez également le code de lecture de fichier fourni dans le cours.

### Ecrire un module et l'appeler

Ecrivez un module puis un programme qui utilise le module et lancez le programme.

Exemple de module formula.js

```javascript
var PI = Math.PI;

module.exports.circumference = function (r) {
  return 2 * PI * r;
};
```

Exemple de code utilisant le module

```javascript
var formula = require('./formula.js');
console.log( "Circle circumference: " + formula.circumference(10));
```


## Lab NPM

Vous allez :

- Créer un package
- Installer Jasmine en local
- Ecrire le module et son test
- Lancer le test via une commande npm

### Préparation

Allez dans le dossier */vagrant* et créez un dossier *npmlab*. Déplacez vous dans le dossier *npmlab*.

### Créer un package

Utilisez npm init pour créer le package *formula*.

Examinez le package.json généré.


### Installer Jasmine en local

Installez jasmine-node en local de telle manière que le package soit ajouté aux dépendances de développement.

**Facultatif :**

- vous pouvez faire des essais sans options, avec --save, --save-dev, --global et voir les impacts sur le répertoire *node_modules* et le fichier *package.json*
- la commande npm pour désinstaller est *uninstall*

La commande pour obtenir l'installation demandée est :

```bash
$ npm install jasmine-node --save-dev
```

**Questions :**

- Qu'avez vous dans le répertoire *node_modules* ?
- Où est jasmine dans le fichier *package.json* ?

### Lancer le test via une commande npm

Les commandes npm sont définies dans *package.json*. 
La commande *test* contient un placeholder.

Ecrivez un test très simple pour vérifier la configuration. Les tests doivent se trouver dans le dossier spec et leur nom doivent se terminer par -spec.js.

Exemple de test

```javascript
describe("Dummy", function () {
  it("should always be true", function () {
    expect(true).toBe(true);
  });
});
```

Cherchez le chemin d'appel de jasmine en utilisant le contenu de node_modules. Le seul paramètre à passer à jasmine est le répertoire où se trouvent les tests.

Vérifiez que la ligne de commande fonctionne et mettez à jour commande *test* dans le fichier *package.json*.


### Ecrire le module et son test

Le point d'entrée par défaut du package est *index.js*. Ecrivez le module qui correspond à ce package.

Ecrivez une fonction qui calcule l'aire d'un carré en vous inspirant du module du lab Node.

Ecrivez le test de cette fonction en vous inspirant de l'exemple de test Jasmine et du code d'appel du module du lab Node.


### (facultatif) Ajouter des fonctions au module

Comment pouvez vous ajouter une autre fonction dans le module ? 

Il faut utiliser une map de fonctions.

#### Solution

Exemple de module :

```javascript
module.exports = {
  circumference: function (r) {
    return 2 * PI * r;
  },
  squareArea: function (r) {
    return r * r;
  }
};
```


