import React from 'react'

import { FaLinkedin } from "react-icons/fa"
import { FaFacebook } from "react-icons/fa"
import { SiIndeed } from "react-icons/si"



interface ContactSectionProps {
    whiteAlternate?: boolean
}

const ContactSection: React.FC<ContactSectionProps> = ({whiteAlternate}) => {

    const apiKey = import.meta.env.VITE_REACT_APP_GOOGLE_MAPS_API_KEY || ''
    const contactSectionColorStyle = whiteAlternate ? 'bg-white text-advancedNavyBlue' : 'bg-advancedNavyBlue text-white'
    const linkStyle = whiteAlternate ? 'text-blue-500' : 'text-blue-300'
    const sectionTitleStyle = whiteAlternate ? 'text-black section-title' : 'section-title'

    
    return (
        <div className={`section ${contactSectionColorStyle} px-5 md:px-10 lg:px-20 pb-20`}>
            <div className='flex flex-col'>
                <div className='flex justify-center py-10'>
                    <h1 className={`${sectionTitleStyle}`}>Contact Us</h1>
                </div>
                <div>
                    <div className='mx-auto grid w-full max-w-xl md:max-w-5xl gap-10 md:grid-cols-2 lg:gap-16 md:items-center'>
                        <iframe
                            height="400px"
                            loading="lazy"
                            src={`https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=Advanced+Healthcare+Services+Springfield`}
                            className='w-full rounded-lg'
                        >
                        </iframe>
                        <div className='contact-info'>
                            <h2 className='mb-1 font-bold'>Advanced Healthcare Services LLC.</h2>
                            <p className='pb-3'>3900 Pintail Drive, Suite A <br /> Springfield, IL 62711</p>
                            <h2>Phone:</h2>
                            <p className='pb-3'><a href='tel:+12177266956' className={linkStyle}>(217) 726-6956</a></p>
                            <h2>Fax:</h2>
                            <p className='pb-3'><a href='tel:+12177267082' className={linkStyle}>(217) 726-7082</a></p>
                            <h2>Email:</h2>
                            <p className='pb-3'><a href='mailto:info@ahsllc.org' className={linkStyle}>info@ahsllc.org</a></p>
                            <h2>Hours:</h2>
                            <p>Monday - Friday: 8:00 AM to 4:30 PM</p>
                            <p className='pb-3'>Saturday - Sunday: On Call</p>
                            <div className='flex'>
                                <a href='https://www.linkedin.com/company/advanced-healthcare-services-llc/posts/?feedView=all' target='_blank' rel='noreferrer' className='mr-3'>
                                    <FaLinkedin size={24} className='hover:text-blue-300' />
                                </a>
                                <a href='https://www.facebook.com/AHSLLC.ORG' target='_blank' rel='noreferrer' className='mr-3'>
                                    <FaFacebook size={24} className='hover:text-blue-300' />
                                </a>
                                <a href='https://www.indeed.com/cmp/Advanced-Healthcare-Services-LLC/jobs' target='_blank' rel='noreferrer'>
                                    <SiIndeed size={24} className='hover:text-blue-300' />
                                </a>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default ContactSection