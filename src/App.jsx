import { useState } from 'react';

function App() {
  // Your own content
  const contactInfo = {
    address: "Barangay Del Pilar, Paralaya Street City of San Fernando Pampanga",
    phone: "0994 055 9350",
    email: "jltyabut.student@ua.edu.ph",
  };

  const profile = `Experienced leader with strong background in guiding teams,
  managing complex projects, and achieving strategic objectives. Excel in developing efficient processes, ensuring high standards, and aligning efforts with organizational goals. Known for collaborative approach and commitment to excellence.`;

  const education = [
    {
      degree: "Bachelor of Science in Information Technology",
      school: "University of the Assumption",
      location: "San Fernando City, Pampanga",
    },
  ];

  const experience = [
    {
      title: "UX/UI Designer",
      company: "Creative Digital Agency",
      location: "San Fernando, Province Of Pampanga, Philippines",
      period: "2021 - 2024",
      responsibilities: [
        "Designed user-centric interfaces for mobile and web applications, creating wireframes, mockups, and prototypes.",
        "Conducted user research and usability testing to gather feedback and iterate on designs.",
        "Maintained and expanded the company's design system to ensure brand consistency.",
      ],
    },
    {
      title: "Cybersecurity Analyst",
      company: "SecureNet Philippines",
      period: "2020 - Current",
      responsibilities: [
        "Monitored network traffic for security incidents and investigated potential threats.",
        "Conducted vulnerability assessments and penetration testing on company assets.",
        "Developed and implemented security policies and procedures to protect sensitive data.",
      ],
    },
  ];

  const skills = [
    "Proficient in JavaScript, Python, and Java",
    "Skilled in back-end development with Node.js, Django, and Spring Boot",
    "Knowledgeable in mobile development for iOS (Swift) and Android (Kotlin)",
    "Certified Project Management Professional (PMP)",
    "Excellent problem-solving and analytical abilities",
  ];

  // Components
  const Sidebar = () => (
    <div className="sidebar">
      <div className="photo-container">
        {/*
          HOW TO ADD YOUR PHOTO:
          1. Add your image (e.g., 'my-photo.jpg') to the 'public' folder of your React project.
          2. Replace the 'src' value below with the path to your image, like '/my-photo.jpg'.
        */}
        <img
          src="public/my-photo.png"
          alt="Jeric Lleyton Yabut"
          className="photo"
        />
      </div>
      <h2 className="name">Jeric Lleyton Yabut</h2>
      <h3 className="title">A results-driven leader skilled in team management, project execution, and strategic planning.</h3>
      <div className="section">
        <h4>Contact</h4>
        <p><strong>Address:</strong> {contactInfo.address}</p>
        <p><strong>Phone:</strong> {contactInfo.phone}</p>
        <p><strong>E-mail:</strong> {contactInfo.email}</p>
      </div>
      <div className="section">
        <h4>Skills</h4>
        <ul>
          {skills.map((skill, i) => (
            <li key={i}>{skill}</li>
          ))}
        </ul>
      </div>
    </div>
  );

  const MainContent = () => (
    <div className="main">
      <section>
        <h2>Education</h2>
        {education.map((edu, index) => (
          <div key={index} className="education-item">
            <p className="degree">{edu.degree}</p>
            <p className="school">{edu.school} - {edu.location}</p>
          </div>
        ))}
      </section>
      <section>
        <h2>Experience</h2>
        {experience.map((job, index) => (
          <div key={index} className="job">
            <h3 className="job-title">{job.title}</h3>
            <p className="company">{job.company} - {job.period}</p>
            {job.responsibilities && (
              <ul>
                {job.responsibilities.map((resp, i) => (
                  <li key={i}>{resp}</li>
                ))}
              </ul>
            )}
            {job.location && <p className="location">{job.location}</p>}
          </div>
        ))}
      </section>
    </div>
  );

  return (
    <div className="container">
      <Sidebar />
      <MainContent />
      <style jsx>{`
        * {
          box-sizing: border-box;
        }
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background-color: #f4f4f4;
        }
        .container {
          display: flex;
          font-family: 'Helvetica Neue', Arial, sans-serif;
          max-width: 1050px;
          margin: 30px auto;
          box-shadow: 0 0 15px rgba(0,0,0,0.1);
          border-radius: 8px;
          overflow: hidden;
        }
        .sidebar {
          background-color: #2c3e50; /* Darker, more modern blue */
          color: white;
          padding: 25px;
          width: 300px;
        }
        .photo-container {
          display: flex;
          justify-content: center;
          margin-bottom: 20px;
        }
        .photo {
          width: 400px;
          height: 250px;
          border-radius: 50%;
          border: 4px solid #3498db; /* Blue accent border */
          object-fit: cover; /* This ensures your photo isn't stretched */
        }
        .name {
          font-size: 28px;
          font-weight: bold;
          text-align: center;
          margin: 10px 0 5px 0;
        }
        .title {
          font-size: 14px;
          text-align: center;
          font-style: italic;
          color: #bdc3c7; /* Lighter text color */
          margin-top: 5px;
        }
        .section {
          margin-top: 25px;
        }
        h4 {
          margin-bottom: 10px;
          font-size: 16px;
          border-bottom: 2px solid #3498db;
          padding-bottom: 5px;
        }
        .main {
          padding: 25px;
          flex: 1;
          background-color: #ffffff;
        }
        h2 {
          font-size: 20px;
          color: #2c3e50;
          border-bottom: 2px solid #2c3e50;
          padding-bottom: 5px;
          margin-bottom: 15px;
        }
        .education-item {
          margin-bottom: 15px;
          color: #000;
        }
        .degree {
          font-weight: bold;
          font-size: 16px;
        }
        .school {
          font-style: italic;
          color: #555;
        }
        .job {
          margin-bottom: 25px;
        }
        .job-title {
          font-weight: bold;
          margin: 0;
          font-size: 18px;
          color: #063b5eff;
        }
        .company {
          font-size: 14px;
          margin: 2px 0 10px 0;
          font-weight: bold;
          color: #7f8c8d;
        }
        .location {
          font-size: 14px;
          font-style: italic;
          color: #7f8c8d;
          margin-top: -5px;
          margin-bottom: 10px;
        }
        ul {
          padding-left: 20px;
        }
        li {
          margin-bottom: 8px;
          line-height: 1.4;
          color: #241c1cff;
        }
      `}</style>
    </div>
  );
}

export default App;

