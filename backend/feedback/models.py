from django.db import models
from django.contrib.auth.models import User



class Product(models.Model):
    name = models.CharField(max_length=200)

class Customer(models.Model):
    name = models.CharField(max_length=200)
    password = models.CharField(max_length=128)
    phonenumber = models.IntegerField()
    email = models.EmailField()

    def __str__(self):
        return self.name

class AdminActivity(models.Model):
    admin = models.ForeignKey(User, on_delete=models.CASCADE)
    action = models.CharField(max_length=255)
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.admin.username} - {self.action}"

class Feedback(models.Model):
    name = models.CharField(max_length=100, blank=True)
    phone = models.CharField(max_length=15, blank=True)
    message = models.TextField()
    rating = models.IntegerField(default=0)  # Added for analytics
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='feedbacks', null=True)  # Added for analytics
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.message[:30]

