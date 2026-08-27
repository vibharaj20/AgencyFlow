from datetime import timedelta

from django.core.management.base import BaseCommand
from django.utils import timezone

from clients.models import Client
from clients.services import send_reminder_email


class Command(BaseCommand):
    help = "Send reminders to clients with incomplete onboarding tasks"

    def add_arguments(self, parser):
        parser.add_argument(
            "--days",
            type=int,
            default=3,
            help="Minimum days between reminders (default: 3)",
        )
        parser.add_argument(
            "--dry-run",
            action="store_true",
            help="List eligible clients without sending emails",
        )

    def handle(self, *args, **options):
        days = options["days"]
        dry_run = options["dry_run"]

        if days < 1:
            self.stderr.write(self.style.ERROR("--days must be at least 1"))
            return

        cutoff = timezone.now() - timedelta(days=days)
        clients = Client.objects.filter(
            status="ONBOARDING",
            tasks__completed=False,
        ).exclude(
            last_reminder_sent_at__gt=cutoff,
        ).distinct()

        sent_count = 0
        for client in clients:
            if dry_run:
                self.stdout.write(f"Would remind {client.name} <{client.email}>")
                continue

            if send_reminder_email(client):
                sent_count += 1
                self.stdout.write(f"Sent reminder to {client.email}")

        if dry_run:
            self.stdout.write(self.style.SUCCESS("Dry run complete"))
        else:
            self.stdout.write(
                self.style.SUCCESS(f"Sent {sent_count} scheduled reminder(s)")
            )