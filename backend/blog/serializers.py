"""
SERIALIZERS - Convert Python objects to JSON and back.

When the frontend sends data (JSON), serializers convert it to Python objects.
When the backend sends data, serializers convert Python objects to JSON.

Think of serializers like translators between frontend and backend.
"""
from rest_framework import serializers
from django.contrib.auth.models import User
from .models import BlogPost, Comment


class SignupSerializer(serializers.ModelSerializer):
    """
    Handles user registration.
    - Takes username, email, password from the frontend
    - Creates a new user in the database
    """
    password = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password']

    def create(self, validated_data):
        # create_user() hashes the password automatically (security!)
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password']
        )
        return user


class UserSerializer(serializers.ModelSerializer):
    """Simple serializer to show user info (id and username only)."""
    class Meta:
        model = User
        fields = ['id', 'username']


class CommentSerializer(serializers.ModelSerializer):
    """
    Serializer for comments.
    - author_name is read-only (we get it from the User model)
    - author is set automatically from the logged-in user
    """
    author_name = serializers.CharField(source='author.username', read_only=True)

    class Meta:
        model = Comment
        fields = ['id', 'post', 'author', 'author_name', 'content', 'created_at']
        read_only_fields = ['author', 'post']


class BlogPostSerializer(serializers.ModelSerializer):
    """
    Serializer for blog posts.
    - author_name shows the username (read-only)
    - comments shows all comments on this post (read-only)
    - comment_count shows how many comments the post has
    """
    author_name = serializers.CharField(source='author.username', read_only=True)
    comments = CommentSerializer(many=True, read_only=True)
    comment_count = serializers.SerializerMethodField()

    class Meta:
        model = BlogPost
        fields = [
            'id', 'title', 'content', 'author', 'author_name',
            'created_at', 'updated_at', 'comments', 'comment_count'
        ]
        read_only_fields = ['author']

    def get_comment_count(self, obj):
        return obj.comments.count()
