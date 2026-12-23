import React from "react"
import ZoomableImage from '../pagecomponents/zoomable-image'

type BiggestHeartAward = {
    name: string
    period: string
    year: string
    content1: string
    content2: string
    link: string
    imgUrl: string
    imgAlt: string
    // Photos are cropped to a 4:3 frame. Set this (CSS object-position) if a crop cuts something off.
    imgPosition?: string
    // For a wide group photo that loses people at the edges in the 4:3 frame
    imgWide?: boolean
}

const biggestHeartAwards: BiggestHeartAward[] = [
    {
        name: 'Bridget Cooley with Taylorville Skilled Care',
        period: 'November Winner',
        year: '2026',
        content1: 'We are excited to recognize Bridget Cooley, Social Services Director at Taylorville Skilled Care, as our Quarterly Biggest Heart recipient!',
        content2: 'Bridget is organized, dedicated, and truly connected to the patients she serves. She goes above and beyond to ensure each patient feels supported and cared for throughout their journey. From coordinating successful discharges to making sure patients are connected with the right resources and services, Bridget works hard to set each individual up for success beyond their time at Taylorville Skilled Care.',
        link: 'https://www.facebook.com/AHSLLC.ORG/posts/pfbid02RLfgY8YjZktw56nSubXuECAYiz8s5xVySTkmt4PxskzaiBppFeCXposJqtF41DXGl',
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/biggest-heart/bridget-cooley.jpg',
        imgPosition: 'center 21%',
        imgAlt: 'Biggest Heart Award Winner Bridget Cooley with Taylorville Skilled Care',
    },
    {
        name: 'Tracy Rogers with Addus HomeCare',
        period: 'March Winner',
        year: '2026',
        content1: 'The Biggest Heart Award honors those in our community who lead with love and compassion in caring for our seniors. Caregiver Tracy Rogers with Addus HomeCare is the true definition of that heart.',
        content2: 'He treats his patients like family, going above and beyond in ways that do not go unnoticed. Our clinicians have witnessed his kindness firsthand and have been raving about him for quite some time. It was a privilege to recognize someone who could not be more deserving of this award.',
        link: 'https://www.facebook.com/AHSLLC.ORG/posts/pfbid02XqzKZaoAvRhubXZUC78JoPkinYW3emvXDk4QGqhopDr4HfpEkeP2h12ACY7rdhQil',
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/biggest-heart/tracy-rogers.jpg',
        imgPosition: 'center 40%',
        imgAlt: 'Biggest Heart Award Winner Tracy Rogers with Addus HomeCare',
    },
    {
        name: 'Amber Morrison with The Pointe at Jacksonville',
        period: 'February Winner',
        year: '2026',
        content1: 'Our quarterly Biggest Heart Award was proudly presented to Amber Morrison, Director of Nursing at The Pointe at Jacksonville.',
        content2: "This award honors individuals in our community who go above and beyond to advocate for at-risk seniors and create meaningful, positive impact. Amber truly leads with compassion, and we're so grateful for her heart for seniors.",
        link: 'https://www.facebook.com/AHSLLC.ORG/posts/pfbid029qkzfyKn9mdQLqW3pi9DkE9sujVUUziZWidT3qXxWXyYW5se448VN9yjoq7JSfnRl',
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/biggest-heart/amber-morrison.jpg',
        imgPosition: 'center 18%',
        imgAlt: 'Biggest Heart Award Winner Amber Morrison with The Pointe at Jacksonville',
    },
    {
        name:'Lara Bowen with The Villas Senior Care Community',
        period:'September Winner',
        year:'2025',
        content1:'We are pleased to announce Lara Bowen with The Villas Senior Care Community as our Quarterly Biggest Heart recipient.',
        content2:`Lara's service to seniors at The Villas has earned her this distinction, as she consistently provides a calming influence during challenging times. Families trust her throughout their stay and at discharge. With a smile on her face, Lara takes the time to develop meaningful relationships with residents and their families.`,
        link: 'https://www.villasseniorcare.com/',
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/biggestheart_Q32025.jpg',
        imgPosition: 'center 56%',
        imgAlt: 'Biggest Heart Award Winner Lara Bowen with The Villas Senior Care Community'
    },
    {
        name:'SIU Center for Healthy Aging and Wellness',
        period:'June Winner',
        year:'2025',
        content1:'AHS had the honor of awarding "The Biggest Heart" to SIU Center for Healthy Aging and Wellness yesterday. There is no more deserving group than these individuals right here! With top notch, patient centered care, this clinic is one of kind for our area. Their website says it all... "Our goal is to provide you with individualized, compassionate care, help you live a healthy, productive life and improve or maintain your well-being, comfort and quality of life."',
        content2:'Thank you SIU Center for Healthy Aging and Wellness for going above and beyond for our community! Check out their website at the link below!',
        link: 'https://www.siumed.org/chaw',
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/biggestheart082025.jpg',
        imgWide: true,
        imgAlt: 'Biggest Heart Award Winner SIU Center for Healthy Aging and Wellness'
    },
    {
        name: 'Brandon Price',
        period: 'December Winner',
        year: '2024',
        content1: 'To wrap up 2024, we had the honor of awarding Brandon Price of Arcadia Care Auburn with our quarterly Biggest Heart Award.',
        content2: 'Hearing stories of Brandon’s dedication to the residents of Arcadia Care Auburn were beyond heart warming. Brandon is known for his compassion & kindness. Numerous stories were shared about Brandon going above and beyond to make his patients feel loved. There is truly no one more deserving! Congratulations Brandon!',
        link: 'https://www.facebook.com/share/p/14sYteLvBP/',
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/holiday2024/biggestheartwinter24.jpeg',
        imgPosition: 'center 14%',
        imgAlt: 'Biggest Heart Award Winner Brandon Price',
    },
    {
        name: 'Peggy Dyson',
        period: 'November Winner',
        year: '2024',
        content1: 'Peggy Dyson, Executive Director of the Educational Center for the Visually Impaired is our quarterly Biggest Heart.',
        content2: 'Peggy pours her heart and soul into our community by providing education, training & resources so the visually impaired are able to live safe, independent and fulfilling lives.',
        link: 'https://www.ecvispringfield.org',
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/biggestheartfall2024.jpeg',
        imgPosition: 'center 9%',
        imgAlt: 'Biggest Heart Award Winner Peggy Dyson'
    },
    {
        name: 'Illinois Assistive Technology Program',
        period: 'May Winner',
        year: '2024',
        content1: 'Our Biggest Heart Award goes to Illinois Assistive Technology Program!',
        content2: 'The impact they have on our community unequivocally has changed countless lives. Because of the dedicated staff and countless accessible programs, we have witnessed individuals in our community thrive while maintaining their independence.',
        link: 'https://www.facebook.com/share/p/Ma2FN7xroYzpkeWx/',
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/bh-kelley.png',
        imgAlt: 'Biggest Heart Award Winners Posing and Smiling',

    },
    {
        name: 'Misty Duncan',
        period: 'February Winner',
        year: '2024',
        content1: 'Our Winter Biggest Heart Award goes to Misty Duncan the Assistant Executive Director at Mary Bryant Home For the Blind and Visually Impaired',
        content2: 'Misty has gone above and beyond in being an advocate for Blind and Visually impaired residents. Thank you for everything you do for the residents!',
        link: 'https://www.facebook.com/share/p/ifvkevcEEcUcjUAf/',
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/mistyduncan.png',
        imgAlt: 'Biggest Heart Award Winners Posing and Smiling with their Award',
    },
    {
        name: 'Kelley Tireny',
        period: 'November Winner',
        year: '2023',
        content1: 'We love celebrating the Biggest Hearts in our community.',
        content2: 'Kelley cares deeply, loves big and spreads joy and compassion to all that meet her. Thank you Kelley King Tierne from Carriage Crossing Rochester for so generously impacting the lives of our seniors.',
        link: 'https://www.facebook.com/share/p/YWk43Wt5W7pa8n8k/',
        imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/biggest_heart.png',
        imgAlt: 'Biggest Heart Award Winners Posing and Presenting their Award',
    },
]

const CommunityBiggestHeartSection: React.FC = () => {
    return (
        <div id='community-biggest-heart' className='section px-5 md:px-10 lg:px-20 bg-advancedNavyBlue text-white pb-20'>
            <div className='flex flex-col items-center py-10'>
                <div className='flex flex-col items-center'>
                    <h1 className='section-title mb-4 text-center'>Biggest Heart Award</h1>
                    <h2 className='text-xl font-arial-narrow md:text-2xl text-gray-200 mb-6 text-center'>Help Us Celebrate Biggest Heart Award Winners!</h2>
                </div>
            </div>
            <div className='mx-auto w-full max-w-xl md:max-w-5xl space-y-14 md:space-y-20'>
                {biggestHeartAwards.map((award) => (
                    <div key={award.imgUrl} className='grid gap-6 md:grid-cols-2 md:gap-10 lg:gap-16 md:items-center'>
                        {/* Photos stay on the left so every month and year lines up down the page */}
                        <ZoomableImage
                            src={award.imgUrl}
                            alt={award.imgAlt}
                            loading='lazy'
                            style={{ objectPosition: award.imgPosition ?? 'center' }}
                            className='h-full w-full object-cover'
                            buttonClassName={`w-full overflow-hidden rounded-lg shadow-lg ${award.imgWide ? 'aspect-[3/2]' : 'aspect-[4/3]'}`}
                        />
                        <div>
                            <p className='text-gray-200 mb-1'>{award.period} {award.year}</p>
                            <h2 className='text-2xl lg:text-3xl mb-4'>{award.name}</h2>
                            <p className='text-lg text-gray-200 mb-4'>{award.content1}</p>
                            <p className='text-lg text-gray-200'>{award.content2}</p>
                            <a href={award.link} target='_blank' rel='noreferrer' className='inline-flex items-center justify-center text-white bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded mt-6'>
                                Learn More<span className='sr-only'> about {award.name}</span>
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default CommunityBiggestHeartSection
