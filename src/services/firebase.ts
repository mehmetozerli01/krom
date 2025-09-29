import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCeuxWmEvGTeaFft634u1D58RcJdZI5qrg",
  authDomain: "krom-e37b0.firebaseapp.com",
  projectId: "krom-e37b0",
  storageBucket: "krom-e37b0.firebasestorage.app",
  messagingSenderId: "784364298333",
  appId: "1:784364298333:android:2e1657ff412e8bf6d12db4"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
