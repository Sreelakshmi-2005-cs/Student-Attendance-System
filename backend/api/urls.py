from django.urls import path
from .views import StudentListCreateView, AttendanceView

urlpatterns = [
    path('students/', StudentListCreateView.as_view(), name='student-list-create'),
    path('attendance/', AttendanceView.as_view(), name='attendance'),
]
