import React from 'react'
import "./Footer.css"
import { Container } from 'react-bootstrap'
import Link from 'next/link'
import { FaFacebook, FaLinkedinIn } from 'react-icons/fa'
import { IoLogoInstagram } from 'react-icons/io'
import { FaXTwitter } from 'react-icons/fa6'
import Image from 'next/image'
import { MdMarkEmailUnread, MdPhoneCallback } from 'react-icons/md'

function Footer() {
  return (
    <>
      <footer className='FooterSection'>
        <div className="overlay"></div>
        <div className="pattern-shape position-absolute w-100">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 100" preserveAspectRatio="none">
                <path className="elementor-shape-fill" d="M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7c75.8,32.2,133.7,44.5,192.6,49.7
                c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5c39.2-0.7,92.8-6.7,134-22.4
                c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z"></path>
            </svg>
        </div>
        <Container fluid className='container-xl'>
          <div className="FooterData">
            <div className="c">
              <h2>Get In Touch</h2>
            </div>
            <div className="MidFTR">
              <div className="MidLog">
                <Image src="/Images/Logo.png" alt="Logo" width={400} height={400} />
                <h6>Cleaner Gardens • Greener Tomorrow</h6>
                <p>Professional garden cleaning and maintenance services.</p>
                <div className="social">
                  <Link href="#"> <FaFacebook size={24} /></Link>
                  <Link href="#"> <IoLogoInstagram size={24} /></Link>
                  <Link href="#"> <FaXTwitter size={22} /></Link>
                  <Link href="#"> <FaLinkedinIn size={22} /></Link>
                </div>
              </div>
              <div className="SerbLink">

                <div className="d">
                  <h6>Quick Links</h6>
                  <ul>
                    <li><Link href="#">Home</Link></li>
                    <li><Link href="#">About Us</Link></li>
                    <li><Link href="#">Our Services</Link></li>
                    <li><Link href="#">Contact Us</Link></li>
                  </ul>
                </div>
                <div className="d">
                  <h6>Services</h6>
                  <ul>
                    <li><Link href="#">About Us</Link></li>
                    <li><Link href="#">Services</Link></li>
                    <li><Link href="#">We Work</Link></li>
                    <li><Link href="#">Contact Us</Link></li>
                  </ul>
                </div>
              </div>
              <div className="d">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2480.4862575512047!2d0.09355137696700619!3d51.55931880690905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a42af0d3e371%3A0x334a72b4f3976d8!2s30%20Holmwood%20Rd%2C%20Ilford%20IG3%209XY%2C%20UK!5e0!3m2!1sen!2sin!4v1795790168674!5m2!1sen!2sin" width="400" height="250"  loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
                <div className="h">
                  <h6>Address</h6>
                  <p>30 Holmwood Road, Ilford, England, IG3 9XY</p>
                </div>
                <Link href="#"><MdMarkEmailUnread /></Link>
                <Link href="#"><MdPhoneCallback /></Link>
              </div>
            </div>
            <div className="BottomFTR">
              <p>© 2026 Gardenx. All rights reserved.</p>
              <p>Design by <Link href="#">Build-with-babblu</Link></p>
              <div className="terms">
                <Link href="#">Terms & Conditions</Link>
                <Link href="#">Privacy Policy</Link>
              </div>
            </div>
          </div>
        </Container>
      </footer>


    </>
  )
}

export default Footer

