// import React from 'react';

function Students() {
  // Sample data for registered students
  const students = [
    { id: 1, name: 'Rukundo Lucky', program: 'software_development', year: '3th Year' },
    { id: 2, name: 'Manzi Frade', program: 'Electrical Engineering', year: '4rd Year' },
    { id: 3, name: 'Mugabo derrik', program: 'Business Administration', year: '5th Year' },
  ];

  return (
    <div style={{ maxWidth: '900px', margin: '50px auto', padding: '20px', backgroundColor: '#6fe90bff', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      <h1 style={{ textAlign: 'center', color: '#070707ff' }}>Registered Students</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr>
            <th style={tableHeaderStyle}>ID</th>
            <th style={tableHeaderStyle}>Name</th>
            <th style={tableHeaderStyle}>Program</th>
            <th style={tableHeaderStyle}>Year</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td style={tableCellStyle}>{student.id}</td>
              <td style={tableCellStyle}>{student.name}</td>
              <td style={tableCellStyle}>{student.program}</td>
              <td style={tableCellStyle}>{student.year}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const tableHeaderStyle = {
  borderBottom: '2px solid #620f6dff',
  padding: '10px',
  textAlign: 'left',
  backgroundColor: '#0c5becff',
};

const tableCellStyle = {
  borderBottom: '1px solid #f01124ff',
  padding: '10px',
};

export default Students;