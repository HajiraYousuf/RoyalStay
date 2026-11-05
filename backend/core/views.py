from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth.models import User
from django.db.models import Sum

from .models import Room, Booking
from .serializers import (
    RoomSerializer,
    BookingSerializer,
    UserSerializer,
    RegisterSerializer
)
from .permissions import IsAdminOrReadOnly, BookingPermission


class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)

        if serializer.is_valid():
            user = serializer.save()

            return Response(
                UserSerializer(user).data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class RoomViewSet(viewsets.ModelViewSet):
    queryset = Room.objects.all()
    serializer_class = RoomSerializer
    permission_classes = [IsAdminOrReadOnly]


class BookingViewSet(viewsets.ModelViewSet):
    queryset = Booking.objects.all()
    serializer_class = BookingSerializer
    permission_classes = [BookingPermission]

    def get_queryset(self):
        user = self.request.user

        if user.is_staff:
            return Booking.objects.all()

        return Booking.objects.filter(user=user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class DashboardStatsView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        total_rooms = Room.objects.count()
        total_bookings = Booking.objects.count()
        total_users = User.objects.count()

        revenue_data = Booking.objects.aggregate(
            total=Sum('total_price')
        )

        total_revenue = revenue_data['total'] or 0

        recent_bookings = Booking.objects.order_by(
            '-created_at'
        )[:5]

        booking_serializer = BookingSerializer(
            recent_bookings,
            many=True
        )

        return Response({
            "totalRevenue": float(total_revenue),
            "totalBookings": total_bookings,
            "totalRooms": total_rooms,
            "totalUsers": total_users,
            "recentBookings": booking_serializer.data
        })


class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all().order_by('-id')
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAdminUser]


class CurrentUserView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)