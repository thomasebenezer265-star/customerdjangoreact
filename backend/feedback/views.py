from rest_framework import viewsets, status, generics
from django.contrib.auth import authenticate

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.authtoken.models import Token
from rest_framework.response import Response
from django.db.models import Avg, Count
from .models import  Product, Customer, Feedback
from .serializers import  ProductSerializer, RegisterSerializer, FeedbackSerializer, CustomerSerializer

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = CustomerSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Registration successful"}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [AllowAny]

class FeedbackViewSet(viewsets.ModelViewSet):
    queryset = Feedback.objects.all().order_by('-created_at')
    serializer_class = FeedbackSerializer
    permission_classes = [IsAdminUser]

    def get_permissions(self):
        if self.action == 'create':
            permission_classes = [AllowAny]
        else:
            permission_classes = [IsAdminUser]
        return [permission() for permission in permission_classes]

@api_view(['GET'])
@permission_classes([AllowAny])
def user_feedback(request):
    auth = request.headers.get("Authorization", "")

    # CUSTOMER TOKEN
    if auth.startswith("CUSTOMER-"):
        customer_id = auth.replace("CUSTOMER-", "")
        try:
            customer = Customer.objects.get(id=customer_id)
            feedbacks = Feedback.objects.filter(name=customer.name).order_by('-created_at')
            serializer = FeedbackSerializer(feedbacks, many=True)
            return Response(serializer.data)
        except Customer.DoesNotExist:
            return Response({"error": "Invalid customer token"}, status=401)

    return Response({"error": "Authorization required"}, status=401)



@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    name = request.data.get('name')
    password = request.data.get('password')

    try:
        customer = Customer.objects.get(name=name, password=password)
        return Response({
            "token": f"CUSTOMER-{customer.id}",
            "name": customer.name,
            "is_staff": False
        })
    except Customer.DoesNotExist:
        return Response({"error": "Invalid credentials"}, status=401)


@api_view(['POST'])
@permission_classes([AllowAny])
def admin_login(request):
    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(username=username, password=password)

    if user and user.is_staff:
        token, _ = Token.objects.get_or_create(user=user)
        return Response({
            "token": token.key,
            "username": user.username,
            "is_staff": True
        })
    return Response({"error": "Invalid admin credentials"}, status=401)


@api_view(['GET'])
@permission_classes([AllowAny])
def me(request):
    auth = request.headers.get("Authorization", "")

    # ADMIN TOKEN
    if auth.startswith("Token "):
        token_key = auth.replace("Token ", "")
        try:
            token = Token.objects.get(key=token_key)
            return Response({
                "id": token.user.id,
                "username": token.user.username,
                "is_staff": token.user.is_staff
            })
        except Token.DoesNotExist:
            return Response({"error": "Invalid admin token"}, status=401)

    # CUSTOMER TOKEN
    if auth.startswith("CUSTOMER-"):
        customer_id = auth.replace("CUSTOMER-", "")
        try:
            customer = Customer.objects.get(id=customer_id)
            return Response({
                "id": customer.id,
                "name": customer.name,
                "is_staff": False
            })
        except Customer.DoesNotExist:
            return Response({"error": "Invalid customer token"}, status=401)

    return Response({"error": "Authorization required"}, status=401)

 




# -------------------- ADMIN PRODUCTS --------------------
class AdminProductAPI(generics.ListCreateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsAdminUser]



class AdminProductDetailAPI(generics.RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsAdminUser]


# -------------------- ADMIN USERS --------------------

class AdminUserAPI(generics.ListCreateAPIView):  # Changed to ListCreate
    queryset = Customer.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [IsAdminUser]


class AdminUserDetailAPI(generics.RetrieveUpdateDestroyAPIView):  # Added detail view for update/delete
    queryset = Customer.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [IsAdminUser]


# -------------------- ANALYTICS --------------------

class ProductAnalyticsAPI(generics.ListAPIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        data = Product.objects.annotate(
            avg_rating=Avg('feedbacks__rating'),
            feedback_count=Count('feedbacks')
        ).values('id', 'name', 'avg_rating', 'feedback_count')
        return Response(list(data))








    
    
    

    
    
    
    
