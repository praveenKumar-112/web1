#!/usr/bin/env python3
"""
8Dental Backend API Testing Suite
Tests all backend endpoints for appointment booking and contact form functionality.
"""

import requests
import json
import sys
from datetime import datetime, timedelta
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv('/app/frontend/.env')

# Get backend URL from environment
BACKEND_URL = os.getenv('REACT_APP_BACKEND_URL', 'https://dental-wellness-3.preview.emergentagent.com')
API_BASE_URL = f"{BACKEND_URL}/api"

print(f"Testing 8Dental Backend APIs at: {API_BASE_URL}")
print("=" * 60)

# Test data - realistic dental clinic data
test_appointment_data = {
    "name": "Sarah Johnson",
    "email": "sarah.johnson@email.com",
    "phone": "+1-555-0123",
    "service": "Dental Cleaning",
    "date": "2024-02-15",
    "time": "10:30 AM",
    "message": "I have sensitive teeth and would like a gentle cleaning."
}

test_contact_data = {
    "name": "Michael Chen",
    "email": "michael.chen@email.com",
    "phone": "+1-555-0456",
    "subject": "Insurance Coverage Question",
    "message": "I would like to know if you accept my dental insurance plan - Delta Dental PPO."
}

# Test results tracking
test_results = {
    "passed": 0,
    "failed": 0,
    "errors": []
}

def log_test(test_name, success, details=""):
    """Log test results"""
    status = "✅ PASS" if success else "❌ FAIL"
    print(f"{status}: {test_name}")
    if details:
        print(f"   Details: {details}")
    
    if success:
        test_results["passed"] += 1
    else:
        test_results["failed"] += 1
        test_results["errors"].append(f"{test_name}: {details}")
    print()

def test_api_root():
    """Test API root endpoint"""
    try:
        response = requests.get(f"{API_BASE_URL}/")
        if response.status_code == 200:
            data = response.json()
            if "8Dental API" in data.get("message", ""):
                log_test("API Root Endpoint", True, f"Response: {data}")
                return True
            else:
                log_test("API Root Endpoint", False, f"Unexpected message: {data}")
                return False
        else:
            log_test("API Root Endpoint", False, f"Status: {response.status_code}, Response: {response.text}")
            return False
    except Exception as e:
        log_test("API Root Endpoint", False, f"Exception: {str(e)}")
        return False

def test_create_appointment():
    """Test POST /api/appointments with valid data"""
    try:
        response = requests.post(f"{API_BASE_URL}/appointments", json=test_appointment_data)
        if response.status_code in [200, 201]:
            data = response.json()
            if "id" in data and "message" in data:
                appointment_id = data["id"]
                log_test("Create Appointment (Valid Data)", True, f"ID: {appointment_id}, Message: {data['message']}")
                return appointment_id
            else:
                log_test("Create Appointment (Valid Data)", False, f"Missing id or message in response: {data}")
                return None
        else:
            log_test("Create Appointment (Valid Data)", False, f"Status: {response.status_code}, Response: {response.text}")
            return None
    except Exception as e:
        log_test("Create Appointment (Valid Data)", False, f"Exception: {str(e)}")
        return None

def test_create_appointment_invalid_email():
    """Test POST /api/appointments with invalid email"""
    invalid_data = test_appointment_data.copy()
    invalid_data["email"] = "invalid-email"
    
    try:
        response = requests.post(f"{API_BASE_URL}/appointments", json=invalid_data)
        if response.status_code == 422:  # Validation error expected
            log_test("Create Appointment (Invalid Email)", True, "Validation error returned as expected")
            return True
        else:
            log_test("Create Appointment (Invalid Email)", False, f"Expected 422, got {response.status_code}: {response.text}")
            return False
    except Exception as e:
        log_test("Create Appointment (Invalid Email)", False, f"Exception: {str(e)}")
        return False

def test_create_appointment_missing_fields():
    """Test POST /api/appointments with missing required fields"""
    incomplete_data = {
        "name": "John Doe",
        "email": "john.doe@email.com"
        # Missing phone, service, date, time
    }
    
    try:
        response = requests.post(f"{API_BASE_URL}/appointments", json=incomplete_data)
        if response.status_code == 422:  # Validation error expected
            log_test("Create Appointment (Missing Fields)", True, "Validation error returned as expected")
            return True
        else:
            log_test("Create Appointment (Missing Fields)", False, f"Expected 422, got {response.status_code}: {response.text}")
            return False
    except Exception as e:
        log_test("Create Appointment (Missing Fields)", False, f"Exception: {str(e)}")
        return False

def test_get_appointments():
    """Test GET /api/appointments"""
    try:
        response = requests.get(f"{API_BASE_URL}/appointments")
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, list):
                log_test("Get All Appointments", True, f"Retrieved {len(data)} appointments")
                return data
            else:
                log_test("Get All Appointments", False, f"Expected list, got: {type(data)}")
                return None
        else:
            log_test("Get All Appointments", False, f"Status: {response.status_code}, Response: {response.text}")
            return None
    except Exception as e:
        log_test("Get All Appointments", False, f"Exception: {str(e)}")
        return None

