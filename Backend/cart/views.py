# from django.shortcuts import render

# # Create your views here.

# from django.shortcuts import get_object_or_404
# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework import status
# from rest_framework.permissions import IsAuthenticated

# from products.models import Product
# from .models import CartItem
# from .serializers import CartItemSerializer


# class CartListCreateView(APIView):
#     permission_classes = [IsAuthenticated]

#     # GET - View logged-in user's cart
#     def get(self, request):
#         cart_items = CartItem.objects.filter(
#             user=request.user
#         ).select_related("product")

#         serializer = CartItemSerializer(cart_items, many=True)
#         return Response(serializer.data)

#     # POST - Add product to cart
#     def post(self, request):
#         product_id = request.data.get("product_id")
#         selected_size = request.data.get("selected_size", "")
#         quantity = request.data.get("quantity", 1)

#         try:
#             quantity = int(quantity)
#             if quantity < 1:
#                 raise ValueError
#         except (TypeError, ValueError):
#             return Response(
#                 {"error": "Quantity must be a positive number."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         if not product_id:
#             return Response(
#                 {"error": "product_id is required."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         try:
#             product = Product.objects.get(
#                 id=product_id,
#                 is_active=True
#             )
#         except (Product.DoesNotExist, ValueError, TypeError):
#             return Response(
#                 {"error": "Product not found."},
#                 status=status.HTTP_404_NOT_FOUND
#             )

#         if product.category == "ACCESSORIES":
#             selected_size = ""
#         else:
#             selected_size = str(selected_size).strip()

#             if not selected_size:
#                 return Response(
#                     {"error": "Please select a size."},
#                     status=status.HTTP_400_BAD_REQUEST
#                 )

#         cart_item, created = CartItem.objects.get_or_create(
#             user=request.user,
#             product=product,
#             selected_size=selected_size,
#             defaults={"quantity": quantity}
#         )

#         if not created:
#             cart_item.quantity += quantity
#             cart_item.save(update_fields=["quantity", "updated_at"])

#         serializer = CartItemSerializer(cart_item)

#         return Response(
#             serializer.data,
#             status=status.HTTP_201_CREATED
#         )


# class CartItemDetailView(APIView):
#     permission_classes = [IsAuthenticated]

#     def get_cart_item(self, request, pk):
#         return get_object_or_404(
#             CartItem.objects.select_related("product"),
#             pk=pk,
#             user=request.user
#         )

#     # PATCH - Update quantity
#     def patch(self, request, pk):
#         cart_item = self.get_cart_item(request, pk)

#         try:
#             quantity = int(request.data.get("quantity"))
#             if quantity < 1:
#                 raise ValueError
#         except (TypeError, ValueError):
#             return Response(
#                 {"error": "Quantity must be a positive number."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         cart_item.quantity = quantity
#         cart_item.save(update_fields=["quantity", "updated_at"])

#         serializer = CartItemSerializer(cart_item)
#         return Response(serializer.data)

#     # DELETE - Remove item
#     def delete(self, request, pk):
#         cart_item = self.get_cart_item(request, pk)
#         cart_item.delete()

#         return Response(
#             {"message": "Cart item removed successfully."},
#             status=status.HTTP_200_OK
#         )







# from django.db import transaction
# from django.db.models import Sum
# from django.shortcuts import get_object_or_404

# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework import status
# from rest_framework.permissions import IsAuthenticated

# from products.models import Product
# from .models import CartItem
# from .serializers import CartItemSerializer


# class CartListCreateView(APIView):
#     permission_classes = [IsAuthenticated]

#     # GET - View logged-in user's cart
#     def get(self, request):
#         cart_items = CartItem.objects.filter(
#             user=request.user
#         ).select_related("product")

#         serializer = CartItemSerializer(cart_items, many=True)
#         return Response(serializer.data)

#     # POST - Add product to cart
#     @transaction.atomic
#     def post(self, request):
#         product_id = request.data.get("product_id")
#         selected_size = request.data.get("selected_size", "")
#         quantity = request.data.get("quantity", 1)

#         try:
#             quantity = int(quantity)
#             if quantity < 1:
#                 raise ValueError
#         except (TypeError, ValueError):
#             return Response(
#                 {"error": "Quantity must be a positive number."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         if not product_id:
#             return Response(
#                 {"error": "product_id is required."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         try:
#             product = Product.objects.select_for_update().get(
#                 id=product_id,
#                 is_active=True
#             )
#         except (Product.DoesNotExist, ValueError, TypeError):
#             return Response(
#                 {"error": "Product not found."},
#                 status=status.HTTP_404_NOT_FOUND
#             )

