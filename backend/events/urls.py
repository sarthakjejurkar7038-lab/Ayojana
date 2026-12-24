
from django.urls import path
from .views import (
    EventCategoryListCreateView,
    EventListCreateView,
    EventDetailView,
)

urlpatterns = [
    path('categories/', EventCategoryListCreateView.as_view(), name='event-categories'),
    path('', EventListCreateView.as_view(), name='event-list-create'),
    path('<int:pk>/', EventDetailView.as_view(), name='event-detail'),
]
