from django.shortcuts import render

from rest_framework import viewsets
# from rest_framework.permissions import IsAuthenticatedOrReadOnly

from .models import Product
from .serializers import ProductSerializer

from .pagination import ProductPagination

from .permissions import IsAdminOrReadOnly

# Create your views here.
class ProductViewSet(viewsets.ModelViewSet):
    # queryset=Product.objects.all().order_by('-created_at')
    serializer_class=ProductSerializer
    
    permission_classes=[IsAdminOrReadOnly]
    
    pagination_class = ProductPagination
    
    def get_queryset(self):
        queryset = Product.objects.filter(is_active=True)

        search = self.request.query_params.get("search")
        category = self.request.query_params.get("category")
        ordering = self.request.query_params.get("ordering")

        if search:
            queryset = queryset.filter(name__icontains=search)

        if category and category != "ALL":
            queryset = queryset.filter(category=category)

        if ordering in ["price", "-price", "-created_at", "name"]:
            queryset = queryset.order_by(ordering)

        return queryset
    
    
    
    
    
    




# from rest_framework.decorators import api_view, permission_classes
# from rest_framework.permissions import IsAuthenticatedOrReadOnly
# from rest_framework.response import Response
# from rest_framework import status

# from .models import Product
# from .serializers import ProductSerializer


# @api_view(['GET', 'POST'])
# @permission_classes([IsAuthenticatedOrReadOnly])
# def product_list_create(request):

#     if request.method == 'GET':
#         products = Product.objects.all().order_by('-created_at')
#         serializer = ProductSerializer(products, many=True)
#         return Response(serializer.data)

#     elif request.method == 'POST':
#         serializer = ProductSerializer(data=request.data)

#         if serializer.is_valid():
#             serializer.save()
#             return Response(serializer.data, status=status.HTTP_201_CREATED)

#         return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# @api_view(['GET', 'PUT', 'DELETE'])
# @permission_classes([IsAuthenticatedOrReadOnly])
# def product_detail(request, pk):

#     try:
#         product = Product.objects.get(pk=pk)
#     except Product.DoesNotExist:
#         return Response(
#             {"error": "Product not found"},
#             status=status.HTTP_404_NOT_FOUND
#         )

#     if request.method == 'GET':
#         serializer = ProductSerializer(product)
#         return Response(serializer.data)

#     elif request.method == 'PUT':
#         serializer = ProductSerializer(
#             product,
#             data=request.data
#         )

#         if serializer.is_valid():
#             serializer.save()
#             return Response(serializer.data)

#         return Response(
#             serializer.errors,
#             status=status.HTTP_400_BAD_REQUEST
#         )

#     elif request.method == 'DELETE':
#         product.delete()

#         return Response(
#             {"message": "Product deleted successfully"},
#             status=status.HTTP_204_NO_CONTENT
#         )