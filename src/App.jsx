// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Header from './components/Header'; 
import Logos from "./components/CompanyLogo";
import Service from "./components/Services";
import Proposals from "./components/Proposal";
import CaseStudy from './components/CaseStudy';
import Working from "./components/WorkingProcess";
import Team from "./components/Team";
import Footer from "./components/footer";
import ServicesDashboard from './components/ServicesDashboard';

import "./index.css";

function Home() {
  return (
    <>
      <div className="container-fluid px-4 py-4 app-container">
        <Navbar />
        <Header />
        <Logos />
        <Service />
        <Proposals />
        <CaseStudy />
        <Working />
        <Team />
      </div>
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<ServicesDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;