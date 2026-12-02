import FAQ from '@/app/components/FAQ/FAQ'
import React from 'react'
import './Services.css'
import { Container } from 'react-bootstrap';
import { MainBTN } from '../HomePage/Homepage';
import { SerCard } from './DomesticCleaning';

function EndOfTenancyCleaning() {
  const servicesItems = [
  {
    id: 1,
    href: "/domasticcleaning",
    number: "01",
    title: "Kitchen cleaning.",
    description: "Keep your home fresh, comfortable and beautifully clean.",
    image: "/Images/Service-11.jpg",
  },
  
  {
    id: 2,
    href: "/commercialcleaning",
    number: "02",
    title: "Bathroom sanitising.",
    description: "Professional cleaning solutions for business premises.",
    image: "/Images/Service-12.jpg",
  },
  {
    id: 3,
    href: "/deepcleaning",
    number: "03",
    title: "Bedroom cleaning.",
    description: "A detailed clean for those hard-to-reach areas.",
    image: "/Images/Service-13.jpg",
  },
  {
    id: 4,
    href: "/endoftenancycleaning",
    number: "04",
    title: "Living area cleaning.",
    description: "Leave your property spotless and move-out ready.",
    image: "/Images/Service-14.jpg",
  },
  {
    id: 5,
    href: "/officecleaning",
    number: "05",
    title: "Cupboard exterior cleaning.",
    description: "Create a cleaner and more welcoming workplace.",
    image: "/Images/Service-15.jpg",
  },
  {
    id: 6,
    href: "/gardencleaning",
    number: "06",
    title: "Floor and surface cleaning.",
    description: "Refresh your outdoor space with expert garden care.",
    image: "/Images/Service-16.jpg",
  },
];

  return (
    <>

      <section className="DomasticCleaningSec Tenancy-Cleaning">
        <div className="DomasticHeading">
          <h2>End of Tenancy Cleaning</h2>
        </div>
      </section>

      <section className="DomasticIncludeSec">
        <Container fluid className="container-xl">
          <div className="Included-Data">
            <div className="DomasticHeading">
              <h3>Moving <span>Out? Leave</span> <br /> a <span>Cleaner</span> Impression.</h3>
              <p>Moving can be stressful. Our end of tenancy cleaning service helps prepare your property for its next chapter with detailed cleaning across important living areas.</p>
            </div>
            <div className="Included-Data-Card">
              <h6>Wha<span>t&apos;s</span> <span>inc</span>luded:</h6>
              <div className="SerCardsData">
                {servicesItems.map((item) => (
                  <SerCard key={item.id} {...item} />
                ))}
              </div>
              <MainBTN Text="Request an End of Tenancy Quote" herfs="tel:+447990269225" variant="dark" />
            </div>
          </div>
        </Container>
      </section>
      <FAQ/>
    </>
  )
}

export default EndOfTenancyCleaning