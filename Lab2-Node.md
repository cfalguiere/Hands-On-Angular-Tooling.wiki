#Lab 2 - Node 

## Objectif

Apprendre à manipuler Node 

Vous allez :

- Lancer node en interactif et taper quelques commandes
- Ecrire un programme et le lancer avec Node
- Ecrire un module l’appeler

## Préparation

Connectez vous à la vm par *vagrant ssh*.

Allez dans le dossier */vagrant* et créez un dossier *nodelab*. Déplacez vous dans le dossier *nodelab*.

```bash
$ cd /vagrant
$ mkdir nodelab
$ cd $_
```

## Node en interactif

Lancez node et tapez quelques lignes de JavaScript.

```bash
$ node
```

**__Exemple de code :__**

```javascript
var name = 'Alice';
console.log(name);
```

## Lancer un programme

Ecrivez un programme et exécutez le avec node.

**__Solution :__**

Exemple de programme : hello.js

```javascript
var name = "Alice";
console.log( "Hello " + name);
```

Pour lancer hello.js dans node

```bash 
$ node hello.js
```

Vous pouvez également utiliser le code de lecture de fichier fourni dans le cours.

## Ecrire un module et l'appeler

Ecrivez un module puis un programme qui utilise le module et lancez le programme.

**__Solution :__**

Exemple de module : formula.js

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


