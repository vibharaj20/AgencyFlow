from django.core.management.base import BaseCommand
from clients.models import Client, OnboardingTask
from clients.services import create_onboarding_tasks


class Command(BaseCommand):
    help = 'Populate database with sample client data'

    def handle(self, *args, **options):
        # Clear existing data
        OnboardingTask.objects.all().delete()
        Client.objects.all().delete()

        sample_clients = [
            {
                "name": "ABC Dental",
                "contact_name": "Sarah Johnson",
                "email": "sarah@abcdental.com",
                "company_website": "https://abcdental.com",
                "status": "ONBOARDING",
            },
            {
                "name": "Green Leaf Cafe",
                "contact_name": "Marcus Chen",
                "email": "marcus@greenleaf.com",
                "company_website": "https://greenleafcafe.com",
                "status": "ONBOARDING",
            },
            {
                "name": "Nova Fitness",
                "contact_name": "Emma Rodriguez",
                "email": "emma@novafitness.com",
                "company_website": "https://novafitness.com",
                "status": "ACTIVE",
            },
            {
                "name": "BrightPath Consulting",
                "contact_name": "David Lee",
                "email": "david@brightpath.com",
                "company_website": "https://brightpath.com",
                "status": "ONBOARDING",
            },
            {
                "name": "Urban Bloom Salon",
                "contact_name": "Lisa Martinez",
                "email": "lisa@urbanblooms.com",
                "company_website": "https://urbanblooms.com",
                "status": "ONBOARDING",
            },
            {
                "name": "Peak Realty",
                "contact_name": "James Anderson",
                "email": "james@peakrealty.com",
                "company_website": "https://peakrealty.com",
                "status": "ONBOARDING",
            },
        ]

        for client_data in sample_clients:
            client = Client.objects.create(**client_data)
            create_onboarding_tasks(client)

        # Mark some tasks as completed for variety
        # ABC Dental - 4 of 6 tasks complete
        abc_tasks = Client.objects.get(name="ABC Dental").tasks.all()
        for task in list(abc_tasks)[:4]:
            task.completed = True
            task.save()

        # Green Leaf Cafe - 2 of 6 tasks complete
        green_tasks = Client.objects.get(name="Green Leaf Cafe").tasks.all()
        for task in list(green_tasks)[:2]:
            task.completed = True
            task.save()

        # Nova Fitness - all tasks complete
        nova_tasks = Client.objects.get(name="Nova Fitness").tasks.all()
        for task in nova_tasks:
            task.completed = True
            task.save()

        # BrightPath Consulting - 5 of 6 tasks complete
        bright_tasks = Client.objects.get(name="BrightPath Consulting").tasks.all()
        for task in list(bright_tasks)[:5]:
            task.completed = True
            task.save()

        # Urban Bloom Salon - 3 of 6 tasks complete
        urban_tasks = Client.objects.get(name="Urban Bloom Salon").tasks.all()
        for task in list(urban_tasks)[:3]:
            task.completed = True
            task.save()

        # Peak Realty - 1 of 6 tasks complete
        peak_tasks = Client.objects.get(name="Peak Realty").tasks.all()
        for task in list(peak_tasks)[:1]:
            task.completed = True
            task.save()

        self.stdout.write(
            self.style.SUCCESS('Successfully populated database with sample clients')
        )
