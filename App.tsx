import React, { useState } from 'react';
import { Text, View, ScrollView, Button, Alert, ActivityIndicator, TextInput } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

interface Jump {
  jumpNumber: number;
  date: string;
  local: string;
  aircraft: string;
  altitudeExitFeet: number;
  freefallTimeSeconds: number;
  instructorNotes: string;
}

const INITIAL_JUMPS: Jump[] = [
  {
    jumpNumber: 1,
    date: "29/05/2026",
    local: "Fly Up",
    aircraft: "Caravan",
    altitudeExitFeet: 13000,
    freefallTimeSeconds: 55,
    instructorNotes: "Tense exit. Good deployment!"
  },
  {
    jumpNumber: 291,
    date: "21/12/2002",
    local: "Skydive Tulsa",
    aircraft: "C-182",
    altitudeExitFeet: 4000,
    freefallTimeSeconds: 10,
    instructorNotes: "First jump post injury. Very good."
  }
];

// Mocked result that simulating what the Gemini API will return from the photo
const AI_MOCKED_RESULT: Jump[] = [
  {
    jumpNumber: 292,
    date: "22/12/2002",
    local: "Skydive Tulsa",
    aircraft: "C-182",
    altitudeExitFeet: 10000,
    freefallTimeSeconds: 42,
    instructorNotes: "Stable belly fly. Fun jump with Sarah!"
  },
  {
    jumpNumber: 293,
    date: "23/12/2002",
    local: "Skydive Tulsa",
    aircraft: "King Air",
    altitudeExitFeet: 14000,
    freefallTimeSeconds: 60,
    instructorNotes: "Tracking dive. Tracked away hard, clean opening."
  }
];

