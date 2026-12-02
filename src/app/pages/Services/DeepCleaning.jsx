import FAQ from '@/app/components/FAQ/FAQ'
import React from 'react'
import './Services.css'
import { Container } from 'react-bootstrap'
import { SerCard } from './DomesticCleaning'
import { MainBTN } from '../HomePage/Homepage'

function DeepCleaning() {


const servicesItems = [
  {
    id: 1,
    href: "/domasticcleaning",
    number: "01",
    title: "Detailed kitchen cleaning.",
    description: "Keep your home fresh, comfortable and beautifully clean.",
    image: "/Images/Service-11.jpg",
  },
  
  {
    id: 2,
    href: "/commercialcleaning",
    number: "02",
    title: "Bathroom and tile cleaning.",
    description: "Professional cleaning solutions for business premises.",
    image: "/Images/Service-12.jpg",
  },
  {
    id: 3,
    href: "/deepcleaning",
    number: "03",
    title: "Hard-to-reach surface cleaning.",
    description: "A detailed clean for those hard-to-reach areas.",
    image: "/Images/Service-13.jpg",
  },
  {
    id: 4,
    href: "/endoftenancycleaning",
    number: "04",
    title: "Skirting board cleaning.",
    description: "Leave your property spotless and move-out ready.",
    image: "/Images/Service-14.jpg",
  },
  {
    id: 5,
    href: "/officecleaning",
    number: "05",
    title: "Interior surface detailing.",
    description: "Create a cleaner and more welcoming workplace.",
    image: "/Images/Service-15.jpg",
  },
  {
    id: 6,
    href: "/gardencleaning",
    number: "06",
    title: "Floor deep cleaning.",
    description: "Refresh your outdoor space with expert garden care.",
    image: "/Images/Service-16.jpg",
  },
];




  return (
    <>

    <section className="DomasticCleaningSec Deep-Cleaning">
        <div className="DomasticHeading">
          <h2>Deep Cleaning</h2>
        </div>
      </section>

      <section className="DomasticIncludeSec">
        <Container fluid className="container-xl">
          <div className="Included-Data">
            <div className="DomasticHeading">
              <h3>Every Detail Deserves a Deeper Clean.</h3>
              <p>When everyday cleaning isn&apos;t enough, our deep cleaning service helps give your property extra attention. From difficult-to-reach areas to built-up dirt and grime, we focus on delivering a more detailed clean based on your needs.</p>
            </div>
            <div className="Included-Data-Card">
              <h6>Wha<span>t&apos;s</span> <span>inc</span>luded:</h6>
              <div className="SerCardsData">
                {servicesItems.map((item) => (
                  <SerCard key={item.id} {...item} />
                ))}
              </div>
              <MainBTN Text="Get a Deep Cleaning Quote" herfs="tel:+447990269225" variant="dark" />
            </div>
          </div>
        </Container>
      </section>

    <FAQ/>

    </>
  )
}

export default DeepCleaning