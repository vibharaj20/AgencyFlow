from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("clients", "0001_initial"),
    ]

    operations = [
        migrations.AddField(
            model_name="client",
            name="last_reminder_sent_at",
            field=models.DateTimeField(blank=True, null=True),
        ),
    ]