export default function App() {
  const [jumps, setJumps] = useState<Jump[]>(INITIAL_JUMPS);
  const [currentScreen, setCurrentScreen] = useState<'list' | 'loading' | 'review'>('list');
  const [scannedJumps, setScannedJumps] = useState<Jump[]>([]);

  // Open device camera and capture image
  const handleScanPage = async () => {
    // Request camera permissions
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    
    if (permissionResult.granted === false) {
      Alert.alert("Permission Required", "You need to allow camera access to scan your logbook.");
      return;
    }

    // Launch camera with compression rules enabled natively
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: false, 
      quality: 0.7, // Native compression saving bandwidth and tokens
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const photoUri = result.assets[0].uri;
      console.log("Photo captured and compressed locally at:", photoUri);

      // Trigger Simulated AI Processing
      setCurrentScreen('loading');
      
      setTimeout(() => {
        // Feed the screen with the AI mocked output
        setScannedJumps(AI_MOCKED_RESULT);
        setCurrentScreen('review');
      }, 2500); // 2.5 seconds lag simulation
    }
  };

  // Save reviewed jumps into main list
  const handleSaveReviewedJumps = () => {
    setJumps([...jumps, ...scannedJumps]);
    setCurrentScreen('list');
    Alert.alert("Success", "New jumps appended to your logbook!");
  };

  // Helper to handle text updates inside the review inputs
  const updateScannedJumpField = (index: number, field: keyof Jump, value: string) => {
    const updated = [...scannedJumps];
    if (field === 'jumpNumber' || field === 'altitudeExitFeet' || field === 'freefallTimeSeconds') {
      updated[index] = { ...updated[index], [field]: parseInt(value) || 0 };
    } else {
      updated[index] = { ...updated[index], [field]: value };
    }
    setScannedJumps(updated);
  };

  // --- SCREEN RENDERERS ---

  if (currentScreen === 'loading') {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color="#000" />
        <Text style={{ marginTop: 20, fontSize: 16, fontWeight: 'bold' }}>AI is decoding your logbook page...</Text>
        <Text style={{ color: '#666', marginTop: 5 }}>Reading handwriting & verifying metrics</Text>
      </View>
    );
  }

  if (currentScreen === 'review') {
    return (
      <View style={{ flex: 1, paddingTop: 50, paddingHorizontal: 20 }}>
        <Text style={{ fontSize: 22, fontWeight: 'bold', color: 'orange' }}>Review Extracted Data</Text>
        <Text style={{ color: '#555', marginBottom: 15 }}>Fix any OCR errors before saving to your logbook.</Text>

        <ScrollView style={{ flex: 1, marginBottom: 20 }}>
          {scannedJumps.map((jump, index) => (
            <View key={index} style={{ padding: 15, backgroundColor: '#f9f9f9', borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: '#ddd' }}>
              <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>Jump Data Box #{index + 1}</Text>
              
              <Text style={{ fontSize: 12, color: '#333' }}>Jump Number:</Text>
              <TextInput 
                style={{ borderWidth: 1, borderColor: '#ccc', padding: 5, marginBottom: 8, backgroundColor: '#fff' }}
                value={String(jump.jumpNumber)}
                keyboardType="numeric"
                onChangeText={(val) => updateScannedJumpField(index, 'jumpNumber', val)}
              />

              <Text style={{ fontSize: 12, color: '#333' }}>Date:</Text>
              <TextInput 
                style={{ borderWidth: 1, borderColor: '#ccc', padding: 5, marginBottom: 8, backgroundColor: '#fff' }}
                value={jump.date}
                onChangeText={(val) => updateScannedJumpField(index, 'date', val)}
              />

              <Text style={{ fontSize: 12, color: '#333' }}>Location:</Text>
              <TextInput 
                style={{ borderWidth: 1, borderColor: '#ccc', padding: 5, marginBottom: 8, backgroundColor: '#fff' }}
                value={jump.local}
                onChangeText={(val) => updateScannedJumpField(index, 'local', val)}
              />

              <Text style={{ fontSize: 12, color: '#333' }}>Aircraft:</Text>
              <TextInput 
                style={{ borderWidth: 1, borderColor: '#ccc', padding: 5, marginBottom: 8, backgroundColor: '#fff' }}
                value={jump.aircraft}
                onChangeText={(val) => updateScannedJumpField(index, 'aircraft', val)}
              />

              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <View style={{ flex: 0.48 }}>
                  <Text style={{ fontSize: 12, color: '#333' }}>Altitude (ft):</Text>
                  <TextInput 
                    style={{ borderWidth: 1, borderColor: '#ccc', padding: 5, marginBottom: 8, backgroundColor: '#fff' }}
                    value={String(jump.altitudeExitFeet)}
                    keyboardType="numeric"
                    onChangeText={(val) => updateScannedJumpField(index, 'altitudeExitFeet', val)}
                  />
                </View>
                <View style={{ flex: 0.48 }}>
                  <Text style={{ fontSize: 12, color: '#333' }}>Freefall (s):</Text>
                  <TextInput 
                    style={{ borderWidth: 1, borderColor: '#ccc', padding: 5, marginBottom: 8, backgroundColor: '#fff' }}
                    value={String(jump.freefallTimeSeconds)}
                    keyboardType="numeric"
                    onChangeText={(val) => updateScannedJumpField(index, 'freefallTimeSeconds', val)}
                  />
                </View>
              </View>

              <Text style={{ fontSize: 12, color: '#333' }}>Instructor Notes:</Text>
              <TextInput 
                style={{ borderWidth: 1, borderColor: '#ccc', padding: 5, backgroundColor: '#fff' }}
                value={jump.instructorNotes}
                multiline
                onChangeText={(val) => updateScannedJumpField(index, 'instructorNotes', val)}
              />
            </View>
          ))}
        </ScrollView>

        <View style={{ gap: 10, marginBottom: 20 }}>
          <Button title="CONFIRM AND SAVE TO LOGBOOK" color="green" onPress={handleSaveReviewedJumps} />
          <Button title="Cancel Scan" color="red" onPress={() => setCurrentScreen('list')} />
        </View>
      </View>
    );
  }

  // DEFAULT MAIN LIST SCREEN
  const totalJumps = jumps.length;
  const totalFreefallTime = jumps.reduce((acc, j) => acc + j.freefallTimeSeconds, 0);

  return (
    <View style={{ flex: 1, paddingTop: 50, paddingHorizontal: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>SkyLog AI - MVP</Text>
      
      <View style={{ marginVertical: 20, padding: 10, backgroundColor: '#eee' }}>
        <Text style={{ fontWeight: 'bold' }}>SUMMARY:</Text>
        <Text>Total Jumps: {totalJumps}</Text>
        <Text>Total Freefall Time: {totalFreefallTime}s</Text>
      </View>

      <Button title="SCAN NEW PAGE" onPress={handleScanPage} />

      <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 20 }}>History:</Text>
      
      <ScrollView style={{ marginTop: 10 }}>
        {jumps.map((jump) => (
          <View key={jump.jumpNumber} style={{ marginBottom: 15, padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' }}>
            <Text style={{ fontWeight: 'bold' }}>Jump #{jump.jumpNumber} - {jump.date}</Text>
            <Text>Location: {jump.local} | Aircraft: {jump.aircraft}</Text>
            <Text>Altitude: {jump.altitudeExitFeet} ft | Freefall: {jump.freefallTimeSeconds}s</Text>
            <Text style={{ fontStyle: 'italic', color: '#555' }}>Notes: "{jump.instructorNotes}"</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

