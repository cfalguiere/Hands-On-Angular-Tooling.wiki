#Lab 6 - Yeoman

## Objectif

Apprendre à manipuler Yeoman

Vous allez :

- Installer le générateur Angular
- Initialiser le projet Twin
- Lancer le serveur et accéder à la page

 
## Préparation

Allez dans le dossier */vagrant* et créez un dossier *yeomanlab*. Déplacez vous dans le dossier *yeomanlab*.

Le package est déjà installée globalement. La commande yo est disponible.

## documentation 

https://github.com/yeoman/generator-angular


## Installer le générateur

Installez le générateur Angular avec la commande suivante (la version est fixée pour qu'on ait tous le même comportement)

```
$ npm install --global generator-angular@0.10.0
```

## Créer un projet

Assurez vous que vous êtes dans le dossier yeomanlab.

Créez le projet avec la commande 

```bash
$ yo angular twin
```

Les options requises
	
- Sass : non
- Bootstrap : Oui
- inclure les modules angular-ressources, angular-cookies, angular-sanitize, angular-route. 

Désélectionner les modules supplémentaires par Space si besoin




## Découvrir le projet

Ouvrez les fichiers de configuration package.json, bower.json, Grunfile.js et regardez ce qu'ils contiennent.

Entrez dans le dossier app et regardez comment l'application est faite. 

L'application contient une page HTML index.html, deux vues Main et About et leurs contrôleurs.

Le dossier scripts contient le code Javascript Angular. app.js décrit l'application twinApp et ses routes vers les 2 vues. Les deux .js sous controllers sont associés aux deux vues.


## Lancer les tests

Lancez les tests avec grunt test.

Vous devez avoir les textes "Executed 2 of 2 SUCCESS" et "Done, without errors."

On reviendra plus en détail sur les tests dans le prochain lab.


## Corriger le Gruntfile

Dans Gruntfile.js trouvez le bloc de configuration de connect. Remplacez le hostname localhost par 0.0.0.0. 
 
```
    connect: {
      options: {
        port: 9000,
        // Change this to '0.0.0.0' to access the server from outside.
        hostname: 'localhost',
        livereload: 35729
      },
```

Si vous ne changez pas cette ligne, l'accès sera possible dans la VM mais pas depuis l'hôte 
	
- La configuration réseau de la VM fait croire que http://localhost:9000 existe sur l'hôte, mais ça n'est pas le cas. 
- Le NAT localhost de l'hôte à une interface de la VM et le forward de port "ouvre" le port 9000.
- En réalité, le traffic venant de l'hôte arrive dans la VM sur une interface qui s'appelle eth0 dans la VM. Ce n'est pas localhost.
- Si on ne change pas cette ligne et que le serveur n'écoute que localhost, les requête ne seront jamais acheminées au serveur.
- Un exemple de comment le forward de port rend la configuration réseau très confuse 

## Démarrer le serveur web

Démarrer le serveur Web a vec grunt serve.

```bash
$ grunt serve
```

Attendez que la tâche watch s'affiche.

Depuis le navigateur qui est sur l'hôte accédez à http://localhost:9000 et affichez la page d'accueil contenant 'Allo, 'Allo!


**Conseils :**

En cas de problème, vérifiez avec la commande suivante que la page est bien accessible dans la vm :

```bash
$ curl http://localhost:9000
```

Vous devez recevoir du code HTML.

Si la page est disponible en local, mais pas sur l'hôte, vérifier que vous avez bien fait la configuration du connect dans le Gruntfile (au début de cette section)

Si tous les ports sont bindés par le serveur http, vérifiez que les ports 9000 (server) et 35729 (live reload) sont forwardés

- soit dans le log de vagrant up
- soit dans l'IHM de virtual box : Bouton Settings / network / NAT, puis bouton Formwarded ports. 


## Le live reload

Modifiez légèrement le fichier index.html ou la vue main.html, sauvez le fichier et observez ce qui se passe dans le navigateur.

Observez ce qui se passe dans le log quand le live reload s'active.
