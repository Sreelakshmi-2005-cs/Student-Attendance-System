import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'myproject.settings')
django.setup()

from api.models import Student

students = [
    {"name": "Alice Smith", "roll_number": "CS101"},
    {"name": "Bob Jones", "roll_number": "CS102"},
    {"name": "Charlie Brown", "roll_number": "CS103"},
    {"name": "Diana Prince", "roll_number": "CS104"},
    {"name": "Evan Wright", "roll_number": "CS105"},
]

for s in students:
    obj, created = Student.objects.get_or_create(roll_number=s['roll_number'], defaults={'name': s['name']})
    if created:
        print(f"Created student {obj.name}")

print("Population complete.")
