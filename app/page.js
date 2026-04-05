"use client";

import React, { useState, useEffect } from 'react';
import { supabase } from './utils/supabase';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import HomeSection from './components/HomeSection';
import DashboardSection from './components/DashboardSection';
import StrategiesSection from './components/StrategiesSection';
import TechniquesSection from './components/TechniquesSection';
import AboutSection from './components/AboutSection';
import ProfileSection from './components/ProfileSection';
import Login from './components/Login';

export default function Page() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [activeSection, setActiveSection] = useState('home-section');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Check active session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsAuthenticated(!!session);
      setUser(session?.user || null);
    });

    // Listen for auth events
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    setSidebarOpen(false); // Close sidebar on mobile after clicking
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  if (!isAuthenticated) {
    return <Login onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="app-container">
      <Sidebar 
        activeSection={activeSection} 
        onNavigate={handleNavigate} 
        sidebarOpen={sidebarOpen} 
        toggleSidebar={toggleSidebar}
      />
      
      <main className="main-content">
        <Header toggleSidebar={toggleSidebar} user={user} theme={theme} toggleTheme={toggleTheme} />
        
        <div className="sections-container">
          {activeSection === 'home-section' && (
            <section id="home-section" className="content-section active">
              <HomeSection onNavigate={handleNavigate} />
            </section>
          )}

          {activeSection === 'profile-section' && (
            <section id="profile-section" className="content-section active">
              <ProfileSection user={user} />
            </section>
          )}

          {activeSection === 'dashboard-section' && (
            <section id="dashboard-section" className="content-section active">
              <DashboardSection />
            </section>
          )}

          {activeSection === 'strategies-section' && (
            <section id="strategies-section" className="content-section active">
              <StrategiesSection />
            </section>
          )}

          {activeSection === 'techniques-section' && (
            <section id="techniques-section" className="content-section active">
              <TechniquesSection />
            </section>
          )}

          {activeSection === 'about-section' && (
            <section id="about-section" className="content-section active">
              <AboutSection />
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
