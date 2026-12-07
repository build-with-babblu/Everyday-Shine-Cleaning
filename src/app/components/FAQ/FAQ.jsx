
"use client";

import React, { useState } from "react";
import { Container, Row, Col, Accordion } from "react-bootstrap";
import { FaLeaf, FaPlus, FaMinus } from "react-icons/fa";
import Image from "next/image";
import { MainBTN, SpanHead } from "@/app/pages/HomePage/Homepage";

import "./FAQ.css";

// Left FAQ content
const leftFaqs = [
  {
    id: "L1",
    question: "What domestic cleaning services do you offer?",
    answer:
      "We can help with everyday home cleaning requirements, including dusting, vacuuming, mopping floors, kitchen cleaning, bathroom cleaning and general tidying. Contact us to discuss your home and cleaning needs.",
  },
  {
    id: "L2",
    question: "Do you provide one-off deep cleaning?",
    answer:
      "Yes, you can enquire about a one-off deep cleaning service. Share the size of your property and the areas that need attention so we can discuss a suitable cleaning plan.",
  },
  {
    id: "L3",
    question: "Can I book regular domestic cleaning?",
    answer:
      "You can contact us to discuss a regular cleaning schedule for your home. We can talk through your preferred days, frequency and cleaning requirements.",
  },
  {
    id: "L4",
    question: "Do you bring your own cleaning products?",
    answer:
      "Please mention your cleaning product preferences when requesting a quote. Our team can discuss product and equipment arrangements before your booking.",
  },
  {
    id: "L5",
    question: "Do you offer end of tenancy cleaning?",
    answer:
      "Get in touch to discuss your end of tenancy cleaning requirements. Let us know the property size and any specific cleaning expectations for your move-out.",
  },
];

// Right FAQ content
const rightFaqs = [
  {
    id: "R1",
    question: "What commercial cleaning services do you provide?",
    answer:
      "We can discuss cleaning requirements for offices, workplaces, commercial premises and other business spaces. Contact us to explain your property type and cleaning needs.",
  },
  {
    id: "R2",
    question: "Which areas do you cover?",
    answer:
      "EverydayShine Group Ltd is based in Ilford, England. Send us your postcode to check whether your home or business is within our service area.",
  },
  {
    id: "R3",
    question: "How can I get a free cleaning quote?",
    answer:
      "Simply contact our team with your postcode, property size, cleaning type and preferred schedule. We will discuss your requirements and provide a suitable quotation.",
  },
  {
    id: "R4",
    question: "Can I arrange a regular cleaning schedule?",
    answer:
      "Yes, you can enquire about recurring cleaning arrangements for your home or workplace. Contact us to discuss your preferred cleaning frequency and availability.",
  },
  {
    id: "R5",
    question: "How do I book a cleaning service?",
    answer:
      "Booking is simple. Get in touch through our contact form, phone or WhatsApp and tell us what you need cleaned. Our team will help you with the next steps.",
  },
];

// Reusable FAQ Accordion
const FAQList = ({ data }) => {
  const [activeKey, setActiveKey] = useState(null);

  return (
    <Accordion
      activeKey={activeKey}
      onSelect={(key) => setActiveKey(key)}
      className="cleaning-faq-accordion"
    >
      {data.map((item, index) => (
        <Accordion.Item
          eventKey={String(index)}
          key={item.id}
        >
          <Accordion.Header>
            <span className="faq-question-text">
              {item.question}
            </span>

            <span className="faq-toggle-icon">
              {activeKey === String(index) ? (
                <FaMinus />
              ) : (
                <FaPlus />
              )}
            </span>
          </Accordion.Header>

          <Accordion.Body>
            {item.answer}
          </Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  );
};

const FAQ = () => {
  return (
    <section className="CleaningFAQ" id="FAQ">
      <Container fluid className="container-xl">
        <div className="FAQHeading">
          <SpanHead Text="FAQ"/>
          <h2>How Can <span>We Help You ?</span></h2>
          <p>We understand that you have questions, and we welcome them. Below is the collection of queries which comes frequently from our clients.</p>
        </div>
        <Row className="g-4 align-items-start">
          {/* LEFT COLUMN */}
          <Col lg={6}>
            <div className="faq-intro">
              <SpanHead Text="DOMESTIC CLEANING"/>

              <h2>
                Everything <span>You Need to </span>Know About Our <span>Cleaning Services</span>
              </h2>

              <p>
                Find answers to common questions about our domestic
                cleaning services. We are here to help make your home
                cleaner, fresher and more comfortable.
              </p>
            </div>

            <div className="faq-image-wrap">
              <Image
                src="/Images/faq1.jpg"
                alt="Professional cleaner carrying out domestic home cleaning"
                width={700}
                height={400}
              />
            </div>

            <div className="faq-list-left">
              <FAQList data={leftFaqs} />
            </div>
          </Col>

          {/* RIGHT COLUMN */}
          <Col lg={6}>
            <div className="faq-list-right">
              <FAQList data={rightFaqs} />
            </div>

            <div className="faq-feature">
              <SpanHead Text="COMMERCIAL CLEANING"/>

              <h2>
                A Cleaner <span>Workplace</span>, A Better <span>Environment</span>
              </h2>

              <p>
                A clean workplace makes a positive difference.
                EverydayShine Group Ltd is here to discuss cleaning
                solutions for offices, workplaces and commercial spaces.
              </p>
            </div>

            <div className="faq-image-wrap">
              <Image
                src="/Images/faq2.jpg"
                alt="Professional cleaning team maintaining a clean workplace"
                width={700}
                height={400}
                sizes="(max-width: 991px) 100vw, 50vw"
              />
            </div>
          </Col>
        </Row>

        {/* BOTTOM CTA */}
        <div className="faq-bottom-cta">
          <div className="sd">
            <span>NEED MORE INFORMATION?</span>

            <h3>
              Let&apos;s Make Your Space Shine!
            </h3>

            <p>
              Have questions about our cleaning services?
              Get in touch with our friendly team today.
            </p>
          </div>

          <MainBTN
            Text="Contact Us"
            herfs="/contact-us"
          />
        </div>

      </Container>
    </section>
  );
};

export default FAQ;
