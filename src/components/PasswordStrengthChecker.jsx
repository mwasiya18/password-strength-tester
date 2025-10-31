import React, { useState } from 'react';
import { evaluatePassword } from '../utils/strengthUtils';
import './PasswordStrengthChecker.css';

const PasswordStrengthChecker = () => {
  const [password, setPassword] = useState('');
  const [strengthInfo, setStrengthInfo] = useState(null);

  const handleChange = (e) => {
    const pwd = e.target.value;
    setPassword(pwd);
    setStrengthInfo(evaluatePassword(pwd));
  };

  const getColor = (score) => {
    return ['#e74c3c', '#e67e22', '#f1c40f', '#2ecc71', '#27ae60'][score];
  };

  return (
    <div className="checker-container">
      <h2>Password Strength Tester</h2>
      <input
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={handleChange}
      />
      {strengthInfo && (
        <div className="strength-meter">
          <div
            className="strength-bar"
            style={{ width: `${(strengthInfo.score + 1) * 20}%`, backgroundColor: getColor(strengthInfo.score) }}
          />
          <p className="strength-label">{strengthInfo.strength}</p>
          {strengthInfo.suggestions.length > 0 && (
            <ul className="suggestions">
              {strengthInfo.suggestions.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default PasswordStrengthChecker;
