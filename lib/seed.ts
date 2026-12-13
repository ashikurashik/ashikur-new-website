import type { Db } from "./store";
import { DEFAULT_THEME } from "./theme";

// Seeded from Ashikur's live content snapshot (2026-12-13).
export const seedDb: Db = {
  "profile": {
    "name": "Md. Ashikur Rahman",
    "title": "Assistant IT Officer | IT Support & Network Specialist",
    "email": "ashik.rpir1@gmail.com",
    "phone": "+8801586361746",
    "location": "216 Shamim Complex, Sataish Road, Gazipura, Tongi",
    "photo": "https://i.ibb.co/JRCLnJmF/Pi7-passport.jpg",
    "resumeUrl": "https://drive.google.com/file/d/1xec_NuJ4TGgVxlCMdtFhKl6wyi_qph3S/view?usp=sharing",
    "bio": "I am Md. Ashikur Rahman, Assistant IT Officer at Uttara University. I provide IT Support, Technical Support and User Support, and I handle Networking Troubleshooting and Device Configuration — including Windows Server, Active Directory, MikroTik, VPN, Routing & Switching, LAN/WAN, Cyber Security, Firewall, Office365, Virtualization and Remote Support — to keep the university's IT services running smoothly every day.",
    "objective": "To provide fast, reliable IT support at Uttara University and keep its network, devices and users running smoothly.",
    "available": true
  },
  "hero": {
    "badge": "Assistant IT Officer — Uttara University",
    "typedLines": [
      "Assistant IT Officer",
      "IT Support Specialist",
      "Technical Support Specialist",
      "Networking Troubleshooting Expert"
    ],
    "tagline": "IT Support, User Support & Networking — Solved Fast, Right at Your Desk."
  },
  "about": {
    "heading": "About Me",
    "text": "I am Md. Ashikur Rahman, Assistant IT Officer at Uttara University. I work every day on IT Support, Technical Support and User Support, plus Networking Troubleshooting and Device Configuration — Windows Server, Active Directory, MikroTik, VPN, Routing & Switching, LAN/WAN, Cyber Security, Firewall, Office365, Virtualization and Remote Support.",
    "focusAreas": [
      "Networking",
      "Windows Server",
      "Linux",
      "Cisco",
      "MikroTik",
      "DHCP",
      "DNS",
      "VPN",
      "Firewall",
      "LAN/WAN",
      "Cyber Security",
      "Routing",
      "Switching",
      "Virtualization",
      "Active Directory",
      "Office365",
      "VoIP",
      "Mail Server",
      "Technical Support"
    ],
    "stats": [
      {
        "id": "s1",
        "label": "Projects Completed",
        "value": 10,
        "suffix": "+"
      },
      {
        "id": "s2",
        "label": "Client Satisfaction",
        "value": 98,
        "suffix": "%"
      },
      {
        "id": "s3",
        "label": "Training Hours",
        "value": 480,
        "suffix": "+"
      },
      {
        "id": "s4",
        "label": "Years Experience",
        "value": 2,
        "suffix": "+"
      }
    ]
  },
  "services": [
    {
      "id": "svc1",
      "icon": "network",
      "title": "Networking Troubleshooting",
      "visible": true,
      "sortOrder": 1,
      "description": "Fast diagnosis and fixing of LAN/WAN, Wi-Fi, internet, DNS/DHCP, IP and connectivity problems for users and offices."
    },
    {
      "id": "svc2",
      "icon": "server",
      "title": "Server Administration",
      "visible": true,
      "sortOrder": 2,
      "description": "Comprehensive Windows Server management, Active Directory Domain Services, Domain Controllers, DNS, DHCP, and GPO policies."
    },
    {
      "id": "svc3",
      "icon": "shield",
      "title": "Firewall & Security",
      "visible": true,
      "sortOrder": 3,
      "description": "Advanced MikroTik firewall configurations, traffic bandwidth shaping, intrusion defense, and cyber security protocols."
    },
    {
      "id": "svc4",
      "icon": "lock",
      "title": "VPN Deployment",
      "visible": true,
      "sortOrder": 4,
      "description": "Configuring secure Site-to-Site and Client-to-Site encrypted VPN tunnels for seamless and safe remote workforce operations."
    },
    {
      "id": "svc5",
      "icon": "headset",
      "title": "IT Support & User Support",
      "visible": true,
      "sortOrder": 5,
      "description": "End-to-end on-site and remote technical support and user support — helping teachers, officers and students solve PC, software, email and account problems quickly."
    },
    {
      "id": "svc6",
      "icon": "cloud",
      "title": "Device Configuration",
      "visible": true,
      "sortOrder": 6,
      "description": "Complete setup and configuration of PCs, laptops, printers, IP cameras, routers, switches and Wi-Fi access points — including Windows installation, drivers and network settings."
    }
  ],
  "skills": [
    {
      "id": "sk1",
      "name": "Networking",
      "visible": true,
      "category": "Network",
      "sortOrder": 1,
      "percentage": 95
    },
    {
      "id": "sk2",
      "name": "Windows Server",
      "visible": true,
      "category": "Server",
      "sortOrder": 2,
      "percentage": 92
    },
    {
      "id": "sk3",
      "name": "MikroTik",
      "visible": true,
      "category": "Network",
      "sortOrder": 3,
      "percentage": 93
    },
    {
      "id": "sk4",
      "name": "Active Directory",
      "visible": true,
      "category": "Server",
      "sortOrder": 4,
      "percentage": 90
    },
    {
      "id": "sk5",
      "name": "Cyber Security",
      "visible": true,
      "category": "Security",
      "sortOrder": 5,
      "percentage": 88
    },
    {
      "id": "sk6",
      "name": "Firewall",
      "visible": true,
      "category": "Security",
      "sortOrder": 6,
      "percentage": 90
    },
    {
      "id": "sk7",
      "name": "VPN",
      "visible": true,
      "category": "Network",
      "sortOrder": 7,
      "percentage": 91
    },
    {
      "id": "sk8",
      "name": "Linux",
      "visible": true,
      "category": "Server",
      "sortOrder": 8,
      "percentage": 82
    },
    {
      "id": "sk9",
      "name": "Cisco",
      "visible": true,
      "category": "Network",
      "sortOrder": 9,
      "percentage": 85
    },
    {
      "id": "sk10",
      "name": "DHCP",
      "visible": true,
      "category": "Network",
      "sortOrder": 10,
      "percentage": 92
    },
    {
      "id": "sk11",
      "name": "DNS",
      "visible": true,
      "category": "Network",
      "sortOrder": 11,
      "percentage": 92
    },
    {
      "id": "sk12",
      "name": "LAN/WAN",
      "visible": true,
      "category": "Network",
      "sortOrder": 12,
      "percentage": 94
    },
    {
      "id": "sk13",
      "name": "Routing",
      "visible": true,
      "category": "Network",
      "sortOrder": 13,
      "percentage": 90
    },
    {
      "id": "sk14",
      "name": "Switching",
      "visible": true,
      "category": "Network",
      "sortOrder": 14,
      "percentage": 90
    },
    {
      "id": "sk15",
      "name": "Virtualization",
      "visible": true,
      "category": "Server",
      "sortOrder": 15,
      "percentage": 84
    },
    {
      "id": "sk16",
      "name": "Office365",
      "visible": true,
      "category": "Cloud",
      "sortOrder": 16,
      "percentage": 86
    },
    {
      "id": "sk17",
      "name": "VoIP",
      "visible": true,
      "category": "Network",
      "sortOrder": 17,
      "percentage": 85
    },
    {
      "id": "sk18",
      "name": "Mail Server",
      "visible": true,
      "category": "Server",
      "sortOrder": 18,
      "percentage": 88
    },
    {
      "id": "sk19",
      "name": "Technical Support",
      "visible": true,
      "category": "Support",
      "sortOrder": 19,
      "percentage": 95
    }
  ],
  "experiences": [
    {
      "id": "exp1",
      "company": "Uttara University",
      "endDate": "",
      "visible": true,
      "jobTitle": "Assistant IT Officer",
      "isCurrent": true,
      "sortOrder": 1,
      "startDate": "",
      "description": "Providing IT Support, Technical Support and User Support at Uttara University — networking troubleshooting, device configuration, PC/printer setup, user accounts, email and internet problem-solving for faculty, officers and students."
    },
    {
      "id": "experiences-1797086274749",
      "company": "APS Knit Composite LTD.",
      "endDate": "14-09-2025",
      "visible": true,
      "jobTitle": "IT & Payroll Executive ",
      "isCurrent": false,
      "sortOrder": 3,
      "startDate": "01-08-2025",
      "description": "Provide end-user IT support for desktops, laptops, printers, scanners, and other office devices.\nInstall, configure, and troubleshoot Windows operating systems and business applications.\nMonitor and maintain LAN, internet connectivity, and network devices.\nTroubleshoot hardware, software, printer, and network-related issues.\nProvide on-site and remote technical support to users.\nManage and support biometric attendance systems and employee attendance data.\nOperate and maintain payroll and HR-related software, including attendance and payroll data processing.\nPrepare, verify, and process employee attendance and payroll-related data.\nMaintain IT asset inventory, employee records, and technical documentation.\nCoordinate with HR, management, and vendors regarding IT, attendance, and payroll-related issues.\nEnsure smooth day-to-day operation of IT infrastructure and payroll/attendance systems."
    },
    {
      "id": "exp2",
      "company": "System Maintenance & IT Support",
      "endDate": "",
      "visible": true,
      "jobTitle": "ICT Lab Assistant",
      "isCurrent": false,
      "sortOrder": 3,
      "startDate": "",
      "description": "Hands-on experience in Windows installation, PC maintenance, network cabling, IP camera setup, internet troubleshooting, and remote support."
    }
  ],
  "education": [
    {
      "id": "edu1",
      "degree": "Professional Training",
      "subject": "Network & System Administration",
      "visible": true,
      "sortOrder": 1,
      "description": "Rigorous professional IT training focusing on Cisco networking, Microsoft Windows Server administration, and enterprise security.",
      "institution": "IsDB-BISEW IT Scholarship Programme",
      "passingYear": ""
    },
    {
      "id": "edu2",
      "degree": "Diploma in Engineering",
      "subject": "Computer Science & Engineering",
      "visible": true,
      "sortOrder": 2,
      "description": "4-year comprehensive diploma program covering computer science, network engineering, data structures, and system architecture.",
      "institution": "Rangpur Polytechnic Institute",
      "passingYear": ""
    }
  ],
  "projects": [
    {
      "id": "prj1",
      "image": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
      "title": "Enterprise Mail Server Deployment",
      "liveUrl": "https://ashikurashik.github.io/Email-Server/",
      "category": "Server",
      "featured": true,
      "githubUrl": "https://github.com/ashikurashik/Email-Server",
      "published": true,
      "sortOrder": 1,
      "description": "Complete setup and configuration of a secure enterprise mail server including SMTP, IMAP/POP3, Webmail access, and essential DNS security records (MX, SPF, DKIM, DMARC).",
      "technologies": [
        "Mail Server",
        "DNS",
        "Windows Server",
        "Networking"
      ]
    },
    {
      "id": "prj2",
      "image": "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=800&auto=format&fit=crop",
      "title": "End-to-End Enterprise Network Architecture",
      "liveUrl": "https://ashikurashik.github.io/End-to-End/",
      "category": "Networking",
      "featured": true,
      "githubUrl": "https://github.com/ashikurashik/End-to-End",
      "published": true,
      "sortOrder": 2,
      "description": "Design and implementation of a scalable end-to-end network infrastructure featuring VLAN segmentation, Inter-VLAN routing, MikroTik security policies, and Active Directory integration.",
      "technologies": [
        "Networking",
        "MikroTik",
        "Routing & Switching",
        "Security"
      ]
    },
    {
      "id": "prj3",
      "image": "https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=800&auto=format&fit=crop",
      "title": "VoIP & IP Telephony System",
      "liveUrl": "https://ashikurashik.github.io/VoIP/",
      "category": "Networking",
      "featured": true,
      "githubUrl": "https://github.com/ashikurashik/VoIP",
      "published": true,
      "sortOrder": 3,
      "description": "Deployment of an enterprise Voice over IP (VoIP) telephony solution using Asterisk/FreePBX, SIP trunking, internal extension routing, and automated call queues.",
      "technologies": [
        "VoIP",
        "SIP",
        "Asterisk",
        "IP Telephony"
      ]
    },
    {
      "id": "prj4",
      "image": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop",
      "title": "MikroTik Hotspot & Firewall Solution",
      "liveUrl": "",
      "category": "Security",
      "featured": false,
      "githubUrl": "",
      "published": true,
      "sortOrder": 4,
      "description": "Bandwidth control, custom captive portal user management, and advanced stateful firewall security rule deployment.",
      "technologies": [
        "MikroTik",
        "Firewall",
        "Hotspot",
        "VPN"
      ]
    },
    {
      "id": "prj5",
      "image": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop",
      "title": "Windows Server & Active Directory Lab",
      "liveUrl": "",
      "category": "Server",
      "featured": false,
      "githubUrl": "",
      "published": true,
      "sortOrder": 5,
      "description": "Enterprise domain controller setup with Active Directory Domain Services, Group Policy Objects, and centralized DNS/DHCP services.",
      "technologies": [
        "Windows Server",
        "Active Directory",
        "DNS",
        "DHCP"
      ]
    },
    {
      "id": "prj6",
      "image": "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
      "title": "VPN Solution for Remote Workforce",
      "liveUrl": "",
      "category": "Security",
      "featured": false,
      "githubUrl": "",
      "published": true,
      "sortOrder": 6,
      "description": "Encrypted IPsec / OpenVPN server architecture enabling remote employees to securely connect to corporate intranet resources.",
      "technologies": [
        "VPN",
        "Security",
        "Network Administration"
      ]
    }
  ],
  "certifications": [
    {
      "id": "certifications-1797086180651",
      "name": "Network System Administration",
      "image": "",
      "visible": true,
      "issueDate": "",
      "sortOrder": 1,
      "verifyUrl": "",
      "credentialId": "",
      "organization": "IsDB IT SCHOOLARSHIP "
    }
  ],
  "testimonials": [
    {
      "id": "t1",
      "name": "Engr. Rafiqul Islam",
      "photo": "",
      "rating": 5,
      "review": "Md. Ashikur Rahman's network troubleshooting skills and MikroTik firewall configurations are top-notch. Highly reliable engineering expert.",
      "visible": true,
      "sortOrder": 1,
      "designation": "Senior IT Manager"
    },
    {
      "id": "t2",
      "name": "Tanveer Ahmed",
      "photo": "",
      "rating": 5,
      "review": "His thorough attention to detail during Windows Server and Active Directory deployment helped streamline our operational security immensely.",
      "visible": true,
      "sortOrder": 2,
      "designation": "System Admin"
    }
  ],
  "whyHire": [
    {
      "id": "w1",
      "icon": "briefcase",
      "title": "Professionalism",
      "sortOrder": 1,
      "description": "Unwavering commitment to industry standards, punctuality, and professional integrity."
    },
    {
      "id": "w2",
      "icon": "check",
      "title": "Reliability",
      "sortOrder": 2,
      "description": "Ensuring 99.9% uptime and bulletproof system reliability during critical operations."
    },
    {
      "id": "w3",
      "icon": "bolt",
      "title": "Fast Troubleshooting",
      "sortOrder": 3,
      "description": "Rapid diagnosis and swift resolution of complex network, server, and system faults."
    },
    {
      "id": "w4",
      "icon": "shield",
      "title": "Secure Infrastructure",
      "sortOrder": 4,
      "description": "Implementing robust cyber security protocols and firewalls to safeguard data assets."
    },
    {
      "id": "w5",
      "icon": "graduation",
      "title": "Continuous Learning",
      "sortOrder": 5,
      "description": "Staying ahead of the curve with modern enterprise technologies and security certifications."
    }
  ],
  "socialLinks": [
    {
      "id": "soc1",
      "url": "https://github.com/ashikurashik",
      "icon": "github",
      "visible": true,
      "platform": "GitHub",
      "sortOrder": 1
    },
    {
      "id": "soc2",
      "url": "https://www.linkedin.com/in/ashikurashik1/",
      "icon": "linkedin",
      "visible": true,
      "platform": "LinkedIn",
      "sortOrder": 2
    },
    {
      "id": "soc3",
      "url": "https://www.facebook.com/md.ashikur.rahman.509234",
      "icon": "facebook",
      "visible": true,
      "platform": "Facebook",
      "sortOrder": 3
    },
    {
      "id": "soc4",
      "url": "https://t.me/MASHR20",
      "icon": "telegram",
      "visible": true,
      "platform": "Telegram",
      "sortOrder": 4
    },
    {
      "id": "soc5",
      "url": "https://wa.me/8801586361746",
      "icon": "whatsapp",
      "visible": true,
      "platform": "WhatsApp",
      "sortOrder": 5
    }
  ],
  "navItems": [
    {
      "id": "n1",
      "href": "#home",
      "label": "Home",
      "visible": true,
      "sortOrder": 1
    },
    {
      "id": "n2",
      "href": "#about",
      "label": "About",
      "visible": true,
      "sortOrder": 2
    },
    {
      "id": "n3",
      "href": "#services",
      "label": "Services",
      "visible": true,
      "sortOrder": 3
    },
    {
      "id": "n4",
      "href": "#skills",
      "label": "Skills",
      "visible": true,
      "sortOrder": 4
    },
    {
      "id": "n5",
      "href": "#experience",
      "label": "Experience",
      "visible": true,
      "sortOrder": 5
    },
    {
      "id": "n6",
      "href": "#projects",
      "label": "Projects",
      "visible": true,
      "sortOrder": 6
    },
    {
      "id": "n7",
      "href": "#testimonials",
      "label": "Testimonials",
      "visible": true,
      "sortOrder": 7
    },
    {
      "id": "n8",
      "href": "#contact",
      "label": "Contact",
      "visible": true,
      "sortOrder": 8
    }
  ],
  "settings": {
    "siteName": "Md. Ashikur Rahman",
    "seoTitle": "Md. Ashikur Rahman | Assistant IT Officer, Uttara University",
    "seoDescription": "Md. Ashikur Rahman - Assistant IT Officer at Uttara University, specializing in IT Support, Technical Support, User Support, Networking Troubleshooting and Device Configuration.",
    "ogImage": "https://i.ibb.co/JRCLnJmF/Pi7-passport.jpg",
    "primaryColor": "#C6FF00",
    "secondaryColor": "#7C3AED",
    "accentColor": "#C6FF00",
    "footerText": "© 2026 Md. Ashikur Rahman. All rights reserved.",
    "mapEmbed": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d233667.8223908687!2d90.25487225439408!3d23.780887456211754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbdd5904c2!2sDhaka!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd"
  },
  "media": [],
  "theme": DEFAULT_THEME,
  "messages": [],
  "logs": [],
  "admin": null,
  "sessions": []
};
