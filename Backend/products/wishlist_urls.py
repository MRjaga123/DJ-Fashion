from django.urls import path
from .wishlist_views import WishlistView, WishlistDetailView

urlpatterns = [
    path("", WishlistView.as_view()),
    path("<int:pk>/", WishlistDetailView.as_view()),
]