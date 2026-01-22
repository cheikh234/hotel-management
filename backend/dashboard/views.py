from rest_framework.views import APIView 
from rest_framework.response import Response

from .models import (
    Formulaire,
    Reservation,
    Message,
    Notification,
    Demande,
    Confirmation,
)

class DashboardAPIView(APIView):
    """
    API pour récupérer le nombre de chaque modèle pour le Dashboard
    """
    def get(self, request):
        data = {
            "formulaires": Formulaire.objects.count(),
            "reservations": Reservation.objects.count(),
            "messages": Message.objects.count(),
            "notifications": Notification.objects.count(),
            "demandes": Demande.objects.count(),
            "confirmations": Confirmation.objects.count(),
        }
        return Response(data)
