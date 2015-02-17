#Lab 1 - Vagrant 

## Objectif

Démarrer la VM et vérifier qu'elle fonctionne.

## Prérequis

Les logiciels suivants sont nécessaires :

- VirtualBox
- Vagrant
- la commande ssh ou ssh.exe (utilisé par vagrant ssh). sous Windows, vous pouvez l'obtenir par le shell bash de Git for Windows.

## Préparation

Clonez le Hands on. 

```
$ git clone git@github.com:cfalguiere/Hands-On-Angular-Tooling.git
```

Si vous êtes en session et qu'on vous a fourni un .box sur clé

- Copiez le .box fourni sur clé dans le répertoire du hands-on. 
- Copiez le Vagrantfile-withbox sous le nom Vagrantfile 

Si vous n'avez pas le .box, copiez le Vagrantfile-default sous le nom Vagrantfile et passez directement à ce qui suit. C'est simplement beaucoup plus long car les ressources doivent être téléchargées pour toutes les installations. La VM en .box est déjà installée et inclus un cache des fichiers qu'on va utiliser.

Dans un cas comme dans l'autre, placez vous dans le répertoire où est le Vagrantfile et créez la vm.

```bash
$ vagrant up
```

Lorsque la VM a démarré, vérifiez que vous pouvez vous connecter avec 

```bash
$ vagrant ssh
```

Allez sur /vagrant et vérifiez que vous voyez votre répertoire de travail.

