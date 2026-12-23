import React from 'react'

type CommunityEvent = {
    title: string
    date: string
    description: React.ReactNode
    link?: string
    images: { imgUrl: string; alt: string }[]
}

// Newest first
const communityEvents: CommunityEvent[] = [
    {
        title: 'Blind Awareness Fair',
        date: 'October 2026',
        description: "AHS had the best time being part of the Blind Awareness Fair! So many amazing people, wonderful vendors, and meaningful connections. We're so grateful to be part of such a purposeful event!",
        link: 'https://www.facebook.com/AHSLLC.ORG/posts/pfbid02U5Tca3a9FXRnHddaB3LVuqyJzC6HKxdQXYbjE69htVobvSmtoq8zJEvbZ7JL6kKhl',
        images: [
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/blind-awareness-fair-2026-1.jpg',
                alt: 'Advanced Healthcare table at the 2026 Blind Awareness Fair',
            },
        ],
    },
    {
        title: 'Boots & Bowties Fundraiser',
        date: 'October 2026',
        description: 'Our AHS crew had the BEST night supporting Senior Services of Central Illinois at their annual Boots & Bowties fundraiser! So much fun, great people, and an even greater cause.',
        link: 'https://www.facebook.com/AHSLLC.ORG/posts/pfbid02MwS9C7VkvpUqYb9uEPmCcJZr693s8Xc8W6QtfX3AQi6PZQwq1kQzdE4nbEaeiuQHl',
        images: [
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/boots-and-bowties-2026-1.jpg',
                alt: 'Advanced Healthcare team members at the Boots & Bowties fundraiser',
            },
        ],
    },
    {
        title: 'Illinois Senior Games',
        date: 'September 2026',
        description: 'So thankful to be part of the Illinois Senior Games, with a great turnout for Doubles and Singles tennis! A special thank you to the crew at Springfield Park District and Velasco Tennis Center.',
        link: 'https://www.facebook.com/AHSLLC.ORG/posts/pfbid025ihV9ZrDny3SFJcPdtPW2MJLWej2pJcy5ktDQY3je2hK2sCdWECagB8Hejd3RD49l',
        images: [
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/senior-games-2026-1.jpg',
                alt: 'Advanced Healthcare team member at the Illinois Senior Games',
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/senior-games-2026-2.jpg',
                alt: 'Illinois Senior Games tennis players with their medals at Velasco Tennis Center',
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/senior-games-2026-3.jpg',
                alt: 'Two Illinois Senior Games tennis players with their medals and rackets',
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/senior-games-2026-4.jpg',
                alt: 'Four Illinois Senior Games tennis players with their medals',
            },
        ],
    },
    {
        title: 'Mary Bryant Home 80th Anniversary',
        date: 'June 2026',
        description: "Incredibly thankful to celebrate the 80th anniversary of Mary Bryant Home For the Blind and Visually Impaired. Grateful that they're here to serve their residents! Misty and her team are truly the best.",
        link: 'https://www.facebook.com/AHSLLC.ORG/posts/pfbid02ALUtMGpWKAEFmdFsqkJqi7QjMocyY8AzoHVUPLu1x2hFp6gnedWKxugsPxrarEaal',
        images: [
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/mary-bryant-80th-2026-1.jpg',
                alt: 'Guests at the Mary Bryant Home 80th anniversary celebration',
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/mary-bryant-80th-2026-2.jpg',
                alt: 'Popcorn favor and photo from the Mary Bryant Home 80th anniversary',
            },
        ],
    },
    {
        title: 'Low Vision Fair',
        date: 'June 2026',
        description: 'A great time at the Low Vision Fair! Thank you to Educational Center for the Visually Impaired, Illinois Assistive Technology Program (IATP), Mary Bryant Home For the Blind and Visually Impaired and all those involved!',
        link: 'https://www.facebook.com/AHSLLC.ORG/posts/pfbid033FXJpeVXGZhNfYy2yJMUVLGv8Yze1BGwMjrQKqqv7FBvnrNKSVGWvWQG7aM5wmY3l',
        images: [
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/low-vision-fair-2026-1.jpg',
                alt: 'Advanced Healthcare team members at their Low Vision Fair table',
            },
        ],
    },
    {
        title: 'Senior Celebration',
        date: 'May 2026',
        description: 'It takes a whole village of incredible people to pull off an event serving over 1,000 seniors, and this group is truly top notch! We are so grateful for the hard work, dedication, and heart each person brought to make Senior Celebration such a success!',
        link: 'https://www.facebook.com/AHSLLC.ORG/posts/pfbid08Y5VHyqE4hXevUxPXsbk7oPkfxwiqKJhtbbo4KQHPc7YUwT2u6E4Hicj3dtuANNXl',
        images: [
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/senior-celebration-2026-1.jpg',
                alt: 'The group behind the 2026 Senior Celebration in matching shirts',
            },
        ],
    },
    {
        title: 'Adult Easter Egg Hunt',
        date: 'March 2026',
        description: 'We had a wonderful time at our annual Adult Easter Egg Hunt. Thank you to Springfield Supportive Living, The Carriages of Rochester, Synergy Homecare of Central Illinois, and WICS ABC Newschannel 20. So excited to serve seniors with you all!',
        link: 'https://www.facebook.com/AHSLLC.ORG/posts/pfbid0CkP4dMB4pvBLoToM5PonrbF5CxjpBF8yBffqVBx67mVqLLU5TeFpphrxjwzhj3RKl',
        images: [
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/easter-egg-hunt-2026-1.jpg',
                alt: 'Group photo at the 2026 Adult Easter Egg Hunt',
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/easter-egg-hunt-2026-2.jpg',
                alt: 'Event partners at the 2026 Adult Easter Egg Hunt',
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/easter-egg-hunt-2026-3.jpg',
                alt: 'Two people holding umbrellas hung with prizes at the 2026 Adult Easter Egg Hunt',
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/easter-egg-hunt-2026-4.jpg',
                alt: 'Egg hunt participant holding a chocolate bunny',
            },
        ],
    },
    {
        title: 'Christmas Food Baskets',
        date: 'December 2025',
        description: 'With a generous donation from Contact Ministries, Advanced Healthcare had the joy of distributing 75 Christmas food baskets to seniors in our community. Our valued partner, Senior Services of Central Illinois, is always quick to help by connecting these baskets to the seniors most in need.',
        link: 'https://www.facebook.com/AHSLLC.ORG/posts/pfbid02LGg5TnSYESroHRFx4Jy9NXYcCkwuUaKa9UBoLQDs3bCwJHtUhZEFeavb6TyAqvL6l',
        images: [
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/christmas-food-baskets-2025-1.jpg',
                alt: 'Two people beside a truck loaded with Christmas food boxes',
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/christmas-food-baskets-2025-2.jpg',
                alt: 'Unloading Christmas food boxes from a truck',
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/christmas-food-baskets-2025-3.jpg',
                alt: 'Wheeling in boxes for the Christmas food baskets',
            },
        ],
    },
    {
        title: 'Thanksgiving Baskets',
        date: 'November 2025',
        description: 'Providing Thanksgiving baskets for seniors in need is something we cherish each year. This season, we are grateful for the opportunity to bless 15 seniors with food baskets, a small gesture to remind them they are valued, supported, and remembered.',
        link: 'https://www.facebook.com/AHSLLC.ORG/posts/pfbid0368PwkKj9pFGVczw9f9o7K7B4GuM4ZQQjZmereGazk2yCCt6EznELJp5Yjq6XcZd5l',
        images: [
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/thanksgiving-baskets-2025-1.jpg',
                alt: 'Advanced Healthcare team member and dog with Thanksgiving food baskets',
            },
        ],
    },
    {
        title: 'Virden Senior Luncheon',
        date: 'October 2025',
        description: 'The Annual Virden Senior Luncheon not only had a great turnout but amazing community support to make it happen! Thanks to Courtyard Estates of Girard, Synergy Homecare of Central Illinois, Carlinville Area Hospital & Clinics, Sunrise Skilled Nursing and Rehabilitation Center, and Hallmark Healthcare of Carlinville.',
        link: 'https://www.facebook.com/AHSLLC.ORG/posts/pfbid0rLS6B1CAwcC18ZEVZNCunqRSQrkds7cnuv8aeM6wtJLhUr9hwqneX7RhJ8Q86kkal',
        images: [
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/virden-senior-luncheon-2025-1.jpg',
                alt: 'Six people posing together at the Virden Senior Luncheon',
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/virden-senior-luncheon-2025-2.jpg',
                alt: 'Guests seated at the Virden Senior Luncheon',
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/virden-senior-luncheon-2025-3.jpg',
                alt: 'Guests in the serving line at the Virden Senior Luncheon',
            },
        ],
    },
    {
        title: "77th King's Daughters Luncheon & Style Show",
        date: 'October 2025',
        description: "The 77th Annual King's Daughters Luncheon and Style Show was the perfect afternoon. Grateful for our friends at Mary Bryant Home For the Blind and Visually Impaired for joining us!",
        link: 'https://www.facebook.com/AHSLLC.ORG/posts/pfbid0HvGjosgC8dVakywhNrB1ipG9XnrzVzdBo4a5bQzjHCyT6Xh11a5uVExQGQ3Y9EePl',
        images: [
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/kings-daughters-luncheon-2025-1.jpg',
                alt: "Group photo at the King's Daughters Luncheon and Style Show",
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/kings-daughters-luncheon-2025-2.jpg',
                alt: "Three guests at the King's Daughters Luncheon and Style Show",
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/community-2026/events/kings-daughters-luncheon-2025-3.jpg',
                alt: "Program for the 77th King's Daughters Style Show and Luncheon",
            },
        ],
    },
    {
        title: 'Community Easter Egg Hunt',
        date: '2024',
        description: (
            <>
                Thanks to our friends from
                <a 
                    className="text-blue-500 hover:text-blue-700 ml-1"
                    href="https://www.springfieldsupportiveliving.com/" 
                    target="_blank">
                    Springfield Supportive Living
                </a>, 
                <a 
                    className="text-blue-500 hover:text-blue-700 ml-1"
                    href="https://synergyhomecare.com/il-bloomington-61761/" 
                    target="_blank">
                    Synergy Homecare of Central Illinois
                </a>, 
                <a
                    className="text-blue-500 hover:text-blue-700 mx-1" 
                    href="https://carriagecrossingsl.com/locations/rochester" 
                    target="_blank">
                    Carriage Crossing Rochester
                </a> 
                and 
                <a 
                    className="text-blue-500 hover:text-blue-700 ml-1"
                    href="https://www.newschannel20.com/" 
                    target="_blank">
                    WICS ABC Newschannel 20.
                </a>
            </>
        ),
        images: [
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/eastereggy.png',
                alt: 'Advanced Healthcare Easter Egg Hunt Participants Posing for a Picture',
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/eastereggz.png',
                alt: 'Advanced Healthcare Easter Egg Hunt Participants Posing for a Picture and Cheering',
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/eastereggx.png',
                alt: 'Advanced Healthcare Easter Egg Hunt Participants Examinining their Egg Bags',
            },
            {
                imgUrl: 'https://d3978e1lxwwpv4.cloudfront.net/eastereggw.png',
                alt: 'Advanced Healthcare Easter Egg Hunt Participants Showing off their Egg Bags',
            }
        ],
    },
]

