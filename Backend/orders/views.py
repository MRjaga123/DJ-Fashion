# from django.shortcuts import render

# # Create your views here.

# from decimal import Decimal

# from django.db import transaction
# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework.permissions import IsAuthenticated
# from rest_framework import status

# from cart.models import CartItem
# from .models import Order, OrderItem
# from .serializers import OrderSerializer, CreateOrderSerializer

# from django.shortcuts import get_object_or_404
# from .models import Order, OrderItem
# from products.models import Product


# class OrderCreateView(APIView):

#     permission_classes = [IsAuthenticated]

#     @transaction.atomic
#     def post(self, request):

#         # Validate delivery details
#         serializer = CreateOrderSerializer(data=request.data)

#         if not serializer.is_valid():
#             return Response(
#                 serializer.errors,
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         # Get the logged-in customer's cart
#         cart_items = list(
#             CartItem.objects.filter(
#                 user=request.user
#             ).select_related("product")
#         )

#         if not cart_items:
#             return Response(
#                 {"error": "Your cart is empty."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         total_amount = Decimal("0.00")

#         # Calculate total using database prices
#         for item in cart_items:

#             if not item.product.is_active:
#                 return Response(
#                     {"error": f"{item.product.name} is unavailable."},
#                     status=status.HTTP_400_BAD_REQUEST
#                 )

#             if item.quantity > item.product.stock:
#                 return Response(
#                     {
#                         "error": (
#                             f"Insufficient stock for "
#                             f"{item.product.name}."
#                         )
#                     },
#                     status=status.HTTP_400_BAD_REQUEST
#                 )

#             total_amount += item.product.price * item.quantity

#         data = serializer.validated_data

#         # Create order
#         order = Order.objects.create(
#             user=request.user,
#             full_name=data["full_name"],
#             email=data["email"],
#             phone=data["phone"],
#             address=data["address"],
#             city=data["city"],
#             state=data["state"],
#             pincode=data["pincode"],
#             payment_method=data["payment_method"],
#             payment_status="PENDING",
#             order_status="PENDING",
#             total_amount=total_amount
#         )

#         # Create order items and update stock
#         for item in cart_items:

#             product = item.product
#             subtotal = product.price * item.quantity

#             OrderItem.objects.create(
#                 order=order,
#                 product=product,
#                 product_name=product.name,
#                 selected_size=item.selected_size,
#                 price=product.price,
#                 quantity=item.quantity,
#                 subtotal=subtotal
#             )

#             product.stock -= item.quantity
#             product.save(update_fields=["stock"])

#         # Clear customer's cart after successful order
#         CartItem.objects.filter(user=request.user).delete()

#         response_serializer = OrderSerializer(order)

#         return Response(
#             {
#                 "message": "Order placed successfully.",
#                 "order": response_serializer.data
#             },
#             status=status.HTTP_201_CREATED
#         )


# class MyOrdersView(APIView):

#     permission_classes = [IsAuthenticated]

#     def get(self, request):

#         orders = Order.objects.filter(
#             user=request.user
#         ).prefetch_related("items").order_by("-created_at")

#         serializer = OrderSerializer(orders, many=True)

#         return Response(serializer.data)


# class CancelOrderView(APIView):
#     permission_classes = [IsAuthenticated]

#     @transaction.atomic
#     def post(self, request, pk):
#         order = get_object_or_404(
#             Order.objects.select_for_update(),
#             pk=pk,
#             user=request.user
#         )

#         # Only pending or confirmed orders can be cancelled
#         if order.order_status not in ["PENDING", "CONFIRMED"]:
#             return Response(
#                 {
#                     "error": "This order cannot be cancelled because it has already been shipped or processed."
#                 },
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         # Restore stock for every item in the order
#         order_items = order.items.select_related("product")

#         for item in order_items:
#             if item.product_id:
#                 product = Product.objects.select_for_update().get(
#                     pk=item.product_id
#                 )

#                 product.stock += item.quantity
#                 product.save(update_fields=["stock"])

#         order.order_status = "CANCELLED"
#         order.save(update_fields=["order_status", "updated_at"])

#         return Response({
#             "message": "Order cancelled successfully.",
#             "order": OrderSerializer(order).data
#         })







# from decimal import Decimal

