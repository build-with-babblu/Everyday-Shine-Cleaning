import FAQ from '@/app/components/FAQ/FAQ'
import React from 'react'
import './Services.css'
import { Container } from 'react-bootstrap'
import { SerCard } from './DomesticCleaning'
import { MainBTN } from '../HomePage/Homepage'

function OfficeCleaning() {

  const servicesItems = [
  {
    id: 1,
    href: "/domasticcleaning",
    number: "01",
    title: "Desk and workstation cleaning.",
    description: "Keep your home fresh, comfortable and beautifully clean.",
    image: "/Images/Service-11.jpg",
  },
  
  {
    id: 2,
    href: "/commercialcleaning",
    number: "02",
    title: "Meeting room cleaning.",
    description: "Professional cleaning solutions for business premises.",
    image: "/Images/Service-12.jpg",
  },
  {
    id: 3,
    href: "/deepcleaning",
    number: "03",
    title: "Reception cleaning.",
    description: "A detailed clean for those hard-to-reach areas.",
    image: "/Images/Service-13.jpg",
  },
  {
    id: 4,
    href: "/endoftenancycleaning",
    number: "04",
    title: "Kitchen and breakroom cleaning.",
    description: "Leave your property spotless and move-out ready.",
    image: "/Images/Service-14.jpg",
  },
  {
    id: 5,
    href: "/officecleaning",
    number: "05",
    title: "Washroom cleaning.",
    description: "Create a cleaner and more welcoming workplace.",
    image: "/Images/Service-15.jpg",
  },
  {
    id: 6,
    href: "/gardencleaning",
    number: "06",
    title: "Floor and common area maintenance.",
    description: "Refresh your outdoor space with expert garden care.",
    image: "/Images/Service-16.jpg",
  },
];





  return (
    <>

      <section className="DomasticCleaningSec Office-Cleaning">
        <div className="DomasticHeading">
          <h2>Office Cleaning</h2>
        </div>
      </section>

      <section className="DomasticIncludeSec">
        <Container fluid className="container-xl">
          <div className="Included-Data">
            <div className="DomasticHeading">
              <h3>A Cleaner Office<span> Creates</span> <br /> a <span>Better</span> Workday.</h3>
              <p>Keep your workplace looking professional with dependable office cleaning. From workstations and meeting rooms to shared spaces, we help create a clean and welcoming working environment.</p>
            </div>
            <div className="Included-Data-Card">
              <h6>Wha<span>t&apos;s</span> <span>inc</span>luded:</h6>
              <div className="SerCardsData">
                {servicesItems.map((item) => (
                  <SerCard key={item.id} {...item} />
                ))}
              </div>
              <MainBTN Text="Arrange Office Cleaning." herfs="tel:+447990269225" variant="dark" />
            </div>
          </div>
        </Container>
      </section>

    <FAQ/>


    </>
  )
}

export default OfficeCleaning