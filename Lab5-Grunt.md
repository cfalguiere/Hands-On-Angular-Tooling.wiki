#Lab 5 - Grunt

## Objectif

Apprendre à manipuler Grunt

Vous allez :

- Initialiser le projet Grunt
- Utiliser le plugin jshint
- Ajouter une tâche hello
 
## Préparation

Allez dans le dossier */vagrant* et créez un dossier *gruntlab*. Déplacez vous dans le dossier *gruntab*.

Le package grunt-cli est déjà installée globalement. La commande grunt est disponible.

## Créer un projet

Initialisez le projet pour pouvoir lancer grunt et afficher  "Done, without errors""

**Conseils :**

Vous devez 

- créer un package.json
- créer un Gruntfile.js minimal
- utiliser la commande grunt


**Solution :**

Initialisez le package.json et le package grunt avec 

```bash
$ npm init
$ npm install grunt --save-dev
```

Créez un Gruntfile.js avec ce qui suit

```javascript
module.exports = function(grunt) {

  // Default task(s).
  grunt.registerTask('default', []);

};
```


## Utiliser jshint

Créez un dossier scripts et placez y un fichier javascript (par exemple le fichier hello.js du lab Node).

Configurez grunt pour lancer JS Hint sur les sources.

**Conseils :**

En ligne de commande, vous devez :

- installer le packages grunt-contrib-jshint

Dans Gruntfile.js, vous devez 

- ajouter la tâche jshint dans "default" 
- ajouter une section grunt.loadNpmTasks et demander le chargement du package jshint
- créer une section grunt.initConfig 
- ajouter la configuration de pkg dans initConfig. Vous aurez besoin de grunt.file.readJSON
- ajouter la configuration de jshint dans initConfig

La structure de la configuration de jshint est la suivante :

```
    jshint: {
      all: {
        src: ... 
      }
    }
```

La wildcard pour les noms de fichier est {,*/}*.js

**Solution :**

Installez le package jshint avec 

```bash
$ npm install grunt-contrib-jshint --save-dev
```

Votre fichier Gruntfile.js doit ressembler à ça 

```javascript
module.exports = function(grunt) {

  // Project configuration.
  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),
    
    jshint: {
      all: {
        src: [
          'Gruntfile.js',
          'scripts/{,*/}*.js'
        ]
      }
    }
  });

  // Load the plugin that provides the "jshint" task.
  grunt.loadNpmTasks('grunt-contrib-jshint');

  // Default task(s).
  grunt.registerTask('default', ['jshint']);

};
```



## Ajouter une tâche

Ajoutez une tâche hello qui affiche Hello World!

**Conseils :**

- Vous aurez besoin de grunt.log.write
- La liste de tâches est remplacée par une fonction javascript

**Solution :**

Votre tâche doit ressembler à ça

```javascript
  // Hello task
  grunt.registerTask('hello', 'Say Hello', function() {
    grunt.log.write('Hello World!').ok();
  });
```





