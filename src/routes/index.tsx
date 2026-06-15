import { createFileRoute } from '@tanstack/react-router'
import { FeaturedSection, HeroSection, ReplicSection, BestSellingSection, ValueSection, FooterSection, ExplorCategorySection } from "@/components/home/";

import {
    Box,
} from '@mui/material';

function HomePage() {

    return (
        <Box component="main">

            <HeroSection />
            <FeaturedSection />
            <ReplicSection />
            <ValueSection />
            <BestSellingSection />
            <ExplorCategorySection />
            <FooterSection />

        </Box>
    )
}

export const Route = createFileRoute('/')({
    component: HomePage,
})