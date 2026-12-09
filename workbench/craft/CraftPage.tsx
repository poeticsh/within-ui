import './craft.css'
import { AwardsAndPlan } from './sections/AwardsAndPlan'
import { CommunityAndPricing, CraftFooter } from './sections/CommunityPricingFooter'
import { FeaturesAndPeople } from './sections/FeaturesAndPeople'
import { HeroSection } from './sections/HeroSection'
import { ImagineSection } from './sections/ImagineSection'
import { OrganizeAndCustomize } from './sections/OrganizeAndCustomize'
import { PromoAndNav } from './sections/PromoAndNav'
import { TestimonialQuote } from './sections/TestimonialQuote'
import { WriteSection } from './sections/WriteSection'

export function CraftPage() {
  return (
    <div className="craft-root min-h-screen w-full">
      <PromoAndNav />

      <main className="relative flex grow flex-col gap-12">
        <div className="relative flex grow flex-col gap-[80px] overflow-x-clip p-4 lg:gap-[120px] lg:p-5">
          <HeroSection />

          <div className="relative mx-auto flex w-full max-w-[1080px] grow flex-col gap-[80px] lg:gap-[120px]">
            <FeaturesAndPeople />
            <WriteSection />
            <div className="hidden md:block" aria-hidden="true" />
            <TestimonialQuote
              name="Tom"
              quote="Publishing directly from Craft just feels natural — it’s where I write, so it makes sense to share from there too."
              avatarSrc="/craft/images/tom.CSykU-Il.png"
              avatarBg="bg-[#9bd8a9]"
              align="left"
            />
            <ImagineSection />
            <AwardsAndPlan />
            <OrganizeAndCustomize />
            <CommunityAndPricing />
          </div>
        </div>
      </main>

      <CraftFooter />
    </div>
  )
}
