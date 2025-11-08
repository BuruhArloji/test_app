
import React, { useState, useEffect } from 'react';
import { Profile, FoodLog, FoodItem } from './types';
import ProfileSetup from './components/ProfileSetup';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [foodLog, setFoodLog] = useState<FoodLog>({});
  const [currentDate, setCurrentDate] = useState<string>(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    // Load profile from localStorage
    const savedProfile = localStorage.getItem('calorie-tracker-profile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }

    // Load food log from localStorage
    const savedFoodLog = localStorage.getItem('calorie-tracker-log');
    if (savedFoodLog) {
      setFoodLog(JSON.parse(savedFoodLog));
    }

    // Set current date to today to ensure data is fresh on load
    const today = new Date().toISOString().split('T')[0];
    setCurrentDate(today);
  }, []);

  const handleSaveProfile = (newProfile: Profile) => {
    setProfile(newProfile);
    localStorage.setItem('calorie-tracker-profile', JSON.stringify(newProfile));
  };
  
  const handleAddFood = (food: Omit<FoodItem, 'id'>) => {
    const newFoodItem: FoodItem = { ...food, id: new Date().toISOString() };
    const updatedLog = { ...foodLog };
    const dayLog = updatedLog[currentDate] || [];
    updatedLog[currentDate] = [...dayLog, newFoodItem];
    
    setFoodLog(updatedLog);
    localStorage.setItem('calorie-tracker-log', JSON.stringify(updatedLog));
  };

  const handleDeleteFood = (foodId: string) => {
    const updatedLog = { ...foodLog };
    const dayLog = updatedLog[currentDate] || [];
    updatedLog[currentDate] = dayLog.filter(item => item.id !== foodId);

    setFoodLog(updatedLog);
    localStorage.setItem('calorie-tracker-log', JSON.stringify(updatedLog));
  };
  
  const handleDateChange = (date: string) => {
    setCurrentDate(date);
  };

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <ProfileSetup onSave={handleSaveProfile} />
      </div>
    );
  }

  return (
    <Dashboard
      profile={profile}
      foodLog={foodLog}
      currentDate={currentDate}
      onAddFood={handleAddFood}
      onDeleteFood={handleDeleteFood}
      onDateChange={handleDateChange}
    />
  );
};

export default App;
