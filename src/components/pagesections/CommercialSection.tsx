import React from 'react'

// #t=0.1 makes phones show the opening frame before the video is played
const commercialUrl = 'https://d3978e1lxwwpv4.cloudfront.net/advanced2026commercial.mp4#t=0.1'

const CommercialSection: React.FC = () => {
    return (
        <div id='commercial' className='section px-5 md:px-10 lg:px-20 bg-advancedNavyBlue text-white pb-20'>
            <div className='flex flex-col items-center py-10'>
                <h1 className='section-title mb-4 text-center'>Watch Our Commercial</h1>
                <h2 className='text-xl font-arial-narrow md:text-2xl text-gray-200 mb-6 text-center'>See the Care We Provide in 30 Seconds</h2>
                <video
                    controls
                    playsInline
                    preload='metadata'
                    aria-label='Advanced Healthcare Services 2026 commercial'
                    className='w-full max-w-4xl aspect-video rounded-lg shadow-lg'
                >
                    <source src={commercialUrl} type='video/mp4' />
                    Your browser does not support the video tag.
                </video>
            </div>
        </div>
    )
}

export default CommercialSection
