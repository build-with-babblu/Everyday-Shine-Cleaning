'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Card, Carousel, Col, Container, Row } from 'react-bootstrap';
import { gsap } from 'gsap';
import './GoogleReviews.css';
import { GiChestnutLeaf } from 'react-icons/gi';
import Image from 'next/image';


const REVIEWS = [
  {
    id: 'demo-1',
    author: 'Anil Kumar',
    occasion: 'A garden we love spending time in',
    rating: 3,
    date: '23/02/2026',
    text: 'Everyday Shine Cleaning did a wonderful job tidying our garden. The team was thorough, friendly, and left everything looking fresh and cared for.',
    sourceUrl: '',
    img:'/Images/prop2.jpg',
    isDemo: true,
  },
  {
    id: 'demo-2',
    author: 'Anil Kumar',
    occasion: 'The garden looks refreshed',
    rating: 3,
    date: '23/02/2026',
    text: 'Our garden had become overgrown, but the team brought it back to life. They worked carefully, cleared everything away, and made the whole space feel welcoming again.',
    sourceUrl: '',
    img:'/Images/prop2.jpg',
    isDemo: true,
  },
  {
    id: 'demo-3',
    author: 'Anil Kumar',
    occasion: 'Reliable and thoughtful service',
    rating: 3,
    date: '23/02/2026',
    text: 'Booking was easy, the team arrived on time, and they took real care with our plants and outdoor space. We’re delighted with the result.',
    sourceUrl: '',
    img:'/Images/prop2.jpg',
    isDemo: true,
  },
  {
    id: 'demo-4',
    author: 'Anil Kumar',
    occasion: 'More time to enjoy outdoors',
    rating: 3,
    date: '23/02/2026',
    text: 'Everyday Shine Cleaning made our garden feel like somewhere we want to relax again. The work was neat, and the team was lovely to deal with.',
    sourceUrl: '',
    img:'/Images/prop2.jpg',
    isDemo: true,
  },
  
];

function Stars({ rating }) {
  return (
    <span className="static-review-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span aria-hidden="true" key={index} className={index < rating ? 'is-filled' : ''}>★</span>
      ))}
    </span>
  );
}

export default function GoogleReviews({
  title = 'Growing Smiles',
  reviews = REVIEWS,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const items = useMemo(() => reviews.filter((review) => review?.text), [reviews]);
  const hasDemoContent = items.some((review) => review.isDemo);

  useEffect(() => {
    if (activeIndex >= items.length) setActiveIndex(0);
  }, [activeIndex, items.length]);

  useEffect(() => {
    if (items.length < 2 || isPaused || reduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % items.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [items.length, isPaused, reduceMotion]);

  useEffect(() => {
    if (!sectionRef.current || reduceMotion) return undefined;
    const context = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power2.out' },
        );
      }
    }, sectionRef);
    return () => context.revert();
  }, [reduceMotion]);

  if (!items.length) return null;

  return (
    <section className="GoogleReviewSec" ref={sectionRef}>
      <Container fluid className='container-xl'>
        <div className="ReviewData">
          <div className="LeftRevieDiv">
            <div className="ReviewHeading" ref={headingRef}>
              <small><GiChestnutLeaf size={24} /> Real Stories</small>
              <h2>{title}</h2>
            </div>
            <div
              className="static-review-slider"  onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
              }} role="region" aria-roledescription="carousel" aria-label="Client testimonials; pauses on hover or keyboard focus" >
              <Carousel activeIndex={activeIndex} onSelect={(index) => setActiveIndex(index)}
                interval={null} controls={items.length > 1} indicators={items.length > 1} keyboard pause={false} touch wrap className="static-review-carousel">
                {items.map((review, index) => (
                  <Carousel.Item key={review.id || index}>
                      <Card className="static-review-card">
                        <Card.Body>
                            <h6>{review.occasion}</h6>
                            <Stars rating={review.rating} />
                            <p className='paragraph'>“{review.text}”</p>
                            <div className="AuthDivData">
                              <div className="AuthImg">
                                <Image src={review.img} alt="prop2" width={80} height={80}  priority />
                              </div>
                              <div className='AuthorDiv'>
                                <h4>{review.author}</h4>
                                <p>{review.date}</p>
                              </div>
                            </div>
                          
                          {/* <div className="static-review-bottomline">
                            
                            <p className="static-review-pagination">{index + 1} / {items.length}</p>
                          </div> */}
                        </Card.Body>
                      </Card>
                  </Carousel.Item>
                ))}
              </Carousel>
            </div>
          </div>

          <div className="RightRevieDiv">
            <div className="build">
              <Image src="/Images/testimonial-bg.jpg" alt="prop2" width={444} height={444}  priority />
            </div>
            

          </div>


          

          
          
        </div>
      </Container>
    </section>
  );
}
