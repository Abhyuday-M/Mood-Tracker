import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { getMoodEntries, moodEmojis, deleteMoodEntry } from '../mock';
import { BarChart3, TrendingUp, Calendar, Trash2, Filter } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const History = () => {
  const [entries, setEntries] = useState([]);
  const [filteredEntries, setFilteredEntries] = useState([]);
  const [timeFilter, setTimeFilter] = useState('all');
  const [moodFilter, setMoodFilter] = useState('all');

  useEffect(() => {
    const moodEntries = getMoodEntries();
    setEntries(moodEntries);
    setFilteredEntries(moodEntries);
  }, []);

  useEffect(() => {
    let filtered = [...entries];

    // Apply time filter
    if (timeFilter !== 'all') {
      const now = new Date();
      const filterDate = new Date();
      
      switch (timeFilter) {
        case 'week':
          filterDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          filterDate.setMonth(now.getMonth() - 1);
          break;
        case '3months':
          filterDate.setMonth(now.getMonth() - 3);
          break;
        default:
          break;
      }
      
      if (timeFilter !== 'all') {
        filtered = filtered.filter(entry => new Date(entry.date) >= filterDate);
      }
    }

    // Apply mood filter
    if (moodFilter !== 'all') {
      filtered = filtered.filter(entry => entry.mood === moodFilter);
    }

    setFilteredEntries(filtered);
  }, [entries, timeFilter, moodFilter]);

  const handleDelete = (id) => {
    deleteMoodEntry(id);
    const updatedEntries = getMoodEntries();
    setEntries(updatedEntries);
  };

  // Calculate mood statistics
  const moodStats = {};
  filteredEntries.forEach(entry => {
    moodStats[entry.mood] = (moodStats[entry.mood] || 0) + 1;
  });

  const totalEntries = filteredEntries.length;
  const mostCommonMood = Object.entries(moodStats).reduce(
    (a, b) => (moodStats[a[0]] > moodStats[b[0]] ? a : b),
    ['happy', 0]
  )[0];

  // Prepare chart data (mock chart visualization with bars)
  const chartData = Object.entries(moodStats).map(([mood, count]) => ({
    mood,
    count,
    percentage: totalEntries > 0 ? (count / totalEntries) * 100 : 0,
    color: moodEmojis[mood]?.color || '#6B7280'
  }));

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4 pt-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
          Mood History
        </h1>
        <p className="text-gray-600 text-lg">Track your emotional journey over time</p>
      </div>

      {/* Filters */}
      <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-purple-600" />
            <span>Filters</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Time Period</label>
              <Select value={timeFilter} onValueChange={setTimeFilter}>
                <SelectTrigger className="bg-white/60 border-white/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="week">Last Week</SelectItem>
                  <SelectItem value="month">Last Month</SelectItem>
                  <SelectItem value="3months">Last 3 Months</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Mood Type</label>
              <Select value={moodFilter} onValueChange={setMoodFilter}>
                <SelectTrigger className="bg-white/60 border-white/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Moods</SelectItem>
                  {Object.entries(moodEmojis).map(([key, mood]) => (
                    <SelectItem key={key} value={key}>
                      {mood.emoji} {mood.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-xl">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{totalEntries}</p>
                <p className="text-sm text-gray-600">Total Entries</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-3 rounded-xl">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {moodEmojis[mostCommonMood]?.emoji || '😊'}
                </p>
                <p className="text-sm text-gray-600">Most Common Mood</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 p-3 rounded-xl">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round((moodStats[mostCommonMood] || 0) / totalEntries * 100) || 0}%
                </p>
                <p className="text-sm text-gray-600">Frequency</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Mood Chart */}
      <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            <span>Mood Distribution</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {chartData
              .sort((a, b) => b.count - a.count)
              .map(({ mood, count, percentage, color }) => (
                <div key={mood} className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 min-w-24">
                    <span className="text-2xl">{moodEmojis[mood].emoji}</span>
                    <span className="text-sm font-medium">{moodEmojis[mood].label}</span>
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-3 relative overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500 ease-out"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>
                  <div className="text-sm font-medium text-gray-600 min-w-16 text-right">
                    {count} ({Math.round(percentage)}%)
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Entries List */}
      <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-purple-600" />
            <span>Recent Entries ({filteredEntries.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredEntries.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No mood entries found for the selected filters.</p>
            </div>
          ) : (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {filteredEntries
                .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
                .map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-start space-x-4 p-4 bg-white/40 rounded-lg border border-white/20 hover:bg-white/60 transition-colors duration-200"
                  >
                    <span className="text-3xl">{moodEmojis[entry.mood].emoji}</span>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant="secondary"
                          style={{ backgroundColor: `${moodEmojis[entry.mood].color}20` }}
                        >
                          {moodEmojis[entry.mood].label}
                        </Badge>
                        <span className="text-sm text-gray-600">
                          {new Date(entry.date).toLocaleDateString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                      {entry.note && (
                        <p className="text-gray-700 text-sm leading-relaxed">{entry.note}</p>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(entry.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default History;