import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./Team.css";
import Image from "next/image";
import { SpanHead } from "@/app/pages/HomePage/Homepage";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const teamData = [
  {
    id: 1,
    name: "James Anderson",
    role: "Garden Care Specialist",
    image: "/Images/team-img-1.jpg",
    description: "Expert in garden maintenance, trimming and outdoor care.",
  },
  {
    id: 2,
    name: "Olivia Martin",
    role: "Landscape Designer",
    image: "/Images/team-img-2.jpg",
    description: "Creates beautiful and sustainable outdoor spaces.",
  },
  {
    id: 3,
    name: "Daniel Wilson",
    role: "Lawn Maintenance Expert",
    image: "/Images/team-img-3.jpg",
    description: "Specializes in lawn care, mowing and healthy green lawns.",
  },
  {
    id: 4,
    name: "Sophia Taylor",
    role: "Plant Care Expert",
    image: "/Images/team-img-4.jpg",
    description: "Passionate about plants, flowers and garden health.",
  },
];

function TeamCard({ member }) {
  return (
    <div className="TeamCard">
      <div className="TeamImg">
        <Image src={member.image} alt={member.name} width={500} height={500}  priority />
      </div>

        <div className="TeamBody">
            <span className="TeamRole">{member.role}</span>
            <h2>{member.name}</h2>
            <p>{member.description}</p>
            <div className="TeamSocial">
                <Link href="#" aria-label="Facebook"><FaFacebook size={24} /></Link>
                <Link href="#" aria-label="Whatsapp"><FaWhatsapp size={24}/></Link>
                <Link href="#" aria-label="Instagram"><FaInstagram size={24}/></Link>
                <Link href="#" aria-label="Twitter"><FaXTwitter size={24}/></Link>
            </div>
        </div>
    </div>
  );
}

export default function Team() {
  return (
    <section className="TeamSection" id="Team">
      <Container fluid className="container-xl">
        <div className="TeamSecData">
            <div className="TeamHeading">
                <SpanHead Text="OUR EXPERTS"/>
                <h2>Meet The People Behind <br /> Your <span>Green Garden</span></h2>
                <p> Our passionate team of garden experts is dedicated to keeping your outdoor spaces fresh, beautiful and healthy. </p>
            </div>
            <div className="TeamItems">
                {teamData.map((member) => (
                <div key={member.id}>
                    <TeamCard member={member} />
                </div>
            ))}

            </div>
            
        </div>
      </Container>
    </section>
  );
}