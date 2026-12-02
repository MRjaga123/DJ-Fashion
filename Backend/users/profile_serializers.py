from rest_framework import serializers
from django.contrib.auth.models import User


class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "first_name", "email"]
        read_only_fields = ["id"]

    def validate_email(self, value):
        if User.objects.exclude(
            pk=self.instance.pk
        ).filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "This email is already registered."
            )

        return value