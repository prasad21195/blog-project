"""
URLS for the blog app.

This file maps URL paths to views.
Example: When someone visits /api/posts/, Django calls BlogPostListCreate view.
"""
from django.urls import path
from . import views

urlpatterns = [
    # Auth endpoints
    path('signup/', views.SignupView.as_view(), name='signup'),
    path('user/', views.CurrentUserView.as_view(), name='current-user'),

    # Blog post endpoints
    path('posts/', views.BlogPostListCreate.as_view(), name='post-list'),
    path('posts/<int:pk>/', views.BlogPostDetail.as_view(), name='post-detail'),

    # Comment endpoints
    path('posts/<int:post_id>/comments/', views.CommentListCreate.as_view(), name='comment-list'),
    path('comments/<int:pk>/', views.CommentDelete.as_view(), name='comment-delete'),
]
