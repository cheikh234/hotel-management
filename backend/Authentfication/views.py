# backend/Authentfication/views.py
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.core.mail import send_mail
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
import random
import string


# ----------------------------
# Utils
# ----------------------------
def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }


def generate_random_password(length=8):
    chars = string.ascii_letters + string.digits + string.punctuation
    return ''.join(random.choice(chars) for i in range(length))


# ----------------------------
# Register (Inscription)
# ----------------------------
@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    data = request.data
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')

    if not username or not email or not password:
        return Response({'error': 'Username, email and password are required.'},
                        status=status.HTTP_400_BAD_REQUEST)
    if User.objects.filter(username=username).exists():
        return Response({'error': 'Username already exists.'}, status=status.HTTP_400_BAD_REQUEST)
    if User.objects.filter(email=email).exists():
        return Response({'error': 'Email already exists.'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        validate_password(password)
    except ValidationError as e:
        return Response({'error': e.messages}, status=status.HTTP_400_BAD_REQUEST)

    user = User.objects.create_user(username=username, email=email, password=password)
    tokens = get_tokens_for_user(user)

    return Response({
        'message': 'User registered successfully',
        'username': user.username,
        'email': user.email,
        'tokens': tokens
    }, status=status.HTTP_201_CREATED)


# ----------------------------
# Login (Connexion) - MODIFIÉ POUR UTILISER EMAIL
# ----------------------------
@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    data = request.data
    email = data.get('email')  # Changé de username à email
    password = data.get('password')

    if not email or not password:
        return Response({'error': 'Email and password are required.'},
                        status=status.HTTP_400_BAD_REQUEST)

    # Chercher l'utilisateur par email au lieu de username
    try:
        user = User.objects.get(email=email)
    except User.DoesNotExist:
        return Response({'error': 'Invalid email or password.'},
                        status=status.HTTP_401_UNAUTHORIZED)

    if not user.check_password(password):
        return Response({'error': 'Invalid email or password.'},
                        status=status.HTTP_401_UNAUTHORIZED)

    tokens = get_tokens_for_user(user)
    return Response({
        'message': 'Login successful',
        'username': user.username,
        'email': user.email,
        'tokens': tokens
    }, status=status.HTTP_200_OK)


# ----------------------------
# Reset Password (Mot de passe oublié)
# ----------------------------
@api_view(['POST'])
@permission_classes([AllowAny])
def reset_password(request):
    data = request.data
    email = data.get('email')

    if not email:
        return Response({'error': 'Email is required.'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        user = User.objects.get(email=email)
    except User.DoesNotExist:
        return Response({'error': 'No user with this email.'}, status=status.HTTP_404_NOT_FOUND)

    new_password = generate_random_password()
    user.set_password(new_password)
    user.save()

    # Envoyer le nouveau mot de passe par email (optionnel)
    try:
        send_mail(
            'Reset Password',
            f'Your new password is: {new_password}',
            'no-reply@example.com',
            [user.email],
            fail_silently=False,
        )
    except Exception as e:
        print('Email not sent:', e)

    return Response({
        'message': 'Password reset successful. Check your email for the new password.'
    }, status=status.HTTP_200_OK)