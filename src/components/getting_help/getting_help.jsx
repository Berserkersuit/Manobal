import React from 'react'
import './getting_help.css'
import Ellipse1 from '../../assets/ellipse1.png'
import Ellipse2 from '../../assets/ellipse2.png'
import Ellipse3 from '../../assets/ellipse3.png'
import Ellipse4 from '../../assets/ellipse4.png'
import Ellipse5 from '../../assets/ellipse5.png'

const Help = () => {
    return (
        <>
            <div className="wrapper" id='help-wrapper'>
                        <div className="text" id='help-text'>
                            <h1>Getting Help</h1>
                            <p>You don’t have to face things alone. Whether you're struggling with emotions, relationships, or life changes, support is available. Below are some common concerns I help clients work through with care and compassion.</p>
                        </div>
                    <div className='balls'>
                        <div className='ball-elements'>
                            <img src={Ellipse1} alt="Ellipse 1"/>
                            <p>Relationship challenges</p>
                        </div>
                        <div className='ball-elements'>
                            <img src={Ellipse2} alt="Ellipse 2" />
                            <p>Ongoing mental health recovery</p>
                        </div>
                        <div className='ball-elements'>
                            <img src={Ellipse3} alt="Ellipse 3" />
                            <p>Cultural identity</p>
                        </div>
                        <div className='ball-elements' id='ball-four'>
                            <img src={Ellipse4} alt="Ellipse 4" />
                            <p>Grief and loss</p>
                        </div>
                        <div className='ball-elements'>
                            <img src={Ellipse5} alt="Ellipse 5" />
                            <p>Life Transitions</p>
                        </div>
                    </div>
                    <div className='read-more' id='help-read-more'>
                        <button><p></p></button>
                    </div>
            </div>
        </>
    )
}

export default Help