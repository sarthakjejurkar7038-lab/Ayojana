
from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAuthenticated

from .models import Event, EventCategory
from .serializers import EventSerializer, EventCategorySerializer


class IsAdminRole(IsAuthenticated):
    def has_permission(self, request, view):
        return (
            super().has_permission(request, view)
            and (
                request.user.role == 'admin'
                or request.user.is_superuser
            )
        )


class EventCategoryListCreateView(generics.ListCreateAPIView):
    queryset = EventCategory.objects.all()
    serializer_class = EventCategorySerializer

    def get_permissions(self):
        if self.request.method == 'GET':
            return [AllowAny()]
        return [IsAdminRole()]


class EventListCreateView(generics.ListCreateAPIView):
    serializer_class = EventSerializer

    def get_queryset(self):
        queryset = Event.objects.select_related('category')

        if not (
            self.request.user.is_authenticated
            and (
                self.request.user.role == 'admin'
                or self.request.user.is_superuser
            )
        ):
            queryset = queryset.filter(is_active=True)

        return queryset

    def get_permissions(self):
        if self.request.method == 'GET':
            return [AllowAny()]
        return [IsAdminRole()]

    def perform_create(self, serializer):
        serializer.save(
            created_by=self.request.user,
            available_tickets=serializer.validated_data['total_capacity']
        )


class EventDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = EventSerializer

    def get_queryset(self):
        queryset = Event.objects.select_related('category')

        if not (
            self.request.user.is_authenticated
            and (
                self.request.user.role == 'admin'
                or self.request.user.is_superuser
            )
        ):
            queryset = queryset.filter(is_active=True)

        return queryset

    def get_permissions(self):
        if self.request.method == 'GET':
            return [AllowAny()]
        return [IsAdminRole()]

    # Deactivate event instead of permanently deleting it
    def perform_destroy(self, instance):
        instance.is_active = False
        instance.save(update_fields=['is_active'])
