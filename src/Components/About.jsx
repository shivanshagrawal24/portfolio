import React from 'react'
import pic from '/src/assets/Pic.png'

const About = ({dark}) => {
    return (
        <>
            <div className={`${dark ? 'bg-black text-white' : 'bg-zinc-100 text-black'}`}>
                <div className='flex flex-col justify-center items-center'>
                    <p>Get to know more</p>
                    <h1 className='text-5xl font-extrabold'>About Me</h1>

                </div>
                <div className='flex flex-col md:flex-row my-2 md:my-3 mx-2 w-full h-full md:h-120'>
                    <img className='w-70  md:object-cover h-100 mb-6 gap-2 mx-auto md:ml-30 mt-10 rounded-3xl' src={pic} alt="" />
                    <div className='flex flex-col items-center justify-center gap-10 '>
                        <div className='flex flex-col md:flex-row  gap-10 '>
                            <div className='w-80 lg:w-80 md:w-50 h-40 rounded-3xl border-2'>
                                <div className='flex justify-center items-center m-2' >
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" height="40px" width="40px" fill="#434343"><path d="M6.11,32.22V12.78V32.22q0-1.08 0-0.81t0,0.81Zm0,2.78q-1.12,0-1.95-0.83T3.33,32.22V12.78q0-1.12 0.83-1.95T6.11,10h7.22V6.11q0-1.1 0.83-1.94t1.95-0.84h7.78q1.12,0 1.95,0.84t0.83,1.94V10h7.22q1.12,0 1.95,0.83t0.83,1.95V21.4q-0.64-0.49-1.32-0.87t-1.46-0.7V12.78H6.11V32.22H19.32q0.15,0.74 0.4,1.43T20.32,35H6.11Zm10-25h7.78V6.11H16.11V10Zm8.15,25.74q-2.4-2.4-2.4-5.74t2.4-5.74T30,21.86t5.74,2.4T38.14,30t-2.4,5.74T30,38.14t-5.74-2.4Zm6.49-5.91v-5H29.03v5.55l3.94,3.73l1.14-1.14l-3.36-3.14Z" /></svg>

                                </div>
                                <h1 className='flex justify-center items-center font-bold'>Experience</h1>
                                <p className='flex justify-center items-center '>2+ years</p>
                                <p className='flex justify-center items-center '>Frontend Developer</p>
                            </div>
                            <div className='w-80 lg:w-80 md:w-50 h-40 rounded-3xl border-2'>
                                <div className='flex justify-center items-center m-2' >
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" height="40px" width="40px" fill="#434343"><path d="M19.97,35L8.03,28.47v-10L1.67,15L19.97,5L38.33,15V28.25H35.56V16.58l-3.64,1.89v10L19.97,35Zm0-13.17L32.53,15L19.97,8.25L7.47,15l12.5,6.83Zm0,10.01l9.17-5.03V20.06L19.97,25l-9.17-5v6.82l9.17,5.03ZM20,21.83Zm-0.03,3.31Zm0,0Z" /></svg>

                                </div>
                                <h1 className='flex justify-center items-center font-bold'>Education</h1>
                                <p className='flex justify-center items-center '>B.Tech</p>
                                <p className='flex justify-center items-center '>Bachelor's Degree</p>

                            </div>
                        </div>
                        <div className='flex md:ml-30'>
                            <p>I'm a passionate Frontend Developer with a strong foundation in HTML, CSS, JavaScript, and React. I love creating responsive, user-friendly web applications, solving problems, and turning creative ideas into engaging digital experiences while continuously learning and improving my development skills.</p>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default About
