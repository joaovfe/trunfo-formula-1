import type { ImageSourcePropType } from 'react-native';

export interface Pilot {
    id: number;
    name: string;
    description: string;
    country: string;
    team: string;
    stars: number;
    image: ImageSourcePropType;
}


