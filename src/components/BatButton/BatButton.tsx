import React, { useState } from 'react';
import { Pressable, Text, Alert } from 'react-native';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import generatePass from '../../services/passwordService';
import * as Clipboard from 'expo-clipboard';
import { styles } from './BatButtonStyles';

export function BatButton() {
  const [pass, setPass] = useState('');

  function handleGenerateButton() {
    let generateToken = generatePass();
    setPass(generateToken);
  }

  function handleCopyButton() {
    Clipboard.setStringAsync(pass);
    Alert.alert("Copied!", "Password copied to clipboard ⚡️");
  }

  return (
    <>
        <BatTextInput pass={pass}/>

<Pressable 
  style={({ pressed }) => [
    styles.button,
    pressed && { backgroundColor: '#333333' }
  ]} 
  onPress={handleGenerateButton}
>
  <Text style={styles.text}>GENERATE</Text>
</Pressable>

<Pressable 
  style={({ pressed }) => [
    styles.button,
    pressed && { backgroundColor: '#333333' }
  ]} 
  onPress={handleCopyButton}
>
  <Text style={styles.text}>⚡️ COPY</Text>
</Pressable>

    </>
  );
}