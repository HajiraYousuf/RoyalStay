from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsAdminOrReadOnly(BasePermission):
    """
    Everyone can view rooms.
    Only admins can create, update or delete rooms.
    """

    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True

        return (
            request.user.is_authenticated
            and request.user.is_staff
        )


class BookingPermission(BasePermission):
    """
    Authenticated users can access bookings.
    Customers can only view their own bookings.
    Only admins can update or delete bookings.
    """

    def has_permission(self, request, view):
        return request.user.is_authenticated

    def has_object_permission(self, request, view, obj):
        if request.user.is_staff:
            return True

        if request.method in SAFE_METHODS:
            return obj.user == request.user

        return False