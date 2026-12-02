import FAQ from '@/app/components/FAQ/FAQ'
import React from 'react'
import './Services.css'
import { Container } from 'react-bootstrap'
import { MainBTN } from '../HomePage/Homepage'
import { SerCard } from './DomesticCleaning'

function GardenCeaning() {


const servicesItems = [
  {
    id: 1,
    href: "/domasticcleaning",
    number: "01",
    title: "Lawn mowing and edging.",
    description: "Keep your home fresh, comfortable and beautifully clean.",
    image: "/Images/Service-11.jpg",
  },
  
  {
    id: 2,
    href: "/commercialcleaning",
    number: "02",
    title: "Hedge and shrub trimming.",
    description: "Professional cleaning solutions for business premises.",
    image: "/Images/Service-12.jpg",
  },
  {
    id: 3,
    href: "/deepcleaning",
    number: "03",
    title: "Weed removal..",
    description: "A detailed clean for those hard-to-reach areas.",
    image: "/Images/Service-13.jpg",
  },
  {
    id: 4,
    href: "/endoftenancycleaning",
    number: "04",
    title: "Leaf clearance.",
    description: "Leave your property spotless and move-out ready.",
    image: "/Images/Service-14.jpg",
  },
  {
    id: 5,
    href: "/officecleaning",
    number: "05",
    title: "Garden waste clearance.",
    description: "Create a cleaner and more welcoming workplace.",
    image: "/Images/Service-15.jpg",
  },
  {
    id: 6,
    href: "/gardencleaning",
    number: "06",
    title: "Patio and outdoor area cleaning.",
    description: "Refresh your outdoor space with expert garden care.",
    image: "/Images/Service-16.jpg",
  },
];




  return (
    <>

    <section className="DomasticCleaningSec Garden-Cleaning">
        <div className="DomasticHeading">
          <h2>Garden Cleaning</h2>
        </div>
      </section>

      <section className="DomasticIncludeSec">
        <Container fluid className="container-xl">
          <div className="Included-Data">
            <div className="DomasticHeading">
              <h3>Bring Your Outdoor Space Back to Life.</h3>
              <p>Your garden deserves just as much attention as your home. EverydayShine helps keep outdoor spaces neat, fresh and enjoyable with practical garden cleaning and maintenance solutions.</p>
            </div>
            <div className="Included-Data-Card">
              <h6>Wha<span>t&apos;s</span> <span>inc</span>luded:</h6>
              <div className="SerCardsData">
                {servicesItems.map((item) => (
                  <SerCard key={item.id} {...item} />
                ))}
              </div>
              <MainBTN Text="Get a Garden Cleaning Quote" herfs="tel:+447990269225" variant="dark" />
            </div>
          </div>
        </Container>
      </section>
    
    <FAQ/>

    </>
  )
}

export default GardenCeaning