import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faSearch,
    faEllipsisH,
    faVideo,
    faPhone,
    faPaperPlane,
    faGift,
    faClock,
    faUserPlus
} from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';

export default function RightSidebar() {
    const [activeTab, setActiveTab] = useState('online');

    // Online Friends Data
    const onlineFriends = [
        { id: 1, name: 'Sarah Johnson', avatar: 'https://picsum.photos/200/200?random=2', status: 'online' },
        { id: 2, name: 'Mike Chen', avatar: 'https://picsum.photos/200/200?random=3', status: 'online' },
        { id: 3, name: 'Emma Wilson', avatar: 'https://picsum.photos/200/200?random=4', status: 'online' },
        { id: 4, name: 'Alex Brown', avatar: 'https://picsum.photos/200/200?random=5', status: 'online' },
        { id: 5, name: 'Lisa Garcia', avatar: 'https://picsum.photos/200/200?random=6', status: 'online' },
    ];

    // Suggested Friends
    const suggestions = [
        { id: 1, name: 'David Kim', avatar: 'https://picsum.photos/200/200?random=7', mutualFriends: 12 },
        { id: 2, name: 'Sophie Turner', avatar: 'https://picsum.photos/200/200?random=8', mutualFriends: 8 },
        { id: 3, name: 'James Lee', avatar: 'https://picsum.photos/200/200?random=9', mutualFriends: 15 },
    ];

    // Upcoming Events
    const upcomingEvents = [
        { id: 1, title: 'Tech Meetup 2026', date: 'Jan 20, 2026', time: '6:00 PM', attendees: 45 },
        { id: 2, title: 'Birthday Party', date: 'Jan 22, 2026', time: '7:30 PM', attendees: 23 },
    ];

    return (
        <aside className="right-sidebar w-80 h-screen sticky top-0 p-6 overflow-y-auto bg-linear-to-bl from-gray-50 to-white">
            {/* Contacts Header */}
            <div className="contacts-header mb-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-800">Contacts</h3>
                    <div className="flex gap-2">
                        <button className="w-9 h-9 rounded-full hover:bg-gray-200 transition-colors duration-300 flex items-center justify-center">
                            <FontAwesomeIcon icon={faSearch} className="text-gray-600" />
                        </button>
                        <button className="w-9 h-9 rounded-full hover:bg-gray-200 transition-colors duration-300 flex items-center justify-center">
                            <FontAwesomeIcon icon={faEllipsisH} className="text-gray-600" />
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
                    <button
                        onClick={() => setActiveTab('online')}
                        className={`flex-1 py-2 px-4 rounded-lg font-semibold text-sm transition-all duration-300 ${activeTab === 'online'
                                ? 'bg-white text-blue-600 shadow-md'
                                : 'text-gray-600 hover:text-gray-800'
                            }`}
                    >
                        Online
                    </button>
                    <button
                        onClick={() => setActiveTab('all')}
                        className={`flex-1 py-2 px-4 rounded-lg font-semibold text-sm transition-all duration-300 ${activeTab === 'all'
                                ? 'bg-white text-blue-600 shadow-md'
                                : 'text-gray-600 hover:text-gray-800'
                            }`}
                    >
                        All
                    </button>
                </div>
            </div>

            {/* Online Friends List */}
            <div className="online-friends space-y-2 mb-8">
                {onlineFriends.map((friend) => (
                    <div
                        key={friend.id}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-white hover:shadow-md transition-all duration-300 group cursor-pointer"
                    >
                        <div className="relative">
                            <img
                                src={friend.avatar}
                                alt={friend.name}
                                className="w-12 h-12 rounded-full object-cover ring-2 ring-green-100"
                            />
                            <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                        </div>
                        <div className="flex-1">
                            <p className="font-semibold text-gray-800 text-sm">{friend.name}</p>
                            <p className="text-xs text-green-600">Active now</p>
                        </div>
                        <div className="hidden group-hover:flex gap-1">
                            <button className="w-8 h-8 rounded-full bg-blue-100 hover:bg-blue-200 transition-colors duration-300 flex items-center justify-center">
                                <FontAwesomeIcon icon={faVideo} className="text-blue-600 text-xs" />
                            </button>
                            <button className="w-8 h-8 rounded-full bg-green-100 hover:bg-green-200 transition-colors duration-300 flex items-center justify-center">
                                <FontAwesomeIcon icon={faPaperPlane} className="text-green-600 text-xs" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Suggested Friends */}
            <div className="suggested-section mb-8">
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">
                    People You May Know
                </h4>
                <div className="space-y-3">
                    {suggestions.map((person) => (
                        <div
                            key={person.id}
                            className="p-4 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <img
                                    src={person.avatar}
                                    alt={person.name}
                                    className="w-14 h-14 rounded-full object-cover ring-2 ring-blue-100"
                                />
                                <div className="flex-1">
                                    <p className="font-semibold text-gray-800 text-sm">{person.name}</p>
                                    <p className="text-xs text-gray-500">
                                        {person.mutualFriends} mutual friends
                                    </p>
                                </div>
                            </div>
                            <button className="w-full py-2 px-4 bg-linear-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold text-sm hover:from-blue-600 hover:to-blue-700 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg">
                                <FontAwesomeIcon icon={faUserPlus} />
                                <span>Add Friend</span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Upcoming Events */}
            <div className="events-section mb-8">
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2 flex items-center gap-2">
                    <FontAwesomeIcon icon={faClock} />
                    Upcoming Events
                </h4>
                <div className="space-y-3">
                    {upcomingEvents.map((event) => (
                        <div
                            key={event.id}
                            className="p-4 bg-linear-to-br from-purple-50 to-pink-50 rounded-2xl hover:shadow-lg transition-all duration-300 border border-purple-100 cursor-pointer group"
                        >
                            <div className="flex items-start gap-3">
                                <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-pink-500 rounded-xl flex flex-col items-center justify-center text-white shrink-0">
                                    <span className="text-xs font-bold">JAN</span>
                                    <span className="text-lg font-bold leading-none">20</span>
                                </div>
                                <div className="flex-1">
                                    <h5 className="font-bold text-gray-800 text-sm mb-1 group-hover:text-purple-600 transition-colors">
                                        {event.title}
                                    </h5>
                                    <p className="text-xs text-gray-600 mb-2">
                                        {event.date} at {event.time}
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <div className="flex -space-x-2">
                                            {[1, 2, 3].map((i) => (
                                                <img
                                                    key={i}
                                                    src={`https://picsum.photos/50/50?random=${i + 20}`}
                                                    alt="Attendee"
                                                    className="w-6 h-6 rounded-full border-2 border-white object-cover"
                                                />
                                            ))}
                                        </div>
                                        <span className="text-xs text-gray-500">+{event.attendees} going</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Birthday Reminder */}
            <div className="birthday-section">
                <div className="p-4 bg-linear-to-r from-yellow-50 to-orange-50 rounded-2xl border border-orange-200">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-linear-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                            <FontAwesomeIcon icon={faGift} className="text-white text-xl" />
                        </div>
                        <div className="flex-1">
                            <p className="font-semibold text-gray-800 text-sm">
                                <span className="text-orange-600">Emma Wilson</span>'s birthday
                            </p>
                            <p className="text-xs text-gray-600">is tomorrow! 🎉</p>
                        </div>
                    </div>
                    <button className="w-full mt-3 py-2 bg-white text-orange-600 rounded-lg font-semibold text-sm hover:bg-orange-50 transition-all duration-300 border border-orange-200">
                        Send Wishes
                    </button>
                </div>
            </div>
        </aside>
    );
}
