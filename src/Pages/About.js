// import React from 'react';

function About() {
  return (
    <div style={{
      maxWidth: '800px',
      margin: '50px auto',
      padding: '20px',
      backgroundColor: '#e0500dff',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    }}>
      <h1 style={{ color: '#2c3e50', textAlign: 'center' }}>About the Smart Campus Portal</h1>
      
      <section style={{ marginTop: '30px' }}>
        <h2 style={{ color: '#34495e' }}>Main Objectives</h2>
        <ul style={{ lineHeight: '1.6', fontSize: '1.1em' }}>
          <li>To provide a centralized platform for managing campus activities and resources.</li>
          <li>To enhance communication and engagement among students, faculty, and staff.</li>
          <li>To streamline administrative processes and improve efficiency.</li>
          <li>To promote a smart and connected campus environment using digital tools.</li>
        </ul>
      </section>
      
      <section style={{ marginTop: '30px' }}>
        <h2 style={{ color: '#34495e' }}>Our Mission</h2>
        <p style={{ fontSize: '1.1em', lineHeight: '1.6' }}>
          Our mission is to create an innovative, accessible, and user-friendly platform that empowers the campus community. We aim to facilitate seamless access to information, improve operational efficiency, and foster a collaborative environment that supports academic excellence and campus development.
        </p>
      </section>
    </div>
  );
}

export default About;