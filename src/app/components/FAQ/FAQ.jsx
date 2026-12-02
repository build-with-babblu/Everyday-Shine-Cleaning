
"use client";

import React, { useState } from "react";
import { Container, Row, Col, Accordion } from "react-bootstrap";
import {
  FaLeaf,
  FaPlus,
  FaMinus,
  FaArrowRight
} from "react-icons/fa";

import "./FAQ.css";
import Image from "next/image";
import { MainBTN } from "@/app/pages/HomePage/Homepage";

const leftFaqs = [
  {
    id: "L1",
    question: "How often should I clean my garden?",
    answer:
      "Garden cleaning frequency depends on your outdoor space, weather and seasonal requirements. Regular maintenance can help keep your garden tidy and attractive."
  },
  {
    id: "L2",
    question: "Do you remove weeds and unwanted plants?",
    answer:
      "Weed removal can be discussed as part of your garden cleaning requirements. Contact our team to confirm the available services."
  },
  {
    id: "L3",
    question: "Do you provide garden waste removal?",
    answer:
      "Please let us know if you need garden waste cleared. Our team can discuss the available waste removal arrangements for your job."
  },
  {
    id: "L4",
    question: "Can I book a one-time garden cleanup?",
    answer:
      "You can enquire about a one-time garden cleanup. Share your garden size and requirements so we can discuss a suitable service."
  },
  {
    id: "L5",
    question: "Do you offer seasonal garden cleaning?",
    answer:
      "You can contact us for garden cleaning requirements throughout the year, including seasonal tidy-ups."
  }
];

const rightFaqs = [
  {
    id: "R1",
    question: "Do you provide lawn maintenance services?",
    answer:
      "We can discuss lawn maintenance requirements such as grass cutting and general lawn care. Contact us to confirm the services available."
  },
  {
    id: "R2",
    question: "Which areas do you cover?",
    answer:
      "EverydayShine Group Ltd is based in Ilford, England. Contact us with your postcode to check whether your location is within our service area."
  },
  {
    id: "R3",
    question: "How can I get a free garden quote?",
    answer:
      "Contact our team with details about your garden, the work required and your location. We can discuss your requirements and provide a suitable quotation."
  },
  {
    id: "R4",
    question: "Can I arrange regular garden maintenance?",
    answer:
      "Get in touch to discuss your preferred maintenance schedule and the services you need. We can confirm the available arrangements."
  },
  {
    id: "R5",
    question: "How do I book your garden cleaning service?",
    answer:
      "Simply visit our contact page and send us your requirements. Our team can help you with the next steps."
  }
];

// Reusable Dynamic Accordion
const FAQList = ({ data }) => {
  const [activeKey, setActiveKey] = useState(null);

  return (
    <Accordion
      activeKey={activeKey}
      onSelect={(key) => setActiveKey(key)}
      className="garden-faq-accordion"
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
    <section className="garden-faq-section">
      <Container>

        <Row className="g-4 align-items-start">

          {/* LEFT COLUMN */}
          <Col lg={6}>

            <div className="faq-intro">
              <span className="faq-label">
                <FaLeaf /> GARDEN CARE
              </span>

              <h2>
                Everything Your Garden Needs
              </h2>

              <p>
                Discover how our garden cleaning and maintenance
                services help keep your outdoor spaces fresh,
                tidy and beautiful.
              </p>
            </div>

            <div className="faq-image-wrap">
              <Image src="/Images/faq1.jpg" alt="faq1" width={400} height={400} />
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

              <span className="faq-label">
                <FaLeaf /> GREEN SPACES
              </span>

              <h2>
                A Greener Space, A Happier Place
              </h2>

              <p>
                We believe every garden deserves care and
                attention. Let EverydayShine Group Ltd help
                you enjoy a cleaner and greener outdoor space.
              </p>

            </div>

            <div className="faq-image-wrap">
                <Image src="/Images/faq2.jpg" alt="faq2" width={400} height={400} />
              
            </div>

          </Col>

        </Row>

        {/* BOTTOM CTA */}
        <div className="faq-bottom-cta">
          <div>
            <span>NEED MORE INFORMATION?</span>
            <h3>Let&apos;s Talk About Your Garden!</h3>
            <p>
              Have more questions? Our team is happy to help.
            </p>
          </div>

          <MainBTN Text="Contact Us" herfs="#" />

          
        </div>

      </Container>
    </section>
  );
};

export default FAQ;
