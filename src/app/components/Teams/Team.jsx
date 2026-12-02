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
    role: "Domestic Cleaning Specialist",
    image: "/Images/Team1.jpg",
    description: "Keeps homes fresh, spotless and welcoming with careful attention to every corner. Dedicated to making everyday living cleaner and more comfortable.",
  },
  {
    id: 2,
    name: "Olivia Martin",
    role: "Commercial Cleaning Specialist",
    image: "/Images/Team2.jpg",
    description: "Maintains clean, hygienic and organised workplaces with professional care. Ensures every business space looks welcoming and ready for the day.",
  },
  {
    id: 3,
    name: "Daniel Wilson",
    role: "Cleaning Team Supervisor",
    image: "/Images/Team3.jpg",
    description: "Oversees cleaning operations to ensure consistent quality and excellent results. Makes sure every task meets our standards of care and cleanliness.",
  },
  {
    id: 4,
    name: "Sophia Taylor",
    role: "Cleaning Technician",
    image: "/Images/Team4.jpg",
    description: "Specialises in deep cleaning, carpet care and removing stubborn dirt. Uses the right techniques to restore freshness to every surface.",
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
                <SpanHead Text="MEET OUR PROFESSIONALS"/>
                <h2>Meet The People Behind <br /><span>Every Shine</span></h2>
                <p>Behind every spotless space is a dedicated team that cares about the details. Our cleaning professionals work with care, commitment and attention to detail to make your home and workplace feel fresh, clean and welcoming.</p>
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