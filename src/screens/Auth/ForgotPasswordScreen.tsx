import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TextInput, View, Alert } from 'react-native';
import GlassCard from '../../components/GlassCard';
import GradientButton from '../../components/GradientButton';
import { Colors, Layout } from '../../theme';
import { AuthService } from '../../services/api';

const ForgotPasswordScreen: React.FC = () => {
    const nav = useNavigation<any>();
    const [email, setEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleReset = async () => {
        if (!email || !newPassword) {
            Alert.alert('Error', 'Please enter both email and new password');
            return;
        }

        setLoading(true);
        try {
            await AuthService.resetPassword(email, newPassword);
            Alert.alert('Success', 'Password updated successfully', [
                { text: 'Login', onPress: () => nav.navigate('Login') }
            ]);
        } catch (error: any) {
            console.error('Reset Failed:', error);
            Alert.alert('Error', error.message || 'Failed to reset password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>Reset Password</Text>
                    <Text style={styles.subtitle}>Enter your email and new password</Text>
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
                        <Text style={styles.label}>New Password</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="••••••••"
                            placeholderTextColor="rgba(255,255,255,0.3)"
                            value={newPassword}
                            onChangeText={setNewPassword}
                            secureTextEntry
                        />
                    </View>

                    <GradientButton
                        label={loading ? 'Updating...' : 'Update Password'}
                        onPress={handleReset}
                        style={{ marginTop: 10 }}
                    />

                    <Text style={styles.backToLogin} onPress={() => nav.goBack()}>
                        Back to Login
                    </Text>
                </GlassCard>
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
    backToLogin: {
        color: Colors.accentLav,
        textAlign: 'center',
        marginTop: 16,
        fontSize: 14,
    },
});

export default ForgotPasswordScreen;
