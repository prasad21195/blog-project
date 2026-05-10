"""
VIEWS - This is where the logic lives.

Views handle incoming requests (GET, POST, PUT, DELETE) and return responses.
Think of views as the "brain" of your API.

We use Django REST Framework's built-in classes to keep code short and clean.
"""
from rest_framework import generics, permissions, filters
from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination
from django.contrib.auth.models import User
from .models import BlogPost, Comment
from .serializers import (
    BlogPostSerializer, CommentSerializer, SignupSerializer, UserSerializer
)


# ============================================================
# CUSTOM PERMISSION
# ============================================================

class IsAuthorOrReadOnly(permissions.BasePermission):
    """
    Custom permission:
    - Anyone can READ (GET) a post
    - Only the AUTHOR can EDIT or DELETE their own post
    """
    def has_object_permission(self, request, view, obj):
        # Allow GET, HEAD, OPTIONS requests (read-only)
        if request.method in permissions.SAFE_METHODS:
            return True
        # Only allow edit/delete if the user is the author
        return obj.author == request.user


# ============================================================
# PAGINATION
# ============================================================

class BlogPagination(PageNumberPagination):
    """Show 6 posts per page. Frontend can request ?page=2, ?page=3, etc."""
    page_size = 6
    page_size_query_param = 'page_size'
    max_page_size = 20


# ============================================================
# AUTH VIEWS (Signup)
# ============================================================

class SignupView(generics.CreateAPIView):
    """
    POST /api/signup/
    Creates a new user account. No login required.
    """
    queryset = User.objects.all()
    serializer_class = SignupSerializer
    permission_classes = [permissions.AllowAny]  # Anyone can sign up


class CurrentUserView(generics.RetrieveAPIView):
    """
    GET /api/user/
    Returns the currently logged-in user's info.
    """
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user


# ============================================================
# BLOG POST VIEWS
# ============================================================

class BlogPostListCreate(generics.ListCreateAPIView):
    """
    GET  /api/posts/       -> List all blog posts (anyone can view)
    POST /api/posts/       -> Create a new post (must be logged in)
    
    Supports:
    - Search: ?search=keyword (searches title and content)
    - Pagination: ?page=1
    """
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer
    pagination_class = BlogPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ['title', 'content']  # Search in title and content

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permissions.AllowAny()]  # Anyone can read
        return [permissions.IsAuthenticated()]  # Must be logged in to create

    def perform_create(self, serializer):
        # Automatically set the author to the logged-in user
        serializer.save(author=self.request.user)


class BlogPostDetail(generics.RetrieveUpdateDestroyAPIView):
    """
    GET    /api/posts/<id>/  -> View a single post (anyone)
    PUT    /api/posts/<id>/  -> Update a post (author only)
    DELETE /api/posts/<id>/  -> Delete a post (author only)
    """
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer
    permission_classes = [IsAuthorOrReadOnly]

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated(), IsAuthorOrReadOnly()]


# ============================================================
# COMMENT VIEWS
# ============================================================

class CommentListCreate(generics.ListCreateAPIView):
    """
    GET  /api/posts/<post_id>/comments/  -> List all comments for a post
    POST /api/posts/<post_id>/comments/  -> Add a comment (must be logged in)
    """
    serializer_class = CommentSerializer

    def get_queryset(self):
        # Only return comments for the specific blog post
        return Comment.objects.filter(post_id=self.kwargs['post_id'])

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(
            author=self.request.user,
            post_id=self.kwargs['post_id']
        )


class CommentDelete(generics.DestroyAPIView):
    """
    DELETE /api/comments/<id>/  -> Delete a comment (author only)
    """
    queryset = Comment.objects.all()
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticated, IsAuthorOrReadOnly]
