import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View, Alert } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import GlassCard from '../components/GlassCard';
import GradientButton from '../components/GradientButton';
import PillTab from '../components/PillTab';
import { Colors, Layout } from '../theme';

import { useRoutineStore } from '../store/useRoutineStore';
import { useAuthStore } from '../store/useAuthStore';
import { RoutineService } from '../services/api';

const RoutineManager: React.FC = () => {
    const nav = useNavigation<any>();
    const [tab, setTab] = useState<'AM' | 'PM'>('AM');

    // Use global store
    const { steps, addStep: addStepToStore, removeStep, setSteps } = useRoutineStore();
    const { token } = useAuthStore();

    const [name, setName] = useState('');
    const [product, setProduct] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadRoutine();
    }, []);

    const loadRoutine = async () => {
        if (!token) return;
        try {
            const res = await RoutineService.getAll(token);
            if (res.success && res.data && res.data.length > 0) {
                // Assuming single active routine, take the first one
                const routine = res.data[0];
                if (routine.steps) {
                    try {
                        const parsedSteps = JSON.parse(routine.steps);
                        if (Array.isArray(parsedSteps)) {
                            setSteps(parsedSteps);
                        }
                    } catch (e) {
                        console.error("Failed to parse steps", e);
                    }
                }
            }
        } catch (e) {
            console.error("Failed to load routine", e);
        }
    };

    const saveRoutineToBackend = async (currentSteps: any[]) => {
        if (!token) return;
        try {
            await RoutineService.create(token, {
                name: "My Daily Routine",
                frequency: "daily",
                steps: currentSteps
            });
            // Silent success or optional toast
        } catch (error: any) {
            Alert.alert("Error", "Failed to save changes: " + error.message);
        }
    };

    const handleSaveExit = async () => {
        setLoading(true);
        await saveRoutineToBackend(steps);
        setLoading(false);
        nav.goBack();
    };

    const addStep = () => {
        if (!name.trim() || !product.trim()) return;

        const newStep = {
            id: Date.now().toString(),
            name: name,
            product: product,
            completed: false,
        };

        const updatedSteps = [...steps, newStep];
        addStepToStore(newStep);
        saveRoutineToBackend(updatedSteps);

        setName('');
        setProduct('');
    };

    const handleDelete = (id: string) => {
        Alert.alert(
            "Remove Step",
            "Are you sure you want to remove this step?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Remove",
                    style: "destructive",
                    onPress: () => {
                        const updatedSteps = steps.filter(s => s.id !== id);
                        removeStep(id);
                        saveRoutineToBackend(updatedSteps);
                    }
                }
            ]
        );
    };

    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
                <View style={{ padding: Layout.spacing.md }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Text style={{ color: '#FFF', fontSize: 28, fontWeight: '700' }}>My Routine</Text>
                        <TouchableOpacity onPress={handleSaveExit}>
                            <Text style={{ color: Colors.accentCyan }}>{loading ? "Saving..." : "Save & Exit"}</Text>
                        </TouchableOpacity>
                    </View>
                    <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 6 }}>Daily skincare checklist</Text>
                </View>

                <View style={{ paddingHorizontal: Layout.spacing.md, flexDirection: 'row', gap: 10, marginBottom: 20 }}>
                    <PillTab label="Morning (AM)" active={tab === 'AM'} onPress={() => setTab('AM')} />
                    <PillTab label="Evening (PM)" active={tab === 'PM'} onPress={() => setTab('PM')} />
                </View>

                <View style={{ paddingHorizontal: Layout.spacing.md, gap: 12 }}>
                    {steps.map((step) => (
                        <TouchableOpacity key={step.id} onPress={() => handleDelete(step.id)}>
                            <GlassCard style={styles.stepCard}>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.stepName}>{step.name}</Text>
                                    <Text style={styles.productName}>{step.product}</Text>
                                </View>
                                {/* Trash Icon Placeholder */}
                                <Text style={{ color: '#FF4444', fontSize: 18 }}>🗑️</Text>
                            </GlassCard>
                        </TouchableOpacity>
                    ))}
                    {steps.length === 0 && (
                        <Text style={{ color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginVertical: 20 }}>
                            No steps yet. Add one below!
                        </Text>
                    )}
                </View>

                <View style={{ padding: Layout.spacing.md, marginTop: 10, gap: 10 }}>
                    <TextInput
                        style={styles.input}
                        placeholder="Step Name"
                        placeholderTextColor="rgba(255,255,255,0.4)"
                        value={name}
                        onChangeText={setName}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Product Name"
                        placeholderTextColor="rgba(255,255,255,0.4)"
                        value={product}
                        onChangeText={setProduct}
                    />
                    <GradientButton variant="ghost" label="+ Add Step" onPress={addStep} />
                </View>


            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: Colors.baseDark },
    stepCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 16,
    },
    stepName: {
        color: 'white',
        fontWeight: '700',
        fontSize: 16,
    },
    productName: {
        color: 'rgba(255,255,255,0.6)',
        marginTop: 2,
    },
    input: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 12,
        padding: 16,
        color: 'white',
        fontSize: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
});

export default RoutineManager;
