import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faHome,
    faUserFriends,
    faUsers,
    faBriefcase,
    faBookmark,
    faCalendar,
    faVideoCamera,
    faNewspaper,
    faStore,
    faGamepad,
    faChevronDown,
    faChevronUp
} from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';

export default function LeftSidebar() {
    const [showMore, setShowMore] = useState(false);

    const mainMenuItems = [
        { icon: faHome, label: 'Home', color: 'text-blue-600', bgColor: 'bg-blue-100' },
        { icon: faUserFriends, label: 'Friends', color: 'text-green-600', bgColor: 'bg-green-100' },
        { icon: faUsers, label: 'Groups', color: 'text-purple-600', bgColor: 'bg-purple-100' },
        { icon: faBriefcase, label: 'Jobs', color: 'text-orange-600', bgColor: 'bg-orange-100' },
        { icon: faBookmark, label: 'Saved', color: 'text-pink-600', bgColor: 'bg-pink-100' },
        { icon: faCalendar, label: 'Events', color: 'text-red-600', bgColor: 'bg-red-100' },
    ];

    const moreMenuItems = [
        { icon: faVideoCamera, label: 'Watch', color: 'text-cyan-600', bgColor: 'bg-cyan-100' },
        { icon: faNewspaper, label: 'News', color: 'text-indigo-600', bgColor: 'bg-indigo-100' },
        { icon: faStore, label: 'Marketplace', color: 'text-teal-600', bgColor: 'bg-teal-100' },
        { icon: faGamepad, label: 'Gaming', color: 'text-violet-600', bgColor: 'bg-violet-100' },
    ];

    return (
        <aside className="left-sidebar w-80 h-screen sticky top-0 p-6 overflow-y-auto bg-linear-to-br from-gray-50 to-white">
            {/* User Profile Section */}
            <div className="profile-section mb-8 p-5 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <img
                            src="https://picsum.photos/200/200?random=1"
                            alt="User Profile"
                            className="w-16 h-16 rounded-full ring-4 ring-blue-100 object-cover"
                        />
                        <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-gray-800 text-lg">John Doe</h3>
                        <p className="text-sm text-gray-500">@johndoe</p>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-gray-100">
                    <div className="text-center">
                        <p className="text-xl font-bold text-blue-600">245</p>
                        <p className="text-xs text-gray-500">Posts</p>
                    </div>
                    <div className="text-center">
                        <p className="text-xl font-bold text-purple-600">1.2K</p>
                        <p className="text-xs text-gray-500">Friends</p>
                    </div>
                    <div className="text-center">
                        <p className="text-xl font-bold text-pink-600">89</p>
                        <p className="text-xs text-gray-500">Groups</p>
                    </div>
                </div>
            </div>

            {/* Main Menu */}
            <nav className="menu-section space-y-2">
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">
                    Menu
                </h4>

                {mainMenuItems.map((item, index) => (
                    <button
                        key={index}
                        className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-white hover:shadow-md transition-all duration-300 group"
                    >
                        <div className={`w-12 h-12 ${item.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                            <FontAwesomeIcon icon={item.icon} className={`${item.color} text-lg`} />
                        </div>
                        <span className="font-semibold text-gray-700 group-hover:text-gray-900">
                            {item.label}
                        </span>
                    </button>
                ))}

                {/* Show More/Less */}
                {showMore && moreMenuItems.map((item, index) => (
                    <button
                        key={index}
                        className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-white hover:shadow-md transition-all duration-300 group animate-fade-in"
                    >
                        <div className={`w-12 h-12 ${item.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                            <FontAwesomeIcon icon={item.icon} className={`${item.color} text-lg`} />
                        </div>
                        <span className="font-semibold text-gray-700 group-hover:text-gray-900">
                            {item.label}
                        </span>
                    </button>
                ))}

                <button
                    onClick={() => setShowMore(!showMore)}
                    className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-white hover:shadow-md transition-all duration-300 group"
                >
                    <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <FontAwesomeIcon
                            icon={showMore ? faChevronUp : faChevronDown}
                            className="text-gray-600 text-lg"
                        />
                    </div>
                    <span className="font-semibold text-gray-700 group-hover:text-gray-900">
                        {showMore ? 'Show Less' : 'See More'}
                    </span>
                </button>
            </nav>

            {/* Shortcuts Section */}
            <div className="shortcuts-section mt-8">
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">
                    Your Shortcuts
                </h4>
                <div className="space-y-2">
                    {[
                        { name: 'React Developers', image: 'https://picsum.photos/100/100?random=10', members: '24K' },
                        { name: 'Design Community', image: 'https://picsum.photos/100/100?random=11', members: '18K' },
                        { name: 'Startup Network', image: 'https://picsum.photos/100/100?random=12', members: '12K' },
                    ].map((group, index) => (
                        <button
                            key={index}
                            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white hover:shadow-md transition-all duration-300 group"
                        >
                            <img
                                src={group.image}
                                alt={group.name}
                                className="w-10 h-10 rounded-lg object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            <div className="flex-1 text-left">
                                <p className="font-semibold text-gray-700 text-sm">{group.name}</p>
                                <p className="text-xs text-gray-500">{group.members} members</p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                    <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
                    <span>·</span>
                    <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
                    <span>·</span>
                    <a href="#" className="hover:text-blue-600 transition-colors">Help</a>
                    <span>·</span>
                    <a href="#" className="hover:text-blue-600 transition-colors">About</a>
                </div>
                <p className="text-xs text-gray-400 mt-3">© 2026 Social App. All rights reserved.</p>
            </div>
        </aside>
    );
}
