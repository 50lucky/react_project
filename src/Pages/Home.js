import React from 'react';

function Home() {
  return (
    <div style={{
      textAlign: 'center',
      padding: '50px',
      backgroundColor: '#21d411ff',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      <h1 style={{ color: '#04072eff' }}>Welcome to the Smart Campus Portal</h1>
      <p style={{ fontSize: '2em', color: '#0b0b0cff' }}>
        Your one-stop solution for managing campus activities, accessing resources, and staying connected with the campus community.
      </p>
      <p style={{ fontSize: '1.5em', marginTop: '20px', color: '#0a0527ff' }}>
        Explore our features to streamline your academic journey and enhance your campus experience.
      </p>
      <button style={{
        marginTop: '30px',
        padding: '12px 24px',
        fontSize: '1em',
        borderRadius: '5px',
        border: 'none',
        backgroundColor: '#2980b9',
        color: '#fff',
        cursor: 'pointer',
        transition: 'background-color 0.3s'
      }}
      onMouseOver={(e) => e.target.style.backgroundColor='#3498db'}
      onMouseOut={(e) => e.target.style.backgroundColor='#2980b9'}
      >
        Get Started
      </button>
    </div>
  );
}

export default Home;
