from rest_framework import serializers
from .models import Client, OnboardingTask


class OnboardingTaskSerializer(serializers.ModelSerializer):

    class Meta:
        model = OnboardingTask
        fields = "__all__"


class ClientSerializer(serializers.ModelSerializer):

    tasks = OnboardingTaskSerializer(
        many=True,
        read_only=True
    )

    progress = serializers.IntegerField(
        read_only=True
    )

    class Meta:
        model = Client

        fields = [
            "id",
            "name",
            "contact_name",
            "email",
            "company_website",
            "status",
            "created_at",
            "progress",
            "tasks"
        ]
