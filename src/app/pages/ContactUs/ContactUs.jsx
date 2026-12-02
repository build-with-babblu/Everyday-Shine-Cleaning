"use client";
import React, { useEffect, useState } from "react";
import "./ContactUs.css"
import Link from 'next/link'
import FAQ from '@/app/components/FAQ/FAQ'
import { ContForm, SpanHead } from '../HomePage/Homepage'
import { FaPhoneVolume } from 'react-icons/fa'
import { MdAttachEmail } from 'react-icons/md'
import { GrMapLocation } from 'react-icons/gr'
import { SlCalender } from 'react-icons/sl'

function ContactUs() {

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



  return (
    <>

    <section className="contact-us-section">
        <h6> <Link href="/">Home</Link>  / Contact Us</h6>
    </section>

    <section className='ContactTouchSec'>
        <div className="ContactTouchSecData">

            <div className="ContactTopDiv">
                <div className="ContHead">
                    <SpanHead Text="Contact Us?"/>
                    <h2>Get <span>In touch</span></h2>
                    <p>Transform your space with our reliable and eco-friendly cleaning services. Let us handle the mess while you enjoy a pristine environment.</p>
                </div>
                <div className="ContItems">
                    <div className="Contcard">
                        <div className="icon"><FaPhoneVolume size={40} /></div>
                        <h4>Hotline Number</h4>
                        <p>Mobile: <Link href="tel:+441234567890">+44 123 456 7890</Link></p>
                    </div>
                    <div className="Contcard">
                        <div className="icon"><MdAttachEmail size={40} /></div>
                        <h4>Support email</h4>
                        <p>Email: <Link href="mailto:support@everydayshine.com">support@everydayshine.com</Link></p>
                    </div>
                    <div className="Contcard">
                        <div className="icon"><GrMapLocation size={40} /></div>
                        <h4>Office Address</h4>
                        <p>30 Holmwood Rd, Ilford IG3 9XY, UK</p>
                    </div>
                    <div className="Contcard">
                        <div className="icon"><SlCalender size={40} /></div>
                        <h4>Working Days</h4>
                        <p>Monday - Friday: 9:00 AM - 6:00 PM <br /> Saturday to Sunday - Closed </p>
                    </div>
                </div>
            </div>


            <div className="ContactBottomDiv">

                <div className="LeftTexted">
                    <SpanHead Text="Contact Us?"/>
                    <h2>Have <span>Questions?</span> <br /> <span>Get in</span> Touch!</h2>
                    <p>We take pride in serving our community and building lasting relationships with our clients.</p>
                </div>
                <div className="s">
                    <ContForm
                        handleSubmit={handleSubmit}
                        formData={formData}
                        handleChange={handleChange}
                        />
                </div>





            </div>









        </div>

    </section>

    <div className="ContactUsMap">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2480.4862575512047!2d0.09355137696700619!3d51.55931880690905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a42af0d3e371%3A0x334a72b4f3976d8!2s30%20Holmwood%20Rd%2C%20Ilford%20IG3%209XY%2C%20UK!5e0!3m2!1sen!2sin!4v1796214453246!5m2!1sen!2sin"   allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
    </div>

    <FAQ/>

    </>
  )
}

export default ContactUs