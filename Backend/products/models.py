from django.db import models


class Product(models.Model):

    CATEGORY_CHOICES = [
        ('T-SHIRTS', 'T-Shirts'),
        ('SHIRTS', 'Shirts'),
        ('TROUSERS', 'Trousers'),
        ('FOOTWEAR', 'Footwear'),
        ('ACCESSORIES', 'Accessories'),
    ]

    name = models.CharField(max_length=200)
    description = models.TextField(blank=True, null=True)

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    category = models.CharField(
        max_length=20,
        choices=CATEGORY_CHOICES
    )

    image = models.ImageField(
        upload_to='products/',
        blank=True,
        null=True
    )

    sizes = models.JSONField(default=list, blank=True, null=True)

    # Individual stock for each size
    size_stock = models.JSONField(default=dict, blank=True)

    # Retained as total stock for compatibility
    stock = models.PositiveIntegerField(default=0)

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def save(self, *args, **kwargs):

        if self.category == "ACCESSORIES":
            self.sizes = None
            self.size_stock = {}

        elif self.sizes and not self.size_stock:
            count = len(self.sizes)

            if count > 0:
                quantity, remainder = divmod(self.stock, count)

                self.size_stock = {
                    size: quantity + (1 if index < remainder else 0)
                    for index, size in enumerate(self.sizes)
                }

        super().save(*args, **kwargs)

    def __str__(self):
        return self.name

    

from django.contrib.auth.models import User

class WishlistItem(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="wishlist_items"
    )

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="wishlist_items"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user", "product"],
                name="unique_user_wishlist_product"
            )
        ]

    def __str__(self):
        return f"{self.user.username} - {self.product.name}"