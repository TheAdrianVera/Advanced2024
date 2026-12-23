import { useRef, useState } from 'react'
import ZoomableImage from '../pagecomponents/zoomable-image'

type GalleryPhoto = {
    imgUrl: string
    alt: string
    // Takes up two squares, for wide group photos. Keep an even number of squares
    // before a wide photo and in total, so the rows stay full.
    wide?: boolean
    // CSS object-position, for a crop that cuts something off
    position?: string
}

// Photos shown before "Show all" is clicked. These fill two rows of four (or four rows of two on phones).
const PREVIEW_COUNT = 7

const communityGallery: GalleryPhoto[] = [
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/oct-2024/companyphoto2024.png',
        wide: true,
        alt: 'Advanced Company Photo 2024',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/career/career8.png',
        alt: 'Advanced Team Members Posing for a Picture',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/career/community2.jpeg',
        alt: 'Advanced Patient Petting Advanced Dog',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/career/community3.jpeg',
        alt: 'Advanced Healthcare Mobile (side view)',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/holiday2024/holidaytree-2.jpeg',
        alt: 'Advanced Holiday Party Celebration Staff Posing',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/career/career9.jpg',
        alt: 'Advanced Team Members Posing in front of Advanced Healthcare Poster',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/career/community1.jpeg',
        alt: 'Advanced Healthcare Community Members Posing in Fall Attire',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/oct-2024/sangamon-county-+triad.jpg',
        alt: 'Sangamon County Triad Meeting',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/fb_ad_photo.JPG',
        alt: 'Advanced Healthcare Team Member taking Vidalsigns of a Patient',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/career/community6.jpeg',
        alt: 'Advanced Team Members Posing at a Advanced Healthcare Table',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/oct-2024/senior-celebration-steering-commitee.jpg',
        alt: 'Senior Celebration Steering Commitee'
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/holiday2024/biggestheartwinter24.jpeg',
        alt: 'Biggest Heart Award Winner Winter 2024',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/career/career3.jpg',
        alt: 'Advanced Team Member Posing with Advanced Dog',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/career/careers7.jpg',
        wide: true,
        position: 'center 70%',
        alt: 'Advanced Team Members Posing in front of Office',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/oct-2024/presenting-1.jpg',
        alt: 'Presnting at a Meeting',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/career/community5.jpeg',
        alt: 'Advanced Team Member Posing in front of Advanced Logo',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/career/career1.jpg',
        alt: 'Advanced Team Posing with Medical Hats on',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/holiday2024/holidaytree-1.jpeg',
        alt: '2024 Holiday Party'
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/career/community4.jpeg',
        alt: 'Advanced Team at Advanced Healthcare Table in Pirate Attire for Halloween',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/career/career2.jpg',
        alt: 'Advanced Team Member Posing at Event',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/nursehonorguard.jpeg',
        position: 'top',
        alt: 'Nurse Honor Guard Members'
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/holiday2024/communitypresentation.jpeg',
        alt: 'Community Presentation',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/career/community8.jpg',
        alt: 'Advanced Team Members having a Meeting',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/oct-2024/kinds-daughter-fundraiser.jpg',
        alt: 'Kinds Daughter Fundraiser',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/oct-2024/nurse-week-23.png',
        wide: true,
        alt: 'Nurse Week 2023'
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/oct-2024/man-and-dog.jpg',
        alt: 'Patient Petting Advanced Dog'
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/holiday2024/holiday-1.jpeg',
        alt: 'Staff at Holiday Party',
    },
    {
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/career/career4.jpg',
        wide: true,
        position: 'center 70%',
        alt: 'Advanced Holiday Greeting Card',
    },

]

const CommunitySection: React.FC = () => {
    const [showAll, setShowAll] = useState(false)
    const sectionRef = useRef<HTMLDivElement>(null)
    const photos = showAll ? communityGallery : communityGallery.slice(0, PREVIEW_COUNT)

    const toggleGallery = () => {
        // Closing the gallery removes the photos above the button, so bring the visitor back to its start
        if (showAll) sectionRef.current?.scrollIntoView()
        setShowAll(!showAll)
    }

    return (
        <div id='community' ref={sectionRef} className='section scroll-mt-20 px-5 md:px-10 lg:px-20 bg-advancedNavyBlue text-white pb-20'>
            <div className='flex flex-col items-center py-10'>
                <div className='flex flex-col items-center'>
                    <h1 className='section-title mb-4 text-center'>Our Community</h1>
                    <h2 className='text-xl font-arial-narrow md:text-2xl text-gray-200 mb-6 text-center'>See some of the amazing faces that make our amazing Advanced Team!</h2>
                </div>
                <div id='community-gallery' className='grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 w-full max-w-5xl'>
                    {photos.map((photo) => (
                        <ZoomableImage
                            key={photo.imgUrl}
                            src={photo.imgUrl}
                            alt={photo.alt}
                            loading='lazy'
                            style={{ objectPosition: photo.position ?? 'center' }}
                            className='absolute inset-0 h-full w-full object-cover transition-transform hover:scale-105'
                            buttonClassName={`relative w-full overflow-hidden rounded-lg shadow-md ${photo.wide ? 'col-span-2 aspect-[2/1] md:aspect-auto md:h-full' : 'aspect-square'}`}
                        />
                    ))}
                </div>
                <button
                    type='button'
                    onClick={toggleGallery}
                    aria-expanded={showAll}
                    aria-controls='community-gallery'
                    className='inline-flex items-center justify-center text-white bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded mt-8'
                >
                    {showAll ? 'Show fewer photos' : `Show all ${communityGallery.length} photos`}
                </button>
            </div>
        </div>
    )
}

export default CommunitySection