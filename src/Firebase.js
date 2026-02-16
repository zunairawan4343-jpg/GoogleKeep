
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyAsAueIF-rpskBrOixZJfa58kxZ9V6sR0U",
  authDomain: "keep-d6e83.firebaseapp.com",
  projectId: "keep-d6e83",
  storageBucket: "keep-d6e83.appspot.com",
  messagingSenderId: "311271479711",
  appId: "1:311271479711:web:77b65669be73f4c6d805aa",
};


const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);


export const db = getFirestore(app);


