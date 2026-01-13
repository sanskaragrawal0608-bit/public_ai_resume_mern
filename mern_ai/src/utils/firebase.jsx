
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyBLZfrmUyxVU0DJAip82ho-d2zKbz3JYog",
  authDomain: "airesumescreener-f1bcf.firebaseapp.com",
  projectId: "airesumescreener-f1bcf",
  storageBucket: "airesumescreener-f1bcf.firebasestorage.app",
  messagingSenderId: "496809746060",
  appId: "1:496809746060:web:4bfeb634c3ec91526ce5a9",
  measurementId: "G-H7LEV6BJGH"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };

// import { initializeApp } from "firebase/app";
// import { getAuth, GoogleAuthProvider } from "firebase/auth";

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyBYcP7tBWc15Jo6uXkm_ny4kRrchzFY0c",
//   authDomain: "mernai-c3fe5.firebaseapp.com",
//   projectId: "mernai-c3fe5",
//   storageBucket: "mernai-c3fe5.appspot.com",
//   messagingSenderId: "630864019276",
//   appId: "1:630864019276:web:1e92c40383a255721fbfd9"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // Auth exports
// export const auth = getAuth(app);
// export const googleProvider = new GoogleAuthProvider();
