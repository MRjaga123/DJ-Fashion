from django.contrib.auth.models import User
from django.db.models import Sum, Count
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAdminUser

from orders.models import Order
from products.models import Product
from orders.serializers import OrderSerializer


class AdminDashboardView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        total_customers = User.objects.filter(
            is_staff=False,
            is_superuser=False
        ).count()

        total_products = Product.objects.count()

        total_orders = Order.objects.count()

        total_sales = Order.objects.exclude(
            order_status="CANCELLED"
        ).aggregate(
            total=Sum("total_amount")
        )["total"] or 0

        order_status = Order.objects.values(
            "order_status"
        ).annotate(
            count=Count("id")
        )

        low_stock_products = Product.objects.filter(
            stock__lte=5,
            is_active=True
        ).values(
            "id", "name", "stock"
        )

        recent_orders = Order.objects.order_by(
            "-created_at"
        )[:5]

        return Response({
            "total_customers": total_customers,
            "total_products": total_products,
            "total_orders": total_orders,
            "total_sales": total_sales,
            "order_status": list(order_status),
            "low_stock_products": list(low_stock_products),
            "recent_orders": OrderSerializer(
                recent_orders,
                many=True
            ).data,
        })