import React, { useState } from 'react';
import { User } from '../types';

interface PostLoadFormProps {
  user: User;
}

const PostLoadForm: React.FC<PostLoadFormProps> = ({ user }) => {
  const [cargoType, setCargoType] = useState('');
  const [weight, setWeight] = useState('');
  const [weightUnit, setWeightUnit] = useState<'kg' | 'tonnes'>('kg');
  const [truckType, setTruckType] = useState('any');
  const [condition, setCondition] = useState<'solid' | 'liquid' | 'fragile'>('solid');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to a backend
    alert(`Load posted successfully!\n
      Cargo: ${cargoType}\n
      Weight: ${weight} ${weightUnit}\n
      Truck: ${truckType}\n
      Condition: ${condition}`);
      
    // Reset form
    setCargoType('');
    setWeight('');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Post a New Load</h2>
      <form onSubmit={handleSubmit} className="p-8 space-y-6 bg-white rounded-lg shadow-lg">
        <div>
          <label htmlFor="cargoType" className="block text-sm font-medium text-gray-700">Type of Cargo</label>
          <input
            id="cargoType"
            type="text"
            value={cargoType}
            onChange={(e) => setCargoType(e.target.value)}
            required
            className="mt-1 w-full px-3 py-2 text-gray-900 bg-gray-50 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="e.g., Electronics, Furniture, Produce"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Weight of Cargo</label>
          <div className="mt-1 flex">
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              required
              className="flex-grow px-3 py-2 text-gray-900 bg-gray-50 border border-gray-300 rounded-l-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="e.g., 500"
            />
            <select
              value={weightUnit}
              onChange={(e) => setWeightUnit(e.target.value as 'kg' | 'tonnes')}
              className="px-3 py-2 text-gray-900 bg-gray-50 border-t border-b border-r border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="kg">kg</option>
              <option value="tonnes">tonnes</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="truckType" className="block text-sm font-medium text-gray-700">Type of Truck Required</label>
          <select
            id="truckType"
            value={truckType}
            onChange={(e) => setTruckType(e.target.value)}
            className="mt-1 w-full px-3 py-2 text-gray-900 bg-gray-50 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="any">Any</option>
            <option value="flatbed">Flatbed</option>
            <option value="van">Dry Van</option>
            <option value="reefer">Refrigerated</option>
            <option value="tanker">Tanker</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Condition of Cargo</label>
          <div className="mt-2 flex rounded-md shadow-sm">
            <button type="button" onClick={() => setCondition('solid')} className={`flex-1 px-4 py-2 text-sm rounded-l-md transition ${condition === 'solid' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>Solid</button>
            <button type="button" onClick={() => setCondition('liquid')} className={`flex-1 px-4 py-2 text-sm transition border-l border-r border-gray-300 ${condition === 'liquid' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>Liquid</button>
            <button type="button" onClick={() => setCondition('fragile')} className={`flex-1 px-4 py-2 text-sm rounded-r-md transition ${condition === 'fragile' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>Fragile</button>
          </div>
        </div>

        <button type="submit" className="w-full px-4 py-3 font-bold text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-green-500 transition duration-300 ease-in-out">
          Find a Driver
        </button>
      </form>
    </div>
  );
};

export default PostLoadForm;