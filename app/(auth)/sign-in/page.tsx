'use client';

import FooterLink from '@/components/forms/FooterLink';
import InputField from '@/components/forms/InputField';
import { Button } from '@base-ui/react';
import React from 'react'
import { useForm } from 'react-hook-form'

const SignInPage = () => {

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<SignInFormData>({
        defaultValues: {
            email: '',
            password: '',
        },
        mode: 'onBlur',
    })

    const onSubmit = async (data: SignInFormData) => {
        try {
            // TODO: call authentication API
        } catch (e) {
            console.error(e)
        }
    }

    return (
        <>
            <h1 className="form-title">Log in your account</h1>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <InputField
                    name="email"
                    label="Email"
                    placeholder="Enter your email"
                    register={register}
                    error={errors.email}
                    validation={{ required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' } }}
                />
                <InputField
                    name="password"
                    label="Password"
                    placeholder="Enter your password"
                    type="password"
                    register={register}
                    error={errors.password}
                    validation={{ required: 'Password is required', minLength: { value: 8, message: 'Password must be at least 8 characters' } }}
                />

                <Button type="submit" disabled={isSubmitting} className="yellow-btn w-full mt-5">
                    {isSubmitting ? 'Logging in...' : 'Log In'}
                </Button>
                <FooterLink
                    text="Don't have an account?"
                    linkText="Sign up"
                    href="/sign-up"
                />
            </form>
        </>
    )
}

export default SignInPage