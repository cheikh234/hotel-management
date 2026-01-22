from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('Authentfication.urls')),  # Authentification
    path('api/dashboard/', include('dashboard.urls')),   # Dashboard
    path('api/Hotels/', include('Hotels.urls')),         # Hotels
]

# Pour servir les fichiers media en dev
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)




