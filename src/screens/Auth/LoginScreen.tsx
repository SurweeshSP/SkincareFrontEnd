import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TextInput, View, Alert } from 'react-native';
import GlassCard from '../../components/GlassCard';
import GradientButton from '../../components/GradientButton';
import { Colors, Layout } from '../../theme';
import { AuthService } from '../../services/api';
import { useAuthStore } from '../../store/useAuthStore';


const LoginScreen: React.FC = () => {
    const nav = useNavigation<any>();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        setLoading(true);
        try {
            const data = await AuthService.login({ email, password });
            console.log('Login Success:', data);

            // Store token in Context/Zustand
            useAuthStore.getState().setAuth(data.token, data.user);

            setLoading(false);
            nav.replace('Canvas');
        } catch (error) {
            console.error('Login Failed:', error);
            setLoading(false);
            let errorMessage = "An unknown error occurred";
            if (error instanceof Error) {
                try {
                    const errorObj = JSON.parse(error.message);
                    errorMessage = errorObj.error || error.message;
                } catch {
                    errorMessage = error.message;
                }
            }
            Alert.alert('Login Failed', errorMessage);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>Welcome Back</Text>
                    <Text style={styles.subtitle}>Sign in to continue your skincare journey</Text>
                </View>

                <GlassCard style={styles.formCard}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Email</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="hello@example.com"
                            placeholderTextColor="rgba(255,255,255,0.3)"
                            value={email}
                            onChangeText={setEmail}
                            autoCapitalize="none"
                            keyboardType="email-address"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Password</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="••••••••"
                            placeholderTextColor="rgba(255,255,255,0.3)"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />
                    </View>

                    <GradientButton
                        label={loading ? 'Signing in...' : 'Log In'}
                        onPress={handleLogin}
                        style={{ marginTop: 10 }}
                    />

                    <Text style={styles.forgotPass} onPress={() => nav.navigate('ForgotPassword')}>Forgot Password?</Text>
                </GlassCard>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Don't have an account? </Text>
                    <Text style={styles.link} onPress={() => nav.navigate('Signup')}>Sign Up</Text>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.baseDark,
        justifyContent: 'center',
    },
    content: {
        padding: Layout.spacing.md,
    },
    header: {
        marginBottom: 30,
        alignItems: 'center',
    },
    title: {
        color: 'white',
        fontSize: 32,
        fontWeight: '700',
        marginBottom: 8,
    },
    subtitle: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 16,
    },
    formCard: {
        padding: 24,
        gap: 16,
    },
    inputGroup: {
        gap: 8,
    },
    label: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        fontWeight: '600',
    },
    input: {
        backgroundColor: 'rgba(0,0,0,0.2)',
        borderRadius: 12,
        padding: 16,
        color: 'white',
        fontSize: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    forgotPass: {
        color: Colors.accentLav,
        textAlign: 'center',
        marginTop: 8,
        fontSize: 14,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 40,
    },
    footerText: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 15,
    },
    link: {
        color: Colors.accentCyan,
        fontWeight: '600',
        fontSize: 15,
    },
});

export default LoginScreen;
