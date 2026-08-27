from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Client, OnboardingTask
from .serializers import (
    ClientSerializer,
    OnboardingTaskSerializer
)
from .services import (
    create_onboarding_tasks,
    generate_reminder,
    send_reminder_email,
    send_welcome_email,
)


class ClientViewSet(viewsets.ModelViewSet):

    queryset = Client.objects.all()

    serializer_class = ClientSerializer

    def perform_create(self, serializer):

        client = serializer.save()

        create_onboarding_tasks(client)
        send_welcome_email(client)

    @action(
        detail=True,
        methods=["get"]
    )
    def reminder(self, request, pk=None):

        client = self.get_object()

        message = generate_reminder(client)

        return Response({
            "client": client.name,
            "email": client.email,
            "message": message
        })

    @action(
        detail=True,
        methods=["post"]
    )
    def send_reminder(self, request, pk=None):

        client = self.get_object()
        send_reminder_email(client)

        return Response({
            "message": f"Reminder sent to {client.email}."
        })


class TaskViewSet(viewsets.ModelViewSet):

    queryset = OnboardingTask.objects.all()

    serializer_class = OnboardingTaskSerializer