def test_get_appointment_by_id(appointment_id):
    """Test GET /api/appointments/{id}"""
    if not appointment_id:
        log_test("Get Appointment by ID", False, "No appointment ID provided")
        return False
        
    try:
        response = requests.get(f"{API_BASE_URL}/appointments/{appointment_id}")
        if response.status_code == 200:
            data = response.json()
            if data.get("id") == appointment_id:
                log_test("Get Appointment by ID", True, f"Retrieved appointment: {data['name']} - {data['service']}")
                return True
            else:
                log_test("Get Appointment by ID", False, f"ID mismatch: expected {appointment_id}, got {data.get('id')}")
                return False
        else:
            log_test("Get Appointment by ID", False, f"Status: {response.status_code}, Response: {response.text}")
            return False
    except Exception as e:
        log_test("Get Appointment by ID", False, f"Exception: {str(e)}")
        return False

def test_get_appointment_invalid_id():
    """Test GET /api/appointments/{id} with invalid ID"""
    invalid_id = "invalid-appointment-id-12345"
    
    try:
        response = requests.get(f"{API_BASE_URL}/appointments/{invalid_id}")
        if response.status_code == 404:
            log_test("Get Appointment (Invalid ID)", True, "404 error returned as expected")
            return True
        else:
            log_test("Get Appointment (Invalid ID)", False, f"Expected 404, got {response.status_code}: {response.text}")
            return False
    except Exception as e:
        log_test("Get Appointment (Invalid ID)", False, f"Exception: {str(e)}")
        return False

def test_create_contact():
    """Test POST /api/contact with valid data"""
    try:
        response = requests.post(f"{API_BASE_URL}/contact", json=test_contact_data)
        if response.status_code in [200, 201]:
            data = response.json()
            if "id" in data and "message" in data:
                contact_id = data["id"]
                log_test("Create Contact (Valid Data)", True, f"ID: {contact_id}, Message: {data['message']}")
                return contact_id
            else:
                log_test("Create Contact (Valid Data)", False, f"Missing id or message in response: {data}")
                return None
        else:
            log_test("Create Contact (Valid Data)", False, f"Status: {response.status_code}, Response: {response.text}")
            return None
    except Exception as e:
        log_test("Create Contact (Valid Data)", False, f"Exception: {str(e)}")
        return None

def test_create_contact_invalid_email():
    """Test POST /api/contact with invalid email"""
    invalid_data = test_contact_data.copy()
    invalid_data["email"] = "not-an-email"
    
    try:
        response = requests.post(f"{API_BASE_URL}/contact", json=invalid_data)
        if response.status_code == 422:  # Validation error expected
            log_test("Create Contact (Invalid Email)", True, "Validation error returned as expected")
            return True
        else:
            log_test("Create Contact (Invalid Email)", False, f"Expected 422, got {response.status_code}: {response.text}")
            return False
    except Exception as e:
        log_test("Create Contact (Invalid Email)", False, f"Exception: {str(e)}")
        return False

def test_create_contact_missing_fields():
    """Test POST /api/contact with missing required fields"""
    incomplete_data = {
        "name": "Jane Smith",
        "email": "jane.smith@email.com"
        # Missing subject and message
    }
    
    try:
        response = requests.post(f"{API_BASE_URL}/contact", json=incomplete_data)
        if response.status_code == 422:  # Validation error expected
            log_test("Create Contact (Missing Fields)", True, "Validation error returned as expected")
            return True
        else:
            log_test("Create Contact (Missing Fields)", False, f"Expected 422, got {response.status_code}: {response.text}")
            return False
    except Exception as e:
        log_test("Create Contact (Missing Fields)", False, f"Exception: {str(e)}")
        return False

def test_get_contacts():
    """Test GET /api/contact"""
    try:
        response = requests.get(f"{API_BASE_URL}/contact")
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, list):
                log_test("Get All Contacts", True, f"Retrieved {len(data)} contact submissions")
                return data
            else:
                log_test("Get All Contacts", False, f"Expected list, got: {type(data)}")
                return None
        else:
            log_test("Get All Contacts", False, f"Status: {response.status_code}, Response: {response.text}")
            return None
    except Exception as e:
        log_test("Get All Contacts", False, f"Exception: {str(e)}")
        return None

def run_all_tests():
    """Run all backend API tests"""
    print("Starting 8Dental Backend API Tests...")
    print()
    
    # Test API root
    test_api_root()
    
    # Test Appointment APIs
    print("🦷 APPOINTMENT API TESTS")
    print("-" * 30)
    appointment_id = test_create_appointment()
    test_create_appointment_invalid_email()
    test_create_appointment_missing_fields()
    test_get_appointments()
    test_get_appointment_by_id(appointment_id)
    test_get_appointment_invalid_id()
    
    print()
    
    # Test Contact APIs
    print("📞 CONTACT API TESTS")
    print("-" * 30)
    contact_id = test_create_contact()
    test_create_contact_invalid_email()
    test_create_contact_missing_fields()
    test_get_contacts()
    
    print()
    
    # Summary
    print("=" * 60)
    print("TEST SUMMARY")
    print("=" * 60)
    print(f"✅ Passed: {test_results['passed']}")
    print(f"❌ Failed: {test_results['failed']}")
    print(f"📊 Total: {test_results['passed'] + test_results['failed']}")
    
    if test_results['failed'] > 0:
        print("\n🚨 FAILED TESTS:")
        for error in test_results['errors']:
            print(f"   • {error}")
    
    print()
    
    # Return success status
    return test_results['failed'] == 0

if __name__ == "__main__":
    success = run_all_tests()
    sys.exit(0 if success else 1)