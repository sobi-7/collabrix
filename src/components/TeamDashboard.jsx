import {
    BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip,
    Legend, ResponsiveContainer, LineChart, Line
} from 'recharts';

const TeamDashboard = ({ stats }) => {
    if (!stats) {
        return <div className="text-gray-500">No data available</div>;
    }

    // Data for pie chart
    const pieData = [
        { name: 'Completed', value: stats.completed, color: '#10b981' },
        { name: 'In Progress', value: stats.inProgress, color: '#f59e0b' },
        { name: 'Pending', value: stats.pending, color: '#ef4444' },
    ];

    // Colors for pie chart
    const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

    // Progress percentage
    const progressPercent = stats.progress || 0;

    return (
        <div className="bg-white p-8 rounded-lg shadow-lg">
            {/* Header */}
            <h2 className="text-3xl font-bold mb-8 text-gray-800">Team Dashboard</h2>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {/* Total Tasks Card */}
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-lg shadow-md text-white">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-semibold">Total Tasks</h3>
                        <span className="text-3xl">📋</span>
                    </div>
                    <p className="text-4xl font-bold">{stats.total}</p>
                    <p className="text-blue-100 mt-2">All tasks in team</p>
                </div>

                {/* Completed Card */}
                <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-lg shadow-md text-white">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-semibold">Completed</h3>
                        <span className="text-3xl">✅</span>
                    </div>
                    <p className="text-4xl font-bold">{stats.completed}</p>
                    <p className="text-green-100 mt-2">Finished tasks</p>
                </div>

                {/* In Progress Card */}
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-6 rounded-lg shadow-md text-white">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-semibold">In Progress</h3>
                        <span className="text-3xl">⚙️</span>
                    </div>
                    <p className="text-4xl font-bold">{stats.inProgress}</p>
                    <p className="text-yellow-100 mt-2">Being worked on</p>
                </div>

                {/* Pending Card */}
                <div className="bg-gradient-to-br from-red-500 to-red-600 p-6 rounded-lg shadow-md text-white">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-semibold">Pending</h3>
                        <span className="text-3xl">⏳</span>
                    </div>
                    <p className="text-4xl font-bold">{stats.pending}</p>
                    <p className="text-red-100 mt-2">Not started</p>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-8 bg-gray-50 p-6 rounded-lg">
                <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-semibold text-gray-800">Overall Progress</h3>
                    <span className="text-2xl font-bold text-blue-600">{progressPercent}%</span>
                </div>
                <div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden">
                    <div
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${progressPercent}%` }}
                    ></div>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                    {stats.completed} of {stats.total} tasks completed
                </p>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Pie Chart */}
                <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Task Distribution</h3>
                    {stats.total > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, value, percent }) =>
                                        `${name}: ${value} (${(percent * 100).toFixed(0)}%)`
                                    }
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="h-64 flex items-center justify-center text-gray-500">
                            No tasks yet. Create some to see the chart!
                        </div>
                    )}
                </div>

                {/* Stats Overview */}
                <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-6">Team Stats Overview</h3>
                    <div className="space-y-4">
                        {/* Completed */}
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm font-medium text-gray-700">Completed Tasks</span>
                                <span className="text-sm font-bold text-green-600">
                                    {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
                                </span>
                            </div>
                            <div className="w-full bg-gray-300 rounded-full h-2">
                                <div
                                    className="bg-green-500 h-2 rounded-full"
                                    style={{
                                        width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%`,
                                    }}
                                ></div>
                            </div>
                        </div>

                        {/* In Progress */}
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm font-medium text-gray-700">In Progress</span>
                                <span className="text-sm font-bold text-yellow-600">
                                    {stats.total > 0 ? Math.round((stats.inProgress / stats.total) * 100) : 0}%
                                </span>
                            </div>
                            <div className="w-full bg-gray-300 rounded-full h-2">
                                <div
                                    className="bg-yellow-500 h-2 rounded-full"
                                    style={{
                                        width: `${stats.total > 0 ? (stats.inProgress / stats.total) * 100 : 0}%`,
                                    }}
                                ></div>
                            </div>
                        </div>

                        {/* Pending */}
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm font-medium text-gray-700">Pending Tasks</span>
                                <span className="text-sm font-bold text-red-600">
                                    {stats.total > 0 ? Math.round((stats.pending / stats.total) * 100) : 0}%
                                </span>
                            </div>
                            <div className="w-full bg-gray-300 rounded-full h-2">
                                <div
                                    className="bg-red-500 h-2 rounded-full"
                                    style={{
                                        width: `${stats.total > 0 ? (stats.pending / stats.total) * 100 : 0}%`,
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    {/* Summary Text */}
                    <div className="mt-6 pt-6 border-t border-gray-300">
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Your team has completed{' '}
                            <span className="font-bold text-green-600">{stats.completed}</span> out of{' '}
                            <span className="font-bold text-gray-800">{stats.total}</span> tasks.{' '}
                            {stats.inProgress > 0 && (
                                <>
                                    There are <span className="font-bold text-yellow-600">{stats.inProgress}</span>{' '}
                                    tasks in progress.
                                </>
                            )}
                            {stats.pending > 0 && (
                                <>
                                    {' '}
                                    <span className="font-bold text-red-600">{stats.pending}</span> tasks are pending.
                                </>
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeamDashboard;