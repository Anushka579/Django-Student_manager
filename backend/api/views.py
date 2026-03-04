from django.shortcuts import render

from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Course, Assignment, UserProfile
from .serializers import CourseSerializer, AssignmentSerializer
from rest_framework import status
from django.http import HttpResponse

def home(request):
    return HttpResponse("Student Manager Backend Running Successfully 🚀")



# ------------------ COURSES

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def course_list_create(request):

    if request.method == 'GET':
        courses = Course.objects.filter(user=request.user)
        serializer = CourseSerializer(courses, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = CourseSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def course_detail(request, pk):

    try:
        course = Course.objects.get(pk=pk, user=request.user)
    except Course.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        serializer = CourseSerializer(course)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = CourseSerializer(course, data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data)
        return Response(serializer.errors)

    elif request.method == 'DELETE':
        course.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
# ------------------ ASSIGNMENTS ------------------

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def assignment_list_create(request):

    if request.method == 'GET':
        assignments = Assignment.objects.all()
        serializer = AssignmentSerializer(assignments, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = AssignmentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors)


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def assignment_detail(request, pk):

    try:
        assignment = Assignment.objects.get(pk=pk)
    except Assignment.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        serializer = AssignmentSerializer(assignment)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = AssignmentSerializer(assignment, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors)

    elif request.method == 'DELETE':
        assignment.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


from django.contrib.auth.models import User
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

@api_view(['POST'])
def register_user(request):

    username = request.data.get("username")
    email = request.data.get("email")
    password = request.data.get("password")
    role = request.data.get("role")

    if User.objects.filter(username=username).exists():
        return Response({"error":"Username already exists"}, status=400)

    user = User.objects.create_user(
        username=username,
        email=email,
        password=password
    )

    UserProfile.objects.create(
        user=user,
        role=role
    )

    return Response({"message":"User registered successfully"})

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def current_user(request):

    profile = UserProfile.objects.get(user=request.user)

    return Response({
        "username":request.user.username,
        "role":profile.role
    })
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def all_students(request):

    profile = UserProfile.objects.get(user=request.user)

    if profile.role != "admin":
        return Response({"error":"Unauthorized"}, status=403)

    students = User.objects.all()

    data = []

    for student in students:

        courses = Course.objects.filter(user=student)
        assignments = Assignment.objects.filter(course__user=student)

        data.append({
            "id": student.id,
            "username": student.username,
            "courses": courses.count(),
            "assignments": assignments.count()
        })

    return Response(data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def student_detail(request, id):

    profile = UserProfile.objects.get(user=request.user)

    if profile.role != "admin":
        return Response({"error":"Unauthorized"}, status=403)

    student = User.objects.get(id=id)

    courses = Course.objects.filter(user=student)
    assignments = Assignment.objects.filter(course__user=student)

    return Response({
        "username": student.username,
        "courses": CourseSerializer(courses, many=True).data,
        "assignments": AssignmentSerializer(assignments, many=True).data
    })