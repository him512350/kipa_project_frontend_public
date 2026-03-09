'use client';

import {useState} from 'react';
import {signInWithEmailAndPassword, createUserWithEmailAndPassword} from 'firebase/auth';
import {auth} from '@/src/lib/firebase';
import {useRouter} from 'next/navigation';
import Link from 'next/link';
import {EyeIcon, EyeSlashIcon} from '@heroicons/react/24/outline';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSignUp, setIsSignUp] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            if (isSignUp) {
                await createUserWithEmailAndPassword(auth, email, password);
            } else {
                await signInWithEmailAndPassword(auth, email, password);
            }
            router.push('/');
        } catch (err: any) {
            setError('Your email address or password is incorrect');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <div className="max-w-md mx-auto">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-2">
                        {isSignUp ? 'Create Account' : 'Welcome Back'}
                    </h1>
                    <p className="text-lg text-gray-600 mb-8">
                        {isSignUp ? 'Sign up to start shopping' : 'Login to your account'}
                    </p>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
                            <p className="text-sm text-red-600">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-md"
                                placeholder="Enter your email"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-md"
                                    placeholder="Enter your password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                >
                                    {showPassword ? (
                                        <EyeSlashIcon className="h-5 w-5"/>
                                    ) : (
                                        <EyeIcon className="h-5 w-5"/>
                                    )}
                                </button>
                            </div>

                            {isSignUp &&  (
                                <div className="mt-1 p-2 text-sm text-gray-600">
                                    Password at least 6 characters
                                </div>
                            )}

                        </div>

                        <button
                            type="submit"
                            disabled={isLoading || (password.length < 6)}
                            className="w-full bg-[#1444bc] text-white px-8 py-4 rounded-md font-semibold text-lg hover:bg-[#4a78ec] disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
                        >
                            {isLoading ? 'Processing...' : isSignUp ? 'Sign Up' : 'Login'}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <button
                            onClick={() => {
                                setIsSignUp(!isSignUp);
                                setError('');
                            }}
                            className="text-sm text-gray-600 hover:text-[#1444bc] transition"
                        >
                            {isSignUp ? 'Already have an account? Login' : "Don't have an account? Sign up"}
                        </button>
                    </div>

                    <div className="mt-4 text-center">
                        <Link href="/" className="text-sm text-gray-600 hover:text-gray-900">
                            ← Back to home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

