import React, { useState, useEffect } from 'react';
import { Button, Image, View, Platform, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { firebase } from '../../config'

var image = null

export async function ImagePickerExample() {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
    });

    console.log(result);
    const source = { uri: result.uri }
    image = source
    const response = await fetch(image.uri)
    const blob = await response.blob()
    const filename = image.uri.substring(image.uri.lastIndexOf('/') + 1)
    var ref = firebase.storage().ref().child(filename).put(blob)
    try {
        await ref
    }
    catch (e) {
        console.log(e);
    }
    Alert.alert('Votre profil a bien été enregistré ...!!')
    image = null
    return !result.cancelled ? result.uri : null;
}