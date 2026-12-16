"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { EASE, Reveal, SectionHeading } from "./reveal";

type Work = {
  name: string;
  image: string;
};

type Service = {
  no: string;
  name: string;
  description: string;
  works: Work[];
};


const SERVICES: Service[] = [
  {
    no: "01",
    name: "Logo & Brand Identity",
    description: "Logos, visual identities and brand design",
    works: [
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/BR Creates logo (1) (1).jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/passionpalette_final_logo.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/Blue Professional Healthcare Services YouTube Banner (1).jpg",
      },
      
      
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/craft_logo.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/craft_logo.png",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/dog_kennel_Logo_01.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/dog_kennel_Logo_02.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/dog_kennel_Logo.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/educational_poster.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/Elegant Wedding Logo_ Yaswanthi & Dinakar (1).jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/EventAnnouncement_4PM_01.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/EventAnnouncement_4PM_02.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/EventAnnouncement_4PM_03.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/FASHION FASHION (1) (1).jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/FASHION FASHION (3).jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/FashionShow_01.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/FashionShow_02.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/FashionShow_03.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/GlamHouse_BrandCreative_01.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/GlamHouse_BrandCreative_02.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/GlamHouse_BrandCreative_03.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/Green and White Plants Organic Logo (1).jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/Grey & White Modern Live Podcast Announcement Instagram Story (1).jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/instagram_story_poster.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/Ivory Ripped Paper Vintage Travel Instagram Reel Cover (1).jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/jan_youtube_thumbnail.jpg",
      },
      
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/LetterB_LogoConcept_01.jpg",
      },
      
      
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/Minimalist_wedding_log_01.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/outfit_promotion.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/passionpalette_final_logo.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/passionpalette_logo.jpg",
      },
      
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/Pretty.Petals_logo-1.jpg",
      },
      
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/saleDesign_poster_02.jpg",
      },
      
      
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/Venum (1).jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/Wedding Logo_ Yaswanthi & Dinakar_final.jpg",
      },
      {
        name: "",
        image: "/projects/Logo Design & Brand Identity/yashu wedding logo1 (1).jpg",
      },
     


    ],
  },
  {
    no: "02",
    name: "Promotional Design",
    description: "Promotional artwork and marketing creatives",
    works: [
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_2BHK_RentalPromotion_Poster.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_50Percent_Commission_Promotion.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_BuySellRent_PropertyPromotion.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_ContentCreator_Recruitment_Poster.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_HomeBuying_Checklist_Poster.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_HomeSecurity_PromotionalPoster.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_ListYourProperty_RentalPoster.jpeg",
      },

      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_PropertyBuying_AwarenessPoster.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_PropertyConsultant_Poster.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_PropertyConsultant_Recruitment_Poster.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_LuxuryProperty_Promotion.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_PropertyDocument_Verification_Poster.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_PropertyPlatform_BrandPromotion.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_PropertyFeatures_PromotionalPoster.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_PropertySelection_Campaign.jpeg",
      },

      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_RealEstate_TitleOwnership_Poster.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_SmartPropertySolutions_Poster.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_RentalListing_99Offer_Poster.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_SmarterRealEstate_BrandPoster.jpeg",
      },
      {
        name: "",
        image: "/projects/Brand Promotion/Dorpay_SmartLiving_BrandCampaign.jpeg",
      },
    ],
  },
  {
    no: "03",
    name: "Social Media Design",
    description: "Campaigns, offers and advertising creatives",
    works: [
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_50thAnniversary_Creative_01.jpg",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_50thAnniversary_GoldenOffer_02.jpg",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_50thAnniversary_Creative_03.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_ArtisanJewelleryCraftsmanship.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_BISCertification_Awareness_02.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_BISHallmark_Awareness_01.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_DailyGoldSilverRate.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_FathersDay_Creative_01.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_FathersDay_Creative_02.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_FathersDay_Creative_03.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_Festival_FathersDay_01.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_GoldEarrings_ProductShowcase.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_GoldJewellery_ProductShowcase.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_GoldPurity_MeltingProcess.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_GuruPurnima_FestivalCreative_01.jpg",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_HandcraftedJewellery_Promo.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_InternationalYogaDay_Creative_01.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_InternationalYogaDay_Creative_02.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_JewelleryCollection_GreenTheme.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_poster.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_VaralakshmiVratham_Creative_01.png",
      },
      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_VaralakshmiVratham_Creative_02.jpg",
      },

      {
        name: "",
        image: "/projects/Commercial & Retail Advertising/PraveenJewels_YogaAndMeditation_Creative_02.png",
      },
      

    ],
  },
  {
    no: "04",
    name: "Poster Design & Thumbnails",
    description: "Social posts, product launches and digital content",
    works: [
       {
        name: "",
        image: "/projects/posters/Youtube Channel Art cover Lifestyle Travel Collage (1).jpg",
      },
      {
        name: "",
        image: "/projects/posters/Youtube Thumbnail.jpg",
      },
      {
        name: "",
        image: "/projects/posters/MGR_Agro_Farms_YouTube Thumbnail.jpg",
      },
      {
        name: "",
        image: "/projects/posters/MGR_Poultry_Thumbnail.jpg",
      },
      {
        name: "",
        image: "/projects/posters/BRCreates_banner.jpg",
      },
      {
        name: "",
        image: "/projects/posters/RealEstate_01.jpg",
      },
      {
        name: "",
        image: "/projects/posters/RealEstate_02.jpg",
      },
      {
        name: "",
        image: "/projects/posters/poster.jpg",
      },
      {
        name: "",
        image: "/projects/posters/Kerala (1).jpg",
      },
      {
        name: "",
        image: "/projects/posters/Skin Care (1).jpg",
      },
      {
        name: "",
        image: "/projects/posters/THE (1).jpg",
      },
      {
        name: "",
        image: "/projects/posters/CHOCOLATE WORLD (1).jpg",
      },
       {
        name: "",
        image: "/projects/posters/CoolCoffee_BrandPromotional_Creative_01.jpg",
      },
       {
        name: "",
        image: "/projects/posters/FoodBeverage_Advertising_Creative_03.jpg",
      },
       {
        name: "",
        image: "/projects/posters/FoodBeverage_Promotional_Creative_01.jpg",
      },
       {
        name: "",
        image: "/projects/posters/FoodBeverage_Promotional_Creative_02.jpg",
      },
       {
        name: "",
        image: "/projects/posters/Restaurant_FoodMenu_SpecialOffers_01.jpg",
      },
       {
        name: "",
        image: "/projects/posters/Restaurant_FoodMenu_SpecialOffers_02.png",
      },
       {
        name: "",
        image: "/projects/posters/Restaurant_FoodPromotion_PriceOffer_01.jpg",
      },
    ],
  },
  {
    no: "05",
    name: "Event Design",
    description: "Invitations and special occasion creatives",
    works: [
      {
        name: "",
        image: "/projects/Wedding & Event Invitations/B&P_Engagement.png",
      },
      {
        name: "",
        image: "/projects/Wedding & Event Invitations/dinakar_housewarming.jpg",
      },
      {
        name: "",
        image: "/projects/Wedding & Event Invitations/harsha-house-warming.jpg",
      },
      {
        name: "",
        image: "/projects/Wedding & Event Invitations/nethra_mehandi.jpg",
      },
      {
        name: "",
        image: "/projects/Wedding & Event Invitations/P&B-engagement.jpeg",
      },
      {
        name: "",
        image: "/projects/Wedding & Event Invitations/sunil_haldi.jpg",
      },
      {
        name: "",
        image: "/projects/Wedding & Event Invitations/Y&D_reception.png",
      },
      {
        name: "",
        image: "/projects/Wedding & Event Invitations/y&d_reception1.png",
      },
    ],
  },
  {
    no: "06",
    name: "UI/UX Design",
    description: "Websites, mobile apps and digital experiences",
    works: [
      {
        name: "",
        image: "/projects/Website & UI Design/Admin ADD-Clients (details) (1).png",
      },
      {
        name: "",
        image: "/projects/Website & UI Design/Admin Clients (2).png",
      },
      {
        name: "",
        image: "/projects/Website & UI Design/Admin Dasboard (1).png",
      },
      {
        name: "",
        image: "/projects/Website & UI Design/Admin tickets (1).png",
      },
      {
        name: "",
        image: "/projects/Website & UI Design/Admin tickets-particular (1).png",
      },
      {
        name: "",
        image: "/projects/Website & UI Design/admin-Client -ADD-contact-Access (1).png",
      },
      // {
      //   name: "",
      //   image: "/projects/Website & UI Design/admin-Client dashboard (1).png",
      // },
      // {
      //   name: "",
      //   image: "/projects/Website & UI Design/admin-Client-details-2 (1).png",
      // },
      {
        name: "",
        image: "/projects/Website & UI Design/Beige New Product Mockup Now Available Facebook Post (2).jpg",
      },
      {
        name: "",
        image: "/projects/Website & UI Design/BURGER (1).png",
      },
      // {
      //   name: "",
      //   image: "/projects/Website & UI Design/dashboard-mybooking (1).png",
      // },
      // {
      //   name: "",
      //   image: "/projects/Website & UI Design/dashboard-password (1).png",
      // },
      // {
      //   name: "",
      //   image: "/projects/Website & UI Design/dashboard-profile (1).png",
      // },
      {
        name: "",
        image: "/projects/Website & UI Design/dorpay_website_design_2.png",
      },
      {
        name: "",
        image: "/projects/Website & UI Design/dorpay_website_design_3.png",
      },
      {
        name: "",
        image: "/projects/Website & UI Design/dorpay_website_design_4.png",
      },
      {
        name: "",
        image: "/projects/Website & UI Design/dorpay_website_design.png",
      },
      // {
      //   name: "",
      //   image: "/projects/Website & UI Design/experts-final (1).png",
      // },
      {
        name: "",
        image: "/projects/Website & UI Design/iPhone 14 Plus - 2 (1).png",
      },
      {
        name: "",
        image: "/projects/Website & UI Design/MENU-Burger (1) (1).png",
      },
      {
        name: "",
        image: "/projects/Website & UI Design/MENU-Burger (2).png",
      },
      {
        name: "",
        image: "/projects/Website & UI Design/MENU1 (1).png",
      },
      // {
      //   name: "",
      //   image: "/projects/Website & UI Design/user-login (1).png",
      // },
      // {
      //   name: "",
      //   image: "/projects/Website & UI Design/user-sign up (1).png",
      // },
      
      


    ],
  },
];


export default function SelectedWork() {


  function ServiceArtwork({ index, name }: { index: number; name: string }) {
    const layouts = [
      { bg: "#241A15", accent: "#C5A77B", word: "IDENTITY", sub: "Build a signature" },
      { bg: "#D8BDA2", accent: "#38251F", word: "MAKE\nAN IMPACT", sub: "Visual campaigns" },
      { bg: "#171512", accent: "#D5AF72", word: "BOLD\nIDEAS.", sub: "Advertising direction" },
      { bg: "#D9A98F", accent: "#38251F", word: "NEW\nSTORIES", sub: "Social expressions" },
      { bg: "#E9E0D3", accent: "#65472D", word: "THE\nMOMENT", sub: "Designed to remember" },
      { bg: "#252522", accent: "#C5A77B", word: "DIGITAL\nFUTURES", sub: "Experiences in motion" },
    ];

    const item = layouts[index];

    return (
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ backgroundColor: item.bg }}
      >
        {/* Background typography */}
        <div
          className="absolute -right-4 top-2 select-none font-serif text-[5rem] leading-none opacity-[0.08] md:text-[7rem]"
          style={{ color: item.accent }}
        >
          YORA
        </div>

        {/* Decorative graphic elements */}
        <div
          className="absolute -left-16 top-16 h-48 w-48 rounded-full border"
          style={{ borderColor: `${item.accent}55` }}
        />
        <div
          className="absolute -left-10 top-24 h-36 w-36 rounded-full border"
          style={{ borderColor: `${item.accent}40` }}
        />

        {/* Main overlapping artwork */}
        <motion.div
          className="absolute left-[13%] top-[15%] z-10 flex h-[66%] w-[53%] flex-col justify-between p-5 shadow-2xl md:p-7"
          style={{
            backgroundColor: item.accent,
            color: item.bg,
            transform: "rotate(-7deg)",
          }}
          whileHover={{ rotate: -2, y: -8, scale: 1.04 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-[8px] uppercase tracking-[0.3em]">
            YORA / CREATIVE
          </span>

          <span className="whitespace-pre-line font-serif text-3xl leading-[0.9] md:text-5xl">
            {item.word}
          </span>

          <span className="text-[8px] uppercase tracking-[0.2em]">
            {item.sub}
          </span>
        </motion.div>

        {/* Secondary floating paper */}
        <motion.div
          className="absolute right-[10%] top-[23%] z-20 flex h-[43%] w-[36%] flex-col items-center justify-center border p-3 shadow-xl"
          style={{
            backgroundColor: item.bg,
            borderColor: `${item.accent}90`,
            color: item.accent,
            rotate: 9,
          }}
          whileHover={{ rotate: 3, y: -10 }}
          transition={{ duration: 0.5 }}
        >
          <span className="font-serif text-5xl italic">Y.</span>
          <div
            className="my-3 h-px w-10"
            style={{ backgroundColor: item.accent }}
          />
          <span className="text-center text-[7px] uppercase tracking-[0.25em]">
            Design beyond ordinary
          </span>
        </motion.div>

        {/* Category number */}
        {/* <span
          className="absolute bottom-5 left-6 font-serif text-5xl opacity-20"
          style={{ color: item.accent }}
        >
          0{index + 1}
        </span> */}

        {/* Separate title area — never overlaps artwork */}
        <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-5 pb-5 pt-16">
          <p className="text-[8px] uppercase tracking-[0.3em]" style={{ color: item.accent }}>
            YORA — DESIGN COLLECTION
          </p>
          <h3 className="mt-2 max-w-[85%] font-serif text-xl font-light text-[#F4F0E8] md:text-2xl">
            {name}
          </h3>
        </div>
      </div>
    );
  }



  const [activeService, setActiveService] = useState<Service | null>(null);
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);
  return (
    <section id="work" className="relative px-6 py-24 md:px-12 md:py-28">
      <DesignCursor />
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="01 — Selected Creations"
            lines={[
              "Work that makes",
              <em key="i" className="font-normal italic text-gold">
                an impression.
              </em>,
            ]}
          />

          <Reveal delay={0.2} className="max-w-xs">
            <p className="text-sm leading-relaxed text-stone">
              Explore a collection of creative work across branding, graphics
              and digital design. Select a category to discover more.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <motion.button
              key={service.no}
              data-design-card
              type="button"
              onClick={() => setActiveService(service)}
              className="group text-left"
              initial={{ opacity: 0, y: 70, rotateX: 8 }}
              whileInView={{
                opacity: 1,
                y: 0,
                rotateX: 0,
                scale: 1,
              }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.9,
                delay: i * 0.12,
                ease: EASE,
              }}
              whileHover={{
                y: -12,
                rotateX: 3,
                rotateY: -3,
                scale: 1.02,
              }}
              whileTap={{ scale: 0.98 }}
              style={{
                perspective: 1200,
                transformStyle: "preserve-3d",
              }}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-brown/30 ring-1 ring-white/10 transition-all duration-700 group-hover:ring-gold/50">
                <ServiceArtwork index={i} name={service.name} />

                <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-obsidian/90 via-transparent to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {/* <span className="text-[0.65rem] uppercase tracking-[0.25em] text-ivory">
                    Explore collection
                  </span> */}
                  {/* <ArrowUpRight size={21} className="text-gold" /> */}
                </div>
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow mb-3 !text-stone">
                    <span className="text-gold">{service.no}</span> — YORA
                  </p>
                  {/* <h3 className="font-serif text-2xl font-light tracking-wide text-ivory transition-colors duration-500 group-hover:text-gold">
                    {service.name}
                  </h3> */}
                  <p className="mt-2 text-sm text-stone">
                    {service.description}
                  </p>
                </div>
                <ArrowUpRight
                  size={19}
                  className="mt-2 shrink-0 text-gold transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeService && (
          <motion.div
            data-lenis-prevent
            className="fixed inset-0 z-[100] h-dvh overflow-y-auto overscroll-y-contain bg-obsidian/95 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setActiveService(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeService.name} gallery`}
          >
            <div
              className="min-h-full px-6 py-8 md:px-12 md:py-12"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mx-auto max-w-[1400px]">
                <div className="flex items-start justify-between border-b border-white/10 pb-7">
                  <div>
                    <p className="eyebrow mb-3 text-gold">
                      {activeService.no} — YORA WORK
                    </p>
                    <h2 className="font-serif text-3xl font-light text-ivory md:text-5xl">
                      {activeService.name}
                    </h2>
                    <p className="mt-3 text-sm text-stone">
                      {activeService.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    aria-label="Close gallery"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-ivory transition-colors hover:border-gold hover:text-gold"
                  >
                    <X size={20} />
                  </button>
                </div>


                <div className="grid grid-cols-2 gap-x-4 gap-y-8 py-10 sm:grid-cols-3 xl:grid-cols-5">
                  {activeService.works.map((work, i) => {

                    return (
                      <motion.div
                        key={work.image}
                        data-design-work
                        onClick={() => setSelectedWork(work)}
                        className="group cursor-none"
                        initial={{ opacity: 0, y: 45, rotateX: 5 }}
                        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.7,
                          delay: (i % 3) * 0.08,
                          ease: EASE,
                        }}
                        whileHover={{
                          y: -8,
                          rotateX: 2,
                          rotateY: -2,
                          scale: 1.01,
                        }}
                        style={{
                          perspective: 1000,
                          transformStyle: "preserve-3d",
                        }}
                      >
                        <div className="relative aspect-[4/5] overflow-hidden bg-[#171411] ring-1 ring-white/10 transition-all duration-500 group-hover:ring-gold/50">
                          <Image
                            src={work.image}
                            alt={work.name || `${activeService.name} design ${i + 1}`}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-contain p-3 transition-transform duration-700 group-hover:scale-[1.035]"
                          />

                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60" />

                          {/* <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                            <span className="text-[9px] uppercase tracking-[0.25em] text-white/80">
                              YORA — DESIGN
                            </span>
                            <span className="font-serif text-lg text-gold">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                          </div> */}
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                          <p className="text-sm tracking-wide text-ivory">
                            {work.name || `${activeService.name} — ${String(i + 1).padStart(2, "0")}`}
                          </p>
                          <span className="shrink-0 text-[9px] tracking-widest text-stone">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>


                <div className="border-t border-white/10 py-7 text-center">
                  <p className="text-xs uppercase tracking-[0.3em] text-stone">
                    YORA — Creative & Digital Design
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Design Preview Popup */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-5 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedWork(null)}
          >
            <motion.div
              className="relative w-full max-w-5xl"
              initial={{
                opacity: 0,
                scale: 0.75,
                rotateX: 12,
                rotateY: -8,
                y: 40,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                rotateX: 0,
                rotateY: 0,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.8,
                rotateX: -8,
                y: 30,
              }}
              transition={{ duration: 0.5, ease: EASE }}
              style={{
                perspective: 1200,
                transformStyle: "preserve-3d",
              }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                aria-label="Close preview"
                className="absolute -right-2 -top-14 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-ivory transition hover:border-gold hover:text-gold"
              >
                <X size={20} />
              </button>

              <div className="relative h-[65vh] w-full overflow-hidden border border-white/10 bg-[#171411] shadow-2xl">
                <Image
                  src={selectedWork.image}
                  alt={selectedWork.name || "YORA design preview"}
                  fill
                  sizes="90vw"
                  className="object-contain p-3"
                />
              </div>

              <p className="mt-4 text-center text-xs uppercase tracking-[0.25em] text-gold">
                {selectedWork.name || "YORA — Design Collection"}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>

  );
}
function DesignCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement;
      setHovering(!!target.closest("[data-design-card], [data-design-work]"));
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden items-center justify-center rounded-full border border-[#C5A77B] bg-[#C5A77B] text-[#080808] md:flex"
      animate={{
        width: hovering ? 76 : 12,
        height: hovering ? 76 : 12,
        opacity: visible ? 1 : 0,
      }}
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      transition={{ duration: 0.25 }}
    >
      {hovering && (
        <span className="text-[9px] font-medium uppercase tracking-[0.2em]">
          View
        </span>
      )}
    </motion.div>
  );
}