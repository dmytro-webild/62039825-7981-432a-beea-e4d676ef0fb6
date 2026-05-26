"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="small"
        sizing="large"
        background="floatingGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Shaan Juice Center"
      button={{
        text: "Order Now",
        href: "#contact",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardScroll
      background={{
        variant: "radial-gradient",
      }}
      title="Taste the Freshness at Shaan Juice Center"
      description="Experience pure, refreshing juices crafted from the finest, freshest fruits. Your daily dose of health and happiness, blended to perfection."
      buttons={[
        {
          text: "Explore Menu",
          href: "#menu",
        },
        {
          text: "Order Now",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/fruit-splash-illustration-with-juice_23-2151900052.jpg"
      imageAlt="Collection of fresh fruit juices in glasses and bottles, vibrant and refreshing."
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Our Story: Passion for Pure Juice"
      description={[
        "Shaan Juice Center began with a simple vision: to bring the purest, most delicious fruit juices to our community. We believe in the power of natural ingredients to invigorate and delight.",
        "Every glass is a testament to our commitment to quality, health, and a vibrant lifestyle. From farm to cup, we ensure freshness in every sip, making healthy choices easy and enjoyable for everyone.",
      ]}
      buttons={[
        {
          text: "Learn More",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "fresh-ingredients",
          title: "Farm-Fresh Ingredients",
          author: "Quality Assured",
          description: "We source only the freshest, high-quality fruits and vegetables, ensuring every juice is packed with natural goodness and flavor.",
          tags: [
            "Fresh",
            "Local",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/homemade-smoothie-composition-table_23-2148037191.jpg",
          imageAlt: "Assorted fresh fruits and vegetables",
        },
        {
          id: "wide-variety",
          title: "A World of Flavors",
          author: "Endless Choices",
          description: "From classic orange to exotic tropical blends and detoxifying greens, our extensive menu caters to every palate and health goal.",
          tags: [
            "Variety",
            "Taste",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/fruits-around-smoothie_23-2147717590.jpg",
          imageAlt: "Various colorful juice bottles",
        },
        {
          id: "custom-blends",
          title: "Your Perfect Blend",
          author: "Tailored to You",
          description: "Craving something unique? Create your own custom juice blend with our wide selection of fruits, vegetables, and boosters.",
          tags: [
            "Custom",
            "Personalized",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/vitamin-fresh-fruit-smoothies-glass-jars-with-fruit_169016-3593.jpg",
          imageAlt: "Person holding a custom blended juice",
        },
        {
          id: "health-benefits",
          title: "Boost Your Well-being",
          author: "Wellness Focus",
          description: "Our juices are not just delicious; they're designed to hydrate, energize, and provide essential vitamins and antioxidants for a healthier you.",
          tags: [
            "Healthy",
            "Energizing",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/image-sportswoman-fitness-girl-holding-glass-juice-orange-smiling-drinking-vitamin_1258-199557.jpg",
          imageAlt: "Person feeling energized after drinking juice",
        },
      ]}
      title="Why Choose Shaan Juice Center?"
      description="Discover the difference that fresh, natural ingredients make. We blend health, taste, and convenience into every bottle."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "orange-zest",
          brand: "Classic",
          name: "Orange Zest",
          price: "$5.99",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-glasses-with-juice-lemon-juice-inside-transparent-glasses-along-whole-lemon-flowers-brown-wooden-desk-grey-background-cocktail-lemon-drink_140725-18195.jpg",
          imageAlt: "Freshly squeezed orange juice",
        },
        {
          id: "tropical-delight",
          brand: "Exotic",
          name: "Tropical Delight",
          price: "$6.49",
          rating: 4,
          reviewCount: "95",
          imageSrc: "http://img.b2bpic.net/free-photo/iced-cocktails-drinking-glass-with-sea-beach_74190-6990.jpg",
          imageAlt: "Tropical mixed fruit juice",
        },
        {
          id: "berry-blast",
          brand: "Berry Bliss",
          name: "Berry Blast",
          price: "$6.99",
          rating: 5,
          reviewCount: "150",
          imageSrc: "http://img.b2bpic.net/free-photo/ceramic-bowl-delicious-acai-brazilian-dessert_23-2149788578.jpg",
          imageAlt: "Mixed berries smoothie",
        },
        {
          id: "green-power",
          brand: "Detox",
          name: "Green Power",
          price: "$7.49",
          rating: 4,
          reviewCount: "80",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-fresh-feijoa-juice-inside-can-glass-dark-bar-fruit-cocktail-color-drink-photo_140725-92856.jpg",
          imageAlt: "Healthy green vegetable juice",
        },
        {
          id: "mango-mania",
          brand: "Sweet Treat",
          name: "Mango Mania",
          price: "$6.29",
          rating: 5,
          reviewCount: "110",
          imageSrc: "http://img.b2bpic.net/free-photo/glass-mango-juice-with-fresh-mango-slices-table_84443-94863.jpg",
          imageAlt: "Sweet mango juice",
        },
        {
          id: "lemonade-fizz",
          brand: "Refreshing",
          name: "Sweet & Sour Lemonade",
          price: "$4.99",
          rating: 4,
          reviewCount: "130",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-invigorating-lemonade-with-lemon-lime-orange_141793-4696.jpg",
          imageAlt: "Classic lemonade with lemon slices",
        },
      ]}
      title="Our Refreshing Menu"
      description="Dive into our selection of vibrant and nutritious juices. Crafted daily to boost your health and delight your taste buds."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah K.",
          date: "May 10, 2024",
          title: "Pure Freshness Every Time!",
          quote: "Shaan Juice Center never disappoints! The juices are incredibly fresh and taste amazing. My go-to for a healthy boost.",
          tag: "Healthy Living",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-redhead-woman-smiling-confident-standing-park_839833-33715.jpg",
          avatarAlt: "Sarah K. avatar",
          imageSrc: "http://img.b2bpic.net/free-photo/man-holds-glass-orange-juice_8353-1738.jpg",
          imageAlt: "Person enjoying juice",
        },
        {
          id: "2",
          name: "David L.",
          date: "April 28, 2024",
          title: "Incredible Variety & Flavor",
          quote: "I love trying new blends, and Shaan Juice Center has such a fantastic range. Every flavor is perfectly balanced and delicious. Highly recommend!",
          tag: "Flavor Enthusiast",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-young-man-with-curly-hair-wearing-shirt_273609-19790.jpg",
          avatarAlt: "David L. avatar",
          imageSrc: "http://img.b2bpic.net/free-photo/women-with-fresh-drinks-talking-cafe_23-2148784257.jpg",
          imageAlt: "Friends enjoying juice",
        },
        {
          id: "3",
          name: "Aisha M.",
          date: "April 15, 2024",
          title: "My Daily Dose of Wellness",
          quote: "Since I started drinking Shaan's green juices, I feel more energized and focused. It's become an essential part of my daily wellness routine.",
          tag: "Wellness Journey",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-diverse-latin-people_23-2151057786.jpg",
          avatarAlt: "Aisha M. avatar",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-works-laptop-cafe-drinks-orange-juice_169016-16773.jpg",
          imageAlt: "Person working with juice",
        },
        {
          id: "4",
          name: "Omar B.",
          date: "March 22, 2024",
          title: "Best Juice in Town!",
          quote: "The taste is simply unparalleled. You can really tell they use fresh, high-quality ingredients. A treat for the taste buds!",
          tag: "Taste Sensation",
          avatarSrc: "http://img.b2bpic.net/free-photo/contemplated-young-businessman-with-clipboard-touching-his-beard_23-2148190755.jpg",
          avatarAlt: "Omar B. avatar",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-smiley-woman-stretching-leg_23-2149249444.jpg",
          imageAlt: "Person drinking juice after workout",
        },
        {
          id: "5",
          name: "Priya S.",
          date: "March 05, 2024",
          title: "Refreshing and Revitalizing",
          quote: "After a long day, a juice from Shaan is exactly what I need. It's so refreshing and instantly revitalizes me. Fantastic service too!",
          tag: "Instant Refreshment",
          avatarSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-successful-confident-young-woman-start-career-look-determined-get-job-waiting-interview-lean-glass-wall-business-center-smiling-looking-away-satisfied_197531-30572.jpg",
          avatarAlt: "Priya S. avatar",
          imageSrc: "http://img.b2bpic.net/free-photo/children-having-lemonade-stand_23-2149398310.jpg",
          imageAlt: "Family enjoying juices",
        },
      ]}
      title="What Our Customers Say"
      description="Hear from our happy customers who love the taste and health benefits of Shaan Juice Center's fresh blends."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Vitamin Rich",
        "Antioxidant Power",
        "Natural Energy",
        "Hydration Boost",
        "Immune Support",
        "Detox Cleanse",
        "Fiber Packed",
        "Mineral Boost",
        "Gut Health",
      ]}
      title="Natural Goodness You Can Trust"
      description="We're passionate about wholesome ingredients. Discover the natural elements that make our juices special and beneficial for your health."
      showCard={true}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "Are your juices 100% natural?",
          content: "Yes, absolutely! All our juices are made from 100% fresh, natural fruits and vegetables with no added sugars, preservatives, or artificial flavors. We believe in pure goodness from nature.",
        },
        {
          id: "faq-2",
          title: "Can I customize my juice order?",
          content: "Of course! We encourage customization. You can choose your preferred fruits, vegetables, and even add boosters like ginger or turmeric to create your perfect blend. Just let us know your preferences.",
        },
        {
          id: "faq-3",
          title: "Do you offer delivery services?",
          content: "Yes, we offer convenient delivery services within a specific radius. You can place your order online or call us directly, and we'll bring the freshness right to your doorstep.",
        },
        {
          id: "faq-4",
          title: "What are your operating hours?",
          content: "Shaan Juice Center is open from 8:00 AM to 8:00 PM, Monday through Saturday. We are closed on Sundays to prepare for the week ahead with fresh ingredients.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/top-view-vegetable-composition-fresh-vegetables-with-pumpkin-dark-background_140725-142104.jpg"
      imageAlt="Variety of fresh fruits and vegetables for juicing"
      mediaAnimation="slide-up"
      title="Frequently Asked Questions"
      description="Got questions about our juices or services? Find your answers here. We're committed to transparency and helping you make informed choices."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Contact Us"
      title="Connect with Shaan Juice Center"
      description="Ready to refresh your day? Reach out to us for orders, inquiries, or just to say hello! We're here to serve you the freshest juices."
      inputPlaceholder="Enter your email for updates"
      buttonText="Subscribe"
      termsText="By clicking Subscribe you're confirming that you agree with our Privacy Policy."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Menu",
              href: "#menu",
            },
            {
              label: "FAQs",
              href: "#faq",
            },
          ],
        },
        {
          items: [
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "Instagram",
              href: "https://instagram.com/shaanjuice",
            },
            {
              label: "Facebook",
              href: "https://facebook.com/shaanjuice",
            },
          ],
        },
        {
          items: [
            {
              label: "123 Fresh Blvd, Juicetown",
              href: "#",
            },
            {
              label: "+1 (555) 123-4567",
              href: "tel:+15551234567",
            },
            {
              label: "Mon-Sat: 8 AM - 8 PM",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Shaan Juice Center"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
