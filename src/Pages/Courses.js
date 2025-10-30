// import React from 'react';

function Courses() {
  // Sample data for courses
  const courses = [
    {
      id: 1,
      title: 'Introduction to Computer Science',
      code: 'ICS',
      description: 'Fundamental concepts of computer science, programming basics, and algorithms.',
    },
    {
      id: 2,
      title: 'software_developememt',
      code: 'SWD',
      description: 'This is the most trade in RWANDA.',
    },
    {
      id: 3,
      title: 'Building_constraction',
      code: 'BDC',
      description: 'this trade is also best cos many peaple are included.',
    },
  ];

  return (
    <div style={{ maxWidth: '900px', margin: '50px auto', padding: '20px', backgroundColor: '#25b92cff', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      <h1 style={{ textAlign: 'center', color: '#f8f9faff' }}>Available Courses</h1>
      {courses.map(course => (
        <div key={course.id} style={{
          backgroundColor: '#71b1a8ff',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          padding: '20px',
          marginBottom: '20px',
        }}>
          <h2 style={{ margin: '0 0 10px 0', color: '#2980b9' }}>{course.title} ({course.code})</h2>
          <p style={{ margin: '0' }}>{course.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Courses;