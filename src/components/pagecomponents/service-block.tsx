import React from 'react'
import { FaBed } from 'react-icons/fa'
import { FaStethoscope } from 'react-icons/fa'
import { FaUniversalAccess } from 'react-icons/fa'
import { FaWheelchair } from 'react-icons/fa'
import { FaRegPlusSquare } from 'react-icons/fa'
import { FaUserMd } from 'react-icons/fa'
import { FaMedkit } from 'react-icons/fa'
import { FaHandHoldingMedical } from 'react-icons/fa'

interface ServiceBlockProps {
    title: string
    content: string
    iconLabel: string
}

const ServiceBlock: React.FC<ServiceBlockProps> = ({title, content, iconLabel}) => {
    
    const icon = (iconLabel: string) => {
        switch(iconLabel) {
            case 'iconLabel1':
                return <FaStethoscope className='text-5xl md:text-6xl text-advancedNavyBlue' />
            case 'iconLabel2':
                return <FaUniversalAccess className='text-5xl md:text-6xl text-advancedNavyBlue' />
            case 'iconLabel3':
                return <FaBed className='text-5xl md:text-6xl text-advancedNavyBlue' />
            case 'iconLabel4':
                return <FaWheelchair className='text-5xl md:text-6xl text-advancedNavyBlue' />
            case 'iconLabel5':
                return <FaUserMd className='text-5xl md:text-6xl text-advancedNavyBlue' />
            case 'iconLabel6':
                return <FaRegPlusSquare className='text-5xl md:text-6xl text-advancedNavyBlue' />
            case 'iconLabel7':
                return <FaMedkit className='text-5xl md:text-6xl text-advancedNavyBlue' />
            case 'iconLabel8':
                return <FaHandHoldingMedical className='text-5xl md:text-6xl text-advancedNavyBlue' />
            default:
                return <FaStethoscope className='text-5xl md:text-6xl text-advancedNavyBlue' />
        }
    }

    return (
        <div>
            {/* The icon sits beside the title on phones and above it on larger screens */}
            <div className='flex items-center gap-4 md:flex-col md:items-start'>
                <div className='shrink-0'>{icon(iconLabel)}</div>
                <div className='text-2xl xl:text-xl font-arial-bold'>{title}</div>
            </div>
            {/* pre-line keeps the line breaks written into the service text */}
            <div className='font-arial-narrow text-lg md:text-xl pt-4 whitespace-pre-line'>{content}</div>
        </div>
    )
}

export default ServiceBlock