# from django.db import transaction
# from django.db.models import Sum
# from django.shortcuts import get_object_or_404

# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework.permissions import IsAuthenticated
# from rest_framework import status

# from cart.models import CartItem
# from products.models import Product

# from .models import Order, OrderItem
# from .serializers import OrderSerializer, CreateOrderSerializer


# class OrderCreateView(APIView):
#     permission_classes = [IsAuthenticated]

#     @transaction.atomic
#     def post(self, request):
#         serializer = CreateOrderSerializer(data=request.data)

#         if not serializer.is_valid():
#             return Response(
#                 serializer.errors,
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         # Lock the customer's cart rows
#         cart_items = list(
#             CartItem.objects.select_for_update().filter(
#                 user=request.user
#             ).select_related("product")
#         )

#         if not cart_items:
#             return Response(
#                 {"error": "Your cart is empty."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         # Lock all products in a consistent order
#         product_ids = sorted({
#             item.product_id for item in cart_items
#         })

#         locked_products = Product.objects.select_for_update().filter(
#             pk__in=product_ids
#         ).order_by("pk")

#         products = {
#             product.pk: product
#             for product in locked_products
#         }

#         # Calculate total quantity required for each product
#         required_stock = {}

#         for item in cart_items:
#             required_stock[item.product_id] = (
#                 required_stock.get(item.product_id, 0)
#                 + item.quantity
#             )

#         total_amount = Decimal("0.00")

#         # Validate availability before creating the order
#         for product_id, required_quantity in required_stock.items():
#             product = products.get(product_id)

#             if not product or not product.is_active:
#                 return Response(
#                     {"error": "One or more products are unavailable."},
#                     status=status.HTTP_400_BAD_REQUEST
#                 )

#             if required_quantity > product.stock:
#                 return Response(
#                     {
#                         "error": (
#                             f"Insufficient stock for {product.name}. "
#                             f"Available: {product.stock}, "
#                             f"Requested: {required_quantity}."
#                         )
#                     },
#                     status=status.HTTP_400_BAD_REQUEST
#                 )

#         # Calculate order total using database prices
#         for item in cart_items:
#             product = products[item.product_id]
#             total_amount += product.price * item.quantity

#         data = serializer.validated_data

#         # Create order
#         order = Order.objects.create(
#             user=request.user,
#             full_name=data["full_name"],
#             email=data["email"],
#             phone=data["phone"],
#             address=data["address"],
#             city=data["city"],
#             state=data["state"],
#             pincode=data["pincode"],
#             payment_method=data["payment_method"],
#             payment_status="PENDING",
#             order_status="PENDING",
#             total_amount=total_amount
#         )

#         # Create order items
#         for item in cart_items:
#             product = products[item.product_id]
#             subtotal = product.price * item.quantity

#             OrderItem.objects.create(
#                 order=order,
#                 product=product,
#                 product_name=product.name,
#                 selected_size=item.selected_size,
#                 price=product.price,
#                 quantity=item.quantity,
#                 subtotal=subtotal
#             )

#         # Reduce stock once per product
#         for product_id, required_quantity in required_stock.items():
#             product = products[product_id]
#             product.stock -= required_quantity
#             product.save(update_fields=["stock"])

#         # Clear customer's cart
#         CartItem.objects.filter(user=request.user).delete()

#         response_serializer = OrderSerializer(order)

#         return Response(
#             {
#                 "message": "Order placed successfully.",
#                 "order": response_serializer.data
#             },
#             status=status.HTTP_201_CREATED
#         )


# class MyOrdersView(APIView):
#     permission_classes = [IsAuthenticated]

#     def get(self, request):
#         orders = Order.objects.filter(
#             user=request.user
#         ).prefetch_related("items").order_by("-created_at")

#         serializer = OrderSerializer(orders, many=True)
#         return Response(serializer.data)


# class CancelOrderView(APIView):
#     permission_classes = [IsAuthenticated]

#     @transaction.atomic
#     def post(self, request, pk):
#         order = get_object_or_404(
#             Order.objects.select_for_update(),
#             pk=pk,
#             user=request.user
#         )

