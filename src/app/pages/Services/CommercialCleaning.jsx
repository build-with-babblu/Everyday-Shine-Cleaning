import FAQ from '@/app/components/FAQ/FAQ'
import React from 'react'
import './Services.css'
import { Container } from 'react-bootstrap'
import { MainBTN } from '../HomePage/Homepage'
import { SerCard } from './DomesticCleaning'

function CommercialCleaning() {

const servicesItems = [
  {
    id: 1,
    href: "/domasticcleaning",
    number: "01",
    title: "Reception and common area cleaning.",
    description: "Keep your home fresh, comfortable and beautifully clean.",
    image: "/Images/Service-11.jpg",
  },
  
  {
    id: 2,
    href: "/commercialcleaning",
    number: "02",
    title: "Floor cleaning.",
    description: "Professional cleaning solutions for business premises.",
    image: "/Images/Service-12.jpg",
  },
  {
    id: 3,
    href: "/deepcleaning",
    number: "03",
    title: "Surface dusting.",
    description: "A detailed clean for those hard-to-reach areas.",
    image: "/Images/Service-13.jpg",
  },
  {
    id: 4,
    href: "/endoftenancycleaning",
    number: "04",
    title: "Washroom cleaning.",
    description: "Leave your property spotless and move-out ready.",
    image: "/Images/Service-14.jpg",
  },
  {
    id: 5,
    href: "/officecleaning",
    number: "05",
    title: "Kitchen and breakroom cleaning.",
    description: "Create a cleaner and more welcoming workplace.",
    image: "/Images/Service-15.jpg",
  },
  {
    id: 6,
    href: "/gardencleaning",
    number: "06",
    title: "General commercial maintenance cleaning.",
    description: "Refresh your outdoor space with expert garden care.",
    image: "/Images/Service-16.jpg",
  },
];



  return (
    <>
    <section className="DomasticCleaningSec Commercial-Cleaning">
        <div className="DomasticHeading">
          <h2>Commercial Cleaning</h2>
        </div>
      </section>

      <section className="DomasticIncludeSec">
        <Container fluid className="container-xl">
          <div className="Included-Data">
            <div className="DomasticHeading">
              <h3>Make a Lasting <span>Impression</span> with <br /> a <span>Cleaner</span> Workplace.</h3>
              <p>A clean business environment creates a welcoming experience for employees, visitors and customers. EverydayShine provides tailored commercial cleaning solutions to help maintain clean, organised and professional premises.</p>
            </div>
            <div className="Included-Data-Card">
              <h6>Wha<span>t&apos;s</span> <span>inc</span>luded:</h6>
              <div className="SerCardsData">
                {servicesItems.map((item) => (
                  <SerCard key={item.id} {...item} />
                ))}
              </div>
              <MainBTN Text="Request Commercial Cleaning" herfs="tel:+447990269225" variant="dark" />
            </div>
          </div>
        </Container>
      </section>

    <FAQ/>


    </>
  )
}

export default CommercialCleaning