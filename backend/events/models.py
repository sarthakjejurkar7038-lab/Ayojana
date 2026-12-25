from django.db import models


class EventCategory(models.Model):
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name_plural = "Event Categories"
        ordering = ['name']

    def __str__(self):
        return self.name


from django.conf import settings
from django.db import models


class Event(models.Model):

    title = models.CharField(max_length=200)
    description = models.TextField()

    category = models.ForeignKey(
        EventCategory,
        on_delete=models.PROTECT,
        related_name='events'
    )

    event_date = models.DateField()
    event_time = models.TimeField()

    venue = models.CharField(max_length=255)
    location = models.CharField(max_length=255)

    ticket_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    total_capacity = models.PositiveIntegerField()
    available_tickets = models.PositiveIntegerField()

    image = models.URLField(blank=True, null=True)

    is_active = models.BooleanField(default=True)

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name='created_events'
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['event_date', 'event_time']

    def __str__(self):
        return self.title