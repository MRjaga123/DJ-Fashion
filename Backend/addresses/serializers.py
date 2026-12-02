from rest_framework import serializers
from .models import Address


class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = [
            "id",
            "full_name",
            "email",
            "phone",
            "address",
            "city",
            "state",
            "pincode",
            "is_default",
        ]
        read_only_fields = ["id"]