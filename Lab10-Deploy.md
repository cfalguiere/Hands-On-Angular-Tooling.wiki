#Lab 10 - Déploiement

## Objectif

Générer la distribution et faire tourner l'application sous NGinx dans un container Docker.

Vous allez :

- Utiliser Grunt dist pour générer la distribution
- Utiliser Docker pour créer un container NGinx
- Lancer l'application "buildée" sous NGinx

 
## Préparation

Créez un dossier */vagrant/dockerlab* et déplacez vous dans ce dossier.



## Créer le docker NGinx

Nous allons créer un container Docker qui fait tourner le serveur Web NGinx. Le contenu du site sera passé au moment de l'exécution du container. 

Créez un fichier Dockerfile.

Copiez ce qui suit. C'est la description de l'installation de NGinx dans le container.

```
FROM ubuntu
RUN apt-get update
RUN apt-get install -y nginx
RUN echo "daemon off;" >> /etc/nginx/nginx.conf

ADD conf/default /etc/nginx/sites-available/default

EXPOSE 80

CMD ["nginx"]
```

Le docker file aura besoin du fichier de configuration de NGinx pour la ligne ADD. Ce fichier est fourni dans /vagrant/samples/nginx/conf. Docker recherche conf/defaut dans le répertoire où se trouve le Dockerfile.


Pour qu'il fonctionne vous devez builder l'image qui sera utilisée.

```bash
$ sudo docker build -t nginx_image .
```

Vous pouvez lister les images avec *docker images*. Si vous voulez recommencer, vous pouvez supprimer l'image avec *docker rmi* et le nom de l'image. Toutes les commandes docker nécessitent un sudo.

## Démarrer le docker NGinx

Une fois que l'image est crée vous pouvez la démarrer en utilisant :

```bash
$ sudo docker run --name nginx -p 80:80 -d nginx_image
```

-p indique à docker que le port 80 doit être publié. Comme le port 80 n'est pas forcément disponible sur votre machine, il est forwardé au niveau de vagrant sur le port 1080.
-d indique que le container doit tourner en démon et continuer à fonctionner après que la commande a rendu la main.

Vous devez maintenant voir votre container en utilisant docker ps pour lister les process. 

Si vous ouvrez le navigateur sur http://localhost:1080/index.html vous devez voir la page d'accueil de nginx.



## Changer le contenu

Pour partager le contenu du site avec le container, vous pouvez utilsier --volumes.

Créez une page HTML très simple dans html/index.html.

Supprimez le container et relancez le avec --volumes.

```bash
$ sudo docker run --name nginx -p 80:80 --volume /vagrant/dockerlab/html:/usr/share/nginx/html/ -d nginx_image
```

Vous devez maintenant voir votre page (Vous pouvez avoir à forcer le reload avec Ctrl-R).

## Builder l'application

Allez dans /vagrant/yeomanlab et buildez l'application avec la commande grunt

```bash
$ grunt
```

Cette commande génère un site publiable dans le dossier dist.

## Tester l'application

Redémarrez nginx en changeant le volume pour qu'il pointe sur le répertoire dist.

```bash
$ sudo docker run --name nginx -p 80:80 --volume /vagrant/yeomanlab/dist:/usr/share/nginx/html/ -d nginx_image
```

Vérifier que l'application s'affiche via http://localhost:1080/
