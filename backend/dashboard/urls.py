from django.urls import path
from .views import DashboardAPIView

urlpatterns = [
    # URL pour l’API du dashboard
    path("api/dashboard/", DashboardAPIView.as_view(), name="dashboard-api"),
]
