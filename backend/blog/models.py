"""
MODELS - This is where we define our database tables.

Think of each class as a table in the database.
Each variable inside the class is a column in that table.
"""
from django.db import models
from django.contrib.auth.models import User  # Django's built-in User model


class BlogPost(models.Model):
    """
    BlogPost model - stores each blog post.
    
    Fields:
        title    - The title of the blog post (max 200 characters)
        content  - The main body/text of the blog post
        author   - Who wrote it (linked to Django's User table)
        created_at  - When it was created (auto-set)
        updated_at  - When it was last edited (auto-set)
    """
    title = models.CharField(max_length=200)
    content = models.TextField()
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='posts')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']  # Newest posts first

    def __str__(self):
        return self.title


class Comment(models.Model):
    """
    Comment model - stores comments on blog posts.
    
    Fields:
        post    - Which blog post this comment belongs to
        author  - Who wrote the comment
        content - The comment text
        created_at - When the comment was posted
    """
    post = models.ForeignKey(BlogPost, on_delete=models.CASCADE, related_name='comments')
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='comments')
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['created_at']  # Oldest comments first

    def __str__(self):
        return f'Comment by {self.author.username} on {self.post.title}'