#         if order.order_status not in ["PENDING", "CONFIRMED"]:
#             return Response(
#                 {
#                     "error": (
#                         "This order cannot be cancelled because "
#                         "it has already been shipped or processed."
#                     )
#                 },
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         order_items = list(
#             order.items.select_related("product")
#         )

#         product_ids = sorted({
#             item.product_id
#             for item in order_items
#             if item.product_id
#         })

#         products = Product.objects.select_for_update().filter(
#             pk__in=product_ids
#         )

#         product_map = {
#             product.pk: product
#             for product in products
#         }

#         for item in order_items:
#             product = product_map.get(item.product_id)

#             if product:
#                 product.stock += item.quantity

#         for product in product_map.values():
#             product.save(update_fields=["stock"])

#         order.order_status = "CANCELLED"
#         order.save(update_fields=["order_status", "updated_at"])

#         return Response({
#             "message": "Order cancelled successfully.",
#             "order": OrderSerializer(order).data
#         })







# from decimal import Decimal

# from django.db import transaction
# from django.shortcuts import get_object_or_404

# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework.permissions import IsAuthenticated
# from rest_framework import status

# from cart.models import CartItem
# from products.models import Product

# from .models import Order, OrderItem
# from .serializers import OrderSerializer, CreateOrderSerializer


# class OrderCreateView(APIView):
#     permission_classes = [IsAuthenticated]

#     @transaction.atomic
#     def post(self, request):
#         serializer = CreateOrderSerializer(data=request.data)

#         if not serializer.is_valid():
#             return Response(
#                 serializer.errors,
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         cart_items = list(
#             CartItem.objects.select_for_update().filter(
#                 user=request.user
#             ).select_related("product")
#         )

#         if not cart_items:
#             return Response(
#                 {"error": "Your cart is empty."},
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         product_ids = sorted({
#             item.product_id for item in cart_items
#         })

#         locked_products = Product.objects.select_for_update().filter(
#             pk__in=product_ids
#         ).order_by("pk")

#         products = {
#             product.pk: product
#             for product in locked_products
#         }

#         # Group required stock by product and selected size.
#         required_stock = {}

#         for item in cart_items:
#             key = (item.product_id, item.selected_size)
#             required_stock[key] = (
#                 required_stock.get(key, 0) + item.quantity
#             )

#         total_amount = Decimal("0.00")

#         # Validate all stock before creating the order.
#         for (product_id, selected_size), quantity in required_stock.items():
#             product = products.get(product_id)

#             if not product or not product.is_active:
#                 return Response(
#                     {"error": "One or more products are unavailable."},
#                     status=status.HTTP_400_BAD_REQUEST
#                 )

#             if product.category == "ACCESSORIES":
#                 available_stock = product.stock
#             else:
#                 if selected_size not in (product.sizes or []):
#                     return Response(
#                         {
#                             "error": (
#                                 f"Invalid size {selected_size} "
#                                 f"for {product.name}."
#                             )
#                         },
#                         status=status.HTTP_400_BAD_REQUEST
#                     )

#                 available_stock = product.size_stock.get(
#                     selected_size, 0
#                 )

#             if quantity > available_stock:
#                 return Response(
#                     {
#                         "error": (
#                             f"Insufficient stock for {product.name}, "
#                             f"size {selected_size or 'N/A'}. "
#                             f"Available: {available_stock}, "
#                             f"Requested: {quantity}."
#                         )
#                     },
#                     status=status.HTTP_400_BAD_REQUEST
#                 )

#         # Calculate total using database prices.
#         for item in cart_items:
#             product = products[item.product_id]
#             total_amount += product.price * item.quantity

#         data = serializer.validated_data

#         order = Order.objects.create(
#             user=request.user,
#             full_name=data["full_name"],
#             email=data["email"],
#             phone=data["phone"],
#             address=data["address"],
#             city=data["city"],
#             state=data["state"],
#             pincode=data["pincode"],
#             payment_method=data["payment_method"],
#             payment_status="PENDING",
#             order_status="PENDING",
#             total_amount=total_amount
#         )

#         # Create order items.
#         for item in cart_items:
#             product = products[item.product_id]
#             subtotal = product.price * item.quantity

#             OrderItem.objects.create(
#                 order=order,
#                 product=product,
#                 product_name=product.name,
#                 selected_size=item.selected_size,
#                 price=product.price,
#                 quantity=item.quantity,
#                 subtotal=subtotal
#             )

#         # Deduct stock from the exact selected size.
#         for (product_id, selected_size), quantity in required_stock.items():
#             product = products[product_id]

#             if product.category == "ACCESSORIES":
#                 product.stock -= quantity
#                 product.save(update_fields=["stock"])
#             else:
#                 size_stock = dict(product.size_stock)
#                 size_stock[selected_size] -= quantity

#                 product.size_stock = size_stock
#                 product.stock = sum(size_stock.values())

#                 product.save(
#                     update_fields=["size_stock", "stock"]
#                 )

#         CartItem.objects.filter(user=request.user).delete()

#         return Response(
#             {
#                 "message": "Order placed successfully.",
#                 "order": OrderSerializer(order).data
#             },
#             status=status.HTTP_201_CREATED
#         )


# class MyOrdersView(APIView):
#     permission_classes = [IsAuthenticated]

#     def get(self, request):
#         orders = Order.objects.filter(
#             user=request.user
#         ).prefetch_related("items").order_by("-created_at")

#         serializer = OrderSerializer(orders, many=True)
#         return Response(serializer.data)


# class CancelOrderView(APIView):
#     permission_classes = [IsAuthenticated]

#     @transaction.atomic
#     def post(self, request, pk):
#         order = get_object_or_404(
#             Order.objects.select_for_update(),
#             pk=pk,
#             user=request.user
#         )

#         if order.order_status not in ["PENDING", "CONFIRMED"]:
#             return Response(
#                 {
#                     "error": (
#                         "This order cannot be cancelled because "
#                         "it has already been shipped or processed."
#                     )
#                 },
#                 status=status.HTTP_400_BAD_REQUEST
#             )

#         order_items = list(
#             order.items.select_related("product")
#         )

#         product_ids = sorted({
#             item.product_id
#             for item in order_items
#             if item.product_id
#         })

#         products = Product.objects.select_for_update().filter(
#             pk__in=product_ids
#         ).order_by("pk")

#         product_map = {
#             product.pk: product
#             for product in products
#         }

#         for item in order_items:
#             product = product_map.get(item.product_id)

#             if not product:
#                 continue

#             if product.category == "ACCESSORIES":
#                 product.stock += item.quantity
#             else:
#                 size_stock = dict(product.size_stock)

#                 size_stock[item.selected_size] = (
#                     size_stock.get(item.selected_size, 0)
#                     + item.quantity
#                 )

#                 product.size_stock = size_stock
#                 product.stock = sum(size_stock.values())

#         for product in product_map.values():
#             if product.category == "ACCESSORIES":
#                 product.save(update_fields=["stock"])
#             else:
#                 product.save(
#                     update_fields=["size_stock", "stock"]
#                 )

#         order.order_status = "CANCELLED"
#         order.save(update_fields=["order_status", "updated_at"])

#         return Response({
#             "message": "Order cancelled successfully.",
#             "order": OrderSerializer(order).data
#         })







from decimal import Decimal

from django.db import transaction
from django.shortcuts import get_object_or_404

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from cart.models import CartItem
from products.models import Product

from .models import Order, OrderItem
from .serializers import OrderSerializer, CreateOrderSerializer


class OrderCreateView(APIView):

    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request):

        serializer = CreateOrderSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        # Lock customer's cart rows
        cart_items = list(
            CartItem.objects.select_for_update().filter(
                user=request.user
            ).select_related("product")
        )

        if not cart_items:
            return Response(
                {"error": "Your cart is empty."},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Lock products in a consistent order
        product_ids = sorted({
            item.product_id for item in cart_items
        })

        locked_products = Product.objects.select_for_update().filter(
            pk__in=product_ids
        ).order_by("pk")

        products = {
            product.pk: product
            for product in locked_products
        }

        # Calculate required stock by product AND size
        required_stock = {}

        for item in cart_items:

            product = products.get(item.product_id)

            if not product or not product.is_active:
                return Response(
                    {"error": "One or more products are unavailable."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            if product.category == "ACCESSORIES":

                selected_size = ""

            else:

                selected_size = item.selected_size

                if not selected_size or selected_size not in (product.sizes or []):
                    return Response(
                        {
                            "error": (
                                f"Invalid size for {product.name}. "
                                "Please update your cart."
                            )
                        },
                        status=status.HTTP_400_BAD_REQUEST
                    )

            key = (item.product_id, selected_size)

            required_stock[key] = (
                required_stock.get(key, 0) + item.quantity
            )

        # Validate stock for every product and size
        for (product_id, selected_size), required_quantity in required_stock.items():

            product = products[product_id]

            if product.category == "ACCESSORIES":
                available_stock = product.stock
            else:
                available_stock = product.size_stock.get(selected_size, 0)

            if required_quantity > available_stock:
                return Response(
                    {
                        "error": (
                            f"Insufficient stock for {product.name}, "
                            f"size {selected_size or 'N/A'}. "
                            f"Available: {available_stock}, "
                            f"Requested: {required_quantity}."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

        # Calculate order total using database prices
        total_amount = Decimal("0.00")

        for item in cart_items:

            product = products[item.product_id]

            total_amount += product.price * item.quantity

        data = serializer.validated_data

        # Create order
        order = Order.objects.create(
            user=request.user,
            full_name=data["full_name"],
            email=data["email"],
            phone=data["phone"],
            address=data["address"],
            city=data["city"],
            state=data["state"],
            pincode=data["pincode"],
            payment_method=data["payment_method"],
            payment_status="PENDING",
            order_status="PENDING",
            total_amount=total_amount
        )

        # Create order items
        for item in cart_items:

            product = products[item.product_id]

            subtotal = product.price * item.quantity

            OrderItem.objects.create(
                order=order,
                product=product,
                product_name=product.name,
                selected_size=item.selected_size,
                price=product.price,
                quantity=item.quantity,
                subtotal=subtotal
            )

        # Deduct stock from the exact selected size
        for (product_id, selected_size), quantity in required_stock.items():

            product = products[product_id]

            if product.category == "ACCESSORIES":

                product.stock -= quantity

                product.save(
                    update_fields=["stock", "updated_at"]
                )

            else:

                product.size_stock[selected_size] -= quantity

                # Keep total stock synchronized
                product.stock = sum(product.size_stock.values())

                product.save(
                    update_fields=[
                        "size_stock",
                        "stock",
                        "updated_at"
                    ]
                )

        # Clear customer's cart
        CartItem.objects.filter(user=request.user).delete()

        response_serializer = OrderSerializer(order)

        return Response(
            {
                "message": "Order placed successfully.",
                "order": response_serializer.data
            },
            status=status.HTTP_201_CREATED
        )


class MyOrdersView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        orders = Order.objects.filter(
            user=request.user
        ).prefetch_related("items").order_by("-created_at")

        serializer = OrderSerializer(orders, many=True)

        return Response(serializer.data)


class CancelOrderView(APIView):

    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request, pk):

        order = get_object_or_404(
            Order.objects.select_for_update(),
            pk=pk,
            user=request.user
        )

        if order.order_status not in ["PENDING", "CONFIRMED"]:

            return Response(
                {
                    "error": (
                        "This order cannot be cancelled because "
                        "it has already been shipped or processed."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        order_items = list(
            order.items.select_related("product")
        )

        # Lock all related products in a consistent order
        product_ids = sorted({
            item.product_id
            for item in order_items
            if item.product_id
        })

        locked_products = Product.objects.select_for_update().filter(
            pk__in=product_ids
        ).order_by("pk")

        product_map = {
            product.pk: product
            for product in locked_products
        }

        # Restore stock to the exact purchased size
        for item in order_items:

            product = product_map.get(item.product_id)

            if not product:
                continue

            if product.category == "ACCESSORIES":

                product.stock += item.quantity

                product.save(
                    update_fields=["stock", "updated_at"]
                )

            else:

                selected_size = item.selected_size

                if selected_size:

                    product.size_stock[selected_size] = (
                        product.size_stock.get(selected_size, 0)
                        + item.quantity
                    )

                    # Keep total stock synchronized
                    product.stock = sum(product.size_stock.values())

                    product.save(
                        update_fields=[
                            "size_stock",
                            "stock",
                            "updated_at"
                        ]
                    )

        order.order_status = "CANCELLED"

        order.save(
            update_fields=["order_status", "updated_at"]
        )

        return Response(
            {
                "message": "Order cancelled successfully.",
                "order": OrderSerializer(order).data
            },
            status=status.HTTP_200_OK
        )
