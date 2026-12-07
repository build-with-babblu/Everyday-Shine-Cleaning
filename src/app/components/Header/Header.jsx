'use client'
import React from "react";
import { Navbar, Nav, Container, Offcanvas, NavDropdown,} from "react-bootstrap";
import { FaFacebookF, FaInstagram, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaYoutube,} from "react-icons/fa";
import "./Header.css";
import Link from "next/link";
import Image from "next/image";

function Header() {

  const keywords = [
    "House & Domestic Cleaning",
    "Regular Weekly & Bi-Weekly Cleans",
    "Deep & Spring Cleaning",
    "End of Tenancy Cleaning",
    "Carpet & Upholstery Cleaning",
    "After-Builders & Post-Renovation Cleans",
    "Office & Commercial Cleaning",
    "Patio & Driveway Pressure Washing",
    "Oven & Appliance Deep Cleaning",
    "Window & Exterior Cleaning",
    "One-Off & Urgent Blitz Cleans",
    "Eco-Friendly & Non-Toxic Products",
    "100% Fully Insured & DBS-Checked Team",
    "Free Quick & Instant Quotes",
    "Same-Day Urgent Bookings",
    "Others"
  ];

  return (
    <>
      {/* TOP BAR */}

      <div className="topbar">
        <Container fluid className="container-xl">
          <div className="topbar-inner">
            <div className="social-icons">
              <Link target="_blank" href="#"><FaFacebookF /></Link>
              <Link target="_blank" href="#"><FaInstagram /></Link>
              <Link target="_blank" href="#"><FaWhatsapp /></Link>
              <Link target="_blank" href="#"><FaYoutube /></Link>
            </div>
            <div className="marquee">

              <div className="marquee-content">

                {keywords.concat(keywords).map((item,index)=>(
                  <span key={index}>{item}</span>
                ))}

              </div>

            </div>
            <div className="top-contact">
              <span>
                <Link href="mailto:everydayshinegroupltd@gmail.com">
                  <FaEnvelope /> everydayshinegroupltd@gmail.com
                </Link>
              </span>
              <span>
                <FaMapMarkerAlt /> England, IG3 9XY
              </span>
            </div>
          </div>
        </Container>
      </div>

      {/* HEADER */}

      <Navbar
        expand="lg"
        className="main-header sticky-top"
      >

        <Container fluid className="container-xl">

          <Navbar.Brand as={Link} href="/" className="NavLogoDiv">
            <Image src="/Images/MainLogo.png" alt="MainLogo" width={150} height={120} />
            <div className="shine"></div>
          </Navbar.Brand>
          

          <Navbar.Toggle aria-controls="offcanvasNavbar" />

          <Navbar.Offcanvas
            id="offcanvasNavbar"
            placement="end"
            className="offcanvas-menu"
          >

            <Offcanvas.Header closeButton>
              <Offcanvas.Title>
                Everydayshine Group Ltd
              </Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body>
              <Nav className="mx-auto nav-menu">
                <Nav.Link href="/">Home</Nav.Link>
                <Nav.Link href="/#About">About</Nav.Link>
                {/* <Nav.Link href="/#Services">Services</Nav.Link> */}
                <NavDropdown title="Services" id="services-dropdown" className="services-dropdown">
                  <NavDropdown.Item href="/domasticcleaning">Domestic Cleaning</NavDropdown.Item>
                  <NavDropdown.Item href="/commercialcleaning">Commercial Cleaning</NavDropdown.Item>
                  <NavDropdown.Item href="/deepcleaning">Deep Cleaning</NavDropdown.Item>
                  <NavDropdown.Item href="/endoftenancycleaning">End of Tenancy Cleaning</NavDropdown.Item>
                  <NavDropdown.Item href="/officecleaning">Office Cleaning</NavDropdown.Item>
                  <NavDropdown.Item href="/gardencleaning">Garden Cleaning</NavDropdown.Item>
                </NavDropdown>
                <Nav.Link href="/#Team">Teams</Nav.Link>
                <Nav.Link href="/#Contact">Contact</Nav.Link>
              </Nav>
              <div className="phone-box">
                <div className="phone-icon">
                  <FaPhoneAlt />
                </div>
                <div className="bt">
                  <small>Need Help?</small>
                  <Link href="tel:+44 7990269225">+44 7990269225</Link>
                </div>
              </div>
            </Offcanvas.Body>

          </Navbar.Offcanvas>

        </Container>

      </Navbar>

    </>
  );
}

export default Header;