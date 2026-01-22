from django.db import models


class Formulaire(models.Model):
    nom = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nom


class Reservation(models.Model):
    client = models.CharField(max_length=100)
    date_reservation = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.client


class Message(models.Model):
    expediteur = models.CharField(max_length=100)
    contenu = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.expediteur


class Notification(models.Model):
    titre = models.CharField(max_length=150)
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.titre


class Demande(models.Model):
    type_demande = models.CharField(max_length=100)
    statut = models.CharField(max_length=50, default="en attente")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.type_demande


class Confirmation(models.Model):
    reference = models.CharField(max_length=100)
    confirme = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.reference
