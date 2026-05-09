from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import IssueViewSet, get_stats

router = DefaultRouter()
router.register(r'issues', IssueViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('stats/', get_stats, name='stats'),
]