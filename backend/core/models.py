from django.db import models
from django.contrib.auth.models import User


class Room(models.Model):
    title = models.CharField(max_length=200)
    type = models.CharField(max_length=100, default='Standard')
    price = models.DecimalField(max_digits=10, decimal_places=2)
    size = models.CharField(max_length=50, default='20 m²')
    guests = models.IntegerField(default=2)
    category = models.CharField(max_length=50, default='Standard')
    bed = models.CharField(max_length=100, default='1 Queen Bed')
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=4.7)
    reviews = models.IntegerField(default=0)
    image = models.TextField(blank=True, null=True)
    gallery = models.JSONField(default=list, blank=True) # Wuxuu kaydiyaa sawirada badan (array)
    description = models.TextField(blank=True, null=True)
    amenities = models.JSONField(default=list, blank=True) # Wuxuu kaydiyaa adeegyada (WiFi, AC, iwm)
    is_available = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class Booking(models.Model):
    STATUS_CHOICES = [
        ('Confirmed', 'Confirmed'),
        ('Pending', 'Pending'),
        ('Cancelled', 'Cancelled'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='bookings')
    room = models.ForeignKey(Room, on_delete=models.CASCADE, related_name='bookings')
    check_in = models.DateField()
    check_out = models.DateField()
    total_price = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.room.title}"

from django.db import models
from django.contrib.auth.models import User
from django.db.models.signals import post_save
from django.dispatch import receiver

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    phone = models.CharField(max_length=20, blank=True, null=True)

    def __str__(self):
        return self.user.email

@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        UserProfile.objects.create(user=instance)

@receiver(post_save, sender=User)
def save_user_profile(sender, instance, **kwargs):
    instance.userprofile.save()

