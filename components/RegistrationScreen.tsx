import React, { useState } from 'react';
import { User } from '../types';
import { GoDropLogo } from './icons';
import { countryCodes } from '../data/countryCodes';

interface RegistrationScreenProps {
  onRegister: (user: User) => void;
}

const RegistrationScreen: React.FC<RegistrationScreenProps> = ({ onRegister }) => {
  const [userType, setUserType] = useState<'sme' | 'business' | 'individual'>('individual');
  const [authMethod, setAuthMethod] = useState<'phone' | 'gmail'>('gmail');
  const [authValue, setAuthValue] = useState('');
  const [countryCode, setCountryCode] = useState('+1');

  const getFlagEmoji = (countryCode: string) => {
    const codePoints = countryCode
      .toUpperCase()
      .split('')
      .map(char => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authValue.trim() === '') {
      alert('Please enter your details');
      return;
    }
    const finalAuthValue = authMethod === 'phone' ? `${countryCode}${authValue}` : authValue;

    const newUser: User = {
      id: new Date().toISOString(),
      type: userType,
      authMethod,
      authValue: finalAuthValue,
    };
    onRegister(newUser);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-100">
        <GoDropLogo className="w-48 h-auto mb-8" />
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-center text-gray-900">Join GoDrop</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-600">I am a...</label>
                    <div className="mt-2 flex rounded-md shadow-sm">
                        <button type="button" onClick={() => setUserType('sme')} className={`flex-1 px-4 py-2 text-sm rounded-l-md transition ${userType === 'sme' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>SME</button>
                        <button type="button" onClick={() => setUserType('business')} className={`flex-1 px-4 py-2 text-sm transition border-l border-r border-gray-300 ${userType === 'business' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>Business</button>
                        <button type="button" onClick={() => setUserType('individual')} className={`flex-1 px-4 py-2 text-sm rounded-r-md transition ${userType === 'individual' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>Individual</button>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-600">Register with</label>
                    <div className="mt-2 flex rounded-md shadow-sm">
                        <button type="button" onClick={() => {setAuthMethod('gmail'); setAuthValue('');}} className={`flex-1 px-4 py-2 text-sm rounded-l-md transition ${authMethod === 'gmail' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>Gmail</button>
                        <button type="button" onClick={() => {setAuthMethod('phone'); setAuthValue('');}} className={`flex-1 px-4 py-2 text-sm rounded-r-md transition ${authMethod === 'phone' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>Phone</button>
                    </div>
                </div>

                <div>
                    <label htmlFor={authMethod} className="sr-only">{authMethod === 'gmail' ? 'Email Address' : 'Phone Number'}</label>
                    { authMethod === 'gmail' ? (
                         <input
                            id={authMethod}
                            name={authMethod}
                            type='email'
                            value={authValue}
                            onChange={(e) => setAuthValue(e.target.value)}
                            required
                            className="w-full px-3 py-2 text-gray-900 bg-gray-50 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder='your.email@example.com'
                        />
                    ) : (
                        <div className="flex items-center">
                            <select 
                                name="countryCode" 
                                value={countryCode} 
                                onChange={(e) => setCountryCode(e.target.value)}
                                className="px-3 py-2 text-gray-900 bg-gray-50 border border-r-0 border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            >
                                {countryCodes.map(country => (
                                    <option key={country.code} value={country.dial_code}>
                                        {getFlagEmoji(country.code)} {country.dial_code}
                                    </option>
                                ))}
                            </select>
                            <input
                                id={authMethod}
                                name={authMethod}
                                type='tel'
                                value={authValue}
                                onChange={(e) => setAuthValue(e.target.value.replace(/[^0-9]/g, ''))}
                                required
                                className="w-full px-3 py-2 text-gray-900 bg-gray-50 border border-gray-300 rounded-r-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                                placeholder='(555) 123-4567'
                            />
                        </div>
                    )
                    }
                </div>

                <button type="submit" className="w-full px-4 py-3 font-bold text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-green-500 transition duration-300 ease-in-out">
                    Register & Continue
                </button>
            </form>
        </div>
    </div>
  );
};

export default RegistrationScreen;