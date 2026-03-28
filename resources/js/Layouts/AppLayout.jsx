import { Head } from '@inertiajs/react';

export default function AppLayout({ children, title }) {
    return (
        <>
            <Head title={title} />
            <div className="min-h-screen bg-gray-100">
                {/* Navigation */}
                <nav className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex items-center">
                                <a href="/" className="text-xl font-bold text-indigo-600">
                                    StudyLineApp
                                </a>
                            </div>
                            <div className="flex items-center gap-4">
                                <a href="/login" className="text-gray-600 hover:text-gray-900">
                                    Sign In
                                </a>
                                <a href="/register" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                                    Get Started
                                </a>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Page Content */}
                <main className="py-8">
                    {children}
                </main>
            </div>
        </>
    );
}
