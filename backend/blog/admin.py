from django.contrib import admin
from .models import BlogPost, Comment

# Register models so they show up in Django Admin panel
admin.site.register(BlogPost)
admin.site.register(Comment)
