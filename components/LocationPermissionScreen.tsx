import React from 'react';

interface LocationPermissionScreenProps {
  onAllow: () => void;
}

const LocationPermissionScreen: React.FC<LocationPermissionScreenProps> = ({ onAllow }) => {
  const handleAllowClick = () => {
    navigator.geolocation.getCurrentPosition(
      () => {
        onAllow();
      },
      (error) => {
        alert(`Error getting location: ${error.message}. Please enable location services in your browser settings.`);
      }
    );
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg">
        <div className="flex justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Enable Location Access</h2>
        <p className="text-gray-600">
          GoDrop needs your location to find and connect you with the nearest available truck drivers in your area.
        </p>
        <button
          onClick={handleAllowClick}
          className="w-full px-4 py-3 font-bold text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-green-500 transition duration-300 ease-in-out"
        >
          Allow Location Access
        </button>
      </div>
    </div>
  );
};

export default LocationPermissionScreen;