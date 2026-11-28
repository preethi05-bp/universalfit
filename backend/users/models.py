
from django.db import models
from django.contrib.auth.models import User


class UserProfile(models.Model):

    FIT_CHOICES = [
        ('slim', 'Slim Fit'),
        ('regular', 'Regular Fit'),
        ('relaxed', 'Relaxed Fit'),
        ('oversized', 'Oversized Fit'),
    ]

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='profile'
    )

    # Basic measurements
    height = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)

    # Upper body measurements
    shoulder = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    chest = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    bust = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    underbust = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    neck = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    arm_length = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)

    # Lower body measurements
    waist = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    hip = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    thigh = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    inseam = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    outseam = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)

    fit_preference = models.CharField(
        max_length=20,
        choices=FIT_CHOICES,
        default='regular'
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


class RecommendationHistory(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="recommendations"
    )

    product_name = models.CharField(max_length=200)
    product_url = models.URLField(max_length=500, blank=True, null=True)
    brand_name = models.CharField(max_length=100)
    category = models.CharField(max_length=50)
    recommended_size = models.CharField(max_length=10)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.product_name} - {self.recommended_size}"