#         if product.category == "ACCESSORIES":
#             selected_size = ""
#         else:
#             selected_size = str(selected_size).strip()

#             if not selected_size:
#                 return Response(
#                     {"error": "Please select a size."},
#                     status=status.HTTP_400_BAD_REQUEST
#                 )

#         # Check the total quantity of this product across all sizes
#         current_quantity = CartItem.objects.filter(
#             user=request.user,
#             product=product
#         ).aggregate(total=Sum("quantity"))["total"] or 0

#         if current_quantity + quantity > product.stock:
#             available = max(product.stock - current_quantity, 0)

#             return Response(
#                 {
#                     "error": (
#                         f"Only {available} more unit(s) of "
#                         f"{product.name} can be added to your cart."
#                     )
#                 },
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         cart_item, created = CartItem.objects.get_or_create(
#             user=request.user,
#             product=product,
#             selected_size=selected_size,
#             defaults={"quantity": quantity}
#         )

#         if not created:
#             cart_item.quantity += quantity
#             cart_item.save(
#                 update_fields=["quantity", "updated_at"]
#             )

#         serializer = CartItemSerializer(cart_item)

#         return Response(
#             serializer.data,
#             status=status.HTTP_201_CREATED
#         )


# class CartItemDetailView(APIView):
#     permission_classes = [IsAuthenticated]

#     def get_cart_item(self, request, pk):
#         return get_object_or_404(
#             CartItem.objects.select_related("product"),
#             pk=pk,
#             user=request.user
#         )

#     # PATCH - Update quantity
#     @transaction.atomic
#     def patch(self, request, pk):
#         existing_item = self.get_cart_item(request, pk)

#         # Lock product first to coordinate stock changes
#         try:
#             product = Product.objects.select_for_update().get(
#                 pk=existing_item.product_id
#             )
#         except Product.DoesNotExist:
#             return Response(
#                 {"error": "This product is no longer available."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         cart_item = get_object_or_404(
#             CartItem.objects.select_for_update(),
#             pk=pk,
#             user=request.user
#         )

#         try:
#             quantity = int(request.data.get("quantity"))
#             if quantity < 1:
#                 raise ValueError
#         except (TypeError, ValueError):
#             return Response(
#                 {"error": "Quantity must be a positive number."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         if not product.is_active:
#             return Response(
#                 {"error": f"{product.name} is unavailable."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         other_quantity = CartItem.objects.filter(
#             user=request.user,
#             product=product
#         ).exclude(
#             pk=cart_item.pk
#         ).aggregate(total=Sum("quantity"))["total"] or 0

#         if other_quantity + quantity > product.stock:
#             available = max(product.stock - other_quantity, 0)

#             return Response(
#                 {
#                     "error": (
#                         f"Only {available} unit(s) are available "
#                         f"for {product.name}."
#                     )
#                 },
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         cart_item.quantity = quantity
#         cart_item.save(
#             update_fields=["quantity", "updated_at"]
#         )

#         serializer = CartItemSerializer(cart_item)
#         return Response(serializer.data)

#     # DELETE - Remove item
#     def delete(self, request, pk):
#         cart_item = self.get_cart_item(request, pk)
#         cart_item.delete()

#         return Response(
#             {"message": "Cart item removed successfully."},
#             status=status.HTTP_200_OK
#         )






# from django.db import transaction
# from django.db.models import Sum
# from django.shortcuts import get_object_or_404

# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework import status
# from rest_framework.permissions import IsAuthenticated

# from products.models import Product
# from .models import CartItem
# from .serializers import CartItemSerializer


# class CartListCreateView(APIView):
#     permission_classes = [IsAuthenticated]

#     def get(self, request):
#         cart_items = CartItem.objects.filter(
#             user=request.user
#         ).select_related("product")

#         serializer = CartItemSerializer(cart_items, many=True)
#         return Response(serializer.data)

#     @transaction.atomic
#     def post(self, request):
#         product_id = request.data.get("product_id")
#         selected_size = request.data.get("selected_size", "")
#         quantity = request.data.get("quantity", 1)

#         try:
#             quantity = int(quantity)
#             if quantity < 1:
#                 raise ValueError
#         except (TypeError, ValueError):
#             return Response(
#                 {"error": "Quantity must be a positive number."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         if not product_id:
#             return Response(
#                 {"error": "product_id is required."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         try:
#             product = Product.objects.select_for_update().get(
#                 id=product_id,
#                 is_active=True
#             )
#         except (Product.DoesNotExist, ValueError, TypeError):
#             return Response(
#                 {"error": "Product not found."},
#                 status=status.HTTP_404_NOT_FOUND
#             )

#         if product.category == "ACCESSORIES":
#             selected_size = ""
#             available_stock = product.stock
#         else:
#             selected_size = str(selected_size).strip()

#             if not selected_size:
#                 return Response(
#                     {"error": "Please select a size."},
#                     status=status.HTTP_400_BAD_REQUEST
#                 )

#             if selected_size not in (product.sizes or []):
#                 return Response(
#                     {"error": "Invalid product size."},
#                     status=status.HTTP_400_BAD_REQUEST
#                 )

#             available_stock = product.size_stock.get(selected_size, 0)

#         current_quantity = CartItem.objects.filter(
#             user=request.user,
#             product=product,
#             selected_size=selected_size
#         ).aggregate(total=Sum("quantity"))["total"] or 0

#         if current_quantity + quantity > available_stock:
#             remaining = max(available_stock - current_quantity, 0)

#             return Response(
#                 {
#                     "error": (
#                         f"Only {remaining} more unit(s) "
#                         f"available for size {selected_size or 'N/A'}."
#                     )
#                 },
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         cart_item, created = CartItem.objects.get_or_create(
#             user=request.user,
#             product=product,
#             selected_size=selected_size,
#             defaults={"quantity": quantity}
#         )

#         if not created:
#             cart_item.quantity += quantity
#             cart_item.save(
#                 update_fields=["quantity", "updated_at"]
#             )

#         return Response(
#             CartItemSerializer(cart_item).data,
#             status=status.HTTP_201_CREATED
#         )


# class CartItemDetailView(APIView):
#     permission_classes = [IsAuthenticated]

#     def get_cart_item(self, request, pk):
#         return get_object_or_404(
#             CartItem.objects.select_related("product"),
#             pk=pk,
#             user=request.user
#         )

#     @transaction.atomic
#     def patch(self, request, pk):
#         existing_item = self.get_cart_item(request, pk)

#         try:
#             product = Product.objects.select_for_update().get(
#                 pk=existing_item.product_id
#             )
#         except Product.DoesNotExist:
#             return Response(
#                 {"error": "This product is no longer available."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         cart_item = get_object_or_404(
#             CartItem.objects.select_for_update(),
#             pk=pk,
#             user=request.user
#         )

#         try:
#             quantity = int(request.data.get("quantity"))
#             if quantity < 1:
#                 raise ValueError
#         except (TypeError, ValueError):
#             return Response(
#                 {"error": "Quantity must be a positive number."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         if not product.is_active:
#             return Response(
#                 {"error": f"{product.name} is unavailable."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         if product.category == "ACCESSORIES":
#             available_stock = product.stock
#         else:
#             if cart_item.selected_size not in (product.sizes or []):
#                 return Response(
#                     {"error": "This product size is no longer available."},
#                     status=status.HTTP_400_BAD_REQUEST
#                 )

#             available_stock = product.size_stock.get(
#                 cart_item.selected_size, 0
#             )

#         other_quantity = CartItem.objects.filter(
#             user=request.user,
#             product=product,
#             selected_size=cart_item.selected_size
#         ).exclude(
#             pk=cart_item.pk
#         ).aggregate(total=Sum("quantity"))["total"] or 0

#         if other_quantity + quantity > available_stock:
#             remaining = max(available_stock - other_quantity, 0)

#             return Response(
#                 {
#                     "error": (
#                         f"Only {remaining} unit(s) are available "
#                         f"for size {cart_item.selected_size or 'N/A'}."
#                     )
#                 },
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         cart_item.quantity = quantity
#         cart_item.save(
#             update_fields=["quantity", "updated_at"]
#         )

#         return Response(CartItemSerializer(cart_item).data)

#     def delete(self, request, pk):
#         cart_item = self.get_cart_item(request, pk)
#         cart_item.delete()

#         return Response(
#             {"message": "Cart item removed successfully."},
#             status=status.HTTP_200_OK
#         )








from django.db import transaction
from django.db.models import Sum
from django.shortcuts import get_object_or_404

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from products.models import Product
from .models import CartItem
from .serializers import CartItemSerializer


def get_available_stock(product, selected_size):
    """Return stock for the requested size or accessory."""

    if product.category == "ACCESSORIES":
        return product.stock

    return product.size_stock.get(selected_size, 0)


class CartListCreateView(APIView):

    permission_classes = [IsAuthenticated]

    # GET - View logged-in user's cart
    def get(self, request):

        cart_items = CartItem.objects.filter(
            user=request.user
        ).select_related("product")

        serializer = CartItemSerializer(cart_items, many=True)

        return Response(serializer.data)

    # POST - Add product to cart
    @transaction.atomic
    def post(self, request):

        product_id = request.data.get("product_id")
        selected_size = request.data.get("selected_size", "")
        quantity = request.data.get("quantity", 1)

        try:
            quantity = int(quantity)

            if quantity < 1:
                raise ValueError

        except (TypeError, ValueError):
            return Response(
                {"error": "Quantity must be a positive number."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not product_id:
            return Response(
                {"error": "product_id is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            product = Product.objects.select_for_update().get(
                id=product_id,
                is_active=True
            )

        except (Product.DoesNotExist, ValueError, TypeError):
            return Response(
                {"error": "Product not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        if product.category == "ACCESSORIES":

            selected_size = ""

        else:

            selected_size = str(selected_size).strip()

            if not selected_size:
                return Response(
                    {"error": "Please select a size."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            if selected_size not in (product.sizes or []):
                return Response(
                    {"error": "Invalid size selected."},
                    status=status.HTTP_400_BAD_REQUEST
                )

        available_stock = get_available_stock(
            product,
            selected_size
        )

        # Count only the same product and selected size
        current_quantity = CartItem.objects.filter(
            user=request.user,
            product=product,
            selected_size=selected_size
        ).aggregate(
            total=Sum("quantity")
        )["total"] or 0

        if current_quantity + quantity > available_stock:

            remaining = max(
                available_stock - current_quantity,
                0
            )

            return Response(
                {
                    "error": (
                        f"Only {remaining} more unit(s) of "
                        f"{product.name} in size "
                        f"{selected_size or 'N/A'} are available."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        cart_item, created = CartItem.objects.get_or_create(
            user=request.user,
            product=product,
            selected_size=selected_size,
            defaults={"quantity": quantity}
        )

        if not created:

            cart_item.quantity += quantity

            cart_item.save(
                update_fields=["quantity", "updated_at"]
            )

        serializer = CartItemSerializer(cart_item)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )


class CartItemDetailView(APIView):

    permission_classes = [IsAuthenticated]

    def get_cart_item(self, request, pk):

        return get_object_or_404(
            CartItem.objects.select_related("product"),
            pk=pk,
            user=request.user
        )

    # PATCH - Update quantity
    @transaction.atomic
    def patch(self, request, pk):

        existing_item = self.get_cart_item(request, pk)

        try:
            product = Product.objects.select_for_update().get(
                pk=existing_item.product_id
            )

        except Product.DoesNotExist:
            return Response(
                {"error": "This product is no longer available."},
                status=status.HTTP_400_BAD_REQUEST
            )

        cart_item = get_object_or_404(
            CartItem.objects.select_for_update(),
            pk=pk,
            user=request.user
        )

        try:
            quantity = int(request.data.get("quantity"))

            if quantity < 1:
                raise ValueError

        except (TypeError, ValueError):
            return Response(
                {"error": "Quantity must be a positive number."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not product.is_active:
            return Response(
                {"error": f"{product.name} is unavailable."},
                status=status.HTTP_400_BAD_REQUEST
            )

        available_stock = get_available_stock(
            product,
            cart_item.selected_size
        )

        other_quantity = CartItem.objects.filter(
            user=request.user,
            product=product,
            selected_size=cart_item.selected_size
        ).exclude(
            pk=cart_item.pk
        ).aggregate(
            total=Sum("quantity")
        )["total"] or 0

        if other_quantity + quantity > available_stock:

            remaining = max(
                available_stock - other_quantity,
                0
            )

            return Response(
                {
                    "error": (
                        f"Only {remaining} unit(s) are available "
                        f"for {product.name}, size "
                        f"{cart_item.selected_size or 'N/A'}."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        cart_item.quantity = quantity

        cart_item.save(
            update_fields=["quantity", "updated_at"]
        )

        serializer = CartItemSerializer(cart_item)

        return Response(serializer.data)

    # DELETE - Remove item
    def delete(self, request, pk):

        cart_item = self.get_cart_item(request, pk)

        cart_item.delete()

        return Response(
            {"message": "Cart item removed successfully."},
            status=status.HTTP_200_OK
        )
