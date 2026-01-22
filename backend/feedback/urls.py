from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (

    ProductViewSet,
    FeedbackViewSet,
    register,
    login,
    admin_login,
    me,
    user_feedback,

    AdminProductAPI,
    AdminProductDetailAPI,
    AdminUserAPI,
    AdminUserDetailAPI,
    ProductAnalyticsAPI,

)

router = DefaultRouter()

# PUBLIC ROUTES
router.register(r'products', ProductViewSet, basename='product')
router.register(r'feedback', FeedbackViewSet, basename='feedback')

urlpatterns = [
    # AUTH
    path('register/', register, name='register'),
    path('login/', login, name='login'),
    path('admin-login/', admin_login, name='admin-login'),
    path('me/', me, name='me'),
    path('user-feedback/', user_feedback, name='user-feedback'),

    # ROUTER
    path('', include(router.urls)),

   

    # ADMIN – PRODUCTS
    path('admin/products/', AdminProductAPI.as_view(), name='admin-products'),
    path('admin/products/<int:pk>/', AdminProductDetailAPI.as_view(), name='admin-product-detail'),

    # ADMIN – USERS
    path('admin/users/', AdminUserAPI.as_view(), name='admin-users'),
    path('admin/users/<int:pk>/', AdminUserDetailAPI.as_view(), name='admin-user-detail'),

    # ANALYTICS
    path('analytics/products/', ProductAnalyticsAPI.as_view(), name='product-analytics'),
   
]
