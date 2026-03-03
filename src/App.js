import React, { useState } from 'react';
import './App.css';

function App() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [gender, setGender] = useState('male'); // Default 'male'
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState('');
  const [quote, setQuote] = useState('');

  const calcBmi = (event) => {
    event.preventDefault();

    if (weight > 0 && height > 0) {
      let bmiValue = (weight / (height / 100) ** 2).toFixed(1);
      setBmi(bmiValue);

      // Logic for Message and Quotes
      if (bmiValue < 18.5) {
        setMessage('Underweight');
        setQuote("Don't be a feather, eat a little better! 🍲");
      } else if (bmiValue >= 18.5 && bmiValue < 25) {
        setMessage('Healthy');
        setQuote("You're a Masterpiece in Maintenance! Keep it up! ✨");
      } else if (bmiValue >= 25 && bmiValue < 30) {
        setMessage('Overweight');
        setQuote("Time to swap the Fries for some Fruit Vibes! 🍎");
      } else {
        setMessage('Obese');
        setQuote("Invest in your health now, or pay for your illness later. Skip the Junk! 🥗");
      }
    } else {
      alert('Please enter valid values!');
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h2 className="center">BMI Fitness Tracker</h2>
        
        {/* Gender Selection */}
        <div className="gender-selection">
          <button 
            className={gender === 'male' ? 'active' : ''} 
            onClick={() => setGender('male')}>Male</button>
          <button 
            className={gender === 'female' ? 'active' : ''} 
            onClick={() => setGender('female')}>Female</button>
        </div>

        <form onSubmit={calcBmi}>
          <div className="input-group">
            <label>Weight (kg)</label>
            <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="0" />
          </div>
          <div className="input-group">
            <label>Height (cm)</label>
            <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="0" />
          </div>
          <button className="btn-calc" type="submit">Check My Fitness</button>
        </form>

        {bmi && (
          <div className="result-area center">
            {/* Dynamic Persona Display based on Gender */}
            <div className="persona-icon">
              {gender === 'male' ? '🧔' : '👩'}
            </div>
            <h3>Your BMI: {bmi}</h3>
            <h4 className={`status ${message.toLowerCase()}`}>{message}</h4>
            <p className="punch-quote">"{quote}"</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;