const form = document.getElementById('registrationForm');
const resumeInput = document.getElementById('resume');
const certificatesInput = document.getElementById('certificates');
let resumeFile = null;
let certificatesFiles = [];

if (resumeInput) {
    resumeInput.addEventListener('change', function(e) {
        if (this.files && this.files[0]) {
            resumeFile = this.files[0];
            document.getElementById('resumeLabel').textContent = `✓ ${this.files[0].name}`;
            document.getElementById('resumeLabel').style.color = '#10b981';
        }
    });
}

if (certificatesInput) {
    certificatesInput.addEventListener('change', function(e) {
        if (this.files) {
            certificatesFiles = Array.from(this.files);
            document.getElementById('certLabel').textContent = `✓ ${this.files.length} file(s) uploaded`;
            document.getElementById('certLabel').style.color = '#10b981';
        }
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateMobile(mobile) {
    const re = /^\d{10}$/;
    return re.test(mobile);
}

function showError(fieldId, show = true) {
    const field = document.getElementById(fieldId);
    const errorMsg = field.nextElementSibling;
    if (field && errorMsg && errorMsg.classList.contains('error-message')) {
        if (show) {
            field.classList.add('error');
            errorMsg.style.display = 'block';
        } else {
            field.classList.remove('error');
            field.classList.add('success');
            errorMsg.style.display = 'none';
        }
    }
}

function clearValidation() {
    const fields = ['fullName', 'mobile', 'email', 'course', 'branch', 'college', 'yearOfStudy', 'skills', 'interest'];
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.classList.remove('error', 'success');
        }
    });
    document.getElementById('resumeError').style.display = 'none';
}

function validateForm() {
    clearValidation();
    let isValid = true;
    const fullName = document.getElementById('fullName').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const email = document.getElementById('email').value.trim();
    const course = document.getElementById('course').value;
    const branch = document.getElementById('branch').value;
    const college = document.getElementById('college').value.trim();
    const yearOfStudy = document.getElementById('yearOfStudy').value;
    const skills = document.getElementById('skills').value.trim();
    let interest = document.getElementById('interest').value;
    
    // Handle "Other" interest
    if (interest === 'Other') {
        interest = document.getElementById('otherInterest').value.trim();
        if (!interest) {
            showNotification('Please specify your interest', 'error');
            return false;
        }
    }

    if (!fullName) {
        showError('fullName');
        isValid = false;
    } else {
        showError('fullName', false);
    }

    if (!validateMobile(mobile)) {
        showError('mobile');
        isValid = false;
    } else {
        showError('mobile', false);
    }

    if (!validateEmail(email)) {
        showError('email');
        isValid = false;
    } else {
        showError('email', false);
    }

    if (!course) {
        showError('course');
        isValid = false;
    } else {
        showError('course', false);
    }

    if (!branch) {
        showError('branch');
        isValid = false;
    } else {
        showError('branch', false);
    }

    if (!college) {
        showError('college');
        isValid = false;
    } else {
        showError('college', false);
    }

    if (!yearOfStudy) {
        showError('yearOfStudy');
        isValid = false;
    } else {
        showError('yearOfStudy', false);
    }

    if (!skills) {
        showError('skills');
        isValid = false;
    } else {
        showError('skills', false);
    }

    if (!interest) {
        showError('interest');
        isValid = false;
    } else {
        showError('interest', false);
    }

    if (!resumeFile) {
        document.getElementById('resumeError').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('resumeError').style.display = 'none';
    }

    return isValid;
}

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!validateForm()) {
            showNotification('Please fill all required fields correctly', 'error');
            return;
        }

        let finalInterest = document.getElementById('interest').value;
        if (finalInterest === 'Other') {
            finalInterest = document.getElementById('otherInterest').value.trim();
        }
        
        const userData = {
            fullName: document.getElementById('fullName').value.trim(),
            mobile: document.getElementById('mobile').value.trim(),
            email: document.getElementById('email').value.trim(),
            course: document.getElementById('course').value,
            branch: document.getElementById('branch').value || 'Not Specified',
            college: document.getElementById('college').value.trim(),
            yearOfStudy: document.getElementById('yearOfStudy').value,
            skills: document.getElementById('skills').value.trim(),
            interest: finalInterest,
            resumeName: resumeFile ? resumeFile.name : null,
            certificates: certificatesFiles.map(f => f.name),
            status: 'registered'
        };

        saveUser(userData);
        
        // Create AI question pack immediately after registration
        createAIPackForUser(userData);
        
        showNotification('Registration successful! AI questions generated...', 'success');
        
        setTimeout(() => {
            navigateTo('rules.html');
        }, 1500);
    });
}