const CommunityEventsSection: React.FC = () => {
    return (
        <div id='community-events' className='section px-5 md:px-20 bg-white pb-20'>
            <div className='flex flex-col items-center py-10'>
                <div className='flex flex-col items-center'>
                    <h1 className='section-title mb-4'>Community Events</h1>
                    <h2 className='text-xl font-arial-narrow md:text-2xl text-gray-800 mb-6 text-center'>Learn more about the community events the Advanced Team puts on!</h2>
                </div>
            </div>
            {communityEvents.map((event) => (
                <div key={`${event.title} ${event.date}`} className='flex flex-col items-center pb-16'>
                    <h2 className='text-xl font-arial-narrow-rounded md:text-2xl mb-2 underline text-center'>{event.title}</h2>
                    <p className='text-lg text-gray-600 mb-6'>{event.date}</p>
                    <p className='text-muted text-lg text-center w-full md:w-3/4 lg:w-2/3'>{event.description}</p>
                    {event.link && (
                        <a href={event.link} target='_blank' rel='noreferrer' className='text-lg text-blue-500 hover:text-blue-700 mt-4'>
                            View on Facebook<span className='sr-only'>: {event.title}, {event.date}</span>
                        </a>
                    )}
                    <div className='flex flex-wrap justify-center gap-4 mt-8'>
                        {event.images.map((image) => (
                            <img key={image.imgUrl} src={image.imgUrl} alt={image.alt} loading='lazy' className='h-64 max-w-full object-cover rounded-lg shadow-md transition-transform transform hover:scale-105' />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default CommunityEventsSection
