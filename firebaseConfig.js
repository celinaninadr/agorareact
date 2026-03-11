// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDQFLdwkl4m5HYnmawjsXwovlNv0o_n11c",
    authDomain: "agorareact.firebaseapp.com",
    projectId: "agorareact",
    storageBucket: "agorareact.firebasestorage.app",
    messagingSenderId: "390946204005",
    appId: "1:390946204005:web:32377fd06dc01c6619198c",
    measurementId: "G-N058TLFDQJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
});
export { db, auth };
