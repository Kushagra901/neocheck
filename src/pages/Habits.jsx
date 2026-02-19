import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import HabitTracker from '../components/HabitTracker';
import AddHabitForm from '../components/Forms/AddHabitForm';

const Habits = ({ habits, setHabits }) => {
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Habits</h1>
          <p style={{ color: 'var(--text-light)' }}>Build better habits, track your streaks</p>
        </div>
        <button 
          className="btn btn-primary btn-large"
          onClick={() => setShowAddModal(true)}
        >
          <Plus size={20} />
          New Habit
        </button>
      </div>

      <HabitTracker habits={habits} setHabits={setHabits} />

      {showAddModal && (
        <AddHabitForm 
          onClose={() => setShowAddModal(false)}
          onAdd={(habit) => {
            setHabits([...habits, habit]);
            setShowAddModal(false);
          }}
        />
      )}
    </div>
  );
};

export default Habits;