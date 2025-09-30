// firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { GoogleSignin } from "@react-native-google-signin/google-signin";

// 🔑 Firebase config (senin projen)
const firebaseConfig = {
  apiKey: "AIzaSyCeuxWmEvGTeaFft634u1D58RcJdZI5qrg",
  authDomain: "krom-e37b0.firebaseapp.com",
  projectId: "krom-e37b0",
  storageBucket: "krom-e37b0.appspot.com", // ✅ düzelttim (.app değil, .appspot.com olmalı)
  messagingSenderId: "784364298333",
  appId: "1:784364298333:android:2e1657ff412e8bf6d12db4",
};

// 🚀 Firebase başlat
const app = initializeApp(firebaseConfig);

// 🔐 Auth nesnesini dışa aktar
export const auth = getAuth(app);

// 🔑 Google Sign-In’i Web Client ID ile yapılandır
GoogleSignin.configure({
  webClientId:
    "784364298333-etuch372suh65d48de61i7e6gt47gmi1.apps.googleusercontent.com",
});
