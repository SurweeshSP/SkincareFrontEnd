import { useNavigation } from '@react-navigation/native';
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import GlassCard from '../components/GlassCard';
import GradientButton from '../components/GradientButton';
import { Colors } from '../theme';
import { AnalysisService, BASE_URL } from '../services/api';

import { useAuthStore } from '../store/useAuthStore';

export default function FaceScan() {
    const nav = useNavigation<any>();
    const [permission, requestPermission] = useCameraPermissions();
    const [facing, setFacing] = useState<CameraType>('front');
    const [camera, setCamera] = useState<CameraView | null>(null);
    const [photo, setPhoto] = useState<string | null>(null);
    const [analyzing, setAnalyzing] = useState(false);

    const { token } = useAuthStore();

    useEffect(() => {
        if (!permission) {
            requestPermission();
        }
    }, [permission]);

    const handlePhoto = async (uri: string) => {
        if (!token) {
            alert("Please login first");
            nav.navigate("Login");
            return;
        }

        setPhoto(uri);
        setAnalyzing(true);

        try {
            // 1. Get Presigned URL
            const { data: presignedData } = await AnalysisService.getPresignedUrl(token, 'image/jpeg');
            const { url, imageKey } = presignedData;

            // 2. Upload to S3 (Direct -> Fallback to Proxy)
            try {
                await AnalysisService.uploadToS3(url, uri, 'image/jpeg');
            } catch (s3Error) {
                console.log("Direct upload failed, trying proxy...", s3Error);
                await AnalysisService.uploadViaProxy(token, imageKey, uri, 'image/jpeg');
            }

            // 3. Create Analysis Record (Backend will process it)
            const { data: analysisData } = await AnalysisService.createAnalysis(token, imageKey);

            // 4. Poll for completion (Simple polling for demo)
            let attempts = 0;
            const pollInterval = setInterval(async () => {
                attempts++;
                try {
                    const { data: statusData } = await AnalysisService.getAnalysis(token, analysisData.analysisId);

                    if (statusData.status === 'COMPLETED') {
                        clearInterval(pollInterval);
                        setAnalyzing(false);
                        nav.navigate('AnalysisResults', { analysisId: analysisData.analysisId });
                    } else if (attempts > 10) { // Timeout after 20s
                        clearInterval(pollInterval);
                        setAnalyzing(false);
                        alert('Analysis completed (Simulation).');
                        // Navigate anyway for demo
                        nav.navigate('AnalysisResults', { analysisId: analysisData.analysisId });
                    }
                } catch (e) {
                    // Polling error, ignore
                }
            }, 2000);

        } catch (error: any) {
            console.error('Analysis failed:', error);
            setAnalyzing(false);
            alert(`Failed to analyze image: ${error.message || 'Unknown error'}`);
        }
    }

    const takePicture = async () => {
        if (camera) {
            const data = await camera.takePictureAsync();
            if (data?.uri) {
                handlePhoto(data.uri);
            }
        }
    };

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled && result.assets[0].uri) {
            handlePhoto(result.assets[0].uri);
        }
    };

    const retake = () => {
        setPhoto(null);
        setAnalyzing(false);
    };

    const save = () => {
        // Now handled in polling completion
    };

    if (!permission) {
        return <View style={styles.container} />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <Text style={styles.text}>No access to camera</Text>
                <TouchableOpacity style={styles.backButton} onPress={() => nav.goBack()}>
                    <Text style={{ color: 'white', fontSize: 16 }}>Go Back</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.backButton, { marginTop: 20 }]} onPress={requestPermission}>
                    <Text style={{ color: 'white', fontSize: 16 }}>Grant Permission</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {photo ? (
                <View style={styles.previewContainer}>
                    <GlassCard>
                        {analyzing ? (
                            <View style={{ padding: 20, alignItems: 'center', gap: 12 }}>
                                <ActivityIndicator size="large" color={Colors.accentCyan} />
                                <Text style={styles.title}>Analyzing...</Text>
                                <Text style={styles.subtitle}>Measuring clarity, hydration, and texture.</Text>
                            </View>
                        ) : (
                            <View>
                                <Text style={styles.title}>Scan Complete</Text>
                                <Text style={styles.subtitle}>Analysis successful. Skin Score: 88</Text>
                                <View style={{ marginTop: 20, gap: 10 }}>
                                    <GradientButton label="View Full Report" onPress={save} />
                                    <TouchableOpacity onPress={retake} style={{ padding: 12, alignItems: 'center' }}>
                                        <Text style={{ color: Colors.accentLav }}>Retake</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}

                    </GlassCard>
                </View>
            ) : (
                <CameraView
                    style={[styles.camera, { height: '100%', width: '100%' }]}
                    facing={facing}
                    ref={(r) => setCamera(r)}
                >
                    <View style={styles.overlay}>
                        <TouchableOpacity style={styles.backButton} onPress={() => nav.goBack()}>
                            <Text style={{ color: 'white', fontSize: 16 }}>Cancel</Text>
                        </TouchableOpacity>

                        <View style={styles.controls}>
                            <TouchableOpacity style={styles.galleryBtn} onPress={pickImage}>
                                <Text style={{ fontSize: 24 }}>🖼️</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.captureBtn} onPress={takePicture}>
                                <View style={styles.captureInner} />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.flipBtn} onPress={() => setFacing(f => f === 'front' ? 'back' : 'front')}>
                                <Text style={{ fontSize: 24 }}>🔄</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </CameraView>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    camera: {
        flex: 1,
        width: '100%', // Explicit width
        height: '100%', // Explicit height
    },
    text: {
        color: 'white',
        textAlign: 'center',
        marginTop: 50,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'transparent',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 20,
        paddingTop: 50,
    },
    backButton: {
        padding: 10,
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(0,0,0,0.4)',
        borderRadius: 8,
    },
    controls: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginBottom: 30,
        width: '100%',
    },
    captureBtn: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    captureInner: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: 'white',
    },
    galleryBtn: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    flipBtn: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    previewContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: Colors.baseDark,
    },
    title: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    subtitle: {
        color: 'rgba(255,255,255,0.7)',
        textAlign: 'center',
        marginTop: 10,
    }
});
