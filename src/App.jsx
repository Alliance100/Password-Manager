import { useState } from 'react';
import Navbar from './components/Navbar';
import Manager from './components/Manager';
import './App.css';

function App() { 
  return (
    <>
        <Navbar /> 
        <div className="app-background">
           <Manager/> 
        </div>
    </>
  )
}

export default App;