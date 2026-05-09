from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import Issue, Stats
from .serializers import IssueSerializer, StatsSerializer

class IssueViewSet(viewsets.ModelViewSet):
    queryset = Issue.objects.all().order_by('-created_at')
    serializer_class = IssueSerializer

@api_view(['GET'])
def get_stats(request):
    total = Issue.objects.count()
    resolved = Issue.objects.filter(status='resolved').count()
    
    stats, created = Stats.objects.get_or_create(
        id=1,
        defaults={'total_reports': total, 'resolved': resolved}
    )
    
    stats.total_reports = total
    stats.resolved = resolved
    stats.save()
    
    serializer = StatsSerializer(stats)
    return Response(serializer.data)