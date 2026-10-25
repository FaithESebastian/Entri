import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const name = "Alice";
const isLoggedIn = true;

function App() {
 return (
 <div>
 <h1>Hello, {name}!</h1> {/* variable */}
 {isLoggedIn && <p>Welcome back!</p>} {/* conditional */}
 </div>
 );
}

export default App
