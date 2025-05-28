import React from 'react'
import './about.css'
import Photo from '../../assets/chanchal.png'

const About = () => {
    return (
        <>
            <div className='wrapper' id='about-wrapper'>
                <div className='text' id='about-info'>
                        <h1>About me</h1>
                        <img src= {Photo} alt="Chanchal Dhakal" id='picture' />
                        <p>
                            Hi, I’m Chanchal. I’m a registered counsellor, a passionate mental health advocate, and a proud cavoodle mum. My dog, Pasha, is not only my little shadow but also my emotional support and the absolute love of my life.<br/>
                            Therapy with me is human, honest, and grounded in connection. I believe in creating a space where you feel supported, understood, and never judged. My work is rooted in empathy, cultural sensitivity, and a deep respect for your unique story.<br/>
                            <h1> My Experience </h1>
                            I hold a postgraduate degree in counselling and have supported people from a wide range of backgrounds. My professional journey has allowed me to work in diverse roles, including:
                            <br/>
                            <dl>
                                <dt> <strong> Lifeline Australia </strong> </dt>
                                <dd>Volunteering as a Digital Crisis Supporter, I provided emotional support to people during some of their most difficult moments.</dd>
                            </dl>
                            <br/>
                            <dl>
                                <dt> <strong> TAFE NSW – Adult English and Migration Program </strong> </dt>
                                <dd>I supported newly arrived migrants with language skills and emotional adjustment as they began building their lives in Australia.</dd>
                            </dl>
                            <br/>
                            <dl>
                                <dt> <strong> University of Wollongong </strong> </dt>
                                <dd>As an international student mentor, I helped students navigate the challenges of living, studying, and adapting to a new culture.</dd>
                            </dl>
                            <br/>
                            <dl>
                                <dt> <strong> One Door Mental Health </strong> </dt>
                                <dd>In my current role, I provide psychosocial support to people living with complex mental health challenges. This includes emotional support and practical help with housing, community connection, daily routines, and goal setting.</dd>
                            </dl>
                            <br/>
                            My work goes beyond traditional counselling. Sometimes healing also involves solving real-life problems, and I’m here to support you with both.
                        </p>
                </div>
            </div>
        </>
    )
}

export default About