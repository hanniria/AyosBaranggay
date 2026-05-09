from django.db import models
from django.utils import timezone

class Issue(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('in_progress', 'In Progress'),
        ('resolved', 'Resolved'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    location = models.CharField(max_length=300)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    upvotes = models.IntegerField(default=0)
    reported_by = models.CharField(max_length=100, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    reference_number = models.CharField(max_length=20, unique=True, blank=True)
    
    def save(self, *args, **kwargs):
        if not self.reference_number:
            self.reference_number = f"AB-{timezone.now().strftime('%Y%m%d')}-{self.pk or 0:04d}"
        super().save(*args, **kwargs)
    
    def __str__(self):
        return self.title

class Stats(models.Model):
    total_reports = models.IntegerField(default=0)
    resolved = models.IntegerField(default=0)
    
    def resolution_rate(self):
        if self.total_reports == 0:
            return 0
        return round((self.resolved / self.total_reports) * 100)