import React from 'react'

interface Testimonial {
    name: string
    content: string
}

interface TestimonialsSectionProps {
    testimonials: Testimonial[]
}

const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({testimonials}) => {
    return (
        <div id='testimonialsSection' className='section px-5 md:px-10 lg:px-20 bg-white pb-20'>
            <div className='flex flex-col items-center py-10'>
                <div className='flex flex-col items-center'>
                    <h1 className='section-title mb-4 text-center'>Testimonials</h1>
                    <h2 className='text-xl font-arial-narrow md:text-2xl text-gray-800 mb-6 text-center'>Hear From Our Clients About Our Service</h2>
                </div>
            </div>
            {/* Columns instead of a grid, so a short quote isn't stretched to match a long one beside it */}
            <div className='mx-auto w-full max-w-xl md:max-w-5xl md:columns-2 gap-6'>
                {testimonials.map((testimonial, index) => (
                    <div
                        key={index}
                        className='mb-6 break-inside-avoid p-6 md:p-8 bg-gray-100 rounded-lg shadow-lg transition-transform transform hover:scale-105'
                    >
                        <div className='text-center'>
                            <p className='text-gray-700 font-arial-italic'>{`"${testimonial.content}"`}</p>
                            <h3 className='text-xl font-arial-rounded text-gray-800 mt-4'>{testimonial.name}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default TestimonialsSection