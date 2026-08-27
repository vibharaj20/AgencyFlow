from django.db import models


class Client(models.Model):

    STATUS_CHOICES = [
        ("ONBOARDING", "Onboarding"),
        ("ACTIVE", "Active"),
    ]

    name = models.CharField(max_length=200)
    contact_name = models.CharField(max_length=200)
    email = models.EmailField()

    company_website = models.URLField(
        blank=True,
        null=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="ONBOARDING"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    last_reminder_sent_at = models.DateTimeField(
        null=True,
        blank=True
    )

    def __str__(self):
        return self.name

    @property
    def progress(self):

        total = self.tasks.count()

        if total == 0:
            return 0

        completed = self.tasks.filter(
            completed=True
        ).count()

        return round(
            completed / total * 100
        )


class OnboardingTask(models.Model):

    client = models.ForeignKey(
        Client,
        related_name="tasks",
        on_delete=models.CASCADE
    )

    name = models.CharField(
        max_length=200
    )

    completed = models.BooleanField(
        default=False
    )

    due_date = models.DateField(
        null=True,
        blank=True
    )

    completed_at = models.DateTimeField(
        null=True,
        blank=True
    )

    def __str__(self):
        return f"{self.client.name} - {self.name}"
