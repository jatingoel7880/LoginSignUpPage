import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from './InputField';
import Button from './Button';
import {
  validateName,
  validateUsername,
  validatePassword,
  validateConfirmPassword,
  validateEmail,
  validatePhone
} from '../utils/validation';
import '../styles/components/SignUp.css';

const SignUp = () => {
  const navigate = useNavigate();
  
  // Initial form state
  const initialFormData = {
    name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  };

  // State management
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Validation configuration
  const validationConfig = {
    name: validateName,
    username: validateUsername,
    email: validateEmail,
    phone: validatePhone,
    password: (value) => validatePassword(value, formData.username),
    confirmPassword: (value) => validateConfirmPassword(value, formData.password)
  };

  // Event handlers
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleInputBlur = (field) => {
    setTouched(prev => ({
      ...prev,
      [field]: true
    }));
    
    // Validate field on blur
    const validator = validationConfig[field];
    if (validator) {
      const error = validator(formData[field]);
      setErrors(prev => ({
        ...prev,
        [field]: error
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Validate all fields
    Object.keys(validationConfig).forEach(field => {
      const validator = validationConfig[field];
      const error = validator(formData[field]);
      if (error) {
        newErrors[field] = error;
      }
    });
    
    // Mark all fields as touched to show errors
    setTouched({
      name: true,
      username: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      try {
        // Here you would typically make an API call to register user
        console.log('Sign up successful:', formData);
        alert('Account created successfully!');
        
        // Reset form and redirect to login
        setFormData(initialFormData);
        setErrors({});
        setTouched({});
        navigate('/');
      } catch (error) {
        console.error('Sign up failed:', error);
        alert('Sign up failed. Please try again.');
      }
    } else {
      console.log('Validation errors:', errors);
      alert('Please fill all the details');
    }
  };

  const handleLoginRedirect = () => {
    navigate('/');
  };

  // Form field configurations
  const formFields = [
    {
      column: 'left',
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          placeholder: 'Enter your full name',
          required: true
        },
        {
          name: 'email',
          label: 'Email',
          type: 'email',
          placeholder: 'Enter your email',
          required: true
        },
        {
          name: 'password',
          label: 'New Password',
          type: 'password',
          placeholder: 'Enter your password',
          required: true,
          showPasswordToggle: true
        }
      ]
    },
    {
      column: 'right',
      fields: [
        {
          name: 'username',
          label: 'Username',
          type: 'text',
          placeholder: 'Enter your username',
          required: true
        },
        {
          name: 'phone',
          label: 'Phone No.',
          type: 'text',
          placeholder: '+91 9876543210',
          required: true
        },
        {
          name: 'confirmPassword',
          label: 'Confirm New Password',
          type: 'password',
          placeholder: 'Confirm your password',
          required: true,
          showPasswordToggle: true
        }
      ]
    }
  ];

  // Render form field
  const renderFormField = (fieldConfig) => (
    <InputField
      key={fieldConfig.name}
      label={fieldConfig.label}
      type={fieldConfig.type}
      value={formData[fieldConfig.name]}
      onChange={(e) => handleInputChange(fieldConfig.name, e.target.value)}
      onBlur={() => handleInputBlur(fieldConfig.name)}
      error={touched[fieldConfig.name] ? errors[fieldConfig.name] : ''}
      placeholder={fieldConfig.placeholder}
      required={fieldConfig.required}
      showPasswordToggle={fieldConfig.showPasswordToggle}
    />
  );

  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className="signup-header">
          <h1>Create new Account</h1>
        </div>
        
        <form onSubmit={handleSubmit} className="signup-form">
          <div className="form-columns">
            {formFields.map((column, columnIndex) => (
              <div key={columnIndex} className={`form-column form-column-${column.column}`}>
                {column.fields.map(renderFormField)}
              </div>
            ))}
          </div>
          
          <div className="signup-button-container">
            <Button type="submit" className="signup-btn">
              Sign Up
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
