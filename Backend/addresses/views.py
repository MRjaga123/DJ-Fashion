from django.shortcuts import render

# Create your views here.
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from .models import Address
from .serializers import AddressSerializer


class AddressListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        addresses = Address.objects.filter(user=request.user)
        serializer = AddressSerializer(addresses, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = AddressSerializer(data=request.data)

        if serializer.is_valid():
            if serializer.validated_data.get("is_default", False):
                Address.objects.filter(user=request.user).update(
                    is_default=False
                )

            serializer.save(user=request.user)
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class AddressDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get_object(self, request, pk):
        try:
            return Address.objects.get(pk=pk, user=request.user)
        except Address.DoesNotExist:
            return None

    def put(self, request, pk):
        address = self.get_object(request, pk)

        if not address:
            return Response(
                {"error": "Address not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = AddressSerializer(address, data=request.data)

        if serializer.is_valid():
            if serializer.validated_data.get("is_default", False):
                Address.objects.filter(user=request.user).update(
                    is_default=False
                )

            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def patch(self, request, pk):
        address = self.get_object(request, pk)

        if not address:
            return Response(
                {"error": "Address not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = AddressSerializer(
            address,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            if serializer.validated_data.get("is_default", False):
                Address.objects.filter(user=request.user).update(
                    is_default=False
                )

            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, pk):
        address = self.get_object(request, pk)

        if not address:
            return Response(
                {"error": "Address not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        address.delete()

        return Response(
            {"message": "Address deleted successfully."},
            status=status.HTTP_200_OK
        )