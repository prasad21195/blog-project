"""
MAIN URL CONFIG - This connects all URLs together.

/admin/              -> Django admin panel
/api/                -> All our blog APIs (posts, comments, signup)
/api/token/          -> Login (get JWT token)
/api/token/refresh/  -> Refresh expired token
"""
from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path('admin/', admin.site.urls),

    # JWT Login & Refresh
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # Blog app URLs (signup, posts, comments)
    path('api/', include('blog.urls')),
]
