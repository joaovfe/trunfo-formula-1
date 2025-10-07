import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
import type { Pilot } from '../../domain/entities/Pilot';

type PilotCardProps = {
    pilot: Pilot;
};

export function PilotCard({ pilot }: PilotCardProps) {
    return (
        <View style={styles.cardContainer}>
            <View style={styles.headerRow}>
                <Text style={styles.nameText}>{pilot.name}</Text>
                <Text style={styles.starsText}>{'⭐'.repeat(Math.max(0, Math.min(5, pilot.stars)))}</Text>
            </View>

            {pilot.image ? (
                <Image
                    source={(pilot.image as ImageSourcePropType)}
                    style={styles.pilotImage}
                    resizeMode="cover"
                />
            ) : null}

            {pilot.description ? <Text style={styles.descriptionText}>{pilot.description}</Text> : null}

            <View style={styles.metaRow}>
                <Text style={styles.metaLabel}>Equipe: <Text style={styles.metaValue}>{pilot.team}</Text></Text>
            </View>
            <View style={styles.metaRow}>
                <Text style={styles.metaLabel}>País: <Text style={styles.metaValue}>{pilot.country}</Text></Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: '#10131A',
        borderRadius: 16,
        padding: 16,
        marginVertical: 12,
        shadowColor: '#000',
        shadowOpacity: 0.25,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 8,
        elevation: 4,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    nameText: {
        color: '#E6EDF3',
        fontSize: 20,
        fontWeight: '700',
        flexShrink: 1,
        paddingRight: 8,
    },
    starsText: {
        color: '#FFD76A',
        fontSize: 18,
    },
    pilotImage: {
        width: '100%',
        height: 200,
        borderRadius: 12,
        marginVertical: 8,
        backgroundColor: '#1A1F2B',
    },
    descriptionText: {
        color: '#C7D2E0',
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 8,
    },
    metaRow: {
        flexDirection: 'row',
        marginTop: 4,
    },
    metaLabel: {
        color: '#9FB0C0',
        fontSize: 14,
    },
    metaValue: {
        color: '#E6EDF3',
        fontSize: 14,
        fontWeight: '600',
    },
});

export default PilotCard;


