import React from 'react'
import ServiceBlock from '../pagecomponents/service-block'

const servicesData = [
    {
        title: 'Skilled Nursing',
        content: `Advanced Healthcare Services, LLC nurses oversee patient progress, and assist the patients and caregivers to understand: \nStages of illness and recovery \nTreatments, diet, and medication \nSymptoms in recurring illness`,
        iconLabel: 'iconLabel1',
    },
    {
        title: 'Physical Therapy',
        content: 'Advanced Healthcare Services, LLC evaluates and develops a plan of treatment and establishes home programs to improve mobility, transfer skills, ambulation, gait, balance and coordination.',
        iconLabel: 'iconLabel2'
    },
    {
        title: 'Home Health Aides',
        content: 'Advanced Healthcare Services, LLC employs state certified nurse assistants who are trained to assist patients with their personal care, hygiene, grooming, and activities of daily living.',
        iconLabel: 'iconLabel3'
    },
    {
        title: 'Medical Equipment',
        content: 'Advanced Healthcare Services, LLC can arrange for rental and/or purchase of wheelchairs, walkers, special beds, or any assistive devices which may be needed.',
        iconLabel: 'iconLabel4'
    },
    {
        title: 'Medical Social Worker',
        content: 'Advanced Healthcare Services, LLC provides social workers that can provide knowledge and information about community resources, as well as social and emotional support for patients and caregivers.',
        iconLabel: 'iconLabel5'
    },
    {
        title: 'Occupational Therapy',
        content: 'Advanced Healthcare Services, LLC evaluates and provides a plan of care in the use of therapeutic, creative self-care activities of daily living and adaptation to their living environment.',
        iconLabel: 'iconLabel6'
    },
    {
        title: 'Speech Therapy',
        content: `Advanced Healthcare Services, LLC will evaluate and provide treatment for patients to improve their communication skills. Speech Therapists will also evaluate the patient's ability to swallow safely.`,
        iconLabel: 'iconLabel7'
    },
    {
        title: 'Other Services',
        content: 'Advanced Healthcare Services, LLC, upon your request, can coordinate other services such as finding homemakers, companions or sitters.',
        iconLabel: 'iconLabel8'
    }
]

const ServicesSection: React.FC = () => {
    return (
        <div id='services' className='section px-5 md:px-10 lg:px-20 pb-20'>
            <div className='flex flex-col items-center py-10'>
                <h1 className='section-title mb-4 text-center'>Services</h1>
                <h2 className='text-xl font-arial-narrow md:text-2xl text-gray-800 mb-6 text-center'>A Look Into the Many Healthcare Services We Provide</h2>
            </div>
            <div className='mx-auto grid w-full max-w-xl md:max-w-6xl grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-12 gap-y-12 md:gap-y-16'>
                {servicesData.map((service) => (
                    <ServiceBlock
                        key={service.title}
                        title={service.title}
                        content={service.content}
                        iconLabel={service.iconLabel}
                    />
                ))}
            </div>
        </div>
    )
}

export default ServicesSection
