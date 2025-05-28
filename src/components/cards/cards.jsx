import React from 'react'
import './cards.css'
import Photo from '../../assets/chanchal.png'
import { Link } from 'react-router-dom'


const Cards = () => {
    return (
        <>
            <div className="cards">
                <div className="card" id='one'>
                    <div className="content">
                        <div className="num">
                            <h1>1.</h1>
                        </div>
                        <div className="heading">
                            <h2>Cognitive Behaviourial Therapy (CBT)</h2>
                        </div>
                        <div className="desc">
                            <p>CBT helps you recognize negative thought patterns and shift them toward healthier, more balanced thinking and behavior.</p>
                        </div>
                        <div className="btn">
                            <button><p>Read More</p></button>
                        </div>
                    </div>
                </div>
                <div className="card" id='two'>
                    <div className="content">
                        <div className="num">
                            <h1>2.</h1>
                        </div>
                        <div className="heading">
                            <h2>Dialectical Behaviour Therapy (DBT)</h2>
                        </div>
                        <div className="desc">
                            <p>DBT offers tools for managing intense emotions, building mindfulness, and creating healthier ways to relate and cope.</p>
                        </div>
                        <div className="btn">
                            <button><p>Read More</p></button>
                        </div>
                    </div>
                </div>
                <div className="card" id='three'>
                    <div className="content">
                        <div className="num">
                            <h1>3.</h1>
                        </div>
                        <div className="heading">
                            <h2>Solution - Focused Therapy</h2>
                        </div>
                        <div className="desc">
                            <p>This practical approach focuses on your strengths and helps you take clear, positive steps toward meaningful change.</p>
                        </div>
                        <div className="btn">
                            <button><p>Read More</p></button>
                        </div>
                    </div>
                </div>
                <div className="card" id='four'>
                    <div className="content">
                        <div className="num">
                            <h1>4.</h1>
                        </div>
                        <div className="heading">
                            <h2>Strength - Based Approaches</h2>
                        </div>
                        <div className="desc">
                            <p>We focus on what’s strong, not what’s wrong—tapping into your inner strengths to support growth and resilience.</p>
                        </div>
                        <div className="btn">
                            <button><p>Read More</p></button>
                        </div>
                    </div>
                </div>    
            </div>
            <div className="cards">
                <div className="card" id='five'>
                    <div className="content">
                        <div className="heading">
                            <h2>My Approach</h2>
                        </div>
                        <div className="desc">
                            <p>My approach to therapy is trauma-informed, culturally sensitive, and person-centred. I see you as a whole person — not a diagnosis or a problem to fix. Every session is shaped by your story, your pace, and what matters most to you.</p>
                        </div>
                        <div className="btn">
                            <Link to='/my-approach'>
                                <button><p>Read More</p></button>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="card" id='six'>
                        <img src= {Photo} alt="Chanchal Dhakal" id='picture' />
                </div>
                <div className="card" id='seven'>
                    <div className="content">
                        <div className="heading">
                            <h2>About me</h2>
                        </div>
                        <div className="desc">
                            <p>
                            Hi, I’m Chanchal. I’m a registered counsellor, a passionate mental health advocate, and a proud cavoodle mum. My dog, Pasha, is not only my little shadow but also my emotional support and the absolute love of my life.
                            </p>
                        </div>
                        <div className="btn">
                            <Link to='/about-me'>
                                <button><p>Read More</p></button>
                            </Link>
                        </div>
                    </div>
                </div>    
            </div>    
        </>
    )
}

export default Cards