import React, { useState } from 'react';
import api from '../services/api';

const StudentFeedback = () => {
  const [formData, setFormData] = useState({ teacherId: '', rating: 5, comment: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Calls your Backend FeedbackController
      await api.post('/feedback/submit', formData); 
      alert("Feedback saved to MySQL!");
    } catch (err) {
      console.error("Submission failed", err);
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold mb-4 text-blue-600">Submit Teacher Feedback</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          type="text" placeholder="Teacher ID" 
          className="w-full p-2 border rounded"
          onChange={(e) => setFormData({...formData, teacherId: e.target.value})}
        />
        <select 
          className="w-full p-2 border rounded"
          onChange={(e) => setFormData({...formData, rating: e.target.value})}
        >
          {[1,2,3,4,5].map(num => <option key={num} value={num}>{num} Stars</option>)}
        </select>
        <textarea 
          placeholder="Your comments..." 
          className="w-full p-2 border rounded h-32"
          onChange={(e) => setFormData({...formData, comment: e.target.value})}
        />
        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
          Submit to Backend
        </button>
      </form>
    </div>
  );
};

export default StudentFeedback;