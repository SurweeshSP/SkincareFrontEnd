import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import GlassCard from '../components/GlassCard';
import GradientButton from '../components/GradientButton';
import { AnalysisService } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';
import { useRoutineStore } from '../store/useRoutineStore';
import { Colors, Layout } from '../theme';

// Mock Product Database
const PRODUCT_DB = [
    { id: 101, name: 'HydraBoost Gel Cream', brand: 'Neutrogena', type: 'Moisturizer', rules: { skinType: ['oily', 'combination'], condition: ['acne'] } },
    { id: 102, name: 'Rich Repair Cream', brand: 'CeraVe', type: 'Moisturizer', rules: { skinType: ['dry', 'sensitive', 'normal'], condition: ['eczema', 'psoriasis'] } },
    { id: 103, name: 'Niacinamide 10% + Zinc', brand: 'The Ordinary', type: 'Serum', rules: { skinType: ['oily', 'combination'], condition: ['acne', 'rosacea'] } },
    { id: 104, name: 'Hyaluronic Acid 2% + B5', brand: 'The Ordinary', type: 'Serum', rules: { skinType: ['dry', 'normal'], condition: ['healthy'] } },
    { id: 105, name: 'Salicylic Acid Cleanser', brand: 'CeraVe', type: 'Cleanser', rules: { skinType: ['oily', 'combination'], condition: ['acne'] } },
    { id: 106, name: 'Gentle Skin Cleanser', brand: 'Cetaphil', type: 'Cleanser', rules: { skinType: ['sensitive', 'dry'], condition: ['eczema', 'rosacea'] } },
    { id: 107, name: 'UV Clear Broad-Spectrum', brand: 'EltaMD', type: 'Sunscreen', rules: { skinType: ['sensitive', 'acne', 'normal'], condition: [] } },
    { id: 108, name: 'Azelaic Acid Suspension', brand: 'The Ordinary', type: 'Treatment', rules: { condition: ['rosacea', 'acne', 'pigmentation'] } },
    { id: 109, name: 'Retinol 0.5% in Squalane', brand: 'The Ordinary', type: 'Treatment', rules: { condition: ['aging', 'texture', 'acne'] } },
];

const Recommendations: React.FC = () => {
    const nav = useNavigation<any>();
    const route = useRoute<any>();
    const { token } = useAuthStore();
    const { analysisId } = route.params || {};

    const [loading, setLoading] = useState(true);
    const [recommendations, setRecommendations] = useState<any[]>([]);
    const [userProfile, setUserProfile] = useState<any>(null);
    const addStep = useRoutineStore(state => state.addStep);

    useEffect(() => {
        const loadData = async () => {
            if (!analysisId || !token) {
                setLoading(false);
                return;
            }

            try {
                const { data: analysis } = await AnalysisService.getAnalysis(token, analysisId);
                setUserProfile({
                    skinType: analysis.skinType?.toLowerCase() || 'normal',
                    condition: analysis.primaryCondition?.condition?.toLowerCase() || 'healthy'
                });

                const recs = generateRecommendations(
                    analysis.skinType?.toLowerCase(),
                    analysis.primaryCondition?.condition?.toLowerCase()
                );
                setRecommendations(recs);

            } catch (error) {
                console.error("Failed to load recommendations", error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [analysisId, token]);

    const generateRecommendations = (skinType: string = 'normal', condition: string = 'healthy') => {
        return PRODUCT_DB.map(product => {
            let score = 0;
            let reasons: string[] = [];

            // Skin Type Match
            if (product.rules.skinType?.includes(skinType)) {
                score += 40;
                reasons.push(`Great for ${skinType} skin`);
            }

            // Condition Match
            if (product.rules.condition?.includes(condition)) {
                score += 50;
                reasons.push(`Targets ${condition}`);
            } else if (condition === 'healthy' && product.rules.condition?.includes('healthy')) {
                score += 30;
                reasons.push("Maintains healthy skin");
            }

            // Allow general products for healthy skin
            if (condition === 'healthy' && !product.rules.condition) {
                score += 20;
            }

            // Random variance for demo
            const variance = Math.floor(Math.random() * 10);

            return {
                ...product,
                confidence: Math.min(score > 0 ? score + variance : 0, 99),
                reason: reasons.join('. ') || 'Recommended for your profile.'
            };
        })
            .filter(p => p.confidence > 50)
            .sort((a, b) => b.confidence - a.confidence)
            .slice(0, 5); // Top 5
    };

    const handleAdd = (product: any) => {
        addStep({
            id: Date.now().toString(),
            name: product.type || 'Treatment',
            product: `${product.brand} ${product.name}`,
            completed: false
        });
        nav.navigate('Routine');
        alert("Added to Routine!");
    };

    if (loading) {
        return (
            <SafeAreaView style={[styles.safe, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={Colors.accentCyan} />
                <Text style={{ color: 'white', marginTop: 20 }}>Curating products...</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
                <View style={{ padding: Layout.spacing.md }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Text style={{ color: '#FFF', fontSize: 24, fontWeight: '700' }}>Your Regimen</Text>
                        <Text onPress={() => nav.goBack()} style={{ color: Colors.accentCyan, fontSize: 16 }}>Back</Text>
                    </View>
                    {userProfile && (
                        <Text style={{ color: Colors.accentLav, marginTop: 8, fontSize: 14 }}>
                            Profile: {capitalize(userProfile.skinType)} • {capitalize(userProfile.condition)}
                        </Text>
                    )}
                    <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 6 }}>
                        AI-curated based on your analysis
                    </Text>
                </View>

                <View style={{ paddingHorizontal: Layout.spacing.md, gap: 16 }}>
                    {recommendations.length > 0 ? (
                        recommendations.map((p) => (
                            <GlassCard key={p.id} style={{ padding: 18 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                                    <Text style={styles.brand}>{p.brand}</Text>
                                    <View style={styles.matchBadge}>
                                        <Text style={styles.matchText}>{p.confidence}% Match</Text>
                                    </View>
                                </View>
                                <Text style={styles.productName}>{p.name}</Text>
                                <Text style={styles.reason}>{p.reason}</Text>
                                <View style={{ marginTop: 16 }}>
                                    <GradientButton label="Add to Routine" compact onPress={() => handleAdd(p)} />
                                </View>
                            </GlassCard>
                        ))
                    ) : (
                        <Text style={{ color: 'white', textAlign: 'center', marginTop: 30 }}>
                            No specific recommendations found for this profile.
                        </Text>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

function capitalize(s: string) {
    if (!s) return '';
    return s.charAt(0).toUpperCase() + s.slice(1);
}

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: Colors.baseDark },
    brand: {
        color: Colors.accentLav,
        fontWeight: '600',
        textTransform: 'uppercase',
        fontSize: 12,
    },
    productName: {
        color: 'white',
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 8,
    },
    reason: {
        color: 'rgba(255,255,255,0.7)',
        lineHeight: 20,
    },
    matchBadge: {
        backgroundColor: 'rgba(95, 238, 210, 0.1)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    matchText: {
        color: Colors.accentCyan,
        fontSize: 12,
        fontWeight: '700',
    }
});

export default Recommendations;
