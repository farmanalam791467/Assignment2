import './Pages.css';

const Education = () => {
    const educationTimeline = [
        {
            degree: "B.Tech in Computer Science",
            institution: "Dhemaji Engineering College",
            year: "2024 - 2028",
            description: "Specialized in Artificial Intelligence and Advanced Web Systems."
        },
        {
            degree: "Assam Higher Secondary Education Council",
            institution: "Silapathar Science College",
            year: "2022 - 2024",
        },
        {
            degree: "Secondary School Leaving Certificate",
            institution: "Lord Macaulay HighSchool",
            year: "2017 - 2019",
        }
    ];

    return (
        <div className="page-container education-page">
            <h1 className="page-title">Educational Qualifications</h1>
            <div className="timeline">
                {educationTimeline.map((item, index) => (
                    <div className="timeline-item" key={index}>
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                            <h3>{item.degree}</h3>
                            <span className="timeline-year">{item.year}</span>
                            <h4>{item.institution}</h4>
                            <p>{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Education;
