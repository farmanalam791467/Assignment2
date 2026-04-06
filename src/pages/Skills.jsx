import { useState, useEffect } from 'react';
import './Pages.css';

const Skills = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const skillsList = ["React", "JavaScript", "HTML/CSS", "Node.js", "Git & GitHub", "UI/UX Design"];

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch('https://jsonplaceholder.typicode.com/users');
                const data = await res.json();
                setUsers(data);
            } catch (err) {
                console.error("Failed to fetch developers:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    return (
        <div className="page-container skills-page">
            <h1 className="page-title">Skills & Network</h1>

            <div className="skills-section">
                <h2>My Technical Skills</h2>
                <div className="skills-grid">
                    {skillsList.map((skill, index) => (
                        <div className="skill-card" key={index}>{skill}</div>
                    ))}
                </div>
            </div>

            <div className="network-section">
                <h2>My Network (From API)</h2>
                {loading ? (
                    <p>Loading users...</p>
                ) : (
                    <div className="users-grid">
                        {users.map((user) => (
                            <div className="user-card" key={user.id}>
                                <h3>{user.name}</h3>
                                <p className="user-handle">@{user.username}</p>
                                <a href={`mailto:${user.email}`}>{user.email}</a>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Skills;
