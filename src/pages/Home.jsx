import { useState } from 'react';
import './Pages.css';

const Home = () => {
    const [count, setCount] = useState(0);

    return (
        <div className="page-container home-page">
            <div className="hero-section">
                <h1 className="page-title hero-title">Hi, I'm Farman Alam</h1>
                <div className="bio-section">
                    <p className="bio-text">
                        My name is Farman Alam, and I am a 20-year-old BTech student with a strong interest in technology and programming. I am passionate about learning new skills, especially in areas like web development and game development. I enjoy solving problems and continuously improving my knowledge.
                    </p>
                    <p className="bio-text" style={{ marginTop: '15px' }}>
                        I consider myself a hardworking and dedicated person who is always ready to take on new challenges. I believe in staying consistent and focused on my goals. Apart from academics, I am also interested in creative work like making videos and exploring new ideas.
                    </p>
                    <p className="bio-text" style={{ marginTop: '15px' }}>
                        My goal is to build a successful career in the tech field and develop innovative projects that can make a positive impact.
                    </p>
                </div>
                <div className="counter-section">
                    <div className="counter-display">
                        Interactive Count: <span className="counter-value">{count}</span>
                    </div>
                    <div className="counter-controls" style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '15px', flexWrap: 'wrap' }}>
                        <button className="btn-primary" onClick={() => setCount(c => c + 1)}>
                            Increment
                        </button>
                        <button className="btn-secondary" onClick={() => setCount(c => c - 1)} style={{ backgroundColor: '#6c757d', color: 'white', padding: '10px 20px', borderRadius: '5px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                            Decrement
                        </button>
                        <button className="btn-danger" onClick={() => setCount(0)} style={{ backgroundColor: '#dc3545', color: 'white', padding: '10px 20px', borderRadius: '5px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                            Reset
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
