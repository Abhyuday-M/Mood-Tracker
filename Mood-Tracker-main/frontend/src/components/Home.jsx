import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { useToast } from '../hooks/use-toast';
import { Toaster } from './ui/toaster';
import { moodEmojis, saveMoodEntry, getMoodEntries } from '../mock';
import { Calendar, Clock, Save, Sparkles } from 'lucide-react';

const Home = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const todayEntries = getMoodEntries().filter(
    entry => entry.date === new Date().toISOString().split('T')[0]
  );

  const handleMoodSelect = (moodKey) => {
    setSelectedMood(moodKey);
  };

  const handleSave = async () => {
    if (!selectedMood) {
      toast({
        title: "Please select a mood",
        description: "Choose how you're feeling today!",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const entry = {
        date: new Date().toISOString().split('T')[0],
        mood: selectedMood,
        note: note.trim()
      };

      saveMoodEntry(entry);
      
      toast({
        title: "Mood saved! ✨",
        description: `Your ${moodEmojis[selectedMood].label.toLowerCase()} mood has been recorded.`,
      });

      setSelectedMood(null);
      setNote('');
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8">
      <Toaster />
      
      {/* Header */}
      <div className="text-center space-y-4 pt-8">
        <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
          <Calendar className="w-4 h-4 text-purple-600" />
          <span className="text-sm font-medium text-gray-700">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </span>
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
          How are you feeling today?
        </h1>
        <p className="text-gray-600 text-lg">Track your mood and add some notes about your day</p>
      </div>

      {/* Today's Previous Entries */}
      {todayEntries.length > 0 && (
        <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-purple-600" />
              <span>Today's Entries</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todayEntries.map((entry) => (
                <div key={entry.id} className="flex items-center space-x-3 p-3 bg-white/40 rounded-lg border border-white/20">
                  <span className="text-2xl">{moodEmojis[entry.mood].emoji}</span>
                  <div className="flex-1">
                    <Badge variant="secondary" className="mb-1">
                      {moodEmojis[entry.mood].label}
                    </Badge>
                    {entry.note && <p className="text-sm text-gray-600">{entry.note}</p>}
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(entry.timestamp).toLocaleTimeString('en-US', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Mood Selection */}
      <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <span>Select Your Mood</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {Object.entries(moodEmojis).map(([key, mood]) => (
              <button
                key={key}
                onClick={() => handleMoodSelect(key)}
                className={`p-6 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                  selectedMood === key
                    ? 'border-purple-500 bg-purple-50 scale-105 shadow-lg'
                    : 'border-white/30 bg-white/40 hover:border-purple-300'
                }`}
                style={{
                  borderColor: selectedMood === key ? mood.color : undefined,
                  backgroundColor: selectedMood === key ? `${mood.color}15` : undefined
                }}
              >
                <div className="text-center space-y-2">
                  <div className="text-4xl mb-2 transform transition-transform duration-200 hover:scale-110">
                    {mood.emoji}
                  </div>
                  <div className="text-sm font-medium text-gray-700">
                    {mood.label}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Note Input */}
      <Card className="bg-white/60 backdrop-blur-sm border-white/30 shadow-lg">
        <CardHeader>
          <CardTitle>Add a Note (Optional)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="What's on your mind? How was your day?"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="min-h-24 bg-white/60 border-white/30 focus:border-purple-400 focus:ring-purple-200 transition-colors duration-200"
            maxLength={500}
          />
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-500">{note.length}/500 characters</span>
            <Button
              onClick={handleSave}
              disabled={isLoading || !selectedMood}
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              <Save className="w-4 h-4 mr-2" />
              {isLoading ? 'Saving...' : 'Save Mood'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Home;