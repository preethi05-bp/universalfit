
from django.contrib import admin
from .models import UserProfile


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):

    list_display = (
        'user',
        'height',
        'chest',
        'bust',
        'waist',
        'hip',
        'fit_preference',
        'updated_at'
    )

    list_filter = ('fit_preference',)

    search_fields = ('user__username', 'user__email')
