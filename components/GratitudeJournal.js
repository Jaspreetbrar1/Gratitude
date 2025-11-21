import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Download, ChevronLeft, ChevronRight, Leaf, Star, Coffee, Calendar, Droplets, Activity, Book, Bed, TrendingUp } from 'lucide-react';

export default function GratitudeJournal() {
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);
  const [entries, setEntries] = useState({});
  const [theme, setTheme] = useState('terracotta');
  const [showCalendar, setShowCalendar] = useState(false);
  const [view, setView] = useState('daily');
  const [customHabits, setCustomHabits] = useState([]);
  const [newHabitName, setNewHabitName] = useState('');
  const [showAddHabit, setShowAddHabit] = useState(false);
  const [pageSize, setPageSize] = useState('letter');
  const [showStickers, setShowStickers] = useState(false);
  const [showMoodCustomizer, setShowMoodCustomizer] = useState(false);
  const [customMoods, setCustomMoods] = useState([
    { emoji: '😊', label: 'Happy', value: 5, color: 'bg-green-400' },
    { emoji: '😌', label: 'Calm', value: 4, color: 'bg-blue-400' },
    { emoji: '😐', label: 'Okay', value: 3, color: 'bg-yellow-400' },
    { emoji: '😔', label: 'Sad', value: 2, color: 'bg-orange-400' },
    { emoji: '😤', label: 'Stressed', value: 1, color: 'bg-red-400' }
  ]);

  useEffect(() => {
    // Load from localStorage only on client side
    if (typeof window !== 'undefined') {
      try {
        const saved = typeof window !== "undefined" && localStorage.getItem('gratitude-entries-v2');
        if (saved) setEntries(JSON.parse(saved));
      } catch (e) {}
      try {
        const saved = typeof window !== "undefined" && localStorage.getItem('custom-habits');
        if (saved) setCustomHabits(JSON.parse(saved));
      } catch (e) {}
      try {
        const saved = typeof window !== "undefined" && localStorage.getItem('custom-moods');
        if (saved) setCustomMoods(JSON.parse(saved));
      } catch (e) {}
      try {
        const saved = typeof window !== "undefined" && localStorage.getItem('selected-theme');
        if (saved) setTheme(saved);
      } catch (e) {}
    }
  }, []);

  const saveEntry = (date, field, value) => {
    const newEntries = {
      ...entries,
      [date]: { ...entries[date], [field]: value }
    };
    setEntries(newEntries);
    if (typeof window !== 'undefined') {
      try {
        typeof window !== "undefined" && localStorage.setItem('gratitude-entries-v2', JSON.stringify(newEntries));
      } catch (error) {
        console.error('Failed to save entry');
      }
    }
  };

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    try {
      typeof window !== "undefined" && localStorage.setItem('selected-theme', newTheme);
    } catch (error) {
      console.error('Failed to save theme');
    }
  };

  const clearAllEntries = () => {
    if (window.confirm('Are you sure you want to clear all entries?')) {
      setEntries({});
      try {
        typeof window !== "undefined" && localStorage.removeItem('gratitude-entries-v2');
        alert('All entries cleared!');
      } catch (error) {
        console.error('Failed to clear entries');
      }
    }
  };

  const addCustomHabit = () => {
    if (!newHabitName.trim()) return;
    const newHabit = {
      id: Date.now().toString(),
      label: newHabitName.trim(),
      key: `custom_${Date.now()}`
    };
    const updatedHabits = [...customHabits, newHabit];
    setCustomHabits(updatedHabits);
    setNewHabitName('');
    setShowAddHabit(false);
    try {
      typeof window !== "undefined" && localStorage.setItem('custom-habits', JSON.stringify(updatedHabits));
    } catch (error) {
      console.error('Failed to save custom habit');
    }
  };

  const deleteCustomHabit = (habitId) => {
    if (!window.confirm('Delete this habit?')) return;
    const updatedHabits = customHabits.filter(h => h.id !== habitId);
    setCustomHabits(updatedHabits);
    try {
      typeof window !== "undefined" && localStorage.setItem('custom-habits', JSON.stringify(updatedHabits));
    } catch (error) {
      console.error('Failed to delete habit');
    }
  };

  const updateMood = (index, field, value) => {
    const updated = [...customMoods];
    updated[index] = { ...updated[index], [field]: value };
    setCustomMoods(updated);
    try {
      typeof window !== "undefined" && localStorage.setItem('custom-moods', JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to save mood');
    }
  };

  const resetMoodsToDefault = () => {
    const defaultMoods = [
      { emoji: '😊', label: 'Happy', value: 5, color: 'bg-green-400' },
      { emoji: '😌', label: 'Calm', value: 4, color: 'bg-blue-400' },
      { emoji: '😐', label: 'Okay', value: 3, color: 'bg-yellow-400' },
      { emoji: '😔', label: 'Sad', value: 2, color: 'bg-orange-400' },
      { emoji: '😤', label: 'Stressed', value: 1, color: 'bg-red-400' }
    ];
    setCustomMoods(defaultMoods);
    try {
      typeof window !== "undefined" && localStorage.setItem('custom-moods', JSON.stringify(defaultMoods));
    } catch (error) {
      console.error('Failed to reset moods');
    }
  };

  const goToPreviousDay = () => {
    const date = new Date(currentDate);
    date.setDate(date.getDate() - 1);
    setCurrentDate(date.toISOString().split('T')[0]);
  };

  const goToNextDay = () => {
    const date = new Date(currentDate);
    date.setDate(date.getDate() + 1);
    setCurrentDate(date.toISOString().split('T')[0]);
  };

  const goToToday = () => {
    setCurrentDate(new Date().toISOString().split('T')[0]);
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const getEntryCount = () => Object.keys(entries).length;

  const hasEntryForDate = (date) => {
    return entries[date] && Object.keys(entries[date]).some(key => 
      key !== 'date' && entries[date][key] && entries[date][key].toString().trim() !== ''
    );
  };

  const getWeekDates = () => {
    const curr = new Date(currentDate);
    const first = curr.getDate() - curr.getDay();
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(curr);
      date.setDate(first + i);
      return date.toISOString().split('T')[0];
    });
  };

  const getMonthDates = () => {
    const date = new Date(currentDate);
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return Array.from({ length: daysInMonth }, (_, i) => {
      const d = new Date(year, month, i + 1);
      return d.toISOString().split('T')[0];
    });
  };

  const themes = {
    terracotta: {
      bg: 'from-[#F5F1ED] via-[#EDE7E1] to-[#E8DFD6]',
      accent: 'from-[#A67C52] to-[#8B6F47]',
      card: 'bg-[#FAF8F6]',
      text: 'text-[#8B6F47]',
      border: 'border-[#D4C4B0]',
      buttonHover: 'hover:bg-[#F0EBE5]',
      shadow: 'shadow-[#D4C4B0]/30',
      primaryColor: '#C4A57B',
      textColor: '#5A4A3A',
      accentColor: '#8B6F47',
      borderColor: currentTheme.borderColor,
      lightBg: '#F5E6D3',
      cardBg: '#FFFFFF',
      buttonBg: '#E8DFD6'
    },
    sage: {
      bg: 'from-[#F0F2ED] via-[#E8EBE3] to-[#E0E5D9]',
      accent: 'from-[#8B9B7A] to-[#6B7D5A]',
      card: 'bg-[#F8FAF6]',
      text: 'text-[#6B7D5A]',
      border: 'border-[#C8D1BB]',
      buttonHover: 'hover:bg-[#EDF0E8]',
      shadow: 'shadow-[#C8D1BB]/30',
      primaryColor: '#A8B89A',
      textColor: '#4A5A3A',
      accentColor: '#6B7D5A',
      borderColor: '#C8D1BB',
      lightBg: '#E8F0E3',
      cardBg: '#FFFFFF',
      buttonBg: '#E0E5D9'
    },
    clay: {
      bg: 'from-[#F3EEE9] via-[#EBE3DB] to-[#E5DCD1]',
      accent: 'from-[#B89B7E] to-[#9A7D60]',
      card: 'bg-[#FAF7F4]',
      text: 'text-[#9A7D60]',
      border: 'border-[#D9CEBF]',
      buttonHover: 'hover:bg-[#F0E9E0]',
      shadow: 'shadow-[#D9CEBF]/30',
      primaryColor: '#B89B7E',
      textColor: '#5A4A3A',
      accentColor: '#9A7D60',
      borderColor: '#D9CEBF',
      lightBg: '#EBE3DB',
      cardBg: '#FFFFFF',
      buttonBg: '#E5DCD1'
    },
    moss: {
      bg: 'from-[#EFF1E8] via-[#E7EBE0] to-[#DFE5D5]',
      accent: 'from-[#92A47C] to-[#748C5C]',
      card: 'bg-[#F7F9F3]',
      text: 'text-[#748C5C]',
      border: 'border-[#CBD4BA]',
      buttonHover: 'hover:bg-[#ECF0E5]',
      shadow: 'shadow-[#CBD4BA]/30',
      primaryColor: '#92A47C',
      textColor: '#4A5A3A',
      accentColor: '#748C5C',
      borderColor: '#CBD4BA',
      lightBg: '#E7EBE0',
      cardBg: '#FFFFFF',
      buttonBg: '#DFE5D5'
    }
  };

  const moods = customMoods;

  const moodColorOptions = [
    { name: 'Green', class: 'bg-green-400' },
    { name: 'Blue', class: 'bg-blue-400' },
    { name: 'Purple', class: 'bg-purple-400' },
    { name: 'Pink', class: 'bg-pink-400' },
    { name: 'Yellow', class: 'bg-yellow-400' },
    { name: 'Orange', class: 'bg-orange-400' },
    { name: 'Red', class: 'bg-red-400' },
    { name: 'Teal', class: 'bg-teal-400' },
    { name: 'Indigo', class: 'bg-indigo-400' }
  ];

  const popularEmojis = [
    '😊', '😃', '😄', '😁', '🙂', '😌', '😉', '😍', '🥰', '😘',
    '😐', '😑', '😶', '🙄', '😏', '😔', '😞', '😟', '😢', '😭',
    '😤', '😠', '😡', '🤯', '😰', '😱', '🥱', '😴', '🤗', '🤔',
    '💚', '💙', '💜', '🧡', '💛', '❤️', '🌟', '⭐', '✨', '💫'
  ];

  const habits = [
    { icon: <Droplets className="w-5 h-5" />, label: 'Water (8 glasses)', key: 'water', isDefault: true },
    { icon: <Activity className="w-5 h-5" />, label: 'Exercise', key: 'exercise', isDefault: true },
    { icon: <Book className="w-5 h-5" />, label: 'Meditation', key: 'meditation', isDefault: true },
    { icon: <Bed className="w-5 h-5" />, label: 'Good Sleep (7-8hrs)', key: 'sleep', isDefault: true }
  ];

  const allHabits = [...habits, ...customHabits.map(h => ({ ...h, icon: <Star className="w-5 h-5" />, isDefault: false }))];

  const pageSizes = {
    letter: { width: '8.5in', height: '11in', name: 'Letter (8.5" x 11")' },
    classic: { width: '7in', height: '9.25in', name: 'Classic (7" x 9.25")' },
    mini: { width: '4.625in', height: '7in', name: 'Mini (4.625" x 7")' }
  };

  const stickerCategories = [
    { name: 'Emotions', stickers: ['😊', '❤️', '🌟', '✨', '💫', '🎉', '🌈', '☀️'] },
    { name: 'Nature', stickers: ['🌸', '🌺', '🌻', '🌿', '🍃', '🌱', '🦋', '🐝'] },
    { name: 'Wellness', stickers: ['🧘', '💪', '🏃', '🥗', '💧', '😴', '📚', '☕'] },
    { name: 'Goals', stickers: ['🎯', '✅', '📝', '💯', '🏆', '📈', '⭐', '💎'] }
  ];

  const addStickerToEntry = (sticker) => {
    const currentContent = entries[currentDate]?.stickers || [];
    saveEntry(currentDate, 'stickers', [...currentContent, { emoji: sticker, id: Date.now() }]);
  };

  const removeStickerFromEntry = (stickerId) => {
    const currentStickers = entries[currentDate]?.stickers || [];
    const updated = currentStickers.filter(s => s.id !== stickerId);
    saveEntry(currentDate, 'stickers', updated);
  };

  const quotes = [
    "Gratitude turns what we have into enough.",
    "Every day may not be good, but there is something good in every day.",
    "Gratitude is the healthiest of all human emotions.",
    "When you focus on the good, the good gets better.",
    "Gratitude unlocks the fullness of life.",
    "The more grateful I am, the more beauty I see.",
    "Gratitude is not only the greatest virtue, but the parent of all others."
  ];

  const getDailyQuote = () => {
    const date = new Date(currentDate);
    const dayOfYear = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / 86400000);
    return quotes[dayOfYear % quotes.length];
  };

  const prompts = [
    {
      title: "Morning Blessings",
      icon: <Coffee className="w-6 h-6" />,
      questions: [
        "Three blessings I woke up with today:",
        "What quality in myself am I grateful for?",
        "A person who enriches my life:"
      ]
    },
    {
      title: "Present Moment Gifts",
      icon: <Leaf className="w-6 h-6" />,
      questions: [
        "Something in nature that brought me peace:",
        "A lesson or growth opportunity I'm thankful for:",
        "An act of kindness I witnessed or received:"
      ]
    },
    {
      title: "Evening Reflection",
      icon: <Star className="w-6 h-6" />,
      questions: [
        "A moment of joy or laughter from today:",
        "Something my body allowed me to do today:",
        "One thing that went better than expected:"
      ]
    }
  ];

  const currentTheme = themes[theme];

  const handlePrint = () => {
    window.print();
  };

  const renderYearView = () => {
    const year = new Date(currentDate).getFullYear();
    const months = Array.from({ length: 12 }, (_, i) => {
      const date = new Date(year, i, 1);
      const daysInMonth = new Date(year, i + 1, 0).getDate();
      return {
        name: date.toLocaleDateString('en-US', { month: 'short' }),
        days: Array.from({ length: daysInMonth }, (_, d) => {
          const dayDate = new Date(year, i, d + 1).toISOString().split('T')[0];
          return {
            date: dayDate,
            mood: entries[dayDate]?.mood || null
          };
        })
      };
    });

    const getMoodColor = (mood) => {
      if (!mood) return 'bg-gray-200';
      const moodObj = customMoods.find(m => m.value === mood);
      return moodObj ? moodObj.color : 'bg-gray-400';
    };

    return (
      <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
        {months.map((month, idx) => (
          <div key={idx} className="bg-white/50 rounded-lg p-3">
            <h4 className="text-sm font-semibold mb-2 text-center">{month.name}</h4>
            <div className="grid grid-cols-7 gap-1">
              {month.days.map((day, dayIdx) => (
                <div
                  key={dayIdx}
                  className={`w-4 h-4 rounded-sm ${getMoodColor(day.mood)} cursor-pointer`}
                  title={day.date}
                  onClick={() => {
                    setCurrentDate(day.date);
                    setView('daily');
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${currentTheme.bg} p-4 md:p-8`}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 print:mb-4">
          <h1 className="text-6xl md:text-7xl font-serif tracking-[0.2em] uppercase mb-6" style={{ fontFamily: 'Cormorant Garamond, serif', color: currentTheme.textColor }}>
            Gratitude Journal
          </h1>
          <p className="text-base opacity-60 font-light tracking-[0.3em] uppercase mb-6" style={{ fontFamily: 'Montserrat, sans-serif', color: currentTheme.accentColor }}>
            Digital Daily Journal for Day and Night
          </p>
          <div className="flex items-center justify-center gap-2 text-xs opacity-50" style={{ color: currentTheme.accentColor }}>
            <span className="tracking-wider">✨ AUTO-SAVES</span>
            <span>•</span>
            <span className="tracking-wider">📊 MOOD TRACKING</span>
            <span>•</span>
            <span className="tracking-wider">🎨 150+ STICKERS</span>
            <span>•</span>
            <span className="tracking-wider">📏 3 SIZES</span>
          </div>
        </div>

        {/* Theme & View Selector */}
        <div className="flex flex-col gap-6 mb-8 print:hidden">
          <div className="text-center">
            <p className="text-xs font-semibold mb-3 tracking-widest uppercase opacity-60" style={{ color: currentTheme.accentColor }}>Color Theme</p>
            <div className="flex justify-center gap-3">
              {Object.keys(themes).map(t => (
                <button
                  key={t}
                  onClick={() => handleThemeChange(t)}
                  className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all border-2"
                  style={{ 
                    color: currentTheme.accentColor,
                    backgroundColor: theme === t ? '#F0EBE5' : 'white',
                    borderColor: theme === t ? '#D4C4B0' : 'transparent'
                  }}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="text-center">
            <p className="text-xs font-semibold mb-3 tracking-widest uppercase opacity-60" style={{ color: currentTheme.accentColor }}>View</p>
            <div className="flex justify-center gap-3">
              {['daily', 'weekly', 'monthly', 'yearview'].map(v => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all border-2"
                  style={{ 
                    color: currentTheme.accentColor,
                    backgroundColor: view === v ? '#F0EBE5' : 'white',
                    borderColor: view === v ? '#D4C4B0' : 'transparent'
                  }}
                >
                  {v === 'yearview' ? 'Year in Pixels' : v.charAt(0).toUpperCase() + v.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="text-center">
            <p className="text-xs font-semibold mb-3 tracking-widest uppercase opacity-60" style={{ color: currentTheme.accentColor }}>Print Size</p>
            <div className="flex justify-center gap-3">
              {Object.entries(pageSizes).map(([size, config]) => (
                <button
                  key={size}
                  onClick={() => setPageSize(size)}
                  className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all border-2"
                  style={{ 
                    color: currentTheme.accentColor,
                    backgroundColor: pageSize === size ? '#F0EBE5' : 'white',
                    borderColor: pageSize === size ? '#D4C4B0' : 'transparent'
                  }}
                >
                  {config.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Banner */}
        <div className="backdrop-blur-xl rounded-2xl shadow-lg p-6 mb-8 print:hidden border" style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.borderColor, boxShadow: '0 4px 20px rgba(212, 196, 176, 0.3)' }}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center shadow-md" style={{ backgroundColor: currentTheme.buttonBg }}>
                <span className="text-lg font-bold" style={{ color: currentTheme.accentColor }}>{getEntryCount()}</span>
              </div>
              <div>
                <p className="text-sm font-semibold tracking-wider uppercase" style={{ fontFamily: 'Montserrat, sans-serif', color: currentTheme.accentColor }}>Days Completed</p>
                <p className="text-xs opacity-60" style={{ color: currentTheme.accentColor }}>Your gratitude journey continues</p>
              </div>
            </div>
            <div className="h-8 w-px opacity-20 hidden md:block" style={{ backgroundColor: '#8B6F47' }}></div>
            <div className="text-center">
              <p className="text-xs opacity-60 mb-1" style={{ color: currentTheme.accentColor }}>💾 All data persists across sessions</p>
              <p className="text-xs opacity-60" style={{ color: currentTheme.accentColor }}>🌟 Your entries are private and secure</p>
            </div>
          </div>
        </div>

        {view === 'yearview' ? (
          <div className="backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 mb-6 border" style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.borderColor }}>
            <h2 className="text-3xl font-serif mb-2 text-center tracking-tight" style={{ color: currentTheme.textColor }}>
              Year in Pixels
            </h2>
            <p className="text-center text-sm mb-8" style={{ color: currentTheme.accentColor }}>{new Date(currentDate).getFullYear()}</p>
            <div className="mb-6 flex justify-center gap-4 flex-wrap text-sm">
              {customMoods.map((mood, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className={`w-4 h-4 ${mood.color} rounded shadow-sm`}></div>
                  <span className="font-medium" style={{ color: currentTheme.textColor }}>{mood.label}</span>
                </div>
              ))}
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-200 rounded shadow-sm"></div>
                <span className="font-medium" style={{ color: currentTheme.textColor }}>No Entry</span>
              </div>
            </div>
            {renderYearView()}
          </div>
        ) : view === 'weekly' || view === 'monthly' ? (
          <div className="backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 mb-6 border" style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.borderColor }}>
            <h2 className="text-3xl font-serif mb-8 text-center tracking-tight" style={{ color: currentTheme.textColor }}>
              {view === 'weekly' ? 'Weekly' : 'Monthly'} Overview
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(view === 'weekly' ? getWeekDates() : getMonthDates()).map(date => {
                const dayEntry = entries[date];
                const hasEntry = hasEntryForDate(date);
                return (
                  <div
                    key={date}
                    onClick={() => {
                      setCurrentDate(date);
                      setView('daily');
                    }}
                    className="p-4 rounded-xl border-2 cursor-pointer hover:shadow-lg transition-all"
                    style={{
                      borderColor: currentTheme.borderColor,
                      backgroundColor: hasEntry ? 'white' : '#F5F1ED'
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold" style={{ color: currentTheme.textColor }}>
                        {new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                      </span>
                      {dayEntry?.mood && <span className="text-2xl">{moods.find(m => m.value === dayEntry.mood)?.emoji}</span>}
                    </div>
                    {hasEntry ? (
                      <p className="text-sm" style={{ color: '#7FB069' }}>✓ Entry completed</p>
                    ) : (
                      <p className="text-sm" style={{ color: '#A0A0A0' }}>No entry yet</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <>
            {/* Calendar & Navigation */}
            <div className="backdrop-blur-xl rounded-3xl shadow-2xl p-6 mb-6 print:hidden border" style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.borderColor }}>
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={goToPreviousDay}
                  className="p-2 rounded-full transition-all"
                  style={{ backgroundColor: '#F0EBE5' }}
                >
                  <ChevronLeft className="w-6 h-6" style={{ color: currentTheme.accentColor }} />
                </button>

                <div className="flex flex-col items-center gap-2">
                  <button
                    onClick={() => setShowCalendar(!showCalendar)}
                    className="flex items-center gap-2 px-4 py-2 rounded-full font-medium shadow-md hover:shadow-lg transition-all"
                    style={{ backgroundColor: currentTheme.buttonBg, color: currentTheme.accentColor }}
                  >
                    <Calendar className="w-5 h-5" />
                    Select Date
                  </button>
                  <h2 className="text-xl font-serif" style={{ color: currentTheme.accentColor }}>
                    {formatDate(currentDate)}
                  </h2>
                  {hasEntryForDate(currentDate) && (
                    <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
                      ✓ Entry Saved
                    </span>
                  )}
                </div>

                <button
                  onClick={goToNextDay}
                  className="p-2 rounded-full transition-all"
                  style={{ backgroundColor: '#F0EBE5' }}
                >
                  <ChevronRight className="w-6 h-6" style={{ color: currentTheme.accentColor }} />
                </button>
              </div>

              {showCalendar && (
                <div className="mt-4 p-4 bg-white rounded-xl border-2" style={{ borderColor: currentTheme.borderColor }}>
                  <input
                    type="date"
                    value={currentDate}
                    onChange={(e) => {
                      setCurrentDate(e.target.value);
                      setShowCalendar(false);
                    }}
                    className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none bg-white text-lg"
                    style={{ borderColor: currentTheme.borderColor, color: currentTheme.textColor }}
                  />
                  <div className="flex gap-2 justify-center mt-4">
                    <button
                      onClick={() => {
                        goToToday();
                        setShowCalendar(false);
                      }}
                      className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                      style={{ backgroundColor: currentTheme.buttonBg, color: currentTheme.textColor }}
                    >
                      Go to Today
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Daily Journal */}
            <div className="backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 mb-6 border" style={{ maxWidth: pageSizes[pageSize].width, backgroundColor: currentTheme.cardBg, borderColor: currentTheme.borderColor }}>
              {/* Stickers Section */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl shadow-lg" style={{ backgroundColor: currentTheme.primaryColor }}>
                      <Sparkles className="w-6 h-6" style={{ color: currentTheme.textColor }} />
                    </div>
                    <h3 className="text-2xl font-serif tracking-tight font-bold" style={{ color: currentTheme.textColor }}>Decorate Your Day</h3>
                  </div>
                  <button
                    onClick={() => setShowStickers(!showStickers)}
                    className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-xl hover:scale-105"
                    style={{ backgroundColor: currentTheme.primaryColor, color: currentTheme.textColor }}
                  >
                    {showStickers ? 'Hide Stickers' : '+ Add Stickers'}
                  </button>
                </div>

                {showStickers && (
                  <div className="mb-4 p-6 rounded-2xl border shadow-inner" style={{ backgroundColor: '#F5F1ED', borderColor: currentTheme.borderColor }}>
                    {stickerCategories.map((category, idx) => (
                      <div key={idx} className="mb-4 last:mb-0">
                        <h4 className="text-sm font-bold mb-3 tracking-wide uppercase" style={{ color: currentTheme.textColor }}>{category.name}</h4>
                        <div className="flex flex-wrap gap-3">
                          {category.stickers.map((sticker, sIdx) => (
                            <button
                              key={sIdx}
                              onClick={() => addStickerToEntry(sticker)}
                              className="text-3xl hover:scale-125 transition-transform hover:rotate-12"
                            >
                              {sticker}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {entries[currentDate]?.stickers && entries[currentDate].stickers.length > 0 && (
                  <div className="flex flex-wrap gap-3 p-5 rounded-2xl border shadow-sm" style={{ backgroundColor: '#F0EBE5', borderColor: currentTheme.borderColor }}>
                    {entries[currentDate].stickers.map((sticker) => (
                      <div
                        key={sticker.id}
                        className="relative group"
                      >
                        <span className="text-4xl drop-shadow-sm">{sticker.emoji}</span>
                        <button
                          onClick={() => removeStickerFromEntry(sticker.id)}
                          className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 shadow-lg"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Daily Quote */}
              <div className="mb-10 p-8 rounded-2xl border shadow-inner" style={{ backgroundColor: '#F0EBE5', borderColor: currentTheme.borderColor }}>
                <p className="text-center text-xl font-light italic leading-relaxed" style={{ color: currentTheme.textColor }}>
                  "{getDailyQuote()}"
                </p>
              </div>

              {/* Mood Tracker */}
              <div className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl shadow-lg" style={{ backgroundColor: currentTheme.primaryColor }}>
                      <Heart className="w-6 h-6" style={{ color: currentTheme.textColor }} fill={currentTheme.textColor} />
                    </div>
                    <h3 className="text-2xl font-serif tracking-tight font-bold" style={{ color: currentTheme.textColor }}>How are you feeling today?</h3>
                  </div>
                  <button
                    onClick={() => setShowMoodCustomizer(!showMoodCustomizer)}
                    className="px-4 py-2 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg"
                    style={{ backgroundColor: currentTheme.primaryColor, color: currentTheme.textColor }}
                  >
                    {showMoodCustomizer ? 'Done' : 'Customize Moods'}
                  </button>
                </div>

                {showMoodCustomizer && (
                  <div className="mb-6 p-6 rounded-2xl border shadow-lg" style={{ backgroundColor: '#F5F1ED', borderColor: currentTheme.borderColor }}>
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-lg font-bold" style={{ color: currentTheme.textColor }}>Customize Your Moods</h4>
                      <button
                        onClick={resetMoodsToDefault}
                        className="px-3 py-1 text-xs bg-white rounded-lg hover:bg-gray-100 transition-all"
                        style={{ color: currentTheme.accentColor }}
                      >
                        Reset to Default
                      </button>
                    </div>
                    {customMoods.map((mood, idx) => (
                      <div key={idx} className="mb-4 p-4 bg-white rounded-xl">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                          <div>
                            <label className="block text-xs font-semibold mb-1" style={{ color: currentTheme.accentColor }}>Emoji</label>
                            <input
                              type="text"
                              value={mood.emoji}
                              onChange={(e) => updateMood(idx, 'emoji', e.target.value)}
                              className="w-full px-3 py-2 rounded-lg border-2 text-2xl text-center"
                              style={{ borderColor: currentTheme.borderColor }}
                              maxLength={2}
                            />
                            <div className="flex flex-wrap gap-1 mt-2">
                              {popularEmojis.slice(idx * 8, idx * 8 + 8).map((emoji, eidx) => (
                                <button
                                  key={eidx}
                                  onClick={() => updateMood(idx, 'emoji', emoji)}
                                  className="text-xl hover:scale-125 transition-transform"
                                >
                                  {emoji}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold mb-1" style={{ color: currentTheme.accentColor }}>Label</label>
                            <input
                              type="text"
                              value={mood.label}
                              onChange={(e) => updateMood(idx, 'label', e.target.value)}
                              className="w-full px-3 py-2 rounded-lg border-2"
                              style={{ borderColor: currentTheme.borderColor, color: currentTheme.accentColor }}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold mb-1" style={{ color: currentTheme.accentColor }}>Color</label>
                            <div className="grid grid-cols-3 gap-2">
                              {moodColorOptions.map((colorOpt, cidx) => (
                                <button
                                  key={cidx}
                                  onClick={() => updateMood(idx, 'color', colorOpt.class)}
                                  className={`w-full h-8 rounded-lg ${colorOpt.class} ${mood.color === colorOpt.class ? 'ring-4 ring-offset-2 ring-gray-400' : ''}`}
                                  title={colorOpt.name}
                                />
                              ))}
                            </div>
                          </div>
                          <div className="flex items-end">
                            <div className={`w-full h-10 rounded-lg ${mood.color} flex items-center justify-center text-2xl`}>
                              {mood.emoji}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex justify-around gap-3">
                  {moods.map((mood) => (
                    <button
                      key={mood.value}
                      onClick={() => saveEntry(currentDate, 'mood', mood.value)}
                      className="flex flex-col items-center gap-3 p-5 rounded-2xl transition-all border-2 hover:scale-105"
                      style={{
                        backgroundColor: entries[currentDate]?.mood === mood.value ? '#F5E6D3' : '#FFFFFF',
                        borderColor: entries[currentDate]?.mood === mood.value ? '#C4A57B' : '#E8DFD6',
                        boxShadow: entries[currentDate]?.mood === mood.value ? '0 8px 20px rgba(196, 165, 123, 0.3)' : '0 2px 8px rgba(232, 223, 214, 0.2)'
                      }}
                    >
                      <span className="text-4xl">{mood.emoji}</span>
                      <span className="text-sm font-bold" style={{ color: currentTheme.textColor }}>{mood.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Daily Affirmation */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-2xl shadow-lg" style={{ backgroundColor: currentTheme.primaryColor }}>
                    <Sparkles className="w-6 h-6" style={{ color: currentTheme.textColor }} />
                  </div>
                  <h3 className="text-2xl font-serif tracking-tight font-bold" style={{ color: currentTheme.textColor }}>Today's Affirmation</h3>
                </div>
                <textarea
                  value={entries[currentDate]?.affirmation || ''}
                  onChange={(e) => saveEntry(currentDate, 'affirmation', e.target.value)}
                  rows={2}
                  className="w-full px-5 py-4 rounded-2xl border-2 focus:outline-none resize-none text-base shadow-sm font-medium"
                  style={{ 
                    borderColor: currentTheme.primaryColor, 
                    color: currentTheme.textColor,
                    backgroundColor: currentTheme.cardBg
                  }}
                  placeholder="I am grateful, I am strong, I am worthy..."
                />
              </div>

              {/* Habit Tracker */}
              <div className="mb-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl shadow-lg" style={{ backgroundColor: currentTheme.primaryColor }}>
                      <TrendingUp className="w-6 h-6" style={{ color: currentTheme.textColor }} />
                    </div>
                    <h3 className="text-2xl font-serif tracking-tight font-bold" style={{ color: currentTheme.textColor }}>Daily Habits</h3>
                  </div>
                  <button
                    onClick={() => setShowAddHabit(!showAddHabit)}
                    className="px-4 py-2 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg"
                    style={{ backgroundColor: currentTheme.primaryColor, color: currentTheme.textColor }}
                  >
                    + Add Habit
                  </button>
                </div>

                {showAddHabit && (
                  <div className="mb-4 p-4 rounded-xl border-2" style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.borderColor }}>
                    <label className="block text-sm font-semibold mb-2" style={{ color: currentTheme.textColor }}>
                      New Habit Name
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newHabitName}
                        onChange={(e) => setNewHabitName(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addCustomHabit()}
                        placeholder="e.g., Read 30 minutes, Journal, Yoga..."
                        className="flex-1 px-4 py-2 rounded-lg border-2 focus:outline-none"
                        style={{ borderColor: currentTheme.borderColor, color: currentTheme.textColor }}
                      />
                      <button
                        onClick={addCustomHabit}
                        className="px-4 py-2 rounded-lg transition-all font-semibold"
                        style={{ backgroundColor: '#7FB069', color: 'white' }}
                      >
                        Add
                      </button>
                      <button
                        onClick={() => {
                          setShowAddHabit(false);
                          setNewHabitName('');
                        }}
                        className="px-4 py-2 rounded-lg transition-all font-semibold"
                        style={{ backgroundColor: currentTheme.buttonBg, color: currentTheme.textColor }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  {allHabits.map((habit) => (
                    <div key={habit.key} className="relative group">
                      <button
                        onClick={() => saveEntry(currentDate, `habit_${habit.key}`, !entries[currentDate]?.[`habit_${habit.key}`])}
                        className="w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all"
                        style={{
                          backgroundColor: entries[currentDate]?.[`habit_${habit.key}`] ? '#F5E6D3' : '#FFFFFF',
                          borderColor: entries[currentDate]?.[`habit_${habit.key}`] ? '#C4A57B' : '#E8DFD6'
                        }}
                      >
                        <div style={{ color: entries[currentDate]?.[`habit_${habit.key}`] ? '#7FB069' : '#A0A0A0' }}>
                          {habit.icon}
                        </div>
                        <span className="text-sm font-bold flex-1 text-left" style={{ color: currentTheme.textColor }}>{habit.label}</span>
                        {entries[currentDate]?.[`habit_${habit.key}`] && <span style={{ color: '#7FB069' }}>✓</span>}
                      </button>
                      {!habit.isDefault && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteCustomHabit(habit.id);
                          }}
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                          title="Delete habit"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Gratitude Prompts */}
              {prompts.map((prompt, idx) => (
                <div key={idx} className="mb-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-2xl shadow-lg" style={{ backgroundColor: currentTheme.primaryColor }}>
                      <div style={{ color: currentTheme.textColor }}>{prompt.icon}</div>
                    </div>
                    <h3 className="text-2xl font-serif tracking-tight font-bold" style={{ color: currentTheme.textColor }}>{prompt.title}</h3>
                  </div>

                  {prompt.questions.map((question, qIdx) => (
                    <div key={qIdx} className="mb-6">
                      <label className="block text-sm font-semibold mb-2" style={{ color: currentTheme.textColor }}>
                        {question}
                      </label>
                      <textarea
                        value={entries[currentDate]?.[`q${idx}_${qIdx}`] || ''}
                        onChange={(e) => saveEntry(currentDate, `q${idx}_${qIdx}`, e.target.value)}
                        rows={3}
                        className="w-full px-5 py-4 rounded-2xl border-2 focus:outline-none resize-none font-medium"
                        style={{ borderColor: currentTheme.primaryColor, color: currentTheme.textColor, backgroundColor: currentTheme.cardBg }}
                        placeholder="Write your reflections here..."
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4 print:hidden">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
            style={{ backgroundColor: currentTheme.buttonBg, color: currentTheme.accentColor }}
          >
            <Download className="w-5 h-5" />
            Print ({pageSizes[pageSize].name})
          </button>
          
          <button
            onClick={clearAllEntries}
            className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all border-2"
            style={{ backgroundColor: 'white', color: currentTheme.accentColor, borderColor: currentTheme.borderColor }}
          >
            Start Fresh
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 print:hidden">
          <p className="text-sm italic mb-3" style={{ color: currentTheme.textColor }}>
            "In every moment, there is something to be grateful for"
          </p>
          <p className="text-xs mb-2" style={{ color: currentTheme.accentColor }}>
            💡 Track your mood, build healthy habits, and cultivate gratitude daily
          </p>
          <p className="text-xs mb-4" style={{ color: '#A0A0A0' }}>
            📏 Available in Letter (8.5" x 11"), Classic (7" x 9.25"), and Mini (4.625" x 7") sizes
          </p>
          <div className="pt-4 border-t" style={{ borderColor: currentTheme.buttonBg }}>
            <p className="text-xs font-semibold tracking-widest" style={{ color: currentTheme.accentColor }}>
              CRAFTED WITH LOVE BY <span style={{ color: currentTheme.textColor }}>THINK FLOW DIGITAL</span>
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media print {
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          @page {
            size: ${pageSizes[pageSize].width} ${pageSizes[pageSize].height};
            margin: 0.5in;
          }
        }
      `}</style>
    </div>
  );
}