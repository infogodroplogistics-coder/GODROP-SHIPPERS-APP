import React, { useState, useEffect } from 'react';
import { TruckDriver } from '../types';

// Haversine formula to calculate distance between two lat/lon points
const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371; // Radius of the Earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const generateMockDrivers = (centerLat: number, centerLon: number, count: number): TruckDriver[] => {
    return Array.from({ length: count }, (_, i) => ({
        id: `driver-${i + 1}`,
        name: `Driver ${i + 1}`,
        truckType: ['Flatbed', 'Van', 'Reefer', 'Tanker'][i % 4],
        location: {
            latitude: centerLat + (Math.random() - 0.5) * 0.5, // within ~55km
            longitude: centerLon + (Math.random() - 0.5) * 0.5,
            accuracy: 1,
            altitude: null,
            altitudeAccuracy: null,
            heading: null,
            speed: null,
        },
        available: Math.random() > 0.2,
    }));
};


const FindTrucks: React.FC = () => {
    const [userLocation, setUserLocation] = useState<GeolocationCoordinates | null>(null);
    const [nearbyDrivers, setNearbyDrivers] = useState<TruckDriver[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                setUserLocation(position.coords);
                const mockDrivers = generateMockDrivers(latitude, longitude, 50);

                const driversInRadius = mockDrivers.filter(driver => {
                    const distance = getDistance(latitude, longitude, driver.location.latitude, driver.location.longitude);
                    return distance <= 30; // 30km radius
                });
                
                setNearbyDrivers(driversInRadius);
                setLoading(false);
            },
            (error) => {
                console.error("Error getting location", error);
                setLoading(false);
            }
        );
    }, []);

    if (loading) {
        return <div className="text-center p-8">Searching for nearby drivers...</div>;
    }

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Trucks Near You</h2>
            <div className="bg-white rounded-lg p-4 shadow">
                <p className="text-sm text-gray-600">Showing available drivers within a 30km radius of your location.</p>
                {userLocation && <p className="text-xs text-gray-500">Your location: {userLocation.latitude.toFixed(4)}, {userLocation.longitude.toFixed(4)}</p>}
            </div>

            {/* This would be a real map component */}
            <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center text-gray-500">
                <p>Map View Placeholder</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {nearbyDrivers.length > 0 ? nearbyDrivers.map(driver => (
                    <div key={driver.id} className={`p-4 rounded-lg shadow ${driver.available ? 'bg-white' : 'bg-gray-50 opacity-75'}`}>
                        <div className="flex justify-between items-center">
                            <h3 className="font-bold text-gray-800">{driver.name}</h3>
                            <span className={`px-2 py-1 text-xs rounded-full ${driver.available ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                                {driver.available ? 'Available' : 'Unavailable'}
                            </span>
                        </div>
                        <p className="text-sm text-gray-600">{driver.truckType} Truck</p>
                        <p className="text-xs text-gray-500 mt-2">
                           ~{getDistance(userLocation!.latitude, userLocation!.longitude, driver.location.latitude, driver.location.longitude).toFixed(1)} km away
                        </p>
                    </div>
                )) : (
                    <p className="col-span-full text-center text-gray-500">No drivers found within 30km.</p>
                )}
            </div>
        </div>
    );
};

export default FindTrucks;