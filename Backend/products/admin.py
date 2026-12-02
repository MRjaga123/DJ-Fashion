from django.contrib import admin
from .models import Product

# Register your models here.
@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display=(
        'id',
        'name',
        'category',
        'price',
        'stock',
        'is_active',
    )
    
    list_filter=('category', 'is_active')
    search_fields = ('name',)
    list_editable = ("price", "stock", "is_active")