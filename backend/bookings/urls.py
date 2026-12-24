
from django.urls import path

from .views import (
    BookingListCreateView,
    BookingDetailView,
    BookingCancelView,
    AdminDashboardStatsView,
    AdminBookingListView,
)

urlpatterns = [
    # User booking APIs
    path('', BookingListCreateView.as_view(), name='booking-list-create'),
    path('<int:pk>/', BookingDetailView.as_view(), name='booking-detail'),
    path(
        '<int:pk>/cancel/',
        BookingCancelView.as_view(),
        name='booking-cancel'
    ),

    # Admin APIs
    path(
        'admin/dashboard/',
        AdminDashboardStatsView.as_view(),
        name='admin-dashboard-stats'
    ),
    path(
        'admin/bookings/',
        AdminBookingListView.as_view(),
        name='admin-booking-list'
    ),
]
