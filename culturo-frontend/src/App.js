import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CulturoLogin from './pages/CulturoLogin';
import CulturoHome from './pages/CulturoHome';
import Profile from './pages/Profile';
import './App.css';

function App() {
  return(
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Login & Home Routes */}
          <Route index element={<CulturoLogin/>}/>
          <Route path="/login" element={<CulturoLogin/>}/>
          <Route path="/home" element={<CulturoHome/>}/>
          
          {/* Profile Route */}
          <Route path="/profile" element={<Profile/>}/>
          
          {/* Placeholder Routes - Coming Soon */}
          <Route path="/travel" element={
            <div style={{padding: '40px', minHeight: '100vh', background: '#f5f7fa'}}>
              <div style={{maxWidth: '800px', margin: '0 auto', background: 'white', padding: '60px', borderRadius: '15px', textAlign: 'center'}}>
                <h1 style={{color: '#1a1a2e', marginBottom: '20px'}}>✈️ Travel Blog</h1>
                <p style={{color: '#666', fontSize: '1.2rem', marginBottom: '30px'}}>
                  Coming soon - Discover cultural destinations and create itineraries!
                </p>
                <a href="/home" style={{
                  padding: '12px 30px',
                  background: 'linear-gradient(135deg, #8B0000, #B8860B)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: '600',
                  display: 'inline-block'
                }}>
                  Back to Home
                </a>
              </div>
            </div>
          }/>
          
          <Route path="/businesses" element={
            <div style={{padding: '40px', minHeight: '100vh', background: '#f5f7fa'}}>
              <div style={{maxWidth: '800px', margin: '0 auto', background: 'white', padding: '60px', borderRadius: '15px', textAlign: 'center'}}>
                <h1 style={{color: '#1a1a2e', marginBottom: '20px'}}>🏪 Black-Owned Businesses</h1>
                <p style={{color: '#666', fontSize: '1.2rem', marginBottom: '30px'}}>
                  Coming soon - Support Black-owned businesses in your area!
                </p>
                <a href="/home" style={{
                  padding: '12px 30px',
                  background: 'linear-gradient(135deg, #8B0000, #B8860B)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: '600',
                  display: 'inline-block'
                }}>
                  Back to Home
                </a>
              </div>
            </div>
          }/>
          
          {/* 404 Page */}
          <Route path="*" element={
            <div style={{padding: '40px', minHeight: '100vh', background: '#f5f7fa', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{maxWidth: '600px', background: 'white', padding: '60px', borderRadius: '15px', textAlign: 'center'}}>
                <h1 style={{fontSize: '4rem', color: '#8B0000', marginBottom: '20px'}}>404</h1>
                <h2 style={{color: '#1a1a2e', marginBottom: '20px'}}>Page Not Found</h2>
                <p style={{color: '#666', marginBottom: '30px'}}>
                  This page doesn't exist in Culturo.
                </p>
                <a href="/home" style={{
                  padding: '12px 30px',
                  background: 'linear-gradient(135deg, #8B0000, #B8860B)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: '600',
                  display: 'inline-block'
                }}>
                  Go to Home
                </a>
              </div>
            </div>
          }/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App;