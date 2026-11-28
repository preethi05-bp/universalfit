
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .serializers import (
    RegisterSerializer,
    LoginSerializer,
    ProfileSerializer,
    RecommendationHistorySerializer
)

from .models import UserProfile, RecommendationHistory
from rest_framework.permissions import IsAuthenticated
from rest_framework.authentication import TokenAuthentication
from rest_framework.decorators import authentication_classes, permission_classes


@api_view(['GET'])
def home(request):
    return Response({
        "message": "Welcome to UniversalFit!",
        "status": "success",
        "description": "Smart Universal Clothing Size Recommendation System",
        "version": "1.0.0"
    })


@api_view(['POST'])
def register(request):
    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response({
            "message": "Registration successful!",
            "status": "success",
            "user": serializer.data
        }, status=status.HTTP_201_CREATED)

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['POST'])
def login(request):
    serializer = LoginSerializer(data=request.data)

    if serializer.is_valid():
        return Response({
            "message": "Login successful!",
            "status": "success",
            "username": serializer.validated_data['user'].username,
            "token": serializer.validated_data['token']
        }, status=status.HTTP_200_OK)

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )
@api_view(['GET', 'PUT'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def profile(request):


    user_profile, created = UserProfile.objects.get_or_create(
    user=request.user
)

    if request.method == 'GET':
        serializer = ProfileSerializer(user_profile)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = ProfileSerializer(
            user_profile,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response({
                "message": "Profile updated successfully!",
                "profile": serializer.data
            })

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

@api_view(['GET', 'POST', 'DELETE'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def recommendation_history(request):

    if request.method == 'GET':
        recommendations = RecommendationHistory.objects.filter(
            user=request.user
        ).order_by('-created_at')

        serializer = RecommendationHistorySerializer(
            recommendations,
            many=True
        )

        return Response(serializer.data)
    if request.method == 'DELETE':
        recommendation_id = request.data.get('id')

        recommendation = RecommendationHistory.objects.filter(
            id=recommendation_id,
            user=request.user
        ).first()

        if not recommendation:
            return Response(
                {"error": "Recommendation not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        recommendation.delete()

        return Response(
            {"message": "Recommendation deleted successfully."},
            status=status.HTTP_200_OK
        )
    serializer = RecommendationHistorySerializer(data=request.data)

    if serializer.is_valid():
        serializer.save(user=request.user)
        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )