import FAQ from '@/app/components/FAQ/FAQ'
import React from 'react'
import './Services.css'
import Image from 'next/image'
import Link from 'next/link'
import { MainBTN } from '../HomePage/Homepage'
import { Container } from 'react-bootstrap'

function DomesticCleaning() {


const servicesItems = [
  {
    id: 1,
    href: "/domasticcleaning",
    number: "01",
    title: "Living room cleaning.",
    description: "Keep your home fresh, comfortable and beautifully clean.",
    image: "/Images/LivingRoomCleaning.jpg",
  },
  
  {
    id: 2,
    href: "/commercialcleaning",
    number: "02",
    title: "Kitchen surface cleaning.",
    description: "Professional cleaning solutions for business premises.",
    image: "/Images/KitchenSurfaceCleaning.jpg",
  },
  {
    id: 3,
    href: "/deepcleaning",
    number: "03",
    title: "Bathroom cleaning.",
    description: "A detailed clean for those hard-to-reach areas.",
    image: "/Images/BathroomCleaning.jpg",
  },
  {
    id: 4,
    href: "/endoftenancycleaning",
    number: "04",
    title: "Bedroom dusting and tidying.",
    description: "Leave your property spotless and move-out ready.",
    image: "/Images/BedroomDusting.jpg",
  },
  {
    id: 5,
    href: "/officecleaning",
    number: "05",
    title: "Floor cleaning and vacuuming.",
    description: "Create a cleaner and more welcoming workplace.",
    image: "/Images/FloorCleaning.jpg",
  },
  {
    id: 6,
    href: "/gardencleaning",
    number: "06",
    title: "General household cleaning.",
    description: "Refresh your outdoor space with expert garden care.",
    image: "/Images/GeneralHouseholdCleaning.jpg",
  },
];





  return (
    <>
      <section className="DomasticCleaningSec">
        <div className="DomasticHeading">
          <h2>Domestic Cleaning</h2>
        </div>
      </section>

      <section className="DomasticIncludeSec">
        <Container fluid className="container-xl">
          <div className="Included-Data">
            <div className="DomasticHeading">
              <h3>A Fresher Home <span>Starts with</span> <br /> a <span>Better</span> Clean.</h3>
              <p>Enjoy a cleaner and more comfortable home with EverydayShine domestic cleaning. Whether you need help maintaining your everyday living space or preparing your home for a special occasion, our cleaning solutions are designed around your requirements.</p>
            </div>
            <div className="Included-Data-Card">
              <h6>Wha<span>t&apos;s</span> <span>inc</span>luded:</h6>
              <div className="SerCardsData">
                {servicesItems.map((item) => (
                  <SerCard key={item.id} {...item} />
                ))}
              </div>
              <MainBTN Text="Book Domestic Cleaning" herfs="tel:+447990269225" variant="dark" />
            </div>
          </div>
        </Container>
      </section>
      
      <FAQ/>

    </>
  )
}

export default DomesticCleaning


export function SerCard({ href, title, description, image, number }) {
  return (
    <Link href={href} className="ServicesCard">
      <div className="ServsPic">
        <Image
          src={image}
          alt={title}
          width={500}
          height={522}
          priority
        />
      </div>

      <div className="ServsBody">
        <h3>{number}. {title}</h3>
        <p>{description}</p>
      </div>
    </Link>
  );
}