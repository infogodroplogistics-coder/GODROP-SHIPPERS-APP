
export interface User {
  id: string;
  type: 'sme' | 'business' | 'individual';
  authMethod: 'phone' | 'gmail';
  authValue: string;
}

export interface Cargo {
  id: string;
  ownerId: string;
  type: string;
  weight: number;
  weightUnit: 'kg' | 'tonnes';
  truckType: string;
  condition: 'fragile' | 'liquid' | 'solid' | 'other';
  pickupLocation: GeolocationCoordinates;
  dropoffLocation: string;
}

export interface TruckDriver {
  id: string;
  name: string;
  truckType: string;
  location: GeolocationCoordinates;
  available: boolean;
}

export enum Tab {
  FindTrucks = 'Find Trucks',
  PostLoad = 'Post Load',
  VideoTool = 'Video Tool',
  LogisticsAI = 'Logistics AI',
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
  maps?: {
    uri: string;
    title: string;
    placeAnswerSources?: {
        reviewSnippets?: {
            uri: string;
            title: string;
            text: string;
        }[];
    }[]
  };
}
