import React from 'react';
import LeftSidebar from './Component/LeftSidebar/LeftSidebar';
import RightSidebar from './Component/RightSidebar/RightSidebar';

export default function SidebarDemo() {
    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Left Sidebar */}
            <LeftSidebar />

            {/* Main Content Area */}
            <main className="flex-1 p-8">
                <div className="max-w-2xl mx-auto">
                    <h1 className="text-4xl font-bold text-gray-800 mb-6">Sidebar Demo</h1>
                    <div className="bg-white rounded-2xl shadow-lg p-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            Welcome to Your Social App! 🎉
                        </h2>
                        <p className="text-gray-600 mb-4">
                            This is a demo page showing the beautiful left and right sidebars designed with TailwindCSS.
                        </p>
                        <div className="space-y-4">
                            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                                <h3 className="font-bold text-blue-900 mb-2">Left Sidebar Features:</h3>
                                <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                                    <li>User profile with stats (Posts, Friends, Groups)</li>
                                    <li>Colorful menu items with icons</li>
                                    <li>Expandable "See More" section</li>
                                    <li>Shortcuts to favorite groups</li>
                                    <li>Footer links</li>
                                </ul>
                            </div>

                            <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                                <h3 className="font-bold text-purple-900 mb-2">Right Sidebar Features:</h3>
                                <ul className="text-sm text-purple-800 space-y-1 list-disc list-inside">
                                    <li>Online/All contacts tabs</li>
                                    <li>Active friends list with online status</li>
                                    <li>Suggested friends with "Add Friend" button</li>
                                    <li>Upcoming events with gradient backgrounds</li>
                                    <li>Birthday reminders</li>
                                </ul>
                            </div>

                            <div className="p-4 bg-linear-to-r from-pink-50 to-orange-50 rounded-xl border border-pink-200">
                                <h3 className="font-bold text-gray-800 mb-2">🎨 Design Highlights:</h3>
                                <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                                    <li>Modern gradient backgrounds</li>
                                    <li>Smooth hover effects and animations</li>
                                    <li>Colorful icons with matching backgrounds</li>
                                    <li>Clean, minimal aesthetic</li>
                                    <li>Professional spacing and typography</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Right Sidebar */}
            <RightSidebar />
        </div>
    );
}
