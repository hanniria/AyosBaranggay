from rest_framework import serializers
from .models import Issue, Stats

class IssueSerializer(serializers.ModelSerializer):
    class Meta:
        model = Issue
        fields = '__all__'

class StatsSerializer(serializers.ModelSerializer):
    resolution_rate = serializers.SerializerMethodField()
    
    class Meta:
        model = Stats
        fields = ['total_reports', 'resolved', 'resolution_rate']
    
    def get_resolution_rate(self, obj):
        return obj.resolution_rate()