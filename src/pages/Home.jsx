import React from 'react'
import '../scss/Home.scss'
import Pfp from '../images/Pa.jpg'
import Navbar from '../components/Navbar'
import Card from '../components/Card'
import { Link } from 'react-router-dom'

function Home() {
    return (
        <>

            <div className="home ">
                <Navbar />
                <Card />
                <div className="sub-container">

                    <div className="inner-container inner-mob">
                        <div className="container mob-screen">
                            <div>
                                <img src={Pfp} alt="" />
                            </div>
                            <div className='clr py-3'><h1 className='fw-bolder p-0 m-0 '>Prayag Adhikari</h1></div>
                            <div className='py-3 '><p className='text-light fw-light fs-5 p-0 m-0 '>A Design enthusiast<a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', fontSize: 'inherit', textDecoration: 'none' }}>.</a></p></div>
                            <div>
                                <ul className='d-flex list-unstyled  m-0 p-0 justify-content-evenly gap-4'>
                                    <li><a href="https://www.linkedin.com/in/adhikariprayag/" target='_blank' rel="noopener noreferrer" title="LinkedIn"><i className="ri-linkedin-line"></i></a></li>
                                    <li><a href="https://github.com/adhikariprayag" target='_blank' rel="noopener noreferrer" title="GitHub"><i className="ri-github-line"></i></a></li>
                                    <li>
                                        <a href="https://devpost.com/adhikariprayag1" target='_blank' rel="noopener noreferrer" title="Devpost">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ verticalAlign: 'middle', marginTop: '-4px' }}>
                                                <path d="M6.002 1.61L0 12.004 6.002 22.39h11.996L24 12.004 17.998 1.61zm1.593 4.084h3.947c3.605 0 6.276 1.695 6.276 6.31 0 4.436-3.21 6.302-6.456 6.302H7.595zm2.517 2.449v7.714h1.241c2.646 0 3.862-1.55 3.862-3.861.009-2.569-1.096-3.853-3.767-3.853Z"/>
                                            </svg>
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div className='pt-4 '>
                                <div className='btn-out'><Link to="/contact" className='button'>Let's Talk</Link></div>
                            </div>
                            <div>
                                <p className='pt-4 fw-lighter text-secondary m-0 '>© a Y<i className="ri-eye-line"></i>GA creation</p>
                            </div>
                            <div className="col-lg-12 d-flex justify-content-end w-100 ">
                                <div style={{ cursor: "pointer" }} onClick={(e) => { e.currentTarget.closest('.sub-container').scrollBy({ top: window.innerHeight, behavior: 'smooth' }) }} className="pj-btn py-1  text-end animate__animated animate__fadeInDown animate__slower animate__infinite"><i className="ri-arrow-down-line"></i></div>
                            </div>

                        </div>
                    </div>
                    <div className="inner-container">
                        <div className="container-main animate__animated animate__pulse">
                            <div className="row g-3">
                                <div className="col-lg-12">
                                    <div class="marquee">
                                        <p className='fs-5'> Web Designer • Web Developer • Graphic Designer</p>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className='text-light status'><i className="ri-home-2-line"></i> HOME</div>
                                </div>
                            </div>
                            <div className="row text-light py-4 py-md-5 g-md-5 g-2 ">
                                <div className="col-lg-12 fs-1 fw-bold ">
                                    Hello! I am <span className="clr">Prayag </span>, a design enthusiast<a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', fontSize: 'inherit', textDecoration: 'none' }}>.</a>
                                </div>
                                <div className="col-lg-12 fw-light fs-5 py-3 py-md-0">
                                    I am currently a undergraduate student majoring in Computer Science and Business Analytics.
                                </div>
                                <div className='prj-btn'>
                                    <div className='col-lg-11 py-0 d-flex justify-content-end align-items-center gap-4'>
                                        <span className='fs-6 fw-light text-uppercase '>My Projects:</span>
                                        <Link to='/portfolio' className='text-decoration-none '><div className="pj-btn text-end "><i className="ri-tv-2-line"></i></div></Link>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Home