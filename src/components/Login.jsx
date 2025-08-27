import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from './InputField';
import Button from './Button';
import { validateUsername, validatePassword } from '../utils/validation';
import '../styles/components/Login.css';

const Login = () => {
  const navigate = useNavigate();
  
  // Initial form state
  const initialFormData = {
    username: '',
    password: ''
  };

  // State management
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Validation configuration
  const validationConfig = {
    username: validateUsername,
    password: (value) => validatePassword(value, formData.username)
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
      username: true,
      password: true
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      try {
        // Here you would typically make an API call to authenticate
        console.log('Login successful:', formData);
        alert('Login successful!');
        
        // Reset form
        setFormData(initialFormData);
        setErrors({});
        setTouched({});
      } catch (error) {
        console.error('Login failed:', error);
        alert('Login failed. Please try again.');
      }
    } else {
      console.log('Validation errors:', errors);
      alert('Please fill all the details');
    }
  };

  const handleSignUpClick = () => {
    navigate('/signup');
  };

  // Form field configurations
  const formFields = [
    {
      name: 'username',
      label: 'Username',
      type: 'text',
      placeholder: 'Enter your username',
      required: true
    },
    {
      name: 'password',
      label: 'Password',
      type: 'password',
      placeholder: 'Enter your password',
      required: true,
      showPasswordToggle: true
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
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Login</h1>
          <p>Sign in to continue</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-fields-container">
            {formFields.map(renderFormField)}
            
            <Button type="submit" className="login-btn">
              Login
            </Button>
          </div>
        </form>
        
        <div className="signup-link">
          <p>
            Don't have Account?{' '}
            <span onClick={handleSignUpClick} className="signup-text">
              SignUp
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
