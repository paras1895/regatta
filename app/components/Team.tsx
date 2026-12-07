"use client";

import Image from "next/image";
import { Mail, Linkedin, Instagram } from "lucide-react";

interface TeamMember {
  id: string;
  name: string;
  image: string;
  email?: string;
  instagram?: string;
    linkedin?: string;
}

interface Department {
  id: string;
  title: string;
  people: TeamMember[];
}

const teamData: Department[] = [
  {
    id: "regatta-incharge",
    title: "REGATTA INCHARGE",
    people: [
      {
        id: "0",
        name: "S. S. Kumbhar",
        image: "team/ri.png",
        email: "ssk.comp@coeptech.ac.in",
        instagram: "",
      },
    ],
  },
  {
    id: "regatta-secretary",
    title: "REGATTA SECRETARY",
    people: [
      {
        id: "1",
        name: "Sanket Khedkar",
        image: "team/rs.jpg",
        email: "khedkarss24.mech@coeptech.ac.in",
        instagram: "https://www.instagram.com/_khedkarsanket_?rpxt=MWNlZ2RlazQ0NG9tZA==",
        linkedin:"https://www.linkedin.com/in/sanket-khedkar-55b156325?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        
      },
    ],
  },
  {
    id: "regatta-chief-coordinator",
    title: "Regatta Chief Coordinator",
    people: [
      {
        id: "2",
        name: "Utkarsh More ",
        image: "team/rcc.jpg",
        email: "",
        instagram: "",
      },
    ],
  },
  {
    id: "accounts",
    title: "Account and Documentation",
    people: [
      {
        id: "3",
        name: "Sahil Mulay",
        image: "team/ac1.jpg",
        email: "sahilmulay9088@gmail.com",
        instagram: "",
      },
      {
        id: "4",
        name: "Sanket Rokade ",
        image: "team/ac2.jpg",
        email: "sanketrokadepatil@gmail.com",
        instagram: "",
      }
    ],
  },
  {
    id: "design",
    title: "Design",
    people: [
      {
        id: "5",
        name: "Dhananjay Jirekar",
        image: "team/d1.png",
        email: "dattatrayajd24.meta@coeptech.ac.in",
        instagram: "https://www.instagram.com/yktv.dhananjay?rpxt=NnhvOGZvM2kwdXlz",
        linkedin:"http://www.linkedin.com/in/dhananjay-jirekar",
      },
      // {
      //   id: "6",
      //   name: "Rohit Chavan",
      //   image: "team/d2.jpg",
      //   email: "chavanrs23.comp@coeptech.ac.in",
      //   instagram: "https://www.instagram.com/its_rohit_chavan05",
      // },
      // {
      //   id: "7",
      //   name: "Aashutosh Gudnawar",
      //   image: "team/d3.jpg",
      //   email: "gudnawaraa23.instru@coeptech.ac.in",
      //   instagram: "https://instagram.com/_ashu.g_",
      // },
    ],
  },
  {
    id: "esm",
    title: "ESM",
    people: [
      {
        id: "8",
        name: "Sahil Sabale",
        image: "team/esm1.jpg",
        email: "rajendrass24.mech@coeptech.ac.in",
        instagram: "https://www.instagram.com/saheeel__016?psln=czdtZ2M4OTJyN2d0",
        linkedin:"https://www.linkedin.com/in/sahil-sabale-645486327?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      {
        id: "9",
        name: "Omkar Kekan",
        image: "team/esm2.jpg",
        email: "",
        instagram: "",
      },
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    people: [
      {
        id: "10",
        name: "DEEP MORE ",
        image: "team/i1.png",
        email: "moredn24.civil@coeptech.ac.in",
        instagram: "",
        linkedin:"https://www.linkedin.com/in/deep-more",
      },
      {
        id: "11",
        name: "Suyog Sawant",
        image: "team/i2.jpg",
        email: "sawantss24.plan@coeptech.ac.in",
        instagram: "",
      }
    ],
  },
  {
    id: "vfx",
    title: "VFX",
    people: [
      {
        id: "12",
        name: "Sahil Gade ",
        image: "team/vfx1.jpg",
        email: "vijaygs24.instru@coeptech.ac.in",
        instagram: "https://www.instagram.com/kaapuskonda?xtok=NXQ2cTN6ZzhpNzEx",
        linkedin:"https://www.linkedin.com/in/sahil-gade-640a6a362?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      {
        id: "13",
        name: "Soham Tonape",
        image: "team/vfx2.jpg",
        email: "nileshts24.extc@coeptech.ac.in",
        instagram: "https://www.instagram.com/tonapesoham?srtk=OHd3MnlqMGZ3OXg2",
      },
      // {
      //   id: "14",
      //   name: "Gourav Dhavane",
      //   image: "team/vfx3.jpg",
      //   email: "dhavanegg23.elec@coeptech.ac.in",
      //   instagram: "https://instagram.com/gordey_1010",
      // },
    ],
  },
  {
    id: "media",
    title: "Media",
    people: [
      {
        id: "15",
        name: "Aditya Thube ",
        image: "team/m1.jpg",
        email: "rajuta24.instru@coeptech.ac.in",
        instagram: "https://www.instagram.com/a.di1y.a?rpxt=MXJtaGFrZDBubWtiMg%3D%3D&utm_source=qr",
      },
      {
        id: "16",
        name: "Nandini Tayade ",
        image: "team/m2.jpg",
        email: "santoshtn24.extc@coeptech.ac.in",
        instagram: "https://www.instagram.com/nandinitayade07?obrf=NGNyYjNmemV5Mjk=",
        linkedin:"https://www.linkedin.com/in/nandini-tayade-781b7633a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
    ],
  },
  {
    id: "purchase",
    title: "Purchase",
    people: [
      {
        id: "17",
        name: "Atharv Gadekar ",
        image: "team/p1.jpg",
        email: "nileshga24.elec@coeptech.ac.in",
        instagram: "https://www.instagram.com/atharv_.jp?exln=eml1ZjUwN2d0dXE0",
        linkedin:"https://www.linkedin.com/in/atharv-gadekar-820bb8331?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      // {
      //   id: "18",
      //   name: "Advay Harde",
      //   image: "team/p2.jpg",
      //   email: "advayharde26@gmail.com",
      //   instagram: "https://instagram.com/advayyharde",
      // },
    ],
  },
  {
    id: "refreshment",
    title: "Refreshment",
    people: [
      {
        id: "19",
        name: "Om Haral",
        image: "team/r1.png",
        email: "omharal8@gmail.com",
        instagram: "",
        linkedin:"https://www.linkedin.com/in/om-haral-93342a377?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      {
        id: "20",
        name: "Siddhesh Honde",
        image: "team/r2.jpg",
        email: "annasahebhs24.elec@coeptech.ac.in",
        instagram: "",
      },
      {
        id: "21",
        name: "Suraj Thete ",
        image: "team/",
        email: "surajthete2006@gmail.com",
        instagram: "",
      },
    ],
  },
  {
    id: "sponsorship",
    title: "Sponsorship",
    people: [
      {
        id: "22",
        name: "Shravni shinde ",
        image: "team/s1.jpg",
        email: "shravanias24.plan@coeptech.ac.in",
        instagram: "https://www.instagram.com/isthatshravni?cplk=ZHQ1MDUxbWN0bzky&utm_source=qr",
        linkedin:"https://www.linkedin.com/in/shravni-shinde-4abb8023a?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      },
      {
        id: "23",
        name: "Kanak Chavan",
        image: "team/s2.jpg",
        email: "chavankp24.meta@coeptech.ac.in",
        instagram: "",
        linkedin:"https://www.linkedin.com/in/kanak-chavan-756364357?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      },
      {
        id: "24",
        name: "Shreya garje ",
        image: "team/s3.jpg",
        email: "shreyagarje1512@gmail.com",
        instagram: "",
        linkedin:"",
      },
    ],
  },
  {
    id: "events",
    title: "Events and Races",
    people: [
      {
        id: "25",
        name: "Vaishnavi G. Kekan",
        image: "team/e1.jpg",
        email: "Vaishnavikekan1111@gmail.com",
        instagram: "",
      },
      {
        id: "26",
        name: "Rohit Naikwade",
        image: "team/e2.jpg",
        email: "rohitnaikwade59@gmail.com",
        instagram: "",
      },
    ],
  },
  {
    id: "alumni",
    title: "Alumni Outreach Group",
    people: [
      {
        id: "27",
        name: "Samiksha Teke",
        image: "team/a1.jpg",
        email: "aaryasontakke.0103@gmail.com",
        instagram: "https://instagram.com/r.ya.underscore",
      },
    ],
  },
  {
    id: "safety",
    title: "Safety",
    people: [
      {
        id: "28",
        name: "Om Kolape ",
        image: "team/sf1.jpg",
        email: "omkolape2005@gmail.com",
        instagram: "",
      },
      // {
      //   id: "29",
      //   name: "Pratik Jadhav",
      //   image: "team/sf2.jpg",
      //   email: "pratik108jadhav108@gmail.com",
      //   instagram: "https://instagram.com/pratikjadhav.108",
      // },
    ],
  },
  {
    id: "decor",
    title: "Decor",
    people: [
      {
        id: "30",
        name: "Asmita Jadhav",
        image: "team/dc1.jpg",
        email: "sudhirja24.extc@coeptech.ac.in",
        instagram: "https://www.instagram.com/_a5mitaa_?psln=MTU3ZGh1OHFobW4yNw==",
        linkedin:"https://www.linkedin.com/in/asmita-jadhav-29099b3b7?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
    ],
  },
];

export default function Team() {
  return (
    <section id="team" className="bg-base-200 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-20 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-stone-400 mb-4">
            Our Team
          </p>
          <h2 className="text-5xl md:text-6xl font-serif text-base-content">
            The 99th Core
          </h2>
        </header>

        <div className="space-y-24 flex flex-col items-center w-full">
          {teamData.map((dept) => (
            <div key={dept.id} className="w-full flex flex-col items-center">
              <div className="flex items-center justify-center gap-6 mb-12 w-full max-w-5xl">
                <div className="h-[1px] flex-grow bg-stone-300"></div>
                <h3 className="text-xl font-serif italic bg-base-200 whitespace-nowrap uppercase tracking-widest">
                  {dept.title}
                </h3>
                <div className="h-[1px] flex-grow bg-stone-300"></div>
              </div>

              <div className="flex flex-wrap justify-center gap-10 w-full">
                {dept.people.map((p) => (
                  <article
                    key={p.id}
                    className="flex flex-col items-center w-[240px]"
                  >
                    <div className="relative w-full aspect-square border border-stone-800 bg-white p-2">
                      <div className="relative w-full h-full overflow-hidden">
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                    </div>

                    <div className="mt-6 text-center">
                      <h4 className="text-lg font-serif text-base-content leading-tight uppercase">
                        {p.name}
                      </h4>

                      <div className="mt-4 flex justify-center gap-4">
                        {p.email && (
                          <a
                            href={`mailto:${p.email}`}
                            className="text-stone-400 hover:text-stone-900 transition-colors"
                          >
                            <Mail size={16} />
                          </a>
                        )}
                        {p.instagram && (
                          <a
                            href={p.instagram}
                            target="_blank"
                            rel="noreferrer"
                            className="text-stone-400 hover:text-stone-900 transition-colors"
                          >
                            <Instagram size={16} />
                          </a>
                        )}
                        {p.linkedin && (
                          <a
                            href={p.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="text-stone-400 hover:text-stone-900 transition-colors"
                          >
                            <Linkedin size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
