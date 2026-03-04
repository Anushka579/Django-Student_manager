from django.urls import path
from . import views
from .views import register_user

urlpatterns = [
    path('courses/', views.course_list_create),
    path('courses/<int:pk>/', views.course_detail),

    path('assignments/', views.assignment_list_create),
    path('assignments/<int:pk>/', views.assignment_detail),
     path('register/', register_user),
     path('me/', views.current_user),
    path('students/', views.all_students),
    path('students/<int:id>/', views.student_detail),   
]
