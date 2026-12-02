"use client";
import React, { useEffect, useState } from "react";
import "./Homepage.css"
import {  Col, Container, Form, Row } from "react-bootstrap";
import Link from "next/link";
import { FaAward, FaBroom, FaBuilding, FaCalendarCheck, FaCheck, FaClock, FaHome, FaPhoneAlt, FaPlay, FaSlidersH, FaStaylinked, FaTree, FaUsers } from "react-icons/fa";
import Image from "next/image";
import { MdCleanHands, MdCleaningServices, MdOutlineAgriculture, MdOutlineLocalPhone, MdPhoneCallback } from "react-icons/md";
import "glightbox/dist/css/glightbox.min.css";
import CountUp from "react-countup";
import GoogleReviews from "@/app/components/GoogleReview/GoogleReviews";
import { PiFlowerTulip, PiTreeEvergreenThin } from "react-icons/pi";
import FAQ from "@/app/components/FAQ/FAQ";
import Team from "@/app/components/Teams/Team";
import { SiCcleaner } from "react-icons/si";

function Homepage() {


  const generationStats = [
    { id: 1, value: 150, suffix: "+", label: "Happy Customers" },
    { id: 2, value: 100, suffix: "%", label: "Service Guarantee" },
    { id: 3, value: 30, suffix: "+", label: "Cleaners" },
    { id: 4, value: 1000, suffix: "", label: "Cleans Completed" },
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
    href: "/domasticcleaning",
    number: "01",
    title: "Domestic Cleaning",
    description: "Keep your home fresh, comfortable and beautifully clean.",
    image: "/Images/Service-11.jpg",
  },
  
  {
    id: 2,
    href: "/commercialcleaning",
    number: "02",
    title: "Commercial Cleaning",
    description: "Professional cleaning solutions for business premises.",
    image: "/Images/Service-12.jpg",
  },
  {
    id: 3,
    href: "/deepcleaning",
    number: "03",
    title: "Deep Cleaning",
    description: "A detailed clean for those hard-to-reach areas.",
    image: "/Images/Service-13.jpg",
  },
  {
    id: 4,
    href: "/endoftenancycleaning",
    number: "04",
    title: "End of Tenancy Cleaning",
    description: "Leave your property spotless and move-out ready.",
    image: "/Images/Service-14.jpg",
  },
  {
    id: 5,
    href: "/officecleaning",
    number: "05",
    title: "Office Cleaning",
    description: "Create a cleaner and more welcoming workplace.",
    image: "/Images/Service-15.jpg",
  },
  {
    id: 6,
    href: "/gardencleaning",
    number: "06",
    title: "Garden Cleaning",
    description: "Refresh your outdoor space with expert garden care.",
    image: "/Images/Service-16.jpg",
  },
];

  return (
    <>

    <section className="GrassrootSection GrasSSec1">
      <div className="GrassRootData">
        <div className="GrassContentData">
          <SpanHead Extraclass="white" Text="PROFESSIONAL CLEANING SERVICES IN ILFORD"/>
          <h2>A Cleaner Space. A Brighter Everyday.</h2>
          <h5>Professional Cleaning for Homes, Businesses & Gardens.</h5>
          <p>From spotless homes and productive workplaces to beautifully maintained gardens, we make every space feel fresh, clean and welcoming.</p>
          <div className="GrassItems">
            <div className="GrassBTN">
              <MainBTN Text="Book a Cleaning" herfs="#Services" />
              <MainBTN Text="Get a Quote" herfs="#Contact" />
            </div>
            <h6>Reliable · Professional · Exceptional Results</h6>
          </div>
        </div>
        <div className="bubbleContainer">
            <div className="bubble-1"></div>
            <div className="bubble-2"></div>
            <div className="bubble-3"></div>
            <div className="bubble-4"></div>
            <div className="bubble-5"></div>
            <div className="bubble-6"></div>
            <div className="bubble-7"></div>
            <div className="bubble-8"></div>
            <div className="bubble-9"></div>
            <div className="bubble-10"></div>
            <div className="bubble-11"></div>
            <div className="bubble-12"></div>
            <div className="bubble-13"></div>
            <div className="bubble-14"></div>
            <div className="bubble-15"></div>
        </div>
      </div>
    </section>

    <section className="AboutUsSec" id="About">
      <Container fluid className="container-xl">
        <div className="AboutUsData">

          <div className="LeftAbutDiv">
            <SpanHead Text="ABOUT EVERYSHINE CLEANING"/>
            <h2>We Make <span>Every Space Feel </span> Fresh, Clean & <span>Welcoming</span> </h2>
            <p>At EverydayShine Cleaning, we believe a clean environment makes everyday life better. We provide reliable and professional cleaning solutions designed to keep your home and workplace spotless, hygienic and comfortable.</p>
            <p>Whether you need regular domestic cleaning, a detailed deep clean, commercial property cleaning or carpet care, our team is committed to delivering exceptional results with attention to every detail.</p>
            <MainBTN Text="Discover Our Story" herfs="#Services" variant="dark" />
          </div>

          <div className="MidAbutDiv">
            <div className="Smabtcard">
              <div className="icon">
                <MdCleaningServices size={28}/>
              </div>
              <h4>Domestic Cleaning</h4>
              <p>Keep your home fresh, tidy and spotless with our reliable regular and one-time domestic cleaning services.</p>
            </div>
            <div className="Smabtcard">
              <div className="icon">
                <SiCcleaner size={28}/>
              </div>
              <h4>Commercial Cleaning</h4>
              <p>Create a cleaner and healthier workplace with professional cleaning solutions tailored to your business.</p>
            </div>
            <div className="Smabtcard">
              <div className="icon">
                <PiFlowerTulip size={28}/>
              </div>
              <h4>Garden Cleaning</h4>
              <p>We remove dry leaves, dirt, debris and unwanted garden waste to keep your outdoor spaces clean and fresh.</p>
            </div>
          </div>

          <div className="RytAbutDiv">
            <Image src="/Images/blof.jpg" alt="blof" width={500} height={500}  priority />
            <div className="Expdiv">
              <h5>5+ <span>Years</span></h5>
              <p>of Cleaning Experience</p>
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
              <Link href="#">Domestic Cleaning</Link>
              <Link href="#">
                <MdCleanHands />
              </Link>
              <Link href="#">Commercial Cleaning</Link>
              <Link href="#">
                <MdCleanHands />
              </Link>
              <Link href="#">Deep Cleaning</Link>
              <Link href="#">
                <MdCleanHands />
              </Link>
              <Link href="#">Kitchen & Bathroom Cleaning</Link>
              <Link href="#">
                <MdCleanHands />
              </Link>
              <Link href="#">End Of Tenancy Cleaning</Link>
              <Link href="#">
                <MdCleanHands />
              </Link>
              <Link href="#">Attention To Every Detail</Link>
              <Link href="#">
                <MdCleanHands />
              </Link>
              <Link href="#">Flexible Booking Options</Link>
              <Link href="#">
                <MdCleanHands />
              </Link>
              <Link href="#">Trusted Cleaning Professionals</Link>
              <Link href="#">
                <MdCleanHands />
              </Link>
              <Link href="#">Fresh & Hygienic Spaces</Link>
              <Link href="#">
                <MdCleanHands />
              </Link>
              <Link href="#">Reliable Cleaning Services</Link>
              <Link href="#">
                <MdCleanHands />
              </Link>
              <Link href="#">Free No-Obligation Quotes</Link>
              <Link href="#">
                <MdCleanHands />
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
            <SpanHead Text="Why Choose Us?"/>
            <h2>The EveryShine <br /> <span>Difference</span>.</h2>
            <p>We go beyond everyday surface cleaning to deliver a spotless, hygienic home or workplace across Ilford and East London that you can truly rely on.</p>
            <p className="bold">Registered UK Cleaning Specialists • <strong>EverydayShine Group Ltd</strong> (Co. No. 17583076)</p>
            <div className="HeroBTNDiv">
              <MainBTN Text="Book Online" herfs="tel:+447990269225" variant="dark" />
              <MainBTN Text="Get a Free Quote" herfs="#Contact" variant="dark" />
            </div>
            <div className="quick-contact-strip">
              <FaPhoneAlt color="#1e9e75" />
              <span>Need urgent cleaning in IG3 &amp; surrounding areas? Call </span>
              <Link href="tel:+447990269225">+44 7990 269225</Link>
            </div>
          </div>
          <div className="HeroRight">
             <Image className="hro" src="/Images/hero-img.png" alt="hero-img" width={500} height={800}  priority />
             <Image className="brick" src="/Images/brick-3.png" alt="brick-3" width={500} height={400}  priority />
            <div className="gd-cat one animated">
              <FaUsers size={35} />
              <h6>Vetted & Insured Team</h6>
              <p>Background-checked UK professionals who treat your property with respect and care.</p>
            </div>
            <div className="gd-cat two animated">
              <FaCalendarCheck size={35} />
              <h6>Reliable & Flexible</h6>
              <p>Daily, weekly, bi-weekly, or short-notice schedules tailored around your routine.</p>
            </div>
            <div className="gd-cat three animated">
              <FaAward size={35} />
              <h6>100% Spotless Guarantee</h6>
              <p>Strict checklist standards on every job—if anything is missed, we re-clean free.</p>
            </div>
            <div className="gd-cat four animated">
              <FaSlidersH size={35} />
              <h6>Tailored Cleaning Plans</h6>
              <p>Custom solutions for homes, landlords, carpets, and commercial offices.</p>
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
              <FaHome size={45} />
            </div>
            <div className="text">
              <h4>Domestic & Deep Cleaning</h4>
              <p>Thorough regular housekeeping, kitchen degreasing, and full-home deep sanitization.</p>
            </div>
          </div>
          <div className="btmcrd">
            <div className="icon">
              <FaBroom size={45}/>
            </div>
            <div className="text">
              <h4>End of Tenancy & Carpet Care</h4>
              <p>Inspection-ready move-out cleans and deep stain extraction for spotless carpets.</p>
            </div>
          </div>
          <div className="btmcrd">
            <div className="icon">
              <FaBuilding size={45}/>
            </div>
            <div className="text">
              <h4>Commercial & Office Cleaning</h4>
              <p>Reliable daily or out-of-hours cleaning for offices, retail spaces, and buildings.</p>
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
          <SpanHead Extraclass="white" Text="How It Works"/>
          <h2>A Simple Way to Enjoy <br /> a Cleaner Space.</h2>
        </div>
        <div className="WeWorkItems">
          <div className="WorkProposalDiv">
            <div className="PropPic">
              <Image src="/Images/prop1.jpg" alt="prop1" width={100} height={100}  priority />
              <div className="NumbDiv">
                <p>01</p>
              </div>
            </div>
            <h3>Choose Your Service</h3>
            <p>Tell us whether you need domestic, commercial or garden cleaning.</p>
          </div>
          <div className="WorkProposalDiv">
            <div className="PropPic">
              <Image src="/Images/prop2.jpg" alt="prop1" width={100} height={100}  priority />
              <div className="NumbDiv">
                <p>02</p>
              </div>
            </div>
            <h3>Request Your Free Quote</h3>
            <p>Share your requirements and receive a tailored quotation.</p>
          </div>
          <div className="WorkProposalDiv">
            <div className="PropPic">
              <Image src="/Images/prop3.jpg" alt="prop1" width={100} height={100}  priority />
              <div className="NumbDiv">
                <p>03</p>
              </div>
            </div>
            <h3>Schedule Your Cleaning</h3>
            <p>Choose a convenient date and time.</p>
          </div>
          <div className="WorkProposalDiv">
            <div className="PropPic">
              <Image src="/Images/prop4.jpg" alt="prop1" width={100} height={100}  priority />
              <div className="NumbDiv">
                <p>04</p>
              </div>
            </div>
            <h3>Enjoy the Shine</h3>
            <p>Sit back and enjoy a fresh, clean and welcoming space.</p>
          </div>
        </div>
      </div>
    </section>

     <section id="Services" className="OurServicesSec">
      <Container fluid>
        <div className="ServicesData">
          <div className="Lrtd">
            <SpanHead Text="OUR SERVICES"/>
            <h2>Complete Cleaning <span>Solutions</span> <br /> for <span>Every</span> Space.</h2>
            <p>From your home to your workplace and garden, we provide dependable cleaning services designed around your needs.</p>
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

            <div className="leftcallaway">
              <Image src="/Images/index-img-2.jpg" alt="Hands Wash" width={559} height={488} priority />
            </div>
            <div className="Rightcallaway">
              <h2>Natural <span>Cleaning</span> Products</h2>
              <p>We feel good about cleaning with our self-formulated, natural products that are better for the environment</p>
              <div className="CallawayItems">
                <div className="CallAwayCard">
                  <span><Image src="/Images/fa-solid--hands-wash.svg" alt="Hands Wash" width={24} height={24} priority /></span>
                  <div className="CallAwayCardText">
                    <h4>100% Safe & Organic</h4>
                    <p>We combine high concentrates of pure organic essential oils with quality plant-derived ingredients.</p>
                  </div>
                </div>
                <div className="CallAwayCard">
                  <span><Image src="/Images/fa-solid--hands-wash.svg" alt="Hands Wash" width={24} height={24} priority /></span>
                  <div className="CallAwayCardText">
                    <h4>We Care About The Earth</h4>
                    <p>All of our packaging, bottles, cleaning equipment, even our uniforms come from recycled, fairtrade or low impact origins.</p>
                  </div>
                </div>
              </div>
              <div className="s">
                <MainBTN Text="Make a Call" herfs="tel:+447990269225" variant="dark" />

              </div>
              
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
                <MainBTN Text="Request My Free Quote" herfs="#" variant="dark" />
              </div>
                
              </Col>
            </Row>
          </Form>
        </div>

      </div>
    </section>

    <section className="ObsulateSection">
      <div className="ObsulateData">
        <h2>Get your first <span>cleaning</span> <br /> <span>absolutely</span> for free.</h2>
        <div className="ObsulateContact">
          <MainBTN Text="Book a Free Demo" herfs="tel:+447990269225"  />
          <div className="HelpContact">
            <p>Need Help</p>
            <Link href="tel:+447990269225">+447990269225</Link>
          </div>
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
          <h2>How to make <span> steps to get</span>  <br /> a Best <span>Cleaning </span>Service</h2>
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
    <Image className="leaf-icon" src="/Images/streamline-freehand--cleaning-man.svg" alt="streamline-freehand--cleaning-man" width={24} height={24}  priority />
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