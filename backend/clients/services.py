from .models import OnboardingTask
from django.conf import settings
from django.core.mail import send_mail
from django.utils import timezone


DEFAULT_TASKS = [
    "Upload company logo",
    "Upload brand guidelines",
    "Provide website/CMS access",
    "Provide social media access",
    "Provide Google Analytics access",
    "Complete business questionnaire",
]


def create_onboarding_tasks(client):

    for task_name in DEFAULT_TASKS:

        OnboardingTask.objects.create(
            client=client,
            name=task_name
        )


def generate_reminder(client):

    missing_tasks = client.tasks.filter(
        completed=False
    )

    task_list = "\n".join(
        f"- {task.name}"
        for task in missing_tasks
    )

    message = f"""Hi {client.contact_name},

We're excited to continue your onboarding with our agency.

We're still waiting on the following items:

{task_list}

Once we receive these, our team can move forward with your project.

Thank you!"""

    return message


def send_welcome_email(client):

    send_mail(
        subject=f"Welcome to {client.name}'s onboarding",
        message=(
            f"Hi {client.contact_name},\n\n"
            "Welcome to our agency. Please use your onboarding checklist "
            "to provide the requested information.\n\n"
            "We look forward to working with you!"
        ),
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[client.email],
    )


def send_reminder_email(client):

    sent_count = send_mail(
        subject=f"Onboarding reminder for {client.name}",
        message=generate_reminder(client),
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[client.email],
    )

    if sent_count:
        client.last_reminder_sent_at = timezone.now()
        client.save(update_fields=["last_reminder_sent_at"])

    return sent_count
