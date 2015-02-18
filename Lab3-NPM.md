#Lab 3 - NPM

## Objectif

Apprendre à manipuler  NPM

Vous allez :

- Créer un package
- Créer une commande
- Installer Jasmine en local
- Ecrire le module et son test
- Lancer le test via une commande npm

## Préparation

Allez dans le dossier */vagrant* et créez un dossier *npmlab*. Déplacez vous dans le dossier *npmlab*.

## Créer un package

Utilisez npm init pour créer le package *formula*.

Examinez le package.json généré.

## Créer une commande

Ajoutez une commande helloworld et lancez là.

**Solution :**

Le fichier package.json doit contenir :

```javascript
  "scripts": {
    "helloworld" : "echo Hello World!"
  },
```

La commande est lancée avec 

```bash
$ npm run helloworld
```


## Installer Jasmine en local

Installez jasmine-node en local de telle manière que le package soit ajouté aux dépendances de développement.

**__Facultatif :__**

- vous pouvez faire des essais sans options, avec --save, --save-dev, --global et voir les impacts sur le répertoire *node_modules* et le fichier *package.json*
- la commande npm pour désinstaller est *uninstall*

**__Questions :__**

- Qu'avez vous dans le répertoire *node_modules* ?
- Où est jasmine dans le fichier *package.json* ?

**__Solution :__**

La commande pour obtenir l'installation demandée est :

```bash
$ npm install jasmine-node --save-dev
```

Le répertoire *node_modules* contient un dossier *jasmine-node*.

Le fichier *package.json* a *jasmine-node* listé dans les *devDependencies*



### Lancer le test via une commande npm

Les commandes npm sont définies dans *package.json*. 
La commande *test* contient un placeholder.

Ecrivez un test très simple pour vérifier la configuration. Les tests doivent se trouver dans le dossier *spec* et leur nom doit se terminer par *-spec.js*.

Vous pouvez utiliser le code suivant pour écrire le test :

```javascript
describe("Dummy", function () {
  it("should always be true", function () {
    expect(true).toBe(true);
  });
});
```

Cherchez le chemin d'appel de jasmine en utilisant le contenu de node_modules. Le seul paramètre à passer à jasmine est le répertoire où se trouvent les tests.

Vérifiez que la ligne de commande fonctionne et mettez à jour la commande *test* dans le fichier *package.json*.

**__Solution :__**

Vous devez avoir cette ligne dans scripts :

```javascript
  "scripts": {
    "test": "node_modules/.bin/jasmine-node spec"
  },
```

### Ecrire le module et son test

Le point d'entrée par défaut du package est *index.js*. 

- Ecrivez le module qui correspond à ce package.

- Ecrivez une fonction qui calcule l'aire d'un carré en vous inspirant du module du lab Node.

- Ecrivez le test de cette fonction en vous inspirant de l'exemple de test Jasmine et du code d'appel du module du lab Node.

**__Solution :__**

spec/formula-spec.js
```javascript
var formula = require("../index.js");

describe("Formula", function () {
  it("should compute the area of the square", function () {
    var area = formula.squareArea(5);
    expect(area).toBe(25);
  });
});
```

index.js

```javascript
module.exports.squareArea = function (r) {
    return r * r;
  }
};
```


### (facultatif) Ajouter des fonctions au module

Comment pouvez vous ajouter une autre fonction dans le module ? 

Il faut utiliser une map de fonctions.

**__Solution :__**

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


