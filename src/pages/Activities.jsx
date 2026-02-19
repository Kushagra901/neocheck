import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import DailyActivities from '../components/DailyActivities';
import AddActivityForm from '../components/Forms/AddActivityForm';

const Activities = ({ history, setHistory }) => {
  const [showAddModal, setShowAddModal] = useState(false);

  const handleAddActivity = (activity) => {
    const newActivity = {
      id: Date.now(),
      type: 'in',
      location: activity.name,
      timestamp: new Date().toISOString(),
      category: activity.category,
      icon: activity.icon
    };
    setHistory(prev => [newActivity, ...prev]);
    setShowAddModal(false);
  };

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Activities</h1>
          <p style={{ color: 'var(--text-light)' }}>Track your daily activities and routines</p>
        </div>
        <button 
          className="btn btn-primary btn-large"
          onClick={() => setShowAddModal(true)}
        >
          <Plus size={20} />
          New Activity
        </button>
      </div>

      <DailyActivities onActivitySelect={(name) => {
        const newActivity = {
          id: Date.now(),
          type: 'in',
          location: name,
          timestamp: new Date().toISOString()
        };
        setHistory(prev => [newActivity, ...prev]);
      }} />

      {showAddModal && (
        <AddActivityForm 
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddActivity}
        />
      )}
    </div>
  );
};

export default Activities;