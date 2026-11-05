from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Room, Booking
from .models import UserProfile

class UserSerializer(serializers.ModelSerializer):
    phone = serializers.CharField(source='userprofile.phone', read_only=True)
    fullName = serializers.SerializerMethodField()
    role = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'email', 'fullName', 'phone', 'role', 'is_staff']

    def get_fullName(self, obj):
        full = f"{obj.first_name} {obj.last_name}".strip()
        return full if full else obj.email

    def get_role(self, obj):
        return "admin" if obj.is_staff else "customer"


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    phone = serializers.CharField(required=False, allow_blank=True)
    fullName = serializers.CharField(write_only=True, required=False)

    class Meta:
        model = User
        fields = ['email', 'password', 'phone', 'fullName']

    def create(self, validated_data):
        email = validated_data['email'].strip().lower()
        password = validated_data['password']
        phone = validated_data.pop('phone', '')
        full_name = validated_data.pop('fullName', '')

        # Username-ka waxaan ka dhigaynaa email-ka si uusan qalad u dhicin
        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=full_name
        )

        # Kaydi Phone-ka
        if hasattr(user, 'userprofile'):
            user.userprofile.phone = phone
            user.userprofile.save()

        return user

class RoomSerializer(serializers.ModelSerializer):
    class Meta:
        model = Room
        fields = '__all__'

class BookingSerializer(serializers.ModelSerializer):
    # Dhig user inuu yahay read_only si uusan Frontend-ka u sugin
    user = serializers.ReadOnlyField(source='user.username')
    guestName = serializers.SerializerMethodField()
    email = serializers.ReadOnlyField(source='user.email')
    roomName = serializers.ReadOnlyField(source='room.title')
    totalPrice = serializers.ReadOnlyField(source='total_price')
    checkIn = serializers.ReadOnlyField(source='check_in')
    checkOut = serializers.ReadOnlyField(source='check_out')

    class Meta:
        model = Booking
        fields = [
            'id', 
            'user', 
            'room', 
            'guestName', 
            'email', 
            'roomName', 
            'checkIn', 
            'checkOut', 
            'check_in', 
            'check_out', 
            'totalPrice', 
            'total_price', 
            'status', 
            'created_at'
        ]

    def get_guestName(self, obj):
        full = f"{obj.user.first_name} {obj.user.last_name}".strip()
        return full if full else obj.user.username        