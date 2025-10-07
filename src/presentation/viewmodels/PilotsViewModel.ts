import { useEffect, useMemo, useState } from 'react';
import type { Pilot } from '../../domain/entities/Pilot';


import pilotsData from '../../data/pilots';

export type PilotsViewModelState = {
    pilots: Pilot[];
};

export function usePilotsViewModel(): PilotsViewModelState {
    const [pilots, setPilots] = useState<Pilot[]>([]);

    const normalizedPilots: Pilot[] = useMemo(() => {
        return (pilotsData as any[]).map((raw: any, index: number) => ({
            id: raw.id ?? index,
            name: raw.name ?? raw.nome ?? 'Unknown',
            description: raw.description ?? raw.descricao ?? '',
            country: raw.country ?? raw.pais ?? '',
            team: raw.team ?? raw.equipe ?? '',
            stars: Number(raw.stars ?? raw.estrelas ?? 0),
            image: raw.image ?? raw.imagem ?? '',
        }));
    }, []);

    useEffect(() => {
        setPilots(normalizedPilots);
    }, [normalizedPilots]);

    return { pilots };
}


