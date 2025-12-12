import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const RegistrationForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        companyName: '',
        jobTitle: '',
        password: '',
        confirmPassword: '',
        userType: '',
        primaryUseCase: '',
        agreeToTerms: false
    });

    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState(0);

    const userTypeOptions = [
        { value: 'manager', label: 'Software Development Manager' },
        { value: 'devops', label: 'DevOps Professional' },
        { value: 'technical-lead', label: 'Technical Lead' },
        { value: 'student', label: 'Software Engineering Student' },
        { value: 'decision-maker', label: 'IT Decision Maker' },
        { value: 'founder', label: 'Startup Founder' },
        { value: 'architect', label: 'Enterprise Architect' },
        { value: 'consultant', label: 'Technical Consultant' },
        { value: 'trainer', label: 'Training Professional' },
        { value: 'researcher', label: 'Research Team Member' }
    ];

    const useCaseOptions = [
        { value: 'workflow-evaluation', label: 'AI-Assisted Development Workflow Evaluation' },
        { value: 'automation-exploration', label: 'DevOps Automation Possibilities' },
        { value: 'tool-assessment', label: 'AI Coding Tools Assessment' },
        { value: 'learning', label: 'Learning Development Processes' },
        { value: 'platform-evaluation', label: 'AI Development Platform Evaluation' },
        { value: 'team-planning', label: 'Development Team Structure Planning' },
        { value: 'pipeline-design', label: 'Automated Development Pipeline Design' },
        { value: 'training', label: 'DevOps Methodology Training' },
        { value: 'research', label: 'AI Collaboration Pattern Research' }
    ];

    const calculatePasswordStrength = (password) => {
        let strength = 0;
        if (password?.length >= 8) strength += 25;
        if (/[a-z]/?.test(password)) strength += 25;
        if (/[A-Z]/?.test(password)) strength += 25;
        if (/[0-9]/?.test(password) && /[^A-Za-z0-9]/?.test(password)) strength += 25;
        return strength;
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));

        if (field === 'password') {
            setPasswordStrength(calculatePasswordStrength(value));
        }

        // Clear error when user starts typing
        if (errors?.[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData?.fullName?.trim()) {
            newErrors.fullName = 'Full name is required';
        }

        if (!formData?.email?.trim()) {
            newErrors.email = 'Email address is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData?.companyName?.trim()) {
            newErrors.companyName = 'Company name is required';
        }

        if (!formData?.jobTitle?.trim()) {
            newErrors.jobTitle = 'Job title is required';
        }

        if (!formData?.password) {
            newErrors.password = 'Password is required';
        } else if (formData?.password?.length < 8) {
            newErrors.password = 'Password must be at least 8 characters long';
        }

        if (!formData?.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData?.password !== formData?.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        if (!formData?.userType) {
            newErrors.userType = 'Please select your user type';
        }

        if (!formData?.primaryUseCase) {
            newErrors.primaryUseCase = 'Please select your primary use case';
        }

        if (!formData?.agreeToTerms) {
            newErrors.agreeToTerms = 'You must agree to the terms and conditions';
        }

        setErrors(newErrors);
        return Object.keys(newErrors)?.length === 0;
    };

    const handleSubmit = async (e) => {
        e?.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsLoading(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Mock successful registration
            console.log('Registration successful:', formData);
            navigate('/simulation-dashboard');
        } catch (error) {
            setErrors({ submit: 'Registration failed. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    const getPasswordStrengthColor = () => {
        if (passwordStrength < 25) return 'bg-red-500';
        if (passwordStrength < 50) return 'bg-orange-500';
        if (passwordStrength < 75) return 'bg-yellow-500';
        return 'bg-green-500';
    };

    const getPasswordStrengthText = () => {
        if (passwordStrength < 25) return 'Weak';
        if (passwordStrength < 50) return 'Fair';
        if (passwordStrength < 75) return 'Good';
        return 'Strong';
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <div className="text-center mb-8">
                <div className="flex items-center justify-center w-16 h-16 bg-primary rounded-full mx-auto mb-4">
                    <Icon name="Cpu" size={32} color="white" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Create Account</h1>
                <p className="text-muted-foreground">
                    Join the AI DevOps Simulator platform and start exploring automated development workflows
                </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
                {errors?.submit && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-md">
                        <div className="flex items-center space-x-2">
                            <Icon name="AlertCircle" size={16} color="#DC2626" />
                            <span className="text-sm text-red-600">{errors?.submit}</span>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                        label="Full Name"
                        type="text"
                        placeholder="Enter your full name"
                        value={formData?.fullName}
                        onChange={(e) => handleInputChange('fullName', e?.target?.value)}
                        error={errors?.fullName}
                        required
                    />

                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="Enter your email"
                        value={formData?.email}
                        onChange={(e) => handleInputChange('email', e?.target?.value)}
                        error={errors?.email}
                        required
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                        label="Company Name"
                        type="text"
                        placeholder="Enter company name"
                        value={formData?.companyName}
                        onChange={(e) => handleInputChange('companyName', e?.target?.value)}
                        error={errors?.companyName}
                        required
                    />

                    <Input
                        label="Job Title"
                        type="text"
                        placeholder="Enter your job title"
                        value={formData?.jobTitle}
                        onChange={(e) => handleInputChange('jobTitle', e?.target?.value)}
                        error={errors?.jobTitle}
                        required
                    />
                </div>

                <Select
                    label="User Type"
                    placeholder="Select your role"
                    options={userTypeOptions}
                    value={formData?.userType}
                    onChange={(value) => handleInputChange('userType', value)}
                    error={errors?.userType}
                    required
                    searchable
                />

                <Select
                    label="Primary Use Case"
                    placeholder="Select your primary use case"
                    options={useCaseOptions}
                    value={formData?.primaryUseCase}
                    onChange={(value) => handleInputChange('primaryUseCase', value)}
                    error={errors?.primaryUseCase}
                    required
                    searchable
                />

                <div>
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Create a strong password"
                        value={formData?.password}
                        onChange={(e) => handleInputChange('password', e?.target?.value)}
                        error={errors?.password}
                        required
                    />

                    {formData?.password && (
                        <div className="mt-2">
                            <div className="flex items-center justify-between text-sm mb-1">
                                <span className="text-muted-foreground">Password strength:</span>
                                <span className={`font-medium ${passwordStrength < 50 ? 'text-red-600' :
                                        passwordStrength < 75 ? 'text-yellow-600' : 'text-green-600'
                                    }`}>
                                    {getPasswordStrengthText()}
                                </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                                    style={{ width: `${passwordStrength}%` }}
                                />
                            </div>
                        </div>
                    )}
                </div>

                <Input
                    label="Confirm Password"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData?.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e?.target?.value)}
                    error={errors?.confirmPassword}
                    required
                />

                <Checkbox
                    label="I agree to the Terms of Service and Privacy Policy"
                    checked={formData?.agreeToTerms}
                    onChange={(e) => handleInputChange('agreeToTerms', e?.target?.checked)}
                    error={errors?.agreeToTerms}
                    required
                />

                <Button
                    type="submit"
                    variant="default"
                    size="lg"
                    fullWidth
                    loading={isLoading}
                    disabled={isLoading}
                >
                    {isLoading ? 'Creating Account...' : 'Create Account'}
                </Button>

                <div className="text-center">
                    <p className="text-sm text-muted-foreground">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="text-primary hover:text-primary/80 font-medium transition-colors"
                        >
                            Sign in here
                        </Link>
                    </p>
                </div>
            </form>
        </div>
    );
};

export default RegistrationForm;