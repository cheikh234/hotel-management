from rest_framework import serializers
from .models import Hotel

class HotelSerializer(serializers.ModelSerializer):
    # Rendre le champ photo en lecture seule avec l'URL complète
    photo = serializers.ImageField(required=False, allow_null=True)
    photo_url = serializers.SerializerMethodField()
    
    class Meta:
        model = Hotel
        fields = ['id', 'name', 'address', 'price_per_night', 'currency', 
                  'email', 'phone', 'photo', 'photo_url', 'created_at']
    
    def get_photo_url(self, obj):
        if obj.photo:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.photo.url)
            return obj.photo.url
        return None