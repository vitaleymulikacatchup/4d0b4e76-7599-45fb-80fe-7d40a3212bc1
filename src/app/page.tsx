"use client";

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import TeamCardThree from '@/components/sections/team/TeamCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Award, ChefHat, Users, Star, MapPin, Instagram, Facebook } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Bella Vista Pizzeria"
          button={{
            text: "Order Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Authentic Italian Pizza"
          description="Experience the taste of Italy with our traditional wood-fired pizzas made from the finest ingredients"
          tag="Since 1952"
          tagIcon={Award}
          buttons={[
            {
              text: "View Menu",
              href: "feature"
            },
            {
              text: "Order Online",
              href: "contact"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/29626980/pexels-photo-29626980.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Traditional Italian pizzeria with wood-fired oven"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Our Story"
          description={[
            "Bella Vista Pizzeria has been serving authentic Italian cuisine for over 70 years, bringing traditional recipes from the heart of Naples to your table.",
            "Our wood-fired ovens and hand-selected ingredients create the perfect harmony of flavors that transport you straight to Italy with every bite."
          ]}
          showBorder={true}
          buttons={[
            {
              text: "Learn More",
              href: "team"
            }
          ]}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardThree
          title="Our Signature Pizzas"
          description="Crafted with passion using traditional recipes and the freshest ingredients"
          tag="Menu"
          tagIcon={ChefHat}
          features={[
            {
              id: "01",
              title: "Margherita Classica",
              description: "San Marzano tomatoes, fresh mozzarella di bufala, basil leaves, and extra virgin olive oil on our signature sourdough crust",
              imageSrc: "https://images.pexels.com/photos/8471703/pexels-photo-8471703.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Fresh Margherita pizza with basil and mozzarella"
            },
            {
              id: "02",
              title: "Pepperoni Suprema",
              description: "Premium pepperoni, aged mozzarella, and our secret tomato sauce blend, finished with oregano and red pepper flakes",
              imageSrc: "https://images.pexels.com/photos/23017569/pexels-photo-23017569.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Pepperoni pizza with melted cheese"
            },
            {
              id: "03",
              title: "Quattro Stagioni",
              description: "Four seasons pizza with artichokes, mushrooms, prosciutto, and olives representing the flavors of each season",
              imageSrc: "https://images.pexels.com/photos/1435903/pexels-photo-1435903.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Quattro Stagioni pizza with four different toppings"
            }
          ]}
          buttons={[
            {
              text: "Full Menu",
              href: "https://bellvista-menu.com"
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardThree
          title="Meet Our Chefs"
          description="Passionate artisans dedicated to bringing you authentic Italian flavors"
          tag="Our Team"
          tagIcon={Users}
          members={[
            {
              id: "1",
              name: "Marco Rossi",
              role: "Head Chef & Owner",
              imageSrc: "https://images.pexels.com/photos/15899638/pexels-photo-15899638.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of Marco Rossi, Head Chef",
              socialLinks: [
                {
                  icon: Instagram,
                  url: "https://instagram.com/marcorossi"
                },
                {
                  icon: Facebook,
                  url: "https://facebook.com/bellavistapizzeria"
                }
              ]
            },
            {
              id: "2",
              name: "Giuseppe Bianchi",
              role: "Pizza Master",
              imageSrc: "https://images.pexels.com/photos/5953500/pexels-photo-5953500.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Giuseppe Bianchi tossing pizza dough",
              socialLinks: [
                {
                  icon: Instagram,
                  url: "https://instagram.com/giuseppepizza"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Read authentic reviews from our satisfied guests"
          tag="Reviews"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              role: "Food Blogger",
              company: "Taste of the City",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/3811663/pexels-photo-3811663.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah Mitchell enjoying pizza"
            },
            {
              id: "2",
              name: "Michael Romano",
              role: "Local Resident",
              company: "Family Regular",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/16774290/pexels-photo-16774290.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Michael Romano with family at restaurant"
            },
            {
              id: "3",
              name: "Emma Thompson",
              role: "Travel Writer",
              company: "Italy Guide Magazine",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/5779751/pexels-photo-5779751.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Emma Thompson on a date at pizzeria"
            },
            {
              id: "4",
              name: "David Chen",
              role: "Business Owner",
              company: "Regular Customer",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/6914457/pexels-photo-6914457.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "David Chen during business lunch"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about dining with us"
          textPosition="left"
          faqs={[
            {
              id: "1",
              title: "Do you take reservations?",
              content: "Yes, we accept reservations for parties of all sizes. You can call us at (555) 123-4567 or book online through our website."
            },
            {
              id: "2",
              title: "What are your opening hours?",
              content: "We're open Tuesday through Sunday from 4:00 PM to 11:00 PM. We're closed on Mondays for maintenance and staff rest."
            },
            {
              id: "3",
              title: "Do you offer gluten-free options?",
              content: "Absolutely! We offer gluten-free pizza crusts and can modify most of our dishes to accommodate gluten-free dietary requirements."
            },
            {
              id: "4",
              title: "Is delivery available?",
              content: "Yes, we offer delivery within a 5-mile radius. You can order online or call us directly. Delivery fee applies."
            },
            {
              id: "5",
              title: "Do you cater events?",
              content: "Yes, we provide catering services for events of all sizes. Contact us at least 48 hours in advance to discuss your catering needs."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Visit Us"
          tagIcon={MapPin}
          title="Experience Authentic Italian Dining"
          description="Join us for an unforgettable dining experience. Reserve your table today or order online for pickup and delivery."
          inputPlaceholder="Enter your email for updates"
          buttonText="Reserve Table"
          termsText="By signing up, you'll receive exclusive offers and updates about our specials."
          imageSrc="https://images.pexels.com/photos/11758309/pexels-photo-11758309.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Bella Vista Pizzeria exterior storefront"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Menu",
              items: [
                {
                  label: "Pizzas",
                  href: "feature"
                },
                {
                  label: "Appetizers",
                  href: "https://bellvista-menu.com/appetizers"
                },
                {
                  label: "Desserts",
                  href: "https://bellvista-menu.com/desserts"
                }
              ]
            },
            {
              title: "About",
              items: [
                {
                  label: "Our Story",
                  href: "about"
                },
                {
                  label: "Our Team",
                  href: "team"
                },
                {
                  label: "Reviews",
                  href: "testimonial"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "Reservations",
                  href: "contact"
                },
                {
                  label: "Location",
                  href: "contact"
                },
                {
                  label: "Catering",
                  href: "https://bellvista-catering.com"
                }
              ]
            }
          ]}
          copyrightText="© 2024 Bella Vista Pizzeria | Authentic Italian Since 1952"
        />
      </div>
    </ThemeProvider>
  );
}