import React, { useState } from 'react'

const Contacts = ({ dark }) => {

    const [message, setMessage] = useState("")
    const [submitted, setSubmitted] = useState(false)

    const submit = async (e) => {
        e.preventDefault()
        const formData = new FormData(e.target);

        const res = await fetch("https://api.web3forms.com/submit", {
            method: 'POST',
            body: formData,
        })
        const data = await res.json();

        if (data.success) {
            setMessage("🎉Hurray 🎊 form submitted succesfully🎉")
            e.target.reset();
            setSubmitted(true)
        } else {
            setMessage('Something went wrong, try again')
        }

    }

    return (
        <>
            <div className={`${dark ? 'bg-black text-white' : 'bg-zinc-100 text-black'} flex flex-col h-full justify-center items-center`}>

                <p className='text-lg'>Get In Touch</p>
                <h1 className='text-5xl font-extrabold mb-5'>Contact Me</h1>
                <div className='flex flex-col p-4 md:w-180 gap-4 mt-2 justify-around items-center rounded-4xl border-2'>
                    <div className='flex flex-row '>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#666666"><path d="M4,20q-0.82,0-1.41-0.59T2,18V6Q2,5.18 2.59,4.59T4,4H20q0.83,0 1.41,0.59Q22,5.18 22,6V18q0,0.82-0.59,1.41T20,20H4Zm8-7L4,8V18H20V8l-8,5Zm0-2l8-5H4l8,5ZM4,8V6V8V18V8Z" /></svg>
                        <p>shivanshagrawal24@gmail.com</p>
                    </div>
                    <div className='flex '>
                        <a target='_blank' href='https://github.com/shivanshagrawal24'>
                            <img className='w-6 h-6 objext-cover rounded-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBvQjbLAmwjink00Ll5Jiq1tTRhFLexZ6ad6M5GHOE9A&s=10" alt="Linkedin" />
                        </a>
                        <p>Shivansh</p>
                    </div>
                    {!submitted && (
                        <div>

                            <h1 className='flex justify-center items-center font-bold text-2xl'>Fill it for any query</h1>


                            <form onSubmit={submit} className='p-2 w-80 md:w-150 h-80 flex flex-col' action="https://api.web3forms.com/submit" method="post">
                                <input type="hidden" name="access_key" value="8c3ff892-8d22-49d8-88f4-dec39f7dbfe0"></input>
                                <div className='flex '>
                                    <label className='p-1 m-1 w-40' htmlFor="user_name">Full Name</label>
                                    <input className='border p-1 m-1 w-100' type="text" id="user_name" name="user_name" required />
                                </div>
                                <div className='flex '>
                                    <label className=' p-1 m-1 w-40' htmlFor="user_email">Email</label>
                                    <input className='border p-1 m-1 w-100' type="email" id="user_email" name="user_email" required />
                                </div>
                                <div className='flex '>
                                    <label className=' p-1 m-1 w-40' htmlFor="user_no">Number</label>
                                    <input className='border p-1 m-1 w-100' type="numeric" id="user_no" name="user_no" required />
                                </div>
                                <div className='flex '>
                                    <label className=' p-1 m-1 w-40' htmlFor="user_msg">Comment</label>
                                    <input className='border p-1 m-1 w-100 ' type="text" id="user_msg" name="user_msg" required />
                                </div >
                                <button className='active:scale-95 cursor-pointer border m-5 h-15 bg-zinc-700 text-white rounded-3xl text-3xl' type="submit">Send</button>
                            </form>
                        </div>
                    )}
                    <p className='flex justify-center items-center font-bold'>{message}</p>

                </div>
            </div>
        </>
    )
}

export default Contacts
