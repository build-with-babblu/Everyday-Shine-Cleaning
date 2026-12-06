import React from 'react'
import "./Footer.css"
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
        <div className="FooterData">

          <div className="TopFTR">
            <div className="head">
              <h2>EverydayShine</h2>
              <h6>GROUP LTD</h6>
              <p>Reliable · Professional · Exceptional Results</p>
            </div>
            <span>UK Cleaning Specialists</span>
          </div>

          <div className="MidFTR">

            <div className="MidLog">
              <Image src="/Images/MainLogo.png" alt="Logo" width={400} height={400} />
              <p>Bringing freshness, hygiene, and care to homes and workplaces. We deliver dependable
              domestic, deep, end-of-tenancy, and commercial cleaning tailored to your schedule.</p>
              <div className="social">
                <Link href="#"> <FaFacebook size={24} /></Link>
                <Link href="#"> <IoLogoInstagram size={24} /></Link>
                <Link href="#"> <FaXTwitter size={22} /></Link>
                <Link href="#"> <FaLinkedinIn size={22} /></Link>
              </div>
            </div>

            <div className="SerbLink">

              <div className="SerbLinkItem">
                <h6>Quick Links</h6>
                <ul>
                  <li><Link href="/">Home</Link></li>
                  <li><Link href="/#About">About Us</Link></li>
                  <li><Link href="/#Services">Our Services</Link></li>
                  <li><Link href="/#Team">Our Team</Link></li>
                  <li><Link href="/contact-us">Contact</Link></li>
                </ul>
              </div>

              <div className="SerbLinkItem">
                <h6>Services</h6>
                <ul>
                  <li><Link href="/domasticcleaning">Domestic Cleaning</Link></li>
                  <li><Link href="/commercialcleaning">Commercial Cleaning</Link></li>
                  <li><Link href="/deepcleaning">Deep Cleaning</Link></li>
                  <li><Link href="/endoftenancycleaning">End of Tenancy Cleaning</Link></li>
                  <li><Link href="/officecleaning">Office Cleaning</Link></li>
                  <li><Link href="/gardencleaning">Garden Cleaning</Link></li>
                </ul>
              </div>

              <div className="adressItem">
                <h6>Address</h6>
                <p>30 Holmwood Road, Ilford, England, IG3 9XY</p>
                <Link href="mailto:everydayshinegroupltd@gmail.com"><MdMarkEmailUnread /> everydayshinegroupltd@gmail.com</Link>
                <Link href="tel:+44 7990269225"><MdPhoneCallback /> +44 7990269225</Link>
              </div>

            </div>

          </div>

          <div className="TouchFTR">
            <h4>Get In Touch</h4>
            <p>30 Holmwood Road, Ilford, England, IG3 9XY</p>
            <div className="TouchDiv">
              <h5>Let&apos;s Make Your Space Shine!</h5>
              <p>Reliable domestic, deep, end-of-tenancy, and commercial cleaning across Ilford and surrounding areas.</p>
              <Link href="#">Get A Free Quote</Link>
            </div>
          </div>

          <div className="BottomFTR">
            <p>© 2026 EverydayShine Group Ltd. All Rights Reserved.</p>
            <p>Design by <Link href="#">Build-with-babblu</Link></p>
            <div className="terms">
              <Link href="#">Terms & Conditions</Link>
              <Link href="#">Privacy Policy</Link>
            </div>
          </div>

        </div>
      </footer>

    </>
  )
}

export default Footer

