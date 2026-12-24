
from django.contrib.auth import get_user_model
from django.db import transaction
from django.db.models import Sum
from django.shortcuts import get_object_or_404

from drf_spectacular.utils import extend_schema, inline_serializer

from rest_framework import generics, status, serializers
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from rest_framework.exceptions import ValidationError

from events.models import Event
from .models import Booking
from .serializers import BookingSerializer


User = get_user_model()


class IsAdminRole(IsAuthenticated):
    def has_permission(self, request, view):
        return (
            super().has_permission(request, view)
            and (
                request.user.role == 'admin'
                or request.user.is_superuser
            )
        )


class AdminDashboardStatsView(APIView):
    permission_classes = [IsAdminRole]

    @extend_schema(
        responses=inline_serializer(
            name='AdminDashboardStats',
            fields={
                'total_users': serializers.IntegerField(),
                'total_events': serializers.IntegerField(),
                'active_events': serializers.IntegerField(),
                'total_bookings': serializers.IntegerField(),
                'confirmed_bookings': serializers.IntegerField(),
                'cancelled_bookings': serializers.IntegerField(),
                'total_revenue': serializers.CharField(),
            }
        )
    )
    def get(self, request):
        total_revenue = (
            Booking.objects.filter(status='confirmed')
            .aggregate(total=Sum('total_amount'))['total']
            or 0
        )

        return Response({
            'total_users': User.objects.filter(role='user').count(),
            'total_events': Event.objects.count(),
            'active_events': Event.objects.filter(is_active=True).count(),
            'total_bookings': Booking.objects.count(),
            'confirmed_bookings': Booking.objects.filter(
                status='confirmed'
            ).count(),
            'cancelled_bookings': Booking.objects.filter(
                status='cancelled'
            ).count(),
            'total_revenue': str(total_revenue),
        })


class BookingListCreateView(generics.ListCreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(
            user=self.request.user
        ).select_related('event')

    @transaction.atomic
    def perform_create(self, serializer):
        event_id = self.request.data.get('event')

        event = get_object_or_404(
            Event.objects.select_for_update(),
            id=event_id,
            is_active=True
        )

        quantity = serializer.validated_data['quantity']

        if quantity > event.available_tickets:
            raise ValidationError("Not enough tickets available.")

        event.available_tickets -= quantity
        event.save(update_fields=['available_tickets'])

        total_amount = event.ticket_price * quantity

        serializer.save(
            user=self.request.user,
            event=event,
            total_amount=total_amount
        )


class BookingDetailView(generics.RetrieveAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(
            user=self.request.user
        ).select_related('event')


class BookingCancelView(APIView):
    permission_classes = [IsAuthenticated]

    @extend_schema(
        request=None,
        responses={
            200: inline_serializer(
                name='BookingCancelResponse',
                fields={
                    'message': serializers.CharField()
                }
            ),
            400: inline_serializer(
                name='BookingCancelErrorResponse',
                fields={
                    'message': serializers.CharField()
                }
            )
        }
    )
    @transaction.atomic
    def post(self, request, pk):
        booking = get_object_or_404(
            Booking.objects.select_for_update(),
            pk=pk,
            user=request.user
        )

        if booking.status == 'cancelled':
            return Response(
                {"message": "Booking is already cancelled."},
                status=status.HTTP_400_BAD_REQUEST
            )

        event = Event.objects.select_for_update().get(
            pk=booking.event_id
        )

        event.available_tickets += booking.quantity
        event.save(update_fields=['available_tickets'])

        booking.status = 'cancelled'
        booking.save(update_fields=['status'])

        return Response(
            {"message": "Booking cancelled successfully."},
            status=status.HTTP_200_OK
        )


class AdminBookingListView(generics.ListAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAdminRole]

    def get_queryset(self):
        return Booking.objects.all().select_related(
            'user',
            'event'
        ).order_by('-booked_at')
