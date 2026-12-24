
from rest_framework import serializers
from .models import Booking


class BookingSerializer(serializers.ModelSerializer):
    event_title = serializers.CharField(
        source='event.title',
        read_only=True
    )

    event_image = serializers.URLField(
        source='event.image',
        read_only=True,
        allow_null=True
    )

    event_date = serializers.DateField(
        source='event.event_date',
        read_only=True
    )

    event_time = serializers.TimeField(
        source='event.event_time',
        read_only=True
    )

    venue = serializers.CharField(
        source='event.venue',
        read_only=True
    )

    user_name = serializers.CharField(
        source='user.get_full_name',
        read_only=True
    )

    user_email = serializers.EmailField(
        source='user.email',
        read_only=True
    )

    booking_id = serializers.CharField(read_only=True)

    user = serializers.PrimaryKeyRelatedField(
        read_only=True
    )

    total_amount = serializers.DecimalField(
        max_digits=10,
        decimal_places=2,
        read_only=True
    )

    status = serializers.CharField(read_only=True)

    class Meta:
        model = Booking
        fields = [
            'id',
            'booking_id',
            'user',
            'user_name',
            'user_email',
            'event',
            'event_title',
            'event_image',
            'event_date',
            'event_time',
            'venue',
            'quantity',
            'total_amount',
            'status',
            'booked_at',
        ]

        read_only_fields = [
            'id',
            'booking_id',
            'user',
            'user_name',
            'user_email',
            'event_title',
            'event_image',
            'event_date',
            'event_time',
            'venue',
            'total_amount',
            'status',
            'booked_at',
        ]

    def validate_quantity(self, value):
        if value <= 0:
            raise serializers.ValidationError(
                "Booking quantity must be at least 1."
            )

        return value
