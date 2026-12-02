
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Carousel, Container } from 'react-bootstrap';
import { gsap } from 'gsap';
import { GiChestnutLeaf } from 'react-icons/gi';
import { FaStar, FaQuoteLeft, FaArrowRight } from 'react-icons/fa';
import Image from 'next/image';
import './GoogleReviews.css';

const REVIEWS = [
  {
    id: 1,
    author: 'Customer Name',
    location: 'London, UK',
    occasion: 'A spotless home, every time',
    rating: 5,
    text: 'The team did an amazing job cleaning our home. Every room was left spotless, fresh, and beautifully organised. Professional service from start to finish.',
    img: '/Images/customer.jpg',
  },
  {
    id: 2,
    author: 'Customer Name',
    location: 'Manchester, UK',
    occasion: 'Excellent commercial cleaning',
    rating: 5,
    text: 'We needed reliable cleaning for our office, and the team exceeded our expectations. Everything was cleaned thoroughly, and the service was professional and punctual.',
    img: '/Images/customer.jpg',
  },
  {
    id: 3,
    author: 'Customer Name',
    location: 'Birmingham, UK',
    occasion: 'Fresh, clean and welcoming',
    rating: 5,
    text: 'From the kitchen to the living areas, everything looked fantastic. The cleaners were friendly, careful, and paid attention to every little detail.',
    img: '/Images/customer.jpg',
  },
  {
    id: 4,
    author: 'Customer Name',
    location: 'Leeds, UK',
    occasion: 'A service we can trust',
    rating: 5,
    text: 'Fantastic cleaning service with excellent attention to detail. The team arrived on time and left our space looking fresh, hygienic, and beautifully clean.',
    img: '/Images/customer.jpg',
  },
];

function Stars({ rating }) {
  return (
    <div
      className="ReviewStars"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <FaStar
          key={index}
          className={index < rating ? 'filled' : ''}
        />
      ))}
    </div>
  );
}

export default function GoogleReviews({
  title = 'A Cleaner Space. A Happier You.',
  reviews = REVIEWS,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  const items = useMemo(
    () => reviews.filter((review) => review?.text),
    [reviews]
  );

  useEffect(() => {
    if (activeIndex >= items.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, items.length]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => context.revert();
  }, []);

  if (!items.length) return null;

  return (
    <section
      className="GoogleReviewSec"
      ref={sectionRef}
    >
      <Container fluid className="container-xl">
        <div className="ReviewData">

          {/* LEFT SIDE */}
          <div className="LeftRevieDiv">

            <div
              className="ReviewHeading"
              ref={headingRef}
            >
              <small>
                <GiChestnutLeaf size={23} />
                Customer Experiences
              </small>

              <h2>
                {title.includes('A Cleaner Space.') ? (
                  <>
                    A Cleaner Space.
                    <span> A Happier You.</span>
                  </>
                ) : title}
              </h2>

              <p>
                Real experiences from customers who trust
                us to keep their homes and workplaces
                fresh, clean and welcoming.
              </p>
            </div>

            {/* REVIEW SLIDER */}
            <div
              className="static-review-slider"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={(event) => {
                if (
                  !event.currentTarget.contains(
                    event.relatedTarget
                  )
                ) {
                  setIsPaused(false);
                }
              }}
              role="region"
              aria-roledescription="carousel"
              aria-label="Customer testimonials"
            >
              <Carousel
                activeIndex={activeIndex}
                onSelect={(index) => setActiveIndex(index)}
                interval={isPaused ? null : 7000}
                controls={items.length > 1}
                indicators={items.length > 1}
                keyboard
                pause={false}
                touch
                wrap
                className="static-review-carousel"
              >
                {items.map((review) => (
                  <Carousel.Item key={review.id}>

                    <div className="ReviewContent">

                      <div className="ReviewQuoteIcon">
                        <FaQuoteLeft />
                      </div>

                      <h3>{review.occasion}</h3>

                      <Stars rating={review.rating} />

                      <p className="ReviewParagraph">
                        “{review.text}”
                      </p>

                      <div className="AuthDivData">

                        <div className="AuthImg">
                          <Image
                            src={review.img}
                            alt={`Photo of ${review.author}`}
                            width={70}
                            height={70}
                          />
                        </div>

                        <div className="AuthorDiv">
                          <h4>{review.author}</h4>
                          <p>{review.location}</p>
                        </div>

                      </div>

                    </div>

                  </Carousel.Item>
                ))}
              </Carousel>
            </div>

            <div className="ReviewBottomText">
              <span className="ReviewBottomIcon">
                <FaStar />
              </span>

              <p>
                Your satisfaction is our priority.
                <strong> Every clean, every time.</strong>
              </p>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="RightRevieDiv">

            <div className="ReviewImage">

              <Image
                src="/Images/solution2.webp"
                alt="Professional cleaning service in a modern home"
                width={650}
                height={750}
                priority
              />

            </div>

            {/* FLOATING BADGE */}
            <div className="ReviewFloatingCard">

              <span className="FloatingIcon">
                <GiChestnutLeaf />
              </span>

              <div>
                <h4>Fresh & Spotless</h4>
                <p>Cleaning you can trust</p>
              </div>

              <FaArrowRight className="FloatingArrow" />

            </div>

            <div className="ReviewImageLabel">
              <span></span>
              Domestic & Commercial Cleaning
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}
