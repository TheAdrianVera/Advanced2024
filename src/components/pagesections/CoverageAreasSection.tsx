import React, { useState } from 'react'

const CoverageAreasSection: React.FC = () => {
    const [currentCoverageId, setCurrentCoverageId] = useState('')
    const [isFading, setIsFading] = useState(false)

    const handleMouseEnter = (id: string) => {
        setIsFading(true)
        setTimeout(() => {
            setCurrentCoverageId(`-${id.toLowerCase().replace(/\s+/g, '-')}`)
            setIsFading(false)
        }, 130) // Half of the transition duration
    }

    const handleMouseLeave = () => {
        setIsFading(true)
        setTimeout(() => {
            setCurrentCoverageId('')
            setIsFading(false)
        }, 130) // Half of the transition duration
    }
    
    const coverageLocations = [
        "Brown",
        "Cass",
        "Christian",
        "Logan",
        "Macon",
        "Macoupin",
        "Mason",
        "Menard",
        "Montgomery",
        "Morgan",
        "Sangamon",
        "Schuyler",
        "Scott"
    ]

    return (
        <div id='coverageAreas' className='section bg-advancedNavyBlue text-white px-5 md:px-10 lg:px-20 pb-20'>
            <div className='flex flex-col items-center py-10'>
                <div className='flex flex-col items-center'>
                    <h1 className='section-title mb-4 text-center'>Coverage Areas</h1>
                    <h2 className='text-xl font-arial-narrow md:text-2xl text-gray-200 mb-6 text-center'>Illinois Counties We Cover</h2>
                </div>
            </div>
            <div className='mx-auto w-full max-w-xl md:max-w-5xl md:grid md:grid-cols-2 md:gap-10 lg:gap-16'>
                <div className='flex flex-col justify-center'>
                    <ul className='grid grid-cols-2 gap-3 lg:gap-4'>
                        {coverageLocations.map((location, index) => (
                            <li 
                                key={index} 
                                id={location} 
                                className='flex items-center justify-center px-1 py-3 bg-blue-500 text-center text-white hover:text-advancedLightBlue rounded-md hover:bg-advancedDarkBlue transition-colors duration-300'
                                onMouseEnter={() => handleMouseEnter(location)}
                                onMouseLeave={handleMouseLeave}
                            >
                                {location} County
                            </li>
                        ))}
                    </ul>
                </div>
                <div className='w-auto hidden md:flex flex-col items-center'>   
                    <img 
                        className={`h-[32rem] w-auto transition-opacity ${isFading ? 'fade-out' : ''}`} 
                        src={`/map/coverage_map${currentCoverageId}.png`}
                        alt='Coverage Map'
                    />
                </div>
            </div>
        </div>
    )
}

export default CoverageAreasSection

