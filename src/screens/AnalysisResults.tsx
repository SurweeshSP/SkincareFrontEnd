import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CircularScore } from '../components/CircularScore';
import GlassCard from '../components/GlassCard';
import GradientButton from '../components/GradientButton';
import MetricTile from '../components/MetricTile';
import { AnalysisService } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';
import { Colors, Layout } from '../theme';

const AnalysisResults: React.FC = () => {
    const nav = useNavigation<any>();
    const route = useRoute<any>();
    const { token } = useAuthStore();
    const { analysisId } = route.params || {};

    const [analysis, setAnalysis] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!analysisId || !token) return;

        const loadAnalysis = async () => {
            try {
                const { data } = await AnalysisService.getAnalysis(token, analysisId);
                setAnalysis(data);
            } catch (error) {
                console.error("Failed to load analysis", error);
                alert("Failed to load results");
                nav.goBack();
            } finally {
                setLoading(false);
            }
        };

        loadAnalysis();
    }, [analysisId, token]);

    if (loading) {
        return (
            <SafeAreaView style={[styles.safe, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={Colors.accentCyan} />
                <Text style={{ color: 'white', marginTop: 20 }}>Loading results...</Text>
            </SafeAreaView>
        );
    }

    if (!analysis) return null;

    const { skinScore, skinType, metrics, primaryCondition, confidence, imageUrl } = analysis;

    // Determine condition label and subtitle
    const conditionName = primaryCondition?.condition || 'Healthy';
    const conditionSeverity = primaryCondition?.severity || 'None';
    const conditionSubtitle = conditionName === 'Healthy' ? 'No major issues detected' : `${conditionSeverity} severity`;

    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
                {imageUrl && (
                    <View style={{ width: '100%', height: 300, marginBottom: -50 }}>
                        <Image
                            source={{ uri: imageUrl }}
                            style={{ width: '100%', height: '100%', opacity: 0.6 }}
                            resizeMode="cover"
                        />
                        <View style={{ position: 'absolute', bottom: 0, width: '100%', height: 100, backgroundColor: Colors.baseDark, opacity: 0.8 }} />
                    </View>
                )}

                <View style={{ padding: Layout.spacing.md }}>
                    <Text style={{ color: '#FFF', fontSize: 28, fontWeight: '700' }}>Skin Analysis</Text>
                    <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 6 }}>
                        Based on your latest scan
                    </Text>
                </View>

                <View style={{ alignItems: 'center', marginTop: 10 }}>
                    <GlassCard style={{ padding: 40, alignItems: 'center', borderRadius: 100 }}>
                        <CircularScore value={skinScore || 0} size={160} label={skinType ? capitalize(skinType) : 'Unknown'} />
                    </GlassCard>
                </View>

                {/* Primary Discovery */}
                <View style={{ padding: Layout.spacing.md, marginTop: 20 }}>
                    <GlassCard style={{ flexDirection: 'row', alignItems: 'center', padding: 20 }}>
                        <View style={{ flex: 1 }}>
                            <Text style={{ color: Colors.accentCyan, fontWeight: 'bold', marginBottom: 4 }}>PRIMARY FINDING</Text>
                            <Text style={{ color: 'white', fontSize: 22, fontWeight: '600', marginBottom: 4 }}>{capitalize(conditionName)}</Text>
                            <Text style={{ color: 'rgba(255,255,255,0.6)' }}>{conditionSubtitle} • {Math.round((confidence || 0) * 100)}% Confidence</Text>
                        </View>
                        <Text style={{ fontSize: 40 }}>🔍</Text>
                    </GlassCard>
                </View>

                <View style={{ paddingHorizontal: Layout.spacing.md, marginTop: 30 }}>
                    <Text style={styles.sectionTitle}>Breakdown</Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                        <View style={{ width: '48%', marginBottom: 15 }}>
                            <MetricTile
                                title="Hydration"
                                value={`${metrics?.hydration || 0}%`}
                                subtitle={getMetricLabel(metrics?.hydration, 'hydration')}
                            />
                        </View>
                        <View style={{ width: '48%', marginBottom: 15 }}>
                            <MetricTile
                                title="Pigmentation"
                                value={`${metrics?.pigmentation || 0}%`}
                                subtitle={getMetricLabel(metrics?.pigmentation, 'pigmentation')}
                            />
                        </View>
                        <View style={{ width: '48%', marginBottom: 15 }}>
                            <MetricTile
                                title="Texture"
                                value={`${metrics?.texture || 0}%`}
                                subtitle={getMetricLabel(metrics?.texture, 'texture')}
                            />
                        </View>
                        <View style={{ width: '48%', marginBottom: 15 }}>
                            <MetricTile
                                title="Clarity"
                                value={`${metrics?.clarity || 0}%`}
                                subtitle={getMetricLabel(metrics?.clarity, 'clarity')}
                            />
                        </View>
                    </View>
                </View>

                <View style={{ paddingHorizontal: Layout.spacing.md, marginTop: 20 }}>
                    <Text style={styles.sectionTitle}>Heatmap Analysis</Text>
                    <GlassCard style={{ height: 200, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.3)', overflow: 'hidden' }}>
                        {imageUrl ? (
                            <Image
                                source={{ uri: imageUrl }}
                                style={{ width: '100%', height: '100%', opacity: 0.5 }}
                                resizeMode="cover"
                                blurRadius={10} // Simulate heatmap overlay effect
                            />
                        ) : (
                            <Text style={{ color: 'rgba(255,255,255,0.5)' }}>No Image Data</Text>
                        )}
                        <View style={{ position: 'absolute' }}>
                            <Text style={{ color: 'white', fontWeight: 'bold' }}>AI Visualization</Text>
                        </View>
                    </GlassCard>
                </View>

                <View style={{ padding: Layout.spacing.md, marginTop: 10 }}>
                    <GradientButton label="View Recommendations" onPress={() => nav.navigate('Recommendations', { analysisId: analysis.id })} />
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

// Helpers
function capitalize(s: string) {
    if (!s) return '';
    return s.charAt(0).toUpperCase() + s.slice(1);
}

function getMetricLabel(value: number, type: string) {
    if (value >= 80) return 'Excellent';
    if (value >= 60) return 'Good';
    if (value >= 40) return 'Average';
    return 'Needs Attention';
}

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: Colors.baseDark },
    sectionTitle: {
        color: 'white',
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 12,
    },
    heatmapPlaceholder: {
        position: 'absolute',
        width: 100,
        height: 100,
        borderRadius: 50,
        filter: 'blur(20px)', // Web only, native needs library
    }
});

export default AnalysisResults;
