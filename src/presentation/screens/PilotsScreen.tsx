import React, { useMemo, useRef, useState } from 'react';
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, StyleSheet, View, useWindowDimensions } from 'react-native';
import { usePilotsViewModel } from '../viewmodels/PilotsViewModel';
import PilotCard from '../components/PilotCard';

export default function PilotsScreen() {
    const { pilots } = usePilotsViewModel();
    const { width } = useWindowDimensions();
    const [activeIndex, setActiveIndex] = useState(0);
    const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });
    const keyExtractor = useMemo(() => (item: { id: number }) => String(item.id), []);

    function onMomentumScrollEnd(e: NativeSyntheticEvent<NativeScrollEvent>) {
        const { contentOffset, layoutMeasurement } = e.nativeEvent;
        const index = Math.round(contentOffset.x / layoutMeasurement.width);
        setActiveIndex(index);
    }

    return (
        <View style={styles.container}>
            <FlatList
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                data={pilots}
                keyExtractor={keyExtractor}
                renderItem={({ item }) => (
                    <View style={{ width, paddingHorizontal: 16 }}>
                        <PilotCard pilot={item} />
                    </View>
                )}
                onMomentumScrollEnd={onMomentumScrollEnd}
                viewabilityConfig={viewConfigRef.current}
            />

            <View style={styles.indicatorRow}>
                {pilots.map((_, idx) => (
                    <View key={idx} style={[styles.dot, idx === activeIndex ? styles.dotActive : null]} />
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingVertical: 16,
    },
    indicatorRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginHorizontal: 4,
        backgroundColor: '#3A4352',
    },
    dotActive: {
        backgroundColor: '#FFD76A',
        width: 10,
        height: 10,
        borderRadius: 5,
    },
});


