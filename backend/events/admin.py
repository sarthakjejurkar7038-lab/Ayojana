from django.contrib import admin
from .models import Event, EventCategory


@admin.register(EventCategory)
class EventCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'created_at')
    search_fields = ('name',)


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = (
        'title',
        'category',
        'event_date',
        'venue',
        'ticket_price',
        'available_tickets',
        'is_active',
    )
    list_filter = ('category', 'is_active', 'event_date')
    search_fields = ('title', 'venue')