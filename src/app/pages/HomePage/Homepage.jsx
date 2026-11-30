"use client";
import React, { useEffect, useState } from "react";
import "./Homepage.css"
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { GiFireFlower, GiGardeningShears, GiStumpRegrowth, GiVineLeaf } from "react-icons/gi";
import Link from "next/link";
import { FaCheck, FaClock, FaPhoneAlt, FaPlay, FaStaylinked, FaTree, FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import { MdOutlineAgriculture, MdOutlineLocalPhone, MdPhoneCallback } from "react-icons/md";
import "glightbox/dist/css/glightbox.min.css";
import CountUp from "react-countup";
import GoogleReviews from "@/app/components/GoogleReview/GoogleReviews";
import { BiWorld } from "react-icons/bi";
import { SlCalender } from "react-icons/sl";
import { PiFlowerTulip, PiTreeEvergreenThin } from "react-icons/pi";
import FAQ from "@/app/components/FAQ/FAQ";
import Team, { TeamCard } from "@/app/components/Teams/Team";

function Homepage() {


  const generationStats = [
    { id: 1, value: 450, suffix: "+", label: "Gardens Cleared" },
    { id: 2, value: 100, suffix: "%", label: "Eco-Friendly Disposal" },
    { id: 3, value: 380, suffix: "+", label: "Happy Homeowners" },
    { id: 4, value: 5, suffix: "+", label: "Years Experience" },
  ];
  const [statsRefreshKey, setStatsRefreshKey] = useState(0);

  useEffect(() => {
    const refreshStats = () => setStatsRefreshKey((prev) => prev + 1);
    window.addEventListener("focus", refreshStats);

    return () => window.removeEventListener("focus", refreshStats);
  }, []);


  // Booking Form Strted
    const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    eventType: '',
    otherEvent: '',
    message: '',
  });

  // Replace with your WhatsApp business number (include country code, no '+' or spaces)
  const whatsappNumber = '919914994135';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const selectedEvent =
      formData.eventType === 'Other' ? formData.otherEvent : formData.eventType;

    // Format the message for WhatsApp
    const text = `*New Photography Booking Inquiry* 📸
      *Name:* ${formData.name}
      *Email:* ${formData.email}
      *Phone/WhatsApp:* ${formData.phone}
      *Event Date:* ${formData.date}
      *Event Type:* ${selectedEvent}
      *Details:* ${formData.message}`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me{whatsappNumber}?text=${encodedText}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');
  }; 
  // Booking Form Ended 

  const services = [
  {
    id: 1,
    href: "#",
    number: "01",
    title: "Residential Yard Cleanup",
    description: "Thorough clearing and care for family home gardens.",
    image: "/Images/Service-1.jpg",
  },
  {
    id: 2,
    href: "#",
    number: "02",
    title: "Seasonal Leaf & Debris",
    description: "Complete fall and spring clearing for spotless beds.",
    image: "/Images/Service-2.jpg",
  },
  {
    id: 3,
    href: "#",
    number: "03",
    title: "Weed & Overgrowth Removal",
    description: "Deep root weeding and clearing for neglected yards.",
    image: "/Images/Service-3.jpg",
  },
  {
    id: 4,
    href: "#",
    number: "04",
    title: "Lawn Mowing & Edging",
    description: "Precision grass cutting and sharp border trimming.",
    image: "/Images/Service-4.jpg",
  },
  {
    id: 5,
    href: "#",
    number: "05",
    title: "Commercial Grounds Care",
    description: "Scheduled outdoor maintenance for offices and large properties.",
    image: "/Images/Service-5.jpg",
  },
  {
    id: 6,
    href: "#",
    number: "06",
    title: "Turf & Lawn Restoration",
    description: "Fresh sod laying and bare-patch lawn recovery.",
    image: "/Images/Service-6.jpg",
  },
];

  return (
    <>

    <section className="GrassrootSection GrasSSec1">
      <div className="GrassRootData">
        <div className="GrassContentData">
          <SpanHead Extraclass="white" Text="PROFESSIONAL GARDEN CARE SERVICES IN ILFORD"/>
          <h2>A Cleaner Garden, A Greener Lifestyle.</h2>
          <h5>Let Your Garden Shine Every Day!</h5>
          <p>Transform your outdoor spaces with EverydayShine Group Ltd. From garden cleaning and weed removal to lawn care and garden maintenance, we help keep your outdoor spaces fresh, tidy and beautiful all year round.</p>
          <div className="GrassItems">
            <div className="GrassBTN">
              <MainBTN Text="Explore Our Services" herfs="#Services" />
              <MainBTN Text="Get a Free Quote" herfs="#Contact" />
            </div>
            <h6>CLEANER GARDENS • GREENER TOMORROW</h6>
          </div>
        </div>
        <div className="GrassAnivtDiv">
          <Image src="/Images/leaf.webp" alt="blof" width={90} height={90}  priority />
          <Image src="/Images/leaf.webp" alt="blof" width={60} height={60}  priority />
          <Image src="/Images/leaf.webp" alt="blof" width={90} height={90}  priority />
          <Image src="/Images/leaf.webp" alt="blof" width={60} height={60}  priority />
        </div>
      </div>
    </section>

    <section className="AboutUsSec" id="About">
      <Container fluid className="container-xl">
        <div className="AboutUsData">

          <div className="LeftAbutDiv">
            <SpanHead Text="ABOUT OUR SERVICES"/>
            <h2>We Keep Your Garden Clean, Fresh & Beautiful.</h2>
            <p>At Garlex, we provide professional garden cleaning and maintenance services to keep your outdoor spaces neat, healthy and beautiful. From removing dry leaves and unwanted weeds to lawn cleaning and seasonal garden care, we make every corner of your garden look its best.</p>
            <div className="AbtCard">
              <ul>
                <li><FaCheck size={12} /> Garden Cleaning & Waste Removal</li>
                <li><FaCheck size={12} /> Weed Removal & Garden Clearing</li>
                <li><FaCheck size={12} /> Lawn Cleaning & Maintenance</li>
                <li><FaCheck size={12} /> Hedge Trimming & Pruning</li>
              </ul>
              <div className="Abtbtm">
                <MainBTN Text="Explore Services" herfs="#Services" variant="dark" />
                <div className="Ctd">
                  <div className="icon"><MdOutlineLocalPhone size={24} /></div>
                  <div className="CtaLink">
                    <h6>Make A Call:</h6>
                    <Link href="tel:+44 7990269225">+44 7990269225</Link>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <div className="MidAbutDiv">
            <div className="Smabtcard">
              <div className="icon">
                <PiFlowerTulip size={28}/>
              </div>
              <h4>Garden Cleaning</h4>
              <p>We remove dry leaves, dirt, debris and unwanted garden waste to keep your outdoor spaces clean and fresh.</p>
            </div>
            <div className="Smabtcard">
              <div className="icon">
                <PiTreeEvergreenThin size={28} />
              </div>
              <h4>Lawn & Hedge Care</h4>
              <p>Keep your lawn neat and healthy with regular grass cutting, hedge trimming and seasonal maintenance.</p>
            </div>
            <div className="picture">
              <Image src="/Images/blog2.jpg" alt="blog2" width={400} height={200}  priority />
            </div>
          </div>

          <div className="RytAbutDiv">
            <Image src="/Images/blof.webp" alt="blof" width={400} height={200}  priority />
            <div className="Expdiv">
              <h5>5+</h5>
              <p>Years Of Experience</p>
            </div>
          </div>

        </div>
      </Container>
    </section>

    <section className="ExploreKeySec">
      <div className="ExploreItems">
        <div className="ExploreTrack">
          {[...Array(2)].map((_, i) => (
            <React.Fragment key={i}>
              <Link href="#">Garden Clearance & Cleanup</Link>
              <Link href="#">
                <GiGardeningShears />
              </Link>
              <Link href="#">Seasonal Leaf & Debris Removal</Link>
              <Link href="#">
                <GiGardeningShears />
              </Link>
              <Link href="#">Overgrown Yard Restoration</Link>
              <Link href="#">
                <GiGardeningShears />
              </Link>
              <Link href="#">Hedge & Bush Trimming</Link>
              <Link href="#">
                <GiGardeningShears />
              </Link>
              <Link href="#">Weed Removal & Mulching</Link>
              <Link href="#">
                <GiGardeningShears />
              </Link>
              <Link href="#">Green Waste Disposal</Link>
              <Link href="#">
                <GiGardeningShears />
              </Link>
              <Link href="#">Lawn Mowing & Edging</Link>
              <Link href="#">
                <GiGardeningShears />
              </Link>
              <Link href="#">Patio & Driveway Pressure Washing</Link>
              <Link href="#">
                <GiGardeningShears />
              </Link>
              <Link href="#">Eco-Friendly Garden Care</Link>
              <Link href="#">
                <GiGardeningShears />
              </Link>
              <Link href="#">100% Organic Waste Recycling</Link>
              <Link href="#">
                <GiGardeningShears />
              </Link>
              <Link href="#">Residential & Commercial Maintenance</Link>
              <Link href="#">
                <GiGardeningShears />
              </Link>
              <Link href="#">Insured & Reliable Team</Link>
              <Link href="#">
                <GiGardeningShears />
              </Link>
              <Link href="#">Same-Day Yard Cleanup</Link>
              <Link href="#">
                <GiGardeningShears />
              </Link>
              <Link href="#">Free On-Site Quotes</Link>
              <Link href="#">
                <GiGardeningShears />
              </Link>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>

    <section className="HeroSection">
      <Container fluid>
        <div className="HeroContData">
          <div className="HeroLeft">
            <h2>Fast, Reliable Garden Cleaning & Yard Restoration</h2>
            <p>From overgrown yards and fallen leaves to stubborn weeds and green waste, our team handles the heavy lifting. We clear, trim, and refresh your outdoor space quickly, safely, and eco-friendly—leaving your garden spotless and ready to enjoy.</p>
            <div className="HeroBTNDiv">
              <MainBTN Text="Book a Cleanup" herfs="tel:+447990269225" variant="dark" />
              <MainBTN Text="Get a Free Quote" herfs="#Contact" variant="dark" />
            </div>
          </div>
          <div className="HeroRight">
             <Image className="hro" src="/Images/hero-img.png" alt="hero-img" width={500} height={800}  priority />
             <Image className="brick" src="/Images/brick-3.png" alt="brick-3" width={500} height={400}  priority />
            <div className="gd-cat one animated">
              <Image src="/Images/gloves.svg" alt="gloves.svg" width={80} height={80}  priority />
              <h6>Yard Clearance</h6>
            </div>
            <div className="gd-cat two animated">
              <Image src="/Images/flower-tub.svg" alt="flower-tub.svg" width={80} height={80}  priority />
              <h6>Weed Removal</h6>
            </div>
            <div className="gd-cat three animated">
              <Image src="/Images/water-pot.svg" alt="water-pot.svg" width={80} height={80}  priority />
              <h6>Eco Disposal</h6>
            </div>
            <div className="gd-cat four animated">
              <Image src="/Images/tools-1.svg" alt="tools-1.svg" width={80} height={80}  priority />
              <h6>Leaf Removal</h6>
            </div>
          </div>
        </div>
      </Container>
      <Image className="BrickHero1 animated" src="/Images/brick-2.svg" alt="tools-1.svg" width={300} height={300}  priority />
      <Image className="BrickHero2 animated" src="/Images/brick-2.svg" alt="tools-1.svg" width={300} height={300}  priority />
    </section>

    <div className="HeroBottomDiv">
      <Container fluid className="container-xl">
        <div className="btmcarddiv">

          <div className="btmcrd">
            <div className="icon">
              <GiGardeningShears size={45} />
            </div>
            <div className="text">
              <h4>Precision Hedge & Bush Trimming</h4>
              <p>We shape overgrown hedges, shrubs, and branches to keep your yard neat and healthy.</p>
            </div>
          </div>
          <div className="btmcrd">
            <div className="icon">
              <MdOutlineAgriculture size={45} />
            </div>
            <div className="text">
              <h4>Complete Lawn Mowing & Cleanup</h4>
              <p>Fast, thorough grass cutting, edging, and leaf clearing for a spotless outdoor space.</p>
            </div>
          </div>
          <div className="btmcrd">
            <div className="icon">
              <GiStumpRegrowth size={45}/>
            </div>
            <div className="text">
              <h4>Overgrown Clearance & Stump Care</h4>
              <p>Safe removal of weeds, dead roots, and heavy garden waste to refresh your soil</p>
            </div>
          </div>



        </div>

      </Container>

    </div>

    <section className="ExpertSection">
      <Container fluid className="container-xl">
        <div className="ExpertData">
          <div className="TopExpertHeading">
            <SpanHead Text="FULL-SERVICE CARE"/>
            <h2>Complete Garden Cleaning Solutions</h2>
          </div>
          <div className="Expert-holder">
            <div className="left-container">
              <div className="BoxItem">
                <h4>Leaf & Debris Removal</h4>
                <p>Fast clearing of fallen leaves, branches, and clutter.</p>
              </div>
              <div className="BoxItem">
                <h4>Weed & Overgrowth Control</h4>
                <p>Deep root weeding to keep flower beds spotless.</p>
              </div>
            </div>
            <div className="center-container">
              <Image src="/Images/hotspot-img.webp" alt="hotspot-img.webp" width={600} height={600}  priority />
            </div>
            <div className="right-container">
              <div className="BoxItem">
                <h4>Hedge & Shrub Pruning</h4>
                <p>Neat trimming and shaping for healthy, tidy plants.</p>
              </div>
              <div className="BoxItem">
                <h4>Eco Green Waste Haul</h4>
                <p>Responsible disposal and composting of all garden waste.</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>

    <section className="WeWorkSection">
      <div className="WeWorkData">
        <div className="WeWorkHeading">
          <SpanHead Extraclass="white" Text="HOW We Work"/>
          <h2>Our Cleaning Workflow</h2>
        </div>
        <div className="WeWorkItems">
          <div className="WorkProposalDiv">
            <div className="PropPic">
              <Image src="/Images/prop1.jpg" alt="prop1" width={100} height={100}  priority />
              <div className="NumbDiv">
                <p>01</p>
              </div>
            </div>
            <h3>Consultation</h3>
            <p>We inspect your garden to understand the cleanup scope.</p>
          </div>
          <div className="WorkProposalDiv">
            <div className="PropPic">
              <Image src="/Images/prop2.jpg" alt="prop1" width={100} height={100}  priority />
              <div className="NumbDiv">
                <p>02</p>
              </div>
            </div>
            <h3>Design & Proposal</h3>
            <p>Receive a clear, transparent price with zero hidden fees.</p>
          </div>
          <div className="WorkProposalDiv">
            <div className="PropPic">
              <Image src="/Images/prop3.jpg" alt="prop1" width={100} height={100}  priority />
              <div className="NumbDiv">
                <p>03</p>
              </div>
            </div>
            <h3>Planting & Installation</h3>
            <p>Our team clears weeds, leaves, and overgrown bushes fast.</p>
          </div>
          <div className="WorkProposalDiv">
            <div className="PropPic">
              <Image src="/Images/prop4.jpg" alt="prop1" width={100} height={100}  priority />
              <div className="NumbDiv">
                <p>04</p>
              </div>
            </div>
            <h3>Final Inspection</h3>
            <p>We remove all green waste and ensure your satisfaction.</p>
          </div>
        </div>
      </div>
    </section>

     <section id="Services" className="OurServicesSec">
      <Container fluid>
        <div className="ServicesData">
          <div className="ServicesHeading">
            <div className="Lrtd">
              <SpanHead Text="OUR SERVICES"/>
              <h2>Complete Garden Cleanup</h2>
            </div>
            <MainBTN Text="Request a Callback" herfs="#Contact" variant="dark"/>
          </div>
          <div className="ServicesCardData">
            {services.map((item) => (
              <ServicesCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </Container>
    </section>

    <GoogleReviews/>

    <section className="CallAwaySec">
        <Container fluid className="container-xl">
          <div className="CallAwayData">

            <div className="AwayHeading">
              <h2><span>Your Spotless Garden</span> Is Just One Call Away...</h2>
              <p>Fast, hassle-free garden cleaning and maintenance</p>
            </div>

            <div className="AwayCardDiv">
              <div className="AwayCard">
                <FaClock size={48} />
                <h2>On-Time & Fast Cleanup</h2>
                <p>Our trained crew arrives right on schedule with commercial tools to clear your yard quickly and safely.</p>
              </div>
              <div className="AwayCard">
                <BiWorld size={48} />
                <h2>Local Area Coverage</h2>
                <p>Serving residential homes, villas, and commercial properties across your neighborhood with eco-friendly waste disposal.</p>
              </div>
              <div className="AwayCard">
                <SlCalender size={48} />
                <h2>Flexible Booking & Instant Quotes</h2>
                <p>Send us photos of your garden on WhatsApp for a free estimate and pick a cleanup date that suits you.</p>
              </div>
            </div>
            
            <div className="AwayBtnDiv">
              <Link className="Whatsapp" target="_blank" href="https://wa.me/+447990269225"><FaWhatsapp size={24} /> Chat on WhatsApp</Link>
              <MainBTN Text="Make a Call" herfs="tel:+447990269225" variant="dark" />
            </div>
          </div>
        </Container>
    </section>

    <section className="ContactUsSec" id="Contact">
      <div className="ContactUsData">

        <div className="ContLeft"></div>
        <div className="ContRight">
          <h6>Book A Free Consultaion</h6>
          <Form onSubmit={handleSubmit}>
            <Row >
              <Col md={6}>
                <Form.Group controlId="formName" className="InptCntrl">
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="Enter First Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formName" className="InptCntrl">
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="Enter Last Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>

              
            </Row>

            <Row >
              <Col md={6}>
                <Form.Group controlId="formPhone" className="InptCntrl">
                  <Form.Control
                    type="tel"
                    name="phone"
                    placeholder="Phone / WhatsApp"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="formEmail" className="InptCntrl">
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row >
              <Col md={formData.eventType === 'Other' ? 6 : 12}>
                <Form.Group controlId="formEventType" className="SlectCntrl">
                  <Form.Select
                    name="eventType"
                    className="slcd"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">-- Choose an Services --</option>
                    <option value="farming">Vertical Farming Solutions</option>
                    <option value="Seasonal">Seasonal Gardening</option>
                    <option value="smart">Smart Gardening</option>
                    <option value="comercial">Commercial Gardening </option>
                    <option value="largescale">Large-Scale Gardening </option>
                    <option value="newgarden">Garden Installation </option>
                    <option value="Other">Other</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              {/* Conditional Input if "Other" is selected */}
              {formData.eventType === 'Other' && (
                <Col md={6}>
                  <Form.Group controlId="formOtherEvent" className="InptCntrl">
                    <Form.Control
                      type="text"
                      name="otherEvent"
                      placeholder="Enter your event type"
                      value={formData.otherEvent}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>
              )}
            </Row>

            <Row >
              <Col md={12}>
                <Form.Group controlId="formMessage" className="InptCntrl">
                  <Form.Control
                    as="textarea"
                    name="message"
                    className="InptTextArea"
                    rows={5}
                    placeholder="Tell us about your message…"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={12}>
              <div className="FrmBtnDiv">
                <MainBTN Text="Submit Message" herfs="#" variant="dark" />
              </div>
                
              </Col>
            </Row>
          </Form>
        </div>

      </div>
    </section>

    <Team/>

    <section className="NextGenSection">
      <Container fluid className="container-xl">
        <div className="NextGenData">
          <div>
            <VideoButton />
          </div>
          <h2>Your Yard. Our Care. Spotless Results.</h2>
          <p>From overgrown yards and fallen leaves to stubborn weeds and heavy green waste, we handle the mess. Our experienced crew restores, trims, and refreshes your outdoor space so you can enjoy a clean garden again. </p>
          <MainBTN Text="Get a Free Quote" herfs="tel:+447990269225" />
        </div>
      </Container>
      <div className="GenrationCount" key={statsRefreshKey}>
        {generationStats.map((item) => (
          <div className="GenCountItem" key={item.id}>
            <h4>
              <CountUp
                key={`${item.id}-${statsRefreshKey}`}
                end={item.value}
                duration={2.5}
                enableScrollSpy={true}
                scrollSpyOnce={true}
              />
              {item.suffix}
            </h4>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>

    <FAQ/>

    </>
  )
}

export default Homepage

export function ServicesCard({ href, title, description, image, number }) {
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

export function SpanHead({Text , Extraclass}) {
  return <div className="SpanHeading">
    <h6 className={`HeroSpan ${Extraclass || ""}`}>
    <Image className="leaf-icon" src="/Images/btnleaf.svg" alt="btnleaf" width={24} height={24}  priority />
    {Text}</h6>
  </div>;
}
export function MainBTN({ Text, herfs, variant = "default" }) {
  return <div className={`HeroBtn ${variant === "dark" ? "DarkBtn" : ""}`}>
    <Link href={herfs}>{Text}</Link>
  </div>;
}

export function VideoButton() {
  useEffect(() => {
    let lightbox;
    import("glightbox").then(({ default: GLightbox }) => {
      lightbox = GLightbox({
        selector: ".glightbox-video",
        autoplayVideos: true,
      });
    });
    return () => {
      if (lightbox) lightbox.destroy();
    };
  }, []);
  const text = " WATCH OUR WORK  • WATCH OUR WORK • ";
  return (
    <Link
      href="https://youtu.be/HERI2-3aQ0o?si=g7deN3d77COUHnSs"
      className="videoBtn glightbox-video" >
      <svg className="circleText" viewBox="0 0 200 200">
        <defs>
          <path
            id="circlePath"
            d="M100,100 m-65,0 a65,65 0 1,1 130,0 a65,65 0 1,1 -130,0"
          />
        </defs>
        <text>
          <textPath href="#circlePath">
            {text.repeat(3)}
          </textPath>
        </text>
      </svg>
      <div className="playIcon">
        <FaPlay color="#080706" />
      </div>
    </Link>
  );
}