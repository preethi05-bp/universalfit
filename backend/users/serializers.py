
from django.contrib.auth.models import User
from rest_framework import serializers
from .models import UserProfile, RecommendationHistory


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "This email is already registered."
            )
        return value

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )

        UserProfile.objects.create(user=user)

        return user


from django.contrib.auth import authenticate
from rest_framework.authtoken.models import Token


class LoginSerializer(serializers.Serializer):

    username = serializers.CharField()
    password = serializers.CharField(
        write_only=True
    )

    def validate(self, data):

        user = authenticate(
            username=data['username'],
            password=data['password']
        )

        if not user:
            raise serializers.ValidationError(
                "Invalid username or password."
            )

        token, created = Token.objects.get_or_create(user=user)

        data['user'] = user
        data['token'] = token.key

        return data

class ProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = UserProfile
        exclude = ['user', 'id', 'created_at', 'updated_at']


class RecommendationHistorySerializer(serializers.ModelSerializer):

    class Meta:
        model = RecommendationHistory
        exclude = ['user']
        read_only_fields = ['id', 'created_at']