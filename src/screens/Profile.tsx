import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import GlassCard from '../components/GlassCard';
import GradientButton from '../components/GradientButton';
import PillTab from '../components/PillTab';
import { Colors, Layout } from '../theme';
import { useAuthStore } from '../store/useAuthStore';
import { UserService } from '../services/api';

const SKIN_TYPES = ['Oily', 'Dry', 'Combination', 'Sensitive', 'Normal'];
const SKIN_CONDITIONS = ['Acne', 'Eczema', 'Rosacea', 'Hyperpigmentation', 'Wrinkles'];

const Profile: React.FC = () => {
  const nav = useNavigation<any>();
  const { user, token, updateUser, logout } = useAuthStore();

  const [skinType, setSkinType] = useState('Combination');
  const [conditions, setConditions] = useState<string[]>([]);
  const [allergies, setAllergies] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setSkinType(user.skinType || 'Normal');
    }
    loadProfile();
  }, []);

  const loadProfile = async () => {
    if (!token) return;
    try {
      const data = await UserService.getProfile(token);
      if (data && data.success) {
        const profile = data.data;
        // Parse JSON fields if they are strings
        if (profile.skinConcerns) {
          try {
            const parsed = JSON.parse(profile.skinConcerns);
            if (Array.isArray(parsed)) setConditions(parsed);
          } catch (e) { }
        }
        if (profile.allergies) {
          try {
            const parsed = JSON.parse(profile.allergies);
            if (Array.isArray(parsed)) setAllergies(parsed.join(', '));
          } catch (e) { }
        }
      }
    } catch (e) {
      console.error('Failed to load profile', e);
    }
  };

  const handleSave = async () => {
    if (!token) return;
    setLoading(true);
    try {
      // Split allergies string into array
      const allergyList = allergies.split(',').map(s => s.trim()).filter(Boolean);

      const updates = {
        skinType,
        conditions,
        allergies: allergyList
      };

      await UserService.updateProfile(token, updates);

      // Update store
      updateUser({
        skinType,
        // complex objects might need specific handling in store if strict typing is used
      });

      Alert.alert('Success', 'Profile updated successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    nav.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  const toggleCondition = (c: string) => {
    if (conditions.includes(c)) {
      setConditions(conditions.filter((item) => item !== c));
    } else {
      setConditions([...conditions, c]);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={{ padding: Layout.spacing.md }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ color: '#FFF', fontSize: 28, fontWeight: '700' }}>Your Profile</Text>
            <TouchableOpacity onPress={() => nav.navigate('Settings')}>
              <Text style={{ color: Colors.accentCyan }}>Settings</Text>
            </TouchableOpacity>
          </View>
          <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 6 }}>Manage your skin identity</Text>
        </View>

        <View style={{ paddingHorizontal: Layout.spacing.md, marginTop: 12, gap: 20 }}>

          {/* User Info Card */}
          <GlassCard style={{ padding: 18 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <View>
                <Text style={{ color: '#FFF', fontWeight: '700', fontSize: 18 }}>
                  {user?.firstName ? `${user.firstName} ${user.lastName || ''}` : 'Guest User'}
                </Text>
                <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>Premium Member</Text>
              </View>
              <View style={[styles.avatarPlaceholder]}>
                <Text style={{ fontSize: 20 }}>🧘</Text>
              </View>
            </View>
            <TouchableOpacity onPress={handleLogout} style={{ marginTop: 12 }}>
              <Text style={{ color: Colors.accentLav, fontSize: 14 }}>Log Out</Text>
            </TouchableOpacity>
          </GlassCard>

          {/* Skin Type Section */}
          <View>
            <Text style={styles.sectionTitle}>Skin Type</Text>
            <View style={styles.pillContainer}>
              {SKIN_TYPES.map((t) => (
                <PillTab
                  key={t}
                  label={t}
                  active={skinType === t}
                  onPress={() => setSkinType(t)}
                />
              ))}
            </View>
          </View>

          {/* Conditions Section */}
          <View>
            <Text style={styles.sectionTitle}>Conditions & Concerns</Text>
            <View style={styles.pillContainer}>
              {SKIN_CONDITIONS.map((c) => (
                <PillTab
                  key={c}
                  label={c}
                  active={conditions.includes(c)}
                  onPress={() => toggleCondition(c)}
                />
              ))}
            </View>
          </View>

          {/* Allergies Section */}
          <View>
            <Text style={styles.sectionTitle}>Allergies / Avoid</Text>
            <GlassCard style={{ marginTop: 10, padding: 4 }}>
              <TextInput
                style={styles.input}
                placeholder="E.g. Retinol, Fragrance..."
                placeholderTextColor="rgba(255,255,255,0.3)"
                value={allergies}
                onChangeText={setAllergies}
                multiline
              />
            </GlassCard>
            <Text style={styles.helperText}>Separate ingredients with commas</Text>
          </View>

          <GradientButton
            label={loading ? "Saving..." : "Save Changes"}
            onPress={handleSave}
          />

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.baseDark },
  sectionTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  pillContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  input: {
    color: 'white',
    padding: 12,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top'
  },
  helperText: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4
  },
  avatarPlaceholder: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center'
  }
});

export default Profile;
