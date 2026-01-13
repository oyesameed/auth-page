// This component handles
// the login form with validation
// and other auth logic

// Imports
import React, { useState, useEffect } from 'react';
import { Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Checkbox } from './ui/Checkbox';
import { login } from '../services/authService';

// Constants
const STORAGE_KEY = 'lumina_remember_me';
const REMEMBER_DAYS = 30;

// Form draft for persistence
let formDraft = {
  email: '',
  rememberMe: false
};

// Interface for errors
interface FormErrors {
  email?: string;
  password?: string;
}

// Component definition
export const LoginForm: React.FC = () => {

  // Email state
  const [email, setEmail] = useState(() => {

    if (formDraft.email) return formDraft.email;
    
    try {
      
      const stored = localStorage.getItem(STORAGE_KEY);
      
      if (stored) {
        const { email, expiry } = JSON.parse(stored);
        if (new Date().getTime() < expiry) {
          return email;
        } else {
          localStorage.removeItem(STORAGE_KEY);
        }
      }

    } catch (e) {

      // Ignore parsing errors
    }
    return '';
  });

  // Password state
  const [password, setPassword] = useState('');
  
  // Remember state
  const [rememberMe, setRememberMe] = useState(() => {

    if (formDraft.email) return formDraft.rememberMe;
    
    try {

      const stored = localStorage.getItem(STORAGE_KEY);
      
      if (stored) {
        
        const { expiry } = JSON.parse(stored);
        return new Date().getTime() < expiry;
      }

    } catch (e) {
      // Ignore errors
    }

    return false;

  });
  
  // Form validation states
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  
  // UI states
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Update form draft on changes
  useEffect(() => {

    formDraft = { email, rememberMe };

  }, [email, rememberMe]);

  // Function to validate emails
  const validateEmail = (value: string): string | undefined => {
    
    if (!value) return "Email is required";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(value)) return "Please enter a valid email";
    return undefined;
  };

  // Function to validate passwords
  const validatePassword = (value: string): string | undefined => {
    
    if (!value) return "Password is required";
    
    if (value.length < 8) return "Password must be at least 8 characters";
    return undefined;
  };

  // Handle field blur for validation
  const handleBlur = (field: keyof FormErrors) => {

    // 
    setTouched(prev => ({ ...prev, [field]: true }));
    
    if (field === 'email') {
      
      setErrors(prev => ({ ...prev, email: validateEmail(email) }));

    } else if (field === 'password') {
      
      setErrors(prev => ({ ...prev, password: validatePassword(password) }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);
    
    // Validate all fields
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    
    setErrors({ email: emailError, password: passwordError });
    setTouched({ email: true, password: true });

    // Focus first error field if validation fails
    if (emailError || passwordError) {
      const firstErrorId = emailError ? 'email' : 'password';
      document.getElementById(firstErrorId)?.focus();
      return;
    }

    setIsLoading(true);

    try {
      // Attempt login
      await login(email, password);
      
      // Handle Remember Me persistence
      if (rememberMe) {

        const expiry = new Date().getTime() + (REMEMBER_DAYS * 24 * 60 * 60 * 1000);
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ email, expiry }));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }

      setSuccess(true);
    } catch (err: any) {
      setApiError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  // Success state render
  if (success) {

    return (
      <div className="text-center animate-fade-in py-6">

        {/* Success indicator */}
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-50 mb-4">
            <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
        </div>
        
        {/* Success message */}
        <h3 className="text-lg font-semibold text-gray-900">Success</h3>
        <p className="text-sm text-gray-500 mt-1 mb-6">Redirecting to workspace...</p>
        
        {/* Dashboard button */}
        <Button onClick={() => window.location.reload()} variant="primary" className="w-full">
          Open Dashboard
        </Button>

      </div>
    );
  }

  // Main form render
  return (
    <div className="space-y-6">

      <form className="space-y-5" onSubmit={handleSubmit} noValidate>

        {/* API error display */}
        {apiError && (
          <div className="rounded-md bg-red-50 p-3 border border-red-100 flex gap-3 items-start animate-fade-in">
            <AlertCircle className="h-5 w-5 text-red-500 shrink-0" />
            <div className="text-sm text-red-600 font-medium">{apiError}</div>
          </div>
        )}

        {/* Email input */}
        <Input
          id="email"
          label="Email"
          type="email"
          placeholder="name@company.com"
          autoFocus
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (touched.email) setErrors(prev => ({ ...prev, email: validateEmail(e.target.value) }));
          }}
          onBlur={() => handleBlur('email')}
          error={touched.email ? errors.email : undefined}
          icon={<Mail className="h-4 w-4" />}
          disabled={isLoading}
        />

        {/* Password section */}
        <div className="space-y-1">

            {/* Password input */}
            <Input
              id="password"
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (touched.password) setErrors(prev => ({ ...prev, password: validatePassword(e.target.value) }));
              }}
              onBlur={() => handleBlur('password')}
              error={touched.password ? errors.password : undefined}
              icon={<Lock className="h-4 w-4" />}
              disabled={isLoading}
            />
            
            {/* Forgot password link */}
            <div className="flex justify-end">
              <a href="#" className="text-xs font-medium text-gray-500 hover:text-gray-900">
                Forgot password?
              </a>
            </div>

        </div>

        {/* Submit button */}
        <div className="pt-2">
            <Button type="submit" isLoading={isLoading} className="w-full">
            Sign in
            <ArrowRight className="ml-2 h-4 w-4 opacity-50" />
            </Button>
        </div>
        
        {/* Remember me checkbox */}
        <div className="flex items-center justify-center">
             <Checkbox
              id="remember-me"
              label="Keep me logged in for 30 days"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={isLoading}
            />
        </div>
      </form>
    </div>
  );
};