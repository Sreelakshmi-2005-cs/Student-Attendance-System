from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.db import transaction
from .models import Student, AttendanceRecord
from .serializers import StudentSerializer, AttendanceRecordSerializer

class StudentListCreateView(generics.ListCreateAPIView):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer

class AttendanceView(APIView):
    def get(self, request):
        date = request.query_params.get('date')
        if not date:
            return Response({"error": "Date parameter is required."}, status=status.HTTP_400_BAD_REQUEST)
        
        records = AttendanceRecord.objects.filter(date=date)
        serializer = AttendanceRecordSerializer(records, many=True)
        return Response(serializer.data)

    def post(self, request):
        date = request.data.get('date')
        records = request.data.get('records', [])
        
        if not date or not records:
            return Response({"error": "Date and records are required."}, status=status.HTTP_400_BAD_REQUEST)

        created_or_updated = []
        with transaction.atomic():
            for record_data in records:
                student_id = record_data.get('student')
                status_val = record_data.get('status')
                
                try:
                    student = Student.objects.get(id=student_id)
                    record, created = AttendanceRecord.objects.update_or_create(
                        student=student,
                        date=date,
                        defaults={'status': status_val}
                    )
                    created_or_updated.append(record)
                except Student.DoesNotExist:
                    return Response({"error": f"Student with id {student_id} not found."}, status=status.HTTP_404_NOT_FOUND)
        
        serializer = AttendanceRecordSerializer(created_or_updated, many=True)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

