import Hero from '@/components/Hero';
import ContentSection from '@/components/ContentSection';
import FeaturedAmenities from '@/components/FeaturedAmenities';
import FeaturedRooms from '@/components/FeaturedRooms';
import Newsletter from '@/components/Newsletter';

export default function Home() {
    return (
        <>
            <Hero />
            <ContentSection />
            <FeaturedAmenities />
            <FeaturedRooms />
            <Newsletter />
        </>
    );
}