from django.urls import path
from .views import HotelListCreateAPIView, HotelDetailAPIView

urlpatterns = [
    path('', HotelListCreateAPIView.as_view(), name='hotel-list-create'),
    path('<int:pk>/', HotelDetailAPIView.as_view(), name='hotel-detail'),
]
