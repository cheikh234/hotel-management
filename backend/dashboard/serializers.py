from rest_framework import serializers
from .models import (
    Formulaire,
    Reservation,
    Message,
    Notification,
    Demande,
    Confirmation,
)


class FormulaireSerializer(serializers.ModelSerializer):
    class Meta:
        model = Formulaire
        fields = "__all__"


class ReservationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reservation
        fields = "__all__"


class MessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Message
        fields = "__all__"


class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = "__all__"


class DemandeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Demande
        fields = "__all__"


class ConfirmationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Confirmation
        fields = "__all__"
