/**
 * DigComp 3.0 (Fifth Edition 2025 + Official JRC Errata 2026-01-27)
 * Verified Data Registry (522 Learning Outcomes) & 80-Lesson MBO Curriculum Catalog.
 *
 * Source attribution: Cosgrove, J. & Cachia, R. (2025), DigComp 3.0: European Digital
 * Competence Framework – Fifth Edition, Publications Office of the European Union,
 * Luxembourg, JRC144121, doi:10.2760/0001149 (CC BY 4.0).
 * Dutch MBO adaptation incorporating official JRC errata (27 January 2026).
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  var DIGCOMP_3_0 = {
  "version": "3.0 (Fifth Edition 2025 + Errata 2026-01-27)",
  "citation": {
    "authors": "Cosgrove, J. & Cachia, R.",
    "year": 2025,
    "title": "DigComp 3.0: European Digital Competence Framework – Fifth Edition",
    "publisher": "Publications Office of the European Union, Luxembourg",
    "reportNumber": "JRC144121",
    "doi": "10.2760/0001149",
    "license": "CC BY 4.0",
    "errataDate": "2026-01-27"
  },
  "pillars": [
    {
      "id": 1,
      "slug": "pijler-1",
      "titleNl": "Informatie zoeken, beoordelen en beheren",
      "titleEn": "Information search, evaluation and management",
      "descriptorEn": "To articulate information needs, and to search for, locate and retrieve digital information and content. To judge the relevance of the source and its content in digital environments. To critically evaluate digital sources, content, and processes used to generate them. To store, manage, organise and analyse digital information and data.",
      "competences": [
        "1.1",
        "1.2",
        "1.3"
      ]
    },
    {
      "id": 2,
      "slug": "pijler-2",
      "titleNl": "Communicatie en samenwerking",
      "titleEn": "Communication and collaboration",
      "descriptorEn": "To interact, share, communicate and collaborate in digital environments while being aware of cultural, generational and other diversity and the features and limitations of digital technologies. To participate in society through digital technologies. To assert one's rights and exercise choice in digital environments. To manage one’s digital presence, identity and reputation.",
      "competences": [
        "2.1",
        "2.2",
        "2.3",
        "2.4",
        "2.5",
        "2.6"
      ]
    },
    {
      "id": 3,
      "slug": "pijler-3",
      "titleNl": "Contentcreatie",
      "titleEn": "Content creation",
      "descriptorEn": "To create and edit digital content. To improve and integrate information and content into an existing body of knowledge while understanding how copyright and licences are to be applied, adopting an ethical and responsible approach in the creation, improvement and integration of digital content. To know how to apply computational thinking and programming techniques to give instructions to a computer system.",
      "competences": [
        "3.1",
        "3.2",
        "3.3",
        "3.4"
      ]
    },
    {
      "id": 4,
      "slug": "pijler-4",
      "titleNl": "Veiligheid, welzijn en verantwoord gebruik",
      "titleEn": "Safety, wellbeing and responsible use",
      "descriptorEn": "To protect devices, content, personal data and privacy in digital environments. To support physical, mental and social wellbeing of oneself and others, and to be aware of the benefits and risks of digital technologies for wellbeing and social inclusion. To be aware of the environmental impact of digital technologies and their use, to take action to reduce such impact, and to use digital technologies to support sustainability.",
      "competences": [
        "4.1",
        "4.2",
        "4.3",
        "4.4"
      ]
    },
    {
      "id": 5,
      "slug": "pijler-5",
      "titleNl": "Probleemidentificatie en -oplossing",
      "titleEn": "Problem identification and solving",
      "descriptorEn": "To identify and assess needs, and to use digital technologies and adapt digital environments to meet these needs. To identify and resolve technical and conceptual problems and problem situations in digital environments. To use digital technologies to make improvements in, or new solutions for, processes and products. To build capabilities to operate autonomously in digital environments. To stay informed about digital technological developments and their implications.",
      "competences": [
        "5.1",
        "5.2",
        "5.3",
        "5.4"
      ]
    }
  ],
  "competences": {
    "1.1": {
      "id": "1.1",
      "pillarId": 1,
      "titleNl": "Browsen, zoeken en filteren van informatie",
      "titleEn": "Browsing, searching and filtering information",
      "descriptorEn": "To articulate information needs, to know how and where to search for information and content in digital environments, and to access and navigate between them. To select appropriate digital tools to create, implement and update searches in digital environments and to be able to distinguish between relevant and irrelevant information and content."
    },
    "1.2": {
      "id": "1.2",
      "pillarId": 1,
      "titleNl": "Beoordelen van informatie",
      "titleEn": "Evaluating information",
      "descriptorEn": "To assess and compare the credibility and reliability of sources of information and content in digital environments. To interpret and critically evaluate information and content in digital environments, and the processes used to generate them."
    },
    "1.3": {
      "id": "1.3",
      "pillarId": 1,
      "titleNl": "Beheren van informatie",
      "titleEn": "Managing information",
      "descriptorEn": "To organise, store and retrieve information and data in digital environments. To collect, process and analyse information and data in structured digital environments."
    },
    "2.1": {
      "id": "2.1",
      "pillarId": 2,
      "titleNl": "Interactie via en met digitale technologie",
      "titleEn": "Interacting through and with digital technologies",
      "descriptorEn": "To interact through and with a variety of digital technologies, and to use appropriate digital communication for a given context."
    },
    "2.2": {
      "id": "2.2",
      "pillarId": 2,
      "titleNl": "Delen via digitale technologie",
      "titleEn": "Sharing through digital technologies",
      "descriptorEn": "To share information and content ethically and responsibly with others through appropriate digital technologies."
    },
    "2.3": {
      "id": "2.3",
      "pillarId": 2,
      "titleNl": "Actief burgerschap met behulp van digitale technologie",
      "titleEn": "Engaging in citizenship through digital technologies",
      "descriptorEn": "To participate in society through the ethical and responsible use of digital platforms and services. To seek opportunities for self-empowerment and participation through appropriate digital technologies. To be aware of and assert one's rights, and to exercise choice, in digital environments."
    },
    "2.4": {
      "id": "2.4",
      "pillarId": 2,
      "titleNl": "Samenwerken met behulp van digitale technologie",
      "titleEn": "Collaborating through digital technologies",
      "descriptorEn": "To use digital technologies ethically and responsibly for collaborative purposes, and for the co-construction and co-creation of information, resources and knowledge."
    },
    "2.5": {
      "id": "2.5",
      "pillarId": 2,
      "titleNl": "Digitaal gedrag",
      "titleEn": "Digital behaviour",
      "descriptorEn": "To be aware of behavioural norms, and to know how to behave respectfully while using digital technologies and interacting in digital environments. To adapt communication to specific contexts, and to be aware of and respect cultural, generational and other diversity in digital environments."
    },
    "2.6": {
      "id": "2.6",
      "pillarId": 2,
      "titleNl": "Beheren van de digitale identiteit",
      "titleEn": "Managing digital identity",
      "descriptorEn": "To manage one or multiple digital identities. To take actions to help protect one’s digital reputation (how one is perceived based on online presence), and to manage one's digital footprint (the data that is produced through use of and by digital platforms and services)."
    },
    "3.1": {
      "id": "3.1",
      "pillarId": 3,
      "titleNl": "Ontwikkelen van digitale content",
      "titleEn": "Developing digital content",
      "descriptorEn": "To use digital technologies ethically and responsibly to create and edit a variety of content. To express oneself through digital means."
    },
    "3.2": {
      "id": "3.2",
      "pillarId": 3,
      "titleNl": "Digitale content integreren en opnieuw vormgeven",
      "titleEn": "Integrating and re-elaborating digital content",
      "descriptorEn": "To modify, refine and integrate new information and content into existing knowledge and resources to create new and original content and knowledge."
    },
    "3.3": {
      "id": "3.3",
      "pillarId": 3,
      "titleNl": "Auteursrecht en licenties",
      "titleEn": "Copyright and licences",
      "descriptorEn": "To understand how copyright and licences, as well as associated legal and ethical issues, apply to digital content, and how to correctly apply them."
    },
    "3.4": {
      "id": "3.4",
      "pillarId": 3,
      "titleNl": "Computational thinking en programmeren",
      "titleEn": "Computational thinking and programming",
      "descriptorEn": "To understand and implement steps to analyse a problem, recognise sub-problems, and plan and develop a sequence of instructions for a computing system to solve a given problem or to perform a specific task."
    },
    "4.1": {
      "id": "4.1",
      "pillarId": 4,
      "titleNl": "Beveiligen van apparaten",
      "titleEn": "Protecting devices",
      "descriptorEn": "To apply safety and cybersecurity measures in order to protect digital devices and content. To be aware of the evolving nature of risks and threats in digital environments, and to have due regard to security of digital devices and their contents."
    },
    "4.2": {
      "id": "4.2",
      "pillarId": 4,
      "titleNl": "Beschermen van persoonsgegevens en privacy",
      "titleEn": "Protecting personal data and privacy",
      "descriptorEn": "To be aware of and exercise one’s rights in relation to personal data and privacy in digital environments. To evaluate and manage privacy risks and protect personal data and privacy in digital environments. To use and share one's own and others' personal data safely, ethically and responsibly."
    },
    "4.3": {
      "id": "4.3",
      "pillarId": 4,
      "titleNl": "Welzijn ondersteunen",
      "titleEn": "Supporting wellbeing",
      "descriptorEn": "To use digital technologies in ways that support wellbeing and inclusion. To minimise risks and threats to physical, mental and social wellbeing of oneself and others while using digital technologies. To balance usage of digital technologies with offline activities to support wellbeing. To take action to help protect oneself and others from possible dangers in digital environments (e.g. cyberbullying, harmful content), and know how to respond to such dangers."
    },
    "4.4": {
      "id": "4.4",
      "pillarId": 4,
      "titleNl": "Milieueffecten van digitale technologieën",
      "titleEn": "Environmental impacts of digital technologies",
      "descriptorEn": "To be aware of the environmental impacts of digital technologies, including device production, operation, repair, recycling, disposal, data storage infrastructure, energy consumption and usage of tools and applications. To take action to reduce such impact and to use digital technologies to support sustainability."
    },
    "5.1": {
      "id": "5.1",
      "pillarId": 5,
      "titleNl": "Herkennen en oplossen van technische problemen",
      "titleEn": "Identifying and solving technical problems",
      "descriptorEn": "To identify technical problems when operating digital devices and in digital environments, and to solve them through a variety of means."
    },
    "5.2": {
      "id": "5.2",
      "pillarId": 5,
      "titleNl": "Herkennen van behoeften en digitale technologische oplossingen",
      "titleEn": "Identifying needs and digital technological responses",
      "descriptorEn": "To assess one's own and others' needs and to evaluate, select, use and adapt digital technologies to meet these needs. To adjust and customise digital environments to the contexts, goals and needs (e.g. accessibility) of oneself and others."
    },
    "5.3": {
      "id": "5.3",
      "pillarId": 5,
      "titleNl": "Herkennen van creatieve oplossingen met behulp van digitale technologie",
      "titleEn": "Identifying creative solutions using digital technologies",
      "descriptorEn": "To use digital technologies to make improvements in or new solutions for processes and products, using a human-centric approach. To engage individually and collectively in critical thinking processes, and the creative and purposeful use of digital technologies, to understand and resolve conceptual problems and problem situations."
    },
    "5.4": {
      "id": "5.4",
      "pillarId": 5,
      "titleNl": "Digitale competentiebehoeften herkennen en aanpakken",
      "titleEn": "Identifying and addressing digital competence needs",
      "descriptorEn": "To recognise where one’s own digital competence needs to be improved or updated. To address digital competence needs within a broader process of lifelong learning, building capacity and autonomy. To support others with their digital competence development. To stay informed about digital technological developments and their personal, professional and societal implications."
    }
  },
  "proficiencyLevels": [
    {
      "id": "Basic",
      "labelNl": "Basis",
      "eightLevels": [
        1,
        2
      ],
      "sixLevels": [
        "A1",
        "A2"
      ],
      "descriptionEn": "At basic level, individuals remember and implement simple tasks with guidance as needed.",
      "appliesToEn": "To support personal, learning and/or working goals and participate in society.",
      "mboMappingNl": "MBO Niveau 1 (Entree: Basic 1–2) & instroom MBO Niveau 2 (Basic 2)",
      "sublevels": [
        {
          "id": "Basic_1",
          "fourLevelsName": "Basic",
          "eightLevel": 1,
          "sixLevel": "A1",
          "fourLevelsDescription": "At basic level, individuals remember and implement simple tasks with guidance as needed.",
          "eightLevelsDescription": "At the bottom of the Basic level, individuals require guidance to recognise and implement many or most simple tasks.",
          "appliesTo": "To support personal, learning and/or working goals and participate in society."
        },
        {
          "id": "Basic_2",
          "fourLevelsName": "Basic",
          "eightLevel": 2,
          "sixLevel": "A2",
          "fourLevelsDescription": "At basic level, individuals remember and implement simple tasks with guidance as needed.",
          "eightLevelsDescription": "At the top of the Basic level, individuals remember and implement simple tasks with little or no guidance.",
          "appliesTo": "To support personal, learning and/or working goals and participate in society."
        }
      ]
    },
    {
      "id": "Intermediate",
      "labelNl": "Zelfstandig (Midden)",
      "eightLevels": [
        3,
        4
      ],
      "sixLevels": [
        "B1",
        "B2"
      ],
      "descriptionEn": "At intermediate level, individuals identify and implement well-defined tasks and solve well-defined problems autonomously.",
      "appliesToEn": "To support personal, learning and/or working goals and participate autonomously in society.",
      "mboMappingNl": "MBO Niveau 2 (Basisberoeps: Intermediate 3) & MBO Niveau 3 (Vakopleiding: Intermediate 4)",
      "sublevels": [
        {
          "id": "Intermediate_3",
          "fourLevelsName": "Intermediate",
          "eightLevel": 3,
          "sixLevel": "B1",
          "fourLevelsDescription": "At intermediate level, individuals identify and implement well-defined tasks and solve well-defined problems autonomously.",
          "eightLevelsDescription": "At the bottom of the Intermediate level, individuals show some autonomy to identify and implement well-defined tasks and solve well-defined problems.",
          "appliesTo": "To support personal, learning and/or working goals and participate autonomously in society."
        },
        {
          "id": "Intermediate_4",
          "fourLevelsName": "Intermediate",
          "eightLevel": 4,
          "sixLevel": "B2",
          "fourLevelsDescription": "At intermediate level, individuals identify and implement well-defined tasks and solve well-defined problems autonomously.",
          "eightLevelsDescription": "At the top of the Intermediate level, individuals confidently and autonomously identify and implement well-defined tasks and solve well-defined problems.",
          "appliesTo": "To support personal, learning and/or working goals and participate autonomously in society."
        }
      ]
    },
    {
      "id": "Advanced",
      "labelNl": "Gevorderd",
      "eightLevels": [
        5,
        6
      ],
      "sixLevels": [
        "C1"
      ],
      "descriptionEn": "At advanced level, individuals assess and apply solutions to a variety of complex tasks autonomously and adapt to a variety of contexts to evaluate and execute tasks appropriately, guiding others if and as required.",
      "appliesToEn": "To support personal, learning and/or working goals, participate effectively in society, and manage or support others in achieving their goals.",
      "mboMappingNl": "MBO Niveau 3 (doorstroom: Advanced 5) & MBO Niveau 4 (Middenkader: Advanced 5–6)",
      "sublevels": [
        {
          "id": "Advanced_5",
          "fourLevelsName": "Advanced",
          "eightLevel": 5,
          "sixLevel": "C1",
          "fourLevelsDescription": "At advanced level, individuals assess and apply solutions to a variety of complex tasks autonomously and adapt to a variety of contexts to evaluate and execute tasks appropriately, guiding others if and as required.",
          "eightLevelsDescription": "At the bottom of the Advanced level, individuals assess and apply solutions to a variety of well-defined tasks and engage with some complex tasks. They identify situations where approaches may need to be adapted, and guide others on well-defined tasks if and as required.",
          "appliesTo": "To support personal, learning and/or working goals, participate effectively in society, and manage or support others in achieving their goals."
        },
        {
          "id": "Advanced_6",
          "fourLevelsName": "Advanced",
          "eightLevel": 6,
          "sixLevel": "C1",
          "fourLevelsDescription": "At advanced level, individuals assess and apply solutions to a variety of complex tasks autonomously and adapt to a variety of contexts to evaluate and execute tasks appropriately, guiding others if and as required.",
          "eightLevelsDescription": "At the top of the Advanced level, individuals work confidently on a variety of complex tasks, respond effectively to challenges in changing contexts, and lead or manage complex projects, guiding others on complex tasks if and as required.",
          "appliesTo": "To support personal, learning and/or working goals, participate effectively in society, and manage or support others in achieving their goals."
        }
      ]
    },
    {
      "id": "Highly advanced",
      "labelNl": "Zeer gevorderd / Specialist",
      "eightLevels": [
        7,
        8
      ],
      "sixLevels": [
        "C2"
      ],
      "descriptionEn": "At highly advanced level, individuals assess, evaluate and resolve highly complex or specialised problems to create new solutions or adapt existing ones, leading and guiding others if and as required.",
      "appliesToEn": "To support personal, learning and/or working goals, help others to participate effectively in society, lead or support others to achieve complex goals, and/or lead or contribute to improvements in or new solutions for highly complex problems.",
      "mboMappingNl": "MBO Niveau 4 verdieping & capstones (Highly advanced 7)",
      "sublevels": [
        {
          "id": "Highly advanced_7",
          "fourLevelsName": "Highly advanced",
          "eightLevel": 7,
          "sixLevel": "C2",
          "fourLevelsDescription": "At highly advanced level, individuals assess, evaluate and resolve highly complex or specialised problems to create new solutions or adapt existing ones, leading and guiding others if and as required.",
          "eightLevelsDescription": "At the bottom of the Highly Advanced level, individuals assess highly complex or specialised problems and may contribute to new solutions or adapt existing ones, leading and guiding others if and as required.",
          "appliesTo": "To support personal, learning and/or working goals, help others to participate effectively in society, lead or support others to achieve complex goals, and/or lead or contribute to improvements in or new solutions for highly complex problems."
        },
        {
          "id": "Highly advanced_8",
          "fourLevelsName": "Highly advanced",
          "eightLevel": 8,
          "sixLevel": "C2",
          "fourLevelsDescription": "At highly advanced level, individuals assess, evaluate and resolve highly complex or specialised problems to create new solutions or adapt existing ones, leading and guiding others if and as required.",
          "eightLevelsDescription": "At the top of the Highly Advanced level, individuals lead and guide others on the creation of solutions to highly complex or specialised problems.",
          "appliesTo": "To support personal, learning and/or working goals, help others to participate effectively in society, lead or support others to achieve complex goals, and/or lead or contribute to improvements in or new solutions for highly complex problems."
        }
      ]
    }
  ],
  "proficiencySublevels": [
    {
      "id": "Basic_1",
      "fourLevelsName": "Basic",
      "eightLevel": 1,
      "sixLevel": "A1",
      "fourLevelsDescription": "At basic level, individuals remember and implement simple tasks with guidance as needed.",
      "eightLevelsDescription": "At the bottom of the Basic level, individuals require guidance to recognise and implement many or most simple tasks.",
      "appliesTo": "To support personal, learning and/or working goals and participate in society."
    },
    {
      "id": "Basic_2",
      "fourLevelsName": "Basic",
      "eightLevel": 2,
      "sixLevel": "A2",
      "fourLevelsDescription": "At basic level, individuals remember and implement simple tasks with guidance as needed.",
      "eightLevelsDescription": "At the top of the Basic level, individuals remember and implement simple tasks with little or no guidance.",
      "appliesTo": "To support personal, learning and/or working goals and participate in society."
    },
    {
      "id": "Intermediate_3",
      "fourLevelsName": "Intermediate",
      "eightLevel": 3,
      "sixLevel": "B1",
      "fourLevelsDescription": "At intermediate level, individuals identify and implement well-defined tasks and solve well-defined problems autonomously.",
      "eightLevelsDescription": "At the bottom of the Intermediate level, individuals show some autonomy to identify and implement well-defined tasks and solve well-defined problems.",
      "appliesTo": "To support personal, learning and/or working goals and participate autonomously in society."
    },
    {
      "id": "Intermediate_4",
      "fourLevelsName": "Intermediate",
      "eightLevel": 4,
      "sixLevel": "B2",
      "fourLevelsDescription": "At intermediate level, individuals identify and implement well-defined tasks and solve well-defined problems autonomously.",
      "eightLevelsDescription": "At the top of the Intermediate level, individuals confidently and autonomously identify and implement well-defined tasks and solve well-defined problems.",
      "appliesTo": "To support personal, learning and/or working goals and participate autonomously in society."
    },
    {
      "id": "Advanced_5",
      "fourLevelsName": "Advanced",
      "eightLevel": 5,
      "sixLevel": "C1",
      "fourLevelsDescription": "At advanced level, individuals assess and apply solutions to a variety of complex tasks autonomously and adapt to a variety of contexts to evaluate and execute tasks appropriately, guiding others if and as required.",
      "eightLevelsDescription": "At the bottom of the Advanced level, individuals assess and apply solutions to a variety of well-defined tasks and engage with some complex tasks. They identify situations where approaches may need to be adapted, and guide others on well-defined tasks if and as required.",
      "appliesTo": "To support personal, learning and/or working goals, participate effectively in society, and manage or support others in achieving their goals."
    },
    {
      "id": "Advanced_6",
      "fourLevelsName": "Advanced",
      "eightLevel": 6,
      "sixLevel": "C1",
      "fourLevelsDescription": "At advanced level, individuals assess and apply solutions to a variety of complex tasks autonomously and adapt to a variety of contexts to evaluate and execute tasks appropriately, guiding others if and as required.",
      "eightLevelsDescription": "At the top of the Advanced level, individuals work confidently on a variety of complex tasks, respond effectively to challenges in changing contexts, and lead or manage complex projects, guiding others on complex tasks if and as required.",
      "appliesTo": "To support personal, learning and/or working goals, participate effectively in society, and manage or support others in achieving their goals."
    },
    {
      "id": "Highly advanced_7",
      "fourLevelsName": "Highly advanced",
      "eightLevel": 7,
      "sixLevel": "C2",
      "fourLevelsDescription": "At highly advanced level, individuals assess, evaluate and resolve highly complex or specialised problems to create new solutions or adapt existing ones, leading and guiding others if and as required.",
      "eightLevelsDescription": "At the bottom of the Highly Advanced level, individuals assess highly complex or specialised problems and may contribute to new solutions or adapt existing ones, leading and guiding others if and as required.",
      "appliesTo": "To support personal, learning and/or working goals, help others to participate effectively in society, lead or support others to achieve complex goals, and/or lead or contribute to improvements in or new solutions for highly complex problems."
    },
    {
      "id": "Highly advanced_8",
      "fourLevelsName": "Highly advanced",
      "eightLevel": 8,
      "sixLevel": "C2",
      "fourLevelsDescription": "At highly advanced level, individuals assess, evaluate and resolve highly complex or specialised problems to create new solutions or adapt existing ones, leading and guiding others if and as required.",
      "eightLevelsDescription": "At the top of the Highly Advanced level, individuals lead and guide others on the creation of solutions to highly complex or specialised problems.",
      "appliesTo": "To support personal, learning and/or working goals, help others to participate effectively in society, lead or support others to achieve complex goals, and/or lead or contribute to improvements in or new solutions for highly complex problems."
    }
  ],
  "learningOutcomes": {
    "LO1.1.01": {
      "id": "LO1.1.01",
      "competenceId": "1.1",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the benefits of using different digital search tools and methods, depending on one’s purpose."
    },
    "LO1.1.02": {
      "id": "LO1.1.02",
      "competenceId": "1.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that the results or outputs of a search depend on the digital search tool used and the way that an individual specifies the search."
    },
    "LO1.1.03": {
      "id": "LO1.1.03",
      "competenceId": "1.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that search results or outputs can contain information that may not be relevant."
    },
    "LO1.1.04": {
      "id": "LO1.1.04",
      "competenceId": "1.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Identify the main features of commonly-used AI-driven and traditional digital search tools."
    },
    "LO1.1.05": {
      "id": "LO1.1.05",
      "competenceId": "1.1",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use digital search tools to implement basic information searches."
    },
    "LO1.1.06": {
      "id": "LO1.1.06",
      "competenceId": "1.1",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use digital search tools to refine or update existing results or outputs."
    },
    "LO1.1.07": {
      "id": "LO1.1.07",
      "competenceId": "1.1",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Purposefully explore new digital search tools and search functionalities."
    },
    "LO1.1.08": {
      "id": "LO1.1.08",
      "competenceId": "1.1",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify strategies that provide more relevant digital search results or outputs."
    },
    "LO1.1.09": {
      "id": "LO1.1.09",
      "competenceId": "1.1",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Distinguish between more and less relevant digital search results or outputs."
    },
    "LO1.1.10": {
      "id": "LO1.1.10",
      "competenceId": "1.1",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Select appropriate digital search tools based on information needs."
    },
    "LO1.1.11": {
      "id": "LO1.1.11",
      "competenceId": "1.1",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Translate information needs into effective digital search queries, commands or statements."
    },
    "LO1.1.12": {
      "id": "LO1.1.12",
      "competenceId": "1.1",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Apply appropriate strategies to refine or filter existing digital results or outputs."
    },
    "LO1.1.13": {
      "id": "LO1.1.13",
      "competenceId": "1.1",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Continually explore functions and features of familiar and novel digital search tools."
    },
    "LO1.1.14": {
      "id": "LO1.1.14",
      "competenceId": "1.1",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Prioritise deepening one's existing search capabilities."
    },
    "LO1.1.15": {
      "id": "LO1.1.15",
      "competenceId": "1.1",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Combine a variety of digital search tools and strategies to address complex information needs."
    },
    "LO1.1.16": {
      "id": "LO1.1.16",
      "competenceId": "1.1",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assist others in developing their digital search capabilities."
    },
    "LO1.1.17": {
      "id": "LO1.1.17",
      "competenceId": "1.1",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Stay informed about developments in digital search technologies."
    },
    "LO1.1.18": {
      "id": "LO1.1.18",
      "competenceId": "1.1",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assess and evaluate developments in digital search technologies in a given context to support decision-making."
    },
    "LO1.1.19": {
      "id": "LO1.1.19",
      "competenceId": "1.1",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Combine a variety of digital search tools and strategies to address highly complex or specialised information needs."
    },
    "LO1.1.20": {
      "id": "LO1.1.20",
      "competenceId": "1.1",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assist others to implement and refine complex or specialised searches in digital environments."
    },
    "LO1.1.21": {
      "id": "LO1.1.21",
      "competenceId": "1.1",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Contribute to improvements in or new solutions for complex or specialised searches in digital environments."
    },
    "LO1.2.01": {
      "id": "LO1.2.01",
      "competenceId": "1.2",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the benefits of a cautious approach in interpreting information and content in digital environments."
    },
    "LO1.2.02": {
      "id": "LO1.2.02",
      "competenceId": "1.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Distinguish between the source of digital content, and digital content itself."
    },
    "LO1.2.03": {
      "id": "LO1.2.03",
      "competenceId": "1.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that some digital information sources and systems may not be trustworthy."
    },
    "LO1.2.04": {
      "id": "LO1.2.04",
      "competenceId": "1.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise that it can be difficult to distinguish between information and content generated by humans and AI systems."
    },
    "LO1.2.05": {
      "id": "LO1.2.05",
      "competenceId": "1.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise examples of misinformation, disinformation, and sources of bias."
    },
    "LO1.2.06": {
      "id": "LO1.2.06",
      "competenceId": "1.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise examples of social media influencing and filter bubbles."
    },
    "LO1.2.07": {
      "id": "LO1.2.07",
      "competenceId": "1.2",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Make a basic assessment of the reliability and credibility of digital information sources and content."
    },
    "LO1.2.08": {
      "id": "LO1.2.08",
      "competenceId": "1.2",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the benefits of questioning the credibility and reliability of information and content and their sources in digital environments."
    },
    "LO1.2.09": {
      "id": "LO1.2.09",
      "competenceId": "1.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise potential consequences of misinformation and disinformation in digital environments for oneself and others."
    },
    "LO1.2.10": {
      "id": "LO1.2.10",
      "competenceId": "1.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe methods to identify the source of information found online."
    },
    "LO1.2.11": {
      "id": "LO1.2.11",
      "competenceId": "1.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Define the purposes of fact-checking services."
    },
    "LO1.2.12": {
      "id": "LO1.2.12",
      "competenceId": "1.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise the concepts and purposes of pre-bunking and de-bunking in digital contexts."
    },
    "LO1.2.13": {
      "id": "LO1.2.13",
      "competenceId": "1.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise that the data used to train AI systems and how they are trained affects the reliability of the information they provide."
    },
    "LO1.2.14": {
      "id": "LO1.2.14",
      "competenceId": "1.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise that some digital technologies, such as AI systems, may function like a 'black box', making it difficult to explain why or how an output has been produced."
    },
    "LO1.2.15": {
      "id": "LO1.2.15",
      "competenceId": "1.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Identify examples of human (cognitive, affective) bias and AI system (data, training) bias in relation to the generation and interpretation of information."
    },
    "LO1.2.16": {
      "id": "LO1.2.16",
      "competenceId": "1.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise that AI systems may produce output which is inaccurate, even if it may seem plausible."
    },
    "LO1.2.17": {
      "id": "LO1.2.17",
      "competenceId": "1.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise that the humans using an AI system are responsible for checking the quality and validity of information and content generated."
    },
    "LO1.2.18": {
      "id": "LO1.2.18",
      "competenceId": "1.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise the presence of user-directing strategies in digital environments such as clickbait, nudging and gamification."
    },
    "LO1.2.19": {
      "id": "LO1.2.19",
      "competenceId": "1.2",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Apply pre-bunking and de-bunking strategies to discard or discredit unreliable sources and content in digital environments."
    },
    "LO1.2.20": {
      "id": "LO1.2.20",
      "competenceId": "1.2",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Respond effectively to user-directing strategies in digital environments such as clickbait, nudging and gamification."
    },
    "LO1.2.21": {
      "id": "LO1.2.21",
      "competenceId": "1.2",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Explicit",
      "text": "Critically assess the reliability of sources, information and content in digital environments, considering the role of AI systems, personalisation effects, and commercial or other interests."
    },
    "LO1.2.22": {
      "id": "LO1.2.22",
      "competenceId": "1.2",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Explicit",
      "text": "Continually scrutinise how AI systems, biases, and various interests shape generation, presentation and interpretation of information and content in digital environments."
    },
    "LO1.2.23": {
      "id": "LO1.2.23",
      "competenceId": "1.2",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe personal, social and political consequences of misinformation, disinformation, sources of bias, social media influencing and filter bubbles."
    },
    "LO1.2.24": {
      "id": "LO1.2.24",
      "competenceId": "1.2",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Describe features of trustworthy digital technologies, such as AI systems."
    },
    "LO1.2.25": {
      "id": "LO1.2.25",
      "competenceId": "1.2",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Describe methods that can be used to identify deep-fakes."
    },
    "LO1.2.26": {
      "id": "LO1.2.26",
      "competenceId": "1.2",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Thoroughly assess the reliability and accuracy of a diversity of sources, information and content in digital environments, considering a range of potential influencing factors."
    },
    "LO1.2.27": {
      "id": "LO1.2.27",
      "competenceId": "1.2",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Support others to develop their capabilities to assess the reliability of sources, information and content in digital environments."
    },
    "LO1.2.28": {
      "id": "LO1.2.28",
      "competenceId": "1.2",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Promote and support the development of resilience to misinformation and disinformation in digital environments among individuals and/or groups."
    },
    "LO1.2.29": {
      "id": "LO1.2.29",
      "competenceId": "1.2",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Systematically assess and evaluate sources, information and content in digital environments to support complex decision-making."
    },
    "LO1.2.30": {
      "id": "LO1.2.30",
      "competenceId": "1.2",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Help others to develop capabilities to critically evaluate information and content in digital environments."
    },
    "LO1.2.31": {
      "id": "LO1.2.31",
      "competenceId": "1.2",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to initiatives that support accurate interpretation of data, information, and content in digital environments."
    },
    "LO1.3.01": {
      "id": "LO1.3.01",
      "competenceId": "1.3",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the benefits of managing and organising information in digital environments."
    },
    "LO1.3.02": {
      "id": "LO1.3.02",
      "competenceId": "1.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise functions of data removal, restoration and backup."
    },
    "LO1.3.03": {
      "id": "LO1.3.03",
      "competenceId": "1.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify main properties of digital files and folders."
    },
    "LO1.3.04": {
      "id": "LO1.3.04",
      "competenceId": "1.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise, in general terms, the concept of data."
    },
    "LO1.3.05": {
      "id": "LO1.3.05",
      "competenceId": "1.3",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Download, save, retrieve, move and delete digital files."
    },
    "LO1.3.06": {
      "id": "LO1.3.06",
      "competenceId": "1.3",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Organise and format simple data in a structured digital environment, such as in spreadsheets."
    },
    "LO1.3.07": {
      "id": "LO1.3.07",
      "competenceId": "1.3",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Update one's contacts, such as on phone, email or social media."
    },
    "LO1.3.08": {
      "id": "LO1.3.08",
      "competenceId": "1.3",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the importance of careful and ethical management of data and information in digital environments."
    },
    "LO1.3.09": {
      "id": "LO1.3.09",
      "competenceId": "1.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise that digital files and folders can be (re-)named and organised in a manner desired by the user."
    },
    "LO1.3.10": {
      "id": "LO1.3.10",
      "competenceId": "1.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise that digital files can be saved to different locations (devices, external storage and cloud services) and transferred from one location to another."
    },
    "LO1.3.11": {
      "id": "LO1.3.11",
      "competenceId": "1.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify common data collection tools and their main functions."
    },
    "LO1.3.12": {
      "id": "LO1.3.12",
      "competenceId": "1.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Define responsibilities associated with using data collection tools."
    },
    "LO1.3.13": {
      "id": "LO1.3.13",
      "competenceId": "1.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify common types of data and their formats."
    },
    "LO1.3.14": {
      "id": "LO1.3.14",
      "competenceId": "1.3",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Apply naming conventions to digital files and hierarchies to digital folders."
    },
    "LO1.3.15": {
      "id": "LO1.3.15",
      "competenceId": "1.3",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Manage, save and delete files on digital devices, external storage, and cloud services."
    },
    "LO1.3.16": {
      "id": "LO1.3.16",
      "competenceId": "1.3",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Manage information in one's digital accounts, such as email."
    },
    "LO1.3.17": {
      "id": "LO1.3.17",
      "competenceId": "1.3",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use data collection tools for simple processing of data and information such as quizzes, polls or surveys."
    },
    "LO1.3.18": {
      "id": "LO1.3.18",
      "competenceId": "1.3",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Organise and format data in a structured digital environment, such as in spreadsheets."
    },
    "LO1.3.19": {
      "id": "LO1.3.19",
      "competenceId": "1.3",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Apply basic formulas to data in a structured digital environment, such as in spreadsheets."
    },
    "LO1.3.20": {
      "id": "LO1.3.20",
      "competenceId": "1.3",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Prioritise ethical and transparent management and processing of data and information in digital environments."
    },
    "LO1.3.21": {
      "id": "LO1.3.21",
      "competenceId": "1.3",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Take account of potential sources of error or inaccuracy in management and processing of data and information in digital environments."
    },
    "LO1.3.22": {
      "id": "LO1.3.22",
      "competenceId": "1.3",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify possible sources of error or inaccuracy in information or data in digital environments."
    },
    "LO1.3.23": {
      "id": "LO1.3.23",
      "competenceId": "1.3",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe the main steps in managing, processing and analysing information and data in digital environments."
    },
    "LO1.3.24": {
      "id": "LO1.3.24",
      "competenceId": "1.3",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe features of open data (examples, applications, benefits and limitations)."
    },
    "LO1.3.25": {
      "id": "LO1.3.25",
      "competenceId": "1.3",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe features of big data (examples, applications, benefits and limitations)."
    },
    "LO1.3.26": {
      "id": "LO1.3.26",
      "competenceId": "1.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Apply a variety of functions to transfer and manage data and information in digital environments."
    },
    "LO1.3.27": {
      "id": "LO1.3.27",
      "competenceId": "1.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use a range of digital tools and methods to collect and process a variety of data and information."
    },
    "LO1.3.28": {
      "id": "LO1.3.28",
      "competenceId": "1.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Apply appropriate analysis of information and data in digital environments to contribute to complex decision-making."
    },
    "LO1.3.29": {
      "id": "LO1.3.29",
      "competenceId": "1.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assist others with data and information management, processing and analysis in digital environments."
    },
    "LO1.3.30": {
      "id": "LO1.3.30",
      "competenceId": "1.3",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the importance of structuring and documenting data and information in digital environments for the benefit of others."
    },
    "LO1.3.31": {
      "id": "LO1.3.31",
      "competenceId": "1.3",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Stay informed about digital technological developments in data and information management and analysis."
    },
    "LO1.3.32": {
      "id": "LO1.3.32",
      "competenceId": "1.3",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Develop and implement strategies for complex or specialised data and information management, processing and analysis in digital environments."
    },
    "LO1.3.33": {
      "id": "LO1.3.33",
      "competenceId": "1.3",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use a variety of tools and methods such as big data techniques or simulations to process, manage or analyse complex data or large volumes of information."
    },
    "LO1.3.34": {
      "id": "LO1.3.34",
      "competenceId": "1.3",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to initiatives that support others in advanced information and data management, processing and analysis in digital environments."
    },
    "LO1.3.35": {
      "id": "LO1.3.35",
      "competenceId": "1.3",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Contribute to improvements in or new solutions for complex data management, processing or analysis in digital environments."
    },
    "LO2.1.01": {
      "id": "LO2.1.01",
      "competenceId": "2.1",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the importance of taking others' preferences into account in digital communication."
    },
    "LO2.1.02": {
      "id": "LO2.1.02",
      "competenceId": "2.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Distinguish between synchronous and asynchronous forms of digital communication."
    },
    "LO2.1.03": {
      "id": "LO2.1.03",
      "competenceId": "2.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify differences between digital and non-digital interactions."
    },
    "LO2.1.04": {
      "id": "LO2.1.04",
      "competenceId": "2.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Distinguish between physical and virtual realities."
    },
    "LO2.1.05": {
      "id": "LO2.1.05",
      "competenceId": "2.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify basic features and functions of digital communication tools."
    },
    "LO2.1.06": {
      "id": "LO2.1.06",
      "competenceId": "2.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Identify basic features of virtual assistants (chatbots) and AI systems used in communication contexts."
    },
    "LO2.1.07": {
      "id": "LO2.1.07",
      "competenceId": "2.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise key differences between human-to-machine and human-to-human interactions."
    },
    "LO2.1.08": {
      "id": "LO2.1.08",
      "competenceId": "2.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise in general terms what a robot is, including their non-human nature."
    },
    "LO2.1.09": {
      "id": "LO2.1.09",
      "competenceId": "2.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise that humans interact with robots in order to carry out tasks."
    },
    "LO2.1.10": {
      "id": "LO2.1.10",
      "competenceId": "2.1",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use basic features of digital communication tools to interact with individuals and groups."
    },
    "LO2.1.11": {
      "id": "LO2.1.11",
      "competenceId": "2.1",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the importance of tailoring one's digital communication to specific contexts."
    },
    "LO2.1.12": {
      "id": "LO2.1.12",
      "competenceId": "2.1",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that there is a reality-virtuality continuum in digital environments."
    },
    "LO2.1.13": {
      "id": "LO2.1.13",
      "competenceId": "2.1",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe main features and functions of a range of digital communication tools."
    },
    "LO2.1.14": {
      "id": "LO2.1.14",
      "competenceId": "2.1",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Describe benefits and limitations of virtual assistants (chatbots) and AI systems in digital communication contexts."
    },
    "LO2.1.15": {
      "id": "LO2.1.15",
      "competenceId": "2.1",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify contexts in which asynchronous or synchronous digital communication, or non-digital communication, may work best."
    },
    "LO2.1.16": {
      "id": "LO2.1.16",
      "competenceId": "2.1",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify key features of robots (such as sensors, software, motion controls and human interface)."
    },
    "LO2.1.17": {
      "id": "LO2.1.17",
      "competenceId": "2.1",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Define examples of how humans can interact with robots."
    },
    "LO2.1.18": {
      "id": "LO2.1.18",
      "competenceId": "2.1",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that robots can operate with varying degrees of autonomy."
    },
    "LO2.1.19": {
      "id": "LO2.1.19",
      "competenceId": "2.1",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Select suitable communication means and tools, considering digital and non-digital options, for a given context or purpose."
    },
    "LO2.1.20": {
      "id": "LO2.1.20",
      "competenceId": "2.1",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Explicit",
      "text": "Develop and refine questions, commands or statements (prompts) for virtual assistants (chatbots) and AI systems to support non-complex digital interactions."
    },
    "LO2.1.21": {
      "id": "LO2.1.21",
      "competenceId": "2.1",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use multiple features of a variety of digital communication tools to interact with and manage individuals, groups and channels."
    },
    "LO2.1.22": {
      "id": "LO2.1.22",
      "competenceId": "2.1",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Continually adapt communication in digital environments in response to a variety of contexts."
    },
    "LO2.1.23": {
      "id": "LO2.1.23",
      "competenceId": "2.1",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Combine digital communication tools and methods for complex communication tasks."
    },
    "LO2.1.24": {
      "id": "LO2.1.24",
      "competenceId": "2.1",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Explicit",
      "text": "Systematically develop and progressively refine questions, commands or statements (prompts) for AI systems to handle complex digital interactions."
    },
    "LO2.1.25": {
      "id": "LO2.1.25",
      "competenceId": "2.1",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assess benefits and disadvantages of robotic applications in a specific context."
    },
    "LO2.1.26": {
      "id": "LO2.1.26",
      "competenceId": "2.1",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assist others to assess and select suitable digital communication tools for a given purpose."
    },
    "LO2.1.27": {
      "id": "LO2.1.27",
      "competenceId": "2.1",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Organise and/or moderate complex digital events."
    },
    "LO2.1.28": {
      "id": "LO2.1.28",
      "competenceId": "2.1",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Stay informed about developments in digital communication and interaction tools and methods."
    },
    "LO2.1.29": {
      "id": "LO2.1.29",
      "competenceId": "2.1",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assess and combine digital communication and interaction tools for highly complex or novel tasks."
    },
    "LO2.1.30": {
      "id": "LO2.1.30",
      "competenceId": "2.1",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Provide guidance, support or leadership in the advanced use of digital communication and interaction tools."
    },
    "LO2.1.31": {
      "id": "LO2.1.31",
      "competenceId": "2.1",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to improvements in or new solutions for digital communication or human-machine interaction."
    },
    "LO2.2.01": {
      "id": "LO2.2.01",
      "competenceId": "2.2",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the importance of ethical and responsible sharing of information and content in digital environments."
    },
    "LO2.2.02": {
      "id": "LO2.2.02",
      "competenceId": "2.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise benefits and risks of sharing information and content in digital environment."
    },
    "LO2.2.03": {
      "id": "LO2.2.03",
      "competenceId": "2.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify functions and uses of social media, and examples of common social media platforms."
    },
    "LO2.2.04": {
      "id": "LO2.2.04",
      "competenceId": "2.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise that individuals can choose how and what they would like to share through digital technologies."
    },
    "LO2.2.05": {
      "id": "LO2.2.05",
      "competenceId": "2.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise that information and content - not all of which is true or accurate - can be shared in a variety of ways by AI systems as well as humans."
    },
    "LO2.2.06": {
      "id": "LO2.2.06",
      "competenceId": "2.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify purpose and target audience of information and content to be shared in digital environments."
    },
    "LO2.2.07": {
      "id": "LO2.2.07",
      "competenceId": "2.2",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Use simple processes to share information and content in digital environments appropriately and in accordance with goals."
    },
    "LO2.2.08": {
      "id": "LO2.2.08",
      "competenceId": "2.2",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the importance of assessing the value and accuracy of information and content prior to sharing it in digital environments."
    },
    "LO2.2.09": {
      "id": "LO2.2.09",
      "competenceId": "2.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Define responsibilities associated with sharing information and content in digital environments."
    },
    "LO2.2.10": {
      "id": "LO2.2.10",
      "competenceId": "2.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe effective and ethical ways to share information and content in a variety of digital environments."
    },
    "LO2.2.11": {
      "id": "LO2.2.11",
      "competenceId": "2.2",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assess potential risks, benefits and ethical considerations of sharing information and content in a variety of digital environments."
    },
    "LO2.2.12": {
      "id": "LO2.2.12",
      "competenceId": "2.2",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Effectively and ethically share information and content in a variety of digital environments."
    },
    "LO2.2.13": {
      "id": "LO2.2.13",
      "competenceId": "2.2",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Report or flag misinformation and disinformation that has been shared in digital environments."
    },
    "LO2.2.14": {
      "id": "LO2.2.14",
      "competenceId": "2.2",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the value of sharing digital information and content to assist others, such as through Open Educational Resources (OER)."
    },
    "LO2.2.15": {
      "id": "LO2.2.15",
      "competenceId": "2.2",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Effectively and ethically share information and content in digital environments to support personal, learning or professional goals of oneself and others."
    },
    "LO2.2.16": {
      "id": "LO2.2.16",
      "competenceId": "2.2",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Advise others on effective and ethical ways to share information and content in digital environments."
    },
    "LO2.2.17": {
      "id": "LO2.2.17",
      "competenceId": "2.2",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Explore new and alternative means for complex sharing information and content in digital environments."
    },
    "LO2.2.18": {
      "id": "LO2.2.18",
      "competenceId": "2.2",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Facilitate complex sharing of information and content across a variety of digital technologies."
    },
    "LO2.2.19": {
      "id": "LO2.2.19",
      "competenceId": "2.2",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Contribute to complex or specialised initiatives for sharing information and content in digital environments."
    },
    "LO2.2.20": {
      "id": "LO2.2.20",
      "competenceId": "2.2",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to improvements in or new solutions for sharing complex information and content in digital environments."
    },
    "LO2.3.01": {
      "id": "LO2.3.01",
      "competenceId": "2.3",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the potential benefits of digital technologies for one's own and others empowerment and participation."
    },
    "LO2.3.02": {
      "id": "LO2.3.02",
      "competenceId": "2.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise digital citizenship as the ability to participate actively and responsibly in communities through engagement with digital technologies."
    },
    "LO2.3.03": {
      "id": "LO2.3.03",
      "competenceId": "2.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify examples of civic participation in digital environments."
    },
    "LO2.3.04": {
      "id": "LO2.3.04",
      "competenceId": "2.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that digital technologies - including difficulties in accessing them - can exclude certain groups or individuals."
    },
    "LO2.3.05": {
      "id": "LO2.3.05",
      "competenceId": "2.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that there are laws and regulations to protect the rights of users of digital platforms and services."
    },
    "LO2.3.06": {
      "id": "LO2.3.06",
      "competenceId": "2.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify main purposes and functions of (personally relevant) digital platforms and services."
    },
    "LO2.3.07": {
      "id": "LO2.3.07",
      "competenceId": "2.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise that individuals can play an active role in reviewing or improving online products and services."
    },
    "LO2.3.08": {
      "id": "LO2.3.08",
      "competenceId": "2.3",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use digital tools to search for and find communities for civic participation on issues of interest."
    },
    "LO2.3.09": {
      "id": "LO2.3.09",
      "competenceId": "2.3",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use (personally relevant) digital platforms and services, seeking assistance as needed."
    },
    "LO2.3.10": {
      "id": "LO2.3.10",
      "competenceId": "2.3",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Prioritise the exploration of ways that digital technologies can enhance one's civic and societal participation."
    },
    "LO2.3.11": {
      "id": "LO2.3.11",
      "competenceId": "2.3",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the importance of identifying excluded or marginalised people and groups in digital environments."
    },
    "LO2.3.12": {
      "id": "LO2.3.12",
      "competenceId": "2.3",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Participate in discussions on digital citizenship topics."
    },
    "LO2.3.13": {
      "id": "LO2.3.13",
      "competenceId": "2.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise that digital participation is the active involvement in society through the use of digital technologies."
    },
    "LO2.3.14": {
      "id": "LO2.3.14",
      "competenceId": "2.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise that civic participation occurs along a continuum."
    },
    "LO2.3.15": {
      "id": "LO2.3.15",
      "competenceId": "2.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise key freedoms, rights and responsibilities of individuals under relevant digital laws and regulations."
    },
    "LO2.3.16": {
      "id": "LO2.3.16",
      "competenceId": "2.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Define how to exercise key rights in digital environments."
    },
    "LO2.3.17": {
      "id": "LO2.3.17",
      "competenceId": "2.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe the concept of the platform economy, including opportunities, risks, social and ethical implications."
    },
    "LO2.3.18": {
      "id": "LO2.3.18",
      "competenceId": "2.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Describe the concept and functions of civic monitoring."
    },
    "LO2.3.19": {
      "id": "LO2.3.19",
      "competenceId": "2.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Describe the concept and functions of e-Government."
    },
    "LO2.3.20": {
      "id": "LO2.3.20",
      "competenceId": "2.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe how digital technologies such as social media platforms can influence some aspects of basic democracy (for example, distortion of the electoral process)."
    },
    "LO2.3.21": {
      "id": "LO2.3.21",
      "competenceId": "2.3",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Interact autonomously and effectively with digital platforms and services."
    },
    "LO2.3.22": {
      "id": "LO2.3.22",
      "competenceId": "2.3",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assess opportunities, risks, social and ethical implications of the platform economy."
    },
    "LO2.3.23": {
      "id": "LO2.3.23",
      "competenceId": "2.3",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Prioritise the continual exploration of ways in which digital technologies can support empowerment or civic participation."
    },
    "LO2.3.24": {
      "id": "LO2.3.24",
      "competenceId": "2.3",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Participate in discussions on digital technologies' ethical, political and social implications."
    },
    "LO2.3.25": {
      "id": "LO2.3.25",
      "competenceId": "2.3",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Distinguish between high-risk and prohibited AI systems (according to legislation)."
    },
    "LO2.3.26": {
      "id": "LO2.3.26",
      "competenceId": "2.3",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Describe potential societal, political or economic impacts of prohibited and high-risk AI systems."
    },
    "LO2.3.27": {
      "id": "LO2.3.27",
      "competenceId": "2.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assess the potential of digital technologies for inclusion, exclusion, and civic intervention in a given context."
    },
    "LO2.3.28": {
      "id": "LO2.3.28",
      "competenceId": "2.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assess a range of ways in which digital technologies such as social media platforms can influence democratic processes."
    },
    "LO2.3.29": {
      "id": "LO2.3.29",
      "competenceId": "2.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Assist others to identify opportunities and participate in digital environments for (self or community) empowerment and participation."
    },
    "LO2.3.30": {
      "id": "LO2.3.30",
      "competenceId": "2.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Support others to inform themselves about and exercise their rights under digital legislation."
    },
    "LO2.3.31": {
      "id": "LO2.3.31",
      "competenceId": "2.3",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Stay informed about individuals' freedoms, rights and responsibilities with evolving digital technologies and legislative developments."
    },
    "LO2.3.32": {
      "id": "LO2.3.32",
      "competenceId": "2.3",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Evaluate multiple impacts of digital technologies on society, political processes or the economy from a range of perspectives."
    },
    "LO2.3.33": {
      "id": "LO2.3.33",
      "competenceId": "2.3",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assist others to comprehend the main provisions of digital legislation, given a specific context."
    },
    "LO2.3.34": {
      "id": "LO2.3.34",
      "competenceId": "2.3",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or design digital citizenship initiatives, for example to promote participation, inclusion or empowerment."
    },
    "LO2.4.01": {
      "id": "LO2.4.01",
      "competenceId": "2.4",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the importance of effective communication skills for successful collaboration in digital environments."
    },
    "LO2.4.02": {
      "id": "LO2.4.02",
      "competenceId": "2.4",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise main benefits and limitations of digital collaboration tools."
    },
    "LO2.4.03": {
      "id": "LO2.4.03",
      "competenceId": "2.4",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise the presence of AI systems in digital collaboration tools."
    },
    "LO2.4.04": {
      "id": "LO2.4.04",
      "competenceId": "2.4",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Participate in collaborative groups via digital collaboration tools."
    },
    "LO2.4.05": {
      "id": "LO2.4.05",
      "competenceId": "2.4",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Take account of different perspectives to help achieve a common goal in digital environments."
    },
    "LO2.4.06": {
      "id": "LO2.4.06",
      "competenceId": "2.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify main features and functions of a variety of digital collaboration tools."
    },
    "LO2.4.07": {
      "id": "LO2.4.07",
      "competenceId": "2.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise the functions, benefits and limitations of AI system functionalities in some digital collaboration tools."
    },
    "LO2.4.08": {
      "id": "LO2.4.08",
      "competenceId": "2.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Identify examples of ethical, responsible and effective human-AI collaboration."
    },
    "LO2.4.09": {
      "id": "LO2.4.09",
      "competenceId": "2.4",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Select digital collaboration tools that meet collaboration goals."
    },
    "LO2.4.10": {
      "id": "LO2.4.10",
      "competenceId": "2.4",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Create and manage simple collaborative tasks using digital collaboration tools."
    },
    "LO2.4.11": {
      "id": "LO2.4.11",
      "competenceId": "2.4",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Contribute effectively to simple collaborative tasks in digital environments."
    },
    "LO2.4.12": {
      "id": "LO2.4.12",
      "competenceId": "2.4",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Prioritise a good fit between how digital collaboration tools are used and the preferences of individuals involved in collaboration."
    },
    "LO2.4.13": {
      "id": "LO2.4.13",
      "competenceId": "2.4",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Explicit",
      "text": "Ensure appropriate and ethical use of digital technologies including AI systems for collaborative tasks."
    },
    "LO2.4.14": {
      "id": "LO2.4.14",
      "competenceId": "2.4",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use and combine a variety of digital collaboration tools that meet the needs of projects, tasks and groups."
    },
    "LO2.4.15": {
      "id": "LO2.4.15",
      "competenceId": "2.4",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Help others to develop their capabilities to collaborate in digital environments."
    },
    "LO2.4.16": {
      "id": "LO2.4.16",
      "competenceId": "2.4",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Explicit",
      "text": "Assess ethical and practical aspects of human-AI collaboration techniques for a given purpose."
    },
    "LO2.4.17": {
      "id": "LO2.4.17",
      "competenceId": "2.4",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead collaboration in digital environments."
    },
    "LO2.4.18": {
      "id": "LO2.4.18",
      "competenceId": "2.4",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Stay informed about developments in collaborative practices in digital environments."
    },
    "LO2.4.19": {
      "id": "LO2.4.19",
      "competenceId": "2.4",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Explicit",
      "text": "Promote and support proportionate, ethical and effective use of digital technologies, including AI systems, in collaborations."
    },
    "LO2.4.20": {
      "id": "LO2.4.20",
      "competenceId": "2.4",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Design complex or specialised strategies for collaboration in digital environments."
    },
    "LO2.4.21": {
      "id": "LO2.4.21",
      "competenceId": "2.4",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assist others to develop capabilities to lead collaboration in digital environments."
    },
    "LO2.4.22": {
      "id": "LO2.4.22",
      "competenceId": "2.4",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Explicit",
      "text": "Lead or contribute to improvements in or new solutions for human-AI collaboration."
    },
    "LO2.5.01": {
      "id": "LO2.5.01",
      "competenceId": "2.5",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the importance of giving space to the opinions of others in digital environments."
    },
    "LO2.5.02": {
      "id": "LO2.5.02",
      "competenceId": "2.5",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify differences in verbal and non-verbal behaviours in digital and non-digital environments."
    },
    "LO2.5.03": {
      "id": "LO2.5.03",
      "competenceId": "2.5",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise that there are cultural and contextual differences in verbal and non-verbal communication in digital environments."
    },
    "LO2.5.04": {
      "id": "LO2.5.04",
      "competenceId": "2.5",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that some behaviour in digital environments may not be acceptable to others, and/or may have legal consequences."
    },
    "LO2.5.05": {
      "id": "LO2.5.05",
      "competenceId": "2.5",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Use appropriate tone and visual expression such as emoji in formal and non-formal digital environments."
    },
    "LO2.5.06": {
      "id": "LO2.5.06",
      "competenceId": "2.5",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Prioritise digital behaviours that support inclusion and a positive digital reputation of oneself and others."
    },
    "LO2.5.07": {
      "id": "LO2.5.07",
      "competenceId": "2.5",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify key rights and responsibilities of children and adults in relation to digital behaviour."
    },
    "LO2.5.08": {
      "id": "LO2.5.08",
      "competenceId": "2.5",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Describe the relationship between digital behaviour and digital reputation."
    },
    "LO2.5.09": {
      "id": "LO2.5.09",
      "competenceId": "2.5",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Use respectful and inclusive tone and visual expression such as emoji in formal and non-formal digital environments."
    },
    "LO2.5.10": {
      "id": "LO2.5.10",
      "competenceId": "2.5",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Promote and support inclusive and respectful behaviour in digital environments."
    },
    "LO2.5.11": {
      "id": "LO2.5.11",
      "competenceId": "2.5",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Distinguish between ethical, legal and illegal behaviours in digital environments, recognising that these distinctions may be complex."
    },
    "LO2.5.12": {
      "id": "LO2.5.12",
      "competenceId": "2.5",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify types of abuse that can occur in digital environments, including affected groups and potential impacts."
    },
    "LO2.5.13": {
      "id": "LO2.5.13",
      "competenceId": "2.5",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe ways in which abuse in digital environments can be reported and tackled."
    },
    "LO2.5.14": {
      "id": "LO2.5.14",
      "competenceId": "2.5",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Respond with effective and respectful communication and behaviour to difficult or complex situations in digital environments."
    },
    "LO2.5.15": {
      "id": "LO2.5.15",
      "competenceId": "2.5",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assess ethical and legal/illegal aspects of behaviour in digital environments in a specific context."
    },
    "LO2.5.16": {
      "id": "LO2.5.16",
      "competenceId": "2.5",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Analyse patterns and potential impacts of abuse of specific groups in digital environments."
    },
    "LO2.5.17": {
      "id": "LO2.5.17",
      "competenceId": "2.5",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Support others to develop their capacities for inclusive and respectful behaviour in digital environments."
    },
    "LO2.5.18": {
      "id": "LO2.5.18",
      "competenceId": "2.5",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Stay informed about developments in policies and legislation relating to behaviour in digital environments."
    },
    "LO2.5.19": {
      "id": "LO2.5.19",
      "competenceId": "2.5",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assist others to understand key rights and responsibilities under policies and legislation relating to digital behaviour in a given context."
    },
    "LO2.5.20": {
      "id": "LO2.5.20",
      "competenceId": "2.5",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to digital behaviour policies or initiatives."
    },
    "LO2.6.01": {
      "id": "LO2.6.01",
      "competenceId": "2.6",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the benefits of implementing measures to help manage one's digital identity."
    },
    "LO2.6.02": {
      "id": "LO2.6.02",
      "competenceId": "2.6",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise features of physical and digital identities."
    },
    "LO2.6.03": {
      "id": "LO2.6.03",
      "competenceId": "2.6",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify aspects of physical identity that can be linked to digital identity."
    },
    "LO2.6.04": {
      "id": "LO2.6.04",
      "competenceId": "2.6",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise digital identity as both a method to authenticate (verify) an individual and the data generated by an individual's online activities."
    },
    "LO2.6.05": {
      "id": "LO2.6.05",
      "competenceId": "2.6",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify common forms and uses of digital identity."
    },
    "LO2.6.06": {
      "id": "LO2.6.06",
      "competenceId": "2.6",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that information on the internet can persist over time."
    },
    "LO2.6.07": {
      "id": "LO2.6.07",
      "competenceId": "2.6",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise the concept and components of a digital footprint."
    },
    "LO2.6.08": {
      "id": "LO2.6.08",
      "competenceId": "2.6",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that digital identity protection laws protect individuals' data and privacy."
    },
    "LO2.6.09": {
      "id": "LO2.6.09",
      "competenceId": "2.6",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify simple measures such as limiting tracking and deleting browsing history to manage digital identity."
    },
    "LO2.6.10": {
      "id": "LO2.6.10",
      "competenceId": "2.6",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Implement simple measures such as limiting tracking and deleting browsing history to manage digital identity."
    },
    "LO2.6.11": {
      "id": "LO2.6.11",
      "competenceId": "2.6",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the importance of one's own role and rights in the management of digital identity."
    },
    "LO2.6.12": {
      "id": "LO2.6.12",
      "competenceId": "2.6",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe the relationships between digital footprint, digital reputation and digital identity."
    },
    "LO2.6.13": {
      "id": "LO2.6.13",
      "competenceId": "2.6",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify examples of actively and passively generated information in relation to digital identity."
    },
    "LO2.6.14": {
      "id": "LO2.6.14",
      "competenceId": "2.6",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe ways in which the scope of one's digital identity can be analysed."
    },
    "LO2.6.15": {
      "id": "LO2.6.15",
      "competenceId": "2.6",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify features and functions used to manage digital identity, such as settings on devices and apps, online accounts, activity tracking and social media platforms."
    },
    "LO2.6.16": {
      "id": "LO2.6.16",
      "competenceId": "2.6",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use information on the scope of one's own digital identity to guide actions on digital identity management."
    },
    "LO2.6.17": {
      "id": "LO2.6.17",
      "competenceId": "2.6",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Adjust settings on devices and apps, online accounts and activity tracking to help manage one’s digital identity."
    },
    "LO2.6.18": {
      "id": "LO2.6.18",
      "competenceId": "2.6",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Curate and manage one or more digital identities using a variety of features and functionalities on digital platform(s) or service(s)."
    },
    "LO2.6.19": {
      "id": "LO2.6.19",
      "competenceId": "2.6",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Prioritise the assessment of one's digital identity on an ongoing basis."
    },
    "LO2.6.20": {
      "id": "LO2.6.20",
      "competenceId": "2.6",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise the relationship between digital technological developments and digital identity management."
    },
    "LO2.6.21": {
      "id": "LO2.6.21",
      "competenceId": "2.6",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe ways to exercise rights on issues relating to digital identity."
    },
    "LO2.6.22": {
      "id": "LO2.6.22",
      "competenceId": "2.6",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Describe ways in which AI systems are used in digital identity management."
    },
    "LO2.6.23": {
      "id": "LO2.6.23",
      "competenceId": "2.6",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Implement a variety of processes to manage digital identity across a range of digital environments."
    },
    "LO2.6.24": {
      "id": "LO2.6.24",
      "competenceId": "2.6",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Explicit",
      "text": "Assess benefits, social and ethical implications of the use of AI systems in digital identity management."
    },
    "LO2.6.25": {
      "id": "LO2.6.25",
      "competenceId": "2.6",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Curate and manage digital identities for personal, professional and/or organisational purposes across a variety of platforms and services."
    },
    "LO2.6.26": {
      "id": "LO2.6.26",
      "competenceId": "2.6",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assist others with basic digital identity management."
    },
    "LO2.6.27": {
      "id": "LO2.6.27",
      "competenceId": "2.6",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Stay informed about developments in digital technologies in relation to digital identity management and protection."
    },
    "LO2.6.28": {
      "id": "LO2.6.28",
      "competenceId": "2.6",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Support others to deepen their capabilities in the management and curation of digital identities."
    },
    "LO2.6.29": {
      "id": "LO2.6.29",
      "competenceId": "2.6",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Advise others on complex aspects of digital identity management and rights."
    },
    "LO3.1.01": {
      "id": "LO3.1.01",
      "competenceId": "3.1",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the benefits of exploring a variety of digital content creation tools to support content creation goals."
    },
    "LO3.1.02": {
      "id": "LO3.1.02",
      "competenceId": "3.1",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the importance of digital content that is accessible and inclusive."
    },
    "LO3.1.03": {
      "id": "LO3.1.03",
      "competenceId": "3.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify common types of digital content and their associated file formats."
    },
    "LO3.1.04": {
      "id": "LO3.1.04",
      "competenceId": "3.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify common operational functions across digital content creation tools."
    },
    "LO3.1.05": {
      "id": "LO3.1.05",
      "competenceId": "3.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Distinguish between accessible digital content and inclusive digital content."
    },
    "LO3.1.06": {
      "id": "LO3.1.06",
      "competenceId": "3.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise that while AI systems can generate and integrate digital content, humans are essential to ensure ethical, responsible, and context-appropriate outputs."
    },
    "LO3.1.07": {
      "id": "LO3.1.07",
      "competenceId": "3.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise that generative AI is a particular type of AI and is one of various digital technologies that can be used to support content creation."
    },
    "LO3.1.08": {
      "id": "LO3.1.08",
      "competenceId": "3.1",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use basic features of digital content creation tools to create and edit digital content (text, image, video and/or audio)."
    },
    "LO3.1.09": {
      "id": "LO3.1.09",
      "competenceId": "3.1",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Purposefully explore features and functions of digital content creation tools to deepen content creation capabilities."
    },
    "LO3.1.10": {
      "id": "LO3.1.10",
      "competenceId": "3.1",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Describe benefits, limitations and ethical considerations in the use of digital technologies such as AI systems for content creation."
    },
    "LO3.1.11": {
      "id": "LO3.1.11",
      "competenceId": "3.1",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Define strategies such as templates or appropriate sequencing of steps that enable efficient digital content creation."
    },
    "LO3.1.12": {
      "id": "LO3.1.12",
      "competenceId": "3.1",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use a variety of digital content creation tools to create and edit digital content (text, image, video and/or audio)."
    },
    "LO3.1.13": {
      "id": "LO3.1.13",
      "competenceId": "3.1",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Assess inclusivity and/or accessibility needs of the audience for which digital content is being created."
    },
    "LO3.1.14": {
      "id": "LO3.1.14",
      "competenceId": "3.1",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Edit digital content to enhance accessibility and meet audience needs."
    },
    "LO3.1.15": {
      "id": "LO3.1.15",
      "competenceId": "3.1",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Apply strategies such as templates or appropriate sequencing of steps that enable efficient digital content creation."
    },
    "LO3.1.16": {
      "id": "LO3.1.16",
      "competenceId": "3.1",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Explicit",
      "text": "Interact with AI systems purposefully, selectively and ethically to support digital content creation."
    },
    "LO3.1.17": {
      "id": "LO3.1.17",
      "competenceId": "3.1",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the importance of assessing capabilities, constraints and ethical aspects of digital content creation tools to ensure appropriate selection and use."
    },
    "LO3.1.18": {
      "id": "LO3.1.18",
      "competenceId": "3.1",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Select and combine digital content creation tools and methods to meet complex content creation task and audience requirements."
    },
    "LO3.1.19": {
      "id": "LO3.1.19",
      "competenceId": "3.1",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Create and edit a variety of complex or specialised digital content, tailored appropriately to goals and audience."
    },
    "LO3.1.20": {
      "id": "LO3.1.20",
      "competenceId": "3.1",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Support others to develop their capabilities in digital content creation using ethical and responsible approaches."
    },
    "LO3.1.21": {
      "id": "LO3.1.21",
      "competenceId": "3.1",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Promote and support accessibility and inclusivity in digital content creation initiatives."
    },
    "LO3.1.22": {
      "id": "LO3.1.22",
      "competenceId": "3.1",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Explicit",
      "text": "Promote and support the selective and ethical use of AI systems in content creation."
    },
    "LO3.1.23": {
      "id": "LO3.1.23",
      "competenceId": "3.1",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Help others to develop advanced digital content creation capabilities."
    },
    "LO3.1.24": {
      "id": "LO3.1.24",
      "competenceId": "3.1",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to complex or specialised digital content creation initiatives."
    },
    "LO3.1.25": {
      "id": "LO3.1.25",
      "competenceId": "3.1",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to improvements in or new solutions for complex or specialised digital content."
    },
    "LO3.2.01": {
      "id": "LO3.2.01",
      "competenceId": "3.2",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the importance of ethical and transparent practices when re-using or elaborating existing digital content."
    },
    "LO3.2.02": {
      "id": "LO3.2.02",
      "competenceId": "3.2",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the benefits of exploring digital content integration and elaboration tools and techniques."
    },
    "LO3.2.03": {
      "id": "LO3.2.03",
      "competenceId": "3.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise the concept of acknowledgement in re-using existing digital content."
    },
    "LO3.2.04": {
      "id": "LO3.2.04",
      "competenceId": "3.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise the concept of transparent use of AI systems (particularly generative AI) in digital content integration and re-elaboration."
    },
    "LO3.2.05": {
      "id": "LO3.2.05",
      "competenceId": "3.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Distinguish between editable and uneditable digital content."
    },
    "LO3.2.06": {
      "id": "LO3.2.06",
      "competenceId": "3.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify main functions of content creation tools for editing and integrating digital content (text, image, audio, video)."
    },
    "LO3.2.07": {
      "id": "LO3.2.07",
      "competenceId": "3.2",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Make changes to existing digital content using basic editing, formatting and integration functions."
    },
    "LO3.2.08": {
      "id": "LO3.2.08",
      "competenceId": "3.2",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Purposefully explore a variety of ways to integrate and re-elaborate digital content to deepen digital content integration and re-elaboration capabilities."
    },
    "LO3.2.09": {
      "id": "LO3.2.09",
      "competenceId": "3.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify structure, format and audience requirements of a digital content integration or re-elaboration task."
    },
    "LO3.2.10": {
      "id": "LO3.2.10",
      "competenceId": "3.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Describe ways in which to acknowledge digital content that is being re-used."
    },
    "LO3.2.11": {
      "id": "LO3.2.11",
      "competenceId": "3.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Describe ethical and transparent practices in the use of AI systems (particularly generative AI) in digital content integration and elaboration."
    },
    "LO3.2.12": {
      "id": "LO3.2.12",
      "competenceId": "3.2",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Adjust or integrate digital content to meet format, structure and audience requirements."
    },
    "LO3.2.13": {
      "id": "LO3.2.13",
      "competenceId": "3.2",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Modify or transform digital textual, numeric or visual representations to effectively and accurately convey the meaning of data and information."
    },
    "LO3.2.14": {
      "id": "LO3.2.14",
      "competenceId": "3.2",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use digital technologies in a selective, ethical and transparent way to make enhancements or integrations to existing digital content."
    },
    "LO3.2.15": {
      "id": "LO3.2.15",
      "competenceId": "3.2",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Prioritise transparent and ethical practices in digital content integration and re-elaboration tasks."
    },
    "LO3.2.16": {
      "id": "LO3.2.16",
      "competenceId": "3.2",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe a range of methods for complex digital content integration and re-elaboration."
    },
    "LO3.2.17": {
      "id": "LO3.2.17",
      "competenceId": "3.2",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Describe appropriate and inappropriate uses of AI systems to enhance digital content integration or re-elaboration of complex tasks."
    },
    "LO3.2.18": {
      "id": "LO3.2.18",
      "competenceId": "3.2",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Adjust or integrate a variety of digital content to meet complex format, structure, and audience requirements."
    },
    "LO3.2.19": {
      "id": "LO3.2.19",
      "competenceId": "3.2",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Apply digital technologies in a selective, ethical and transparent way to apply complex integration or re-elaboration to digital content."
    },
    "LO3.2.20": {
      "id": "LO3.2.20",
      "competenceId": "3.2",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Support others to develop their capabilities in digital content integration and re-elaboration."
    },
    "LO3.2.21": {
      "id": "LO3.2.21",
      "competenceId": "3.2",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Promote and support ethical and transparent practices in digital content integration and re-elaboration."
    },
    "LO3.2.22": {
      "id": "LO3.2.22",
      "competenceId": "3.2",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Stay informed about digital technological developments in digital content integration and re-elaboration, including their technical and ethical implications."
    },
    "LO3.2.23": {
      "id": "LO3.2.23",
      "competenceId": "3.2",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Evaluate and apply advanced design and data visualisation techniques to complex or specialised digital content integration and re-elaboration."
    },
    "LO3.2.24": {
      "id": "LO3.2.24",
      "competenceId": "3.2",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assist others with complex digital content integration and re-elaboration tasks."
    },
    "LO3.2.25": {
      "id": "LO3.2.25",
      "competenceId": "3.2",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to complex digital content integration or re-elaboration initiatives."
    },
    "LO3.2.26": {
      "id": "LO3.2.26",
      "competenceId": "3.2",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to improvements in or new solutions for digital complex content integration or re-elaboration."
    },
    "LO3.3.01": {
      "id": "LO3.3.01",
      "competenceId": "3.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that the internet is not a fully free space: individuals' data can be monetised, and individuals may need permission to use content found."
    },
    "LO3.3.02": {
      "id": "LO3.3.02",
      "competenceId": "3.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise, in general terms, the concepts of copyright and licence in digital contexts."
    },
    "LO3.3.03": {
      "id": "LO3.3.03",
      "competenceId": "3.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise that an individual's original digital content is automatically copyrighted."
    },
    "LO3.3.04": {
      "id": "LO3.3.04",
      "competenceId": "3.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise that different kinds of copyright and licences apply to digital content, including AI-generated content, and that these determine how content can be used and shared."
    },
    "LO3.3.05": {
      "id": "LO3.3.05",
      "competenceId": "3.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise that AI-generated content should be labelled as such to help others understand its origin and possibilities for further use."
    },
    "LO3.3.06": {
      "id": "LO3.3.06",
      "competenceId": "3.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify digital content that can be used free of charge."
    },
    "LO3.3.07": {
      "id": "LO3.3.07",
      "competenceId": "3.3",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use and share digital content in compliance with basic legal and ethical guidelines."
    },
    "LO3.3.08": {
      "id": "LO3.3.08",
      "competenceId": "3.3",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Prioritise a cautious approach to digital content (check before using or sharing)."
    },
    "LO3.3.09": {
      "id": "LO3.3.09",
      "competenceId": "3.3",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the complex nature of copyright and licensing of digital content."
    },
    "LO3.3.10": {
      "id": "LO3.3.10",
      "competenceId": "3.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Define, with examples from digital contexts, the concept of intellectual property."
    },
    "LO3.3.11": {
      "id": "LO3.3.11",
      "competenceId": "3.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Distinguish, with examples from digital contexts, between copyright, trademark, design and patent."
    },
    "LO3.3.12": {
      "id": "LO3.3.12",
      "competenceId": "3.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify common types and purposes of licences in digital contexts, including Creative Commons."
    },
    "LO3.3.13": {
      "id": "LO3.3.13",
      "competenceId": "3.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify examples of piracy and plagiarism in digital contexts."
    },
    "LO3.3.14": {
      "id": "LO3.3.14",
      "competenceId": "3.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify examples of where copyright applies and does not apply in digital contexts."
    },
    "LO3.3.15": {
      "id": "LO3.3.15",
      "competenceId": "3.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe legal, ethical and commercial consequences of intellectual property violations in digital contexts, including piracy and plagiarism."
    },
    "LO3.3.16": {
      "id": "LO3.3.16",
      "competenceId": "3.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Identify examples of legal and ethical challenges relating to copyright in the training of AI models."
    },
    "LO3.3.17": {
      "id": "LO3.3.17",
      "competenceId": "3.3",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Apply legal and ethical guidelines appropriately when using and sharing digital content."
    },
    "LO3.3.18": {
      "id": "LO3.3.18",
      "competenceId": "3.3",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Prioritise a consideration of ethical and legal aspects, such as transparency and copyright, when using and sharing digital content."
    },
    "LO3.3.19": {
      "id": "LO3.3.19",
      "competenceId": "3.3",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe key features of current legislation in relation to digital copyright and licences."
    },
    "LO3.3.20": {
      "id": "LO3.3.20",
      "competenceId": "3.3",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe examples of where copyright applies and does not apply in digital contexts."
    },
    "LO3.3.21": {
      "id": "LO3.3.21",
      "competenceId": "3.3",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Identify differences in how ethical and copyright issues apply to training data for AI systems and AI-generated content (output)."
    },
    "LO3.3.22": {
      "id": "LO3.3.22",
      "competenceId": "3.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assess and correctly apply legal and ethical guidelines for using and sharing of digital content in complex contexts, including different software licensing models and the renewal requirements of licences."
    },
    "LO3.3.23": {
      "id": "LO3.3.23",
      "competenceId": "3.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assist others to use and share digital content in compliance with legal and ethical guidelines."
    },
    "LO3.3.24": {
      "id": "LO3.3.24",
      "competenceId": "3.3",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Stay informed about developments in copyright and licensing regulations in digital contexts."
    },
    "LO3.3.25": {
      "id": "LO3.3.25",
      "competenceId": "3.3",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Promote and support awareness and understanding of legal and ethical copyright and licensing practices in digital contexts."
    },
    "LO3.3.26": {
      "id": "LO3.3.26",
      "competenceId": "3.3",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Apply advanced knowledge of intellectual property rights, copyright and licensing concepts in digital contexts to inform decision-making."
    },
    "LO3.3.27": {
      "id": "LO3.3.27",
      "competenceId": "3.3",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to policies or guidelines on copyright and licensing in digital contexts."
    },
    "LO3.4.01": {
      "id": "LO3.4.01",
      "competenceId": "3.4",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI-Explicit",
      "text": "Acknowledge the essential role of humans in determining how computer programs and AI systems are used."
    },
    "LO3.4.02": {
      "id": "LO3.4.02",
      "competenceId": "3.4",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify common uses of computer programs and applications."
    },
    "LO3.4.03": {
      "id": "LO3.4.03",
      "competenceId": "3.4",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise computational thinking as a human activity which involves the identification of steps that can be performed by a computer to solve a problem or task."
    },
    "LO3.4.04": {
      "id": "LO3.4.04",
      "competenceId": "3.4",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise what AI is in general terms."
    },
    "LO3.4.05": {
      "id": "LO3.4.05",
      "competenceId": "3.4",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Identify, in a general way, what is and what is not an AI system."
    },
    "LO3.4.06": {
      "id": "LO3.4.06",
      "competenceId": "3.4",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Identify common examples of applications of AI systems."
    },
    "LO3.4.07": {
      "id": "LO3.4.07",
      "competenceId": "3.4",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Give basic instructions to a computer to perform simple tasks."
    },
    "LO3.4.08": {
      "id": "LO3.4.08",
      "competenceId": "3.4",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Represent simple sequences symbolically, and interpret simple symbolic sequences."
    },
    "LO3.4.09": {
      "id": "LO3.4.09",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the relevance of computational thinking, algorithmic representation and programming in everyday contexts."
    },
    "LO3.4.10": {
      "id": "LO3.4.10",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the importance of ethics and accessibility in programming contexts."
    },
    "LO3.4.11": {
      "id": "LO3.4.11",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Distinguish between a computational model of reality and reality itself."
    },
    "LO3.4.12": {
      "id": "LO3.4.12",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise, with examples from computational thinking or programming, the concept of algorithm."
    },
    "LO3.4.13": {
      "id": "LO3.4.13",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Define differences between a computable problem and a non-computable problem."
    },
    "LO3.4.14": {
      "id": "LO3.4.14",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Define general steps in computational thinking."
    },
    "LO3.4.15": {
      "id": "LO3.4.15",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise that there are a variety of programming languages, each with a range of potential uses."
    },
    "LO3.4.16": {
      "id": "LO3.4.16",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Define foundational programming concepts and general steps in programming."
    },
    "LO3.4.17": {
      "id": "LO3.4.17",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise the role of programming in robotics."
    },
    "LO3.4.18": {
      "id": "LO3.4.18",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise that machine learning is a branch of AI that enables algorithms to learn from data and make predictions."
    },
    "LO3.4.19": {
      "id": "LO3.4.19",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise that there are steps that should be followed to develop, validate and deploy a computer program or an AI system."
    },
    "LO3.4.20": {
      "id": "LO3.4.20",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Describe examples of machine learning applications."
    },
    "LO3.4.21": {
      "id": "LO3.4.21",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Describe examples of AI system applications from a range of sectors of society."
    },
    "LO3.4.22": {
      "id": "LO3.4.22",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Translate basic information into logical operations."
    },
    "LO3.4.23": {
      "id": "LO3.4.23",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Develop basic programs with control structures."
    },
    "LO3.4.24": {
      "id": "LO3.4.24",
      "competenceId": "3.4",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Create visual representations such as flow diagrams to illustrate basic algorithms."
    },
    "LO3.4.25": {
      "id": "LO3.4.25",
      "competenceId": "3.4",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Explicit",
      "text": "Acknowledge the importance of human oversight and human-centric approaches in the development and deployment of computer programs and AI systems."
    },
    "LO3.4.26": {
      "id": "LO3.4.26",
      "competenceId": "3.4",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Define the concepts and role of human-centric approaches and human oversight in the context of programming and AI systems."
    },
    "LO3.4.27": {
      "id": "LO3.4.27",
      "competenceId": "3.4",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Describe the main steps in developing, validating and deploying a computer program or an AI system."
    },
    "LO3.4.28": {
      "id": "LO3.4.28",
      "competenceId": "3.4",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Distinguish between main types of machine learning."
    },
    "LO3.4.29": {
      "id": "LO3.4.29",
      "competenceId": "3.4",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Identify the main features and purposes of commonly-used machine learning algorithms."
    },
    "LO3.4.30": {
      "id": "LO3.4.30",
      "competenceId": "3.4",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Describe the role of user experience (UX) and customer experience (CX) in programming."
    },
    "LO3.4.31": {
      "id": "LO3.4.31",
      "competenceId": "3.4",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe examples of the application of computational thinking and programming in robotics."
    },
    "LO3.4.32": {
      "id": "LO3.4.32",
      "competenceId": "3.4",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Identify routine tasks which could be (partially or fully) automated through programming tools or AI systems."
    },
    "LO3.4.33": {
      "id": "LO3.4.33",
      "competenceId": "3.4",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Explicit",
      "text": "Assess ethical and practical aspects of the development and deployment of computer programs and AI systems."
    },
    "LO3.4.34": {
      "id": "LO3.4.34",
      "competenceId": "3.4",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Explicit",
      "text": "Apply computational thinking, knowledge of programming and/or AI systems to (partially or fully) automate routine tasks."
    },
    "LO3.4.35": {
      "id": "LO3.4.35",
      "competenceId": "3.4",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Explicit",
      "text": "Apply programming tools or AI systems to complex computational thinking tasks."
    },
    "LO3.4.36": {
      "id": "LO3.4.36",
      "competenceId": "3.4",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Explicit",
      "text": "Promote and support ethical programming and/or AI systems development practices."
    },
    "LO3.4.37": {
      "id": "LO3.4.37",
      "competenceId": "3.4",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Explicit",
      "text": "Stay informed about current developments in programming techniques and related applications of AI systems, such as robotics."
    },
    "LO3.4.38": {
      "id": "LO3.4.38",
      "competenceId": "3.4",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Explicit",
      "text": "Lead or contribute to complex projects focused on applications of computational thinking, programming or AI systems, including developing, validating and deploying computer programs or AI systems."
    },
    "LO3.4.39": {
      "id": "LO3.4.39",
      "competenceId": "3.4",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Explicit",
      "text": "Assist others to develop basic programming capabilities and/or or capabilities in the application of AI systems to computational thinking tasks."
    },
    "LO4.1.01": {
      "id": "LO4.1.01",
      "competenceId": "4.1",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the importance of one's individual role in protecting digital devices and their contents."
    },
    "LO4.1.02": {
      "id": "LO4.1.02",
      "competenceId": "4.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise the concepts of cybersecurity, cyber threat and cyberattack."
    },
    "LO4.1.03": {
      "id": "LO4.1.03",
      "competenceId": "4.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise that individuals' actions and cybersecurity tools work together to help keep devices and their contents secure."
    },
    "LO4.1.04": {
      "id": "LO4.1.04",
      "competenceId": "4.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise that there is cybersecurity legislation that helps to ensure the security of products and services."
    },
    "LO4.1.05": {
      "id": "LO4.1.05",
      "competenceId": "4.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify basic device protection measures and practices, such as antivirus software, screen locking, strong passwords, and multi-factor authentication."
    },
    "LO4.1.06": {
      "id": "LO4.1.06",
      "competenceId": "4.1",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Apply basic device protection measures and practices, such as antivirus software, screen locking, strong passwords, and multi-factor authentication."
    },
    "LO4.1.07": {
      "id": "LO4.1.07",
      "competenceId": "4.1",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the importance of remaining vigilant to and up-to-date with cybersecurity practices."
    },
    "LO4.1.08": {
      "id": "LO4.1.08",
      "competenceId": "4.1",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe main features of malware."
    },
    "LO4.1.09": {
      "id": "LO4.1.09",
      "competenceId": "4.1",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise that AI systems can be used for both cyberattacks and cybersecurity."
    },
    "LO4.1.10": {
      "id": "LO4.1.10",
      "competenceId": "4.1",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Apply a variety of malware prevention techniques and practices to protect devices and their contents."
    },
    "LO4.1.11": {
      "id": "LO4.1.11",
      "competenceId": "4.1",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Prioritise regular checking and updating of cybersecurity measures that are in place on one's devices."
    },
    "LO4.1.12": {
      "id": "LO4.1.12",
      "competenceId": "4.1",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe key rights of individuals under current cybersecurity legislation."
    },
    "LO4.1.13": {
      "id": "LO4.1.13",
      "competenceId": "4.1",
      "level": "Advanced",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Identify examples of how recent and emerging technologies such as AI systems are used in cyberattacks and cybersecurity."
    },
    "LO4.1.14": {
      "id": "LO4.1.14",
      "competenceId": "4.1",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Update cybersecurity measures to protect devices and their contents in response to evolving digital threats."
    },
    "LO4.1.15": {
      "id": "LO4.1.15",
      "competenceId": "4.1",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Assist others in implementing basic device protection measures, such as antivirus software, screen locking, strong passwords and multi-factor authentication."
    },
    "LO4.1.16": {
      "id": "LO4.1.16",
      "competenceId": "4.1",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Stay informed about digital technological and legislative developments in relation to cybersecurity."
    },
    "LO4.1.17": {
      "id": "LO4.1.17",
      "competenceId": "4.1",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assess rights of individuals under relevant provisions of current cybersecurity legislation."
    },
    "LO4.1.18": {
      "id": "LO4.1.18",
      "competenceId": "4.1",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to citizen-focused cybersecurity initiatives."
    },
    "LO4.1.19": {
      "id": "LO4.1.19",
      "competenceId": "4.1",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Support others to build their capabilities in protecting their devices and their contents against digital threats."
    },
    "LO4.2.01": {
      "id": "LO4.2.01",
      "competenceId": "4.2",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the importance of a cautious approach to the sharing of personal data in digital environments."
    },
    "LO4.2.02": {
      "id": "LO4.2.02",
      "competenceId": "4.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that personal data is collected and generated through a large variety of digital sources and processes."
    },
    "LO4.2.03": {
      "id": "LO4.2.03",
      "competenceId": "4.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Identify risks of sharing personal data in digital environments, including specific risks in relation to AI systems."
    },
    "LO4.2.04": {
      "id": "LO4.2.04",
      "competenceId": "4.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that individuals have a right to privacy and that their personal data is protected under legislation."
    },
    "LO4.2.05": {
      "id": "LO4.2.05",
      "competenceId": "4.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise that manipulative methods can be used to deceive individuals into providing access to personal data, accounts or other sensitive information."
    },
    "LO4.2.06": {
      "id": "LO4.2.06",
      "competenceId": "4.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise signs of identity theft."
    },
    "LO4.2.07": {
      "id": "LO4.2.07",
      "competenceId": "4.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise that users of platforms and services can request to block or flag information that has been shared inappropriately online."
    },
    "LO4.2.08": {
      "id": "LO4.2.08",
      "competenceId": "4.2",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Implement basic security measures for online payments and transactions."
    },
    "LO4.2.09": {
      "id": "LO4.2.09",
      "competenceId": "4.2",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Respond appropriately to signs of identity theft."
    },
    "LO4.2.10": {
      "id": "LO4.2.10",
      "competenceId": "4.2",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Block or flag personal information that has been inappropriately shared online."
    },
    "LO4.2.11": {
      "id": "LO4.2.11",
      "competenceId": "4.2",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the importance of careful handling of personal data of oneself and others, especially vulnerable individuals and children."
    },
    "LO4.2.12": {
      "id": "LO4.2.12",
      "competenceId": "4.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise key concepts of data protection and privacy legislation including privacy, anonymisation, pseudonymisation and data removal rights."
    },
    "LO4.2.13": {
      "id": "LO4.2.13",
      "competenceId": "4.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify the purpose of privacy statements."
    },
    "LO4.2.14": {
      "id": "LO4.2.14",
      "competenceId": "4.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Define main privacy statement concepts such as data subject, retention period, data transfer, and automated decision-making system."
    },
    "LO4.2.15": {
      "id": "LO4.2.15",
      "competenceId": "4.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Describe techniques related to social engineering in digital environments, such as phishing or baiting."
    },
    "LO4.2.16": {
      "id": "LO4.2.16",
      "competenceId": "4.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Define personal data breach under current data protection and privacy legislation."
    },
    "LO4.2.17": {
      "id": "LO4.2.17",
      "competenceId": "4.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise that regulation of personal data ownership in AI systems is complex."
    },
    "LO4.2.18": {
      "id": "LO4.2.18",
      "competenceId": "4.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Describe privacy implications associated with the use of content shared online, such as to train AI systems."
    },
    "LO4.2.19": {
      "id": "LO4.2.19",
      "competenceId": "4.2",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Define main features and functions of privacy tools."
    },
    "LO4.2.20": {
      "id": "LO4.2.20",
      "competenceId": "4.2",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Manage personal data and privacy across a variety of digital environments, including use of privacy tools."
    },
    "LO4.2.21": {
      "id": "LO4.2.21",
      "competenceId": "4.2",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Continually explore data ownership and privacy issues in relation to digital technological developments."
    },
    "LO4.2.22": {
      "id": "LO4.2.22",
      "competenceId": "4.2",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Support others to understand their rights under current data protection and privacy legislation."
    },
    "LO4.2.23": {
      "id": "LO4.2.23",
      "competenceId": "4.2",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assist others to implement basic strategies to protect personal data and manage privacy in digital environments."
    },
    "LO4.2.24": {
      "id": "LO4.2.24",
      "competenceId": "4.2",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Stay informed about digital technological and legislative developments in relation to personal data, data ownership and privacy."
    },
    "LO4.2.25": {
      "id": "LO4.2.25",
      "competenceId": "4.2",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Advise on policy or regulatory aspects of data protection and privacy in digital contexts."
    },
    "LO4.2.26": {
      "id": "LO4.2.26",
      "competenceId": "4.2",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to the design of personal data protection strategies in digital contexts."
    },
    "LO4.3.01": {
      "id": "LO4.3.01",
      "competenceId": "4.3",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the benefits of balancing online and offline activities."
    },
    "LO4.3.02": {
      "id": "LO4.3.02",
      "competenceId": "4.3",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the importance of daily routines that minimise digital stress and promote social connection."
    },
    "LO4.3.03": {
      "id": "LO4.3.03",
      "competenceId": "4.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify main risks and benefits to physical, mental and social wellbeing in digital environments."
    },
    "LO4.3.04": {
      "id": "LO4.3.04",
      "competenceId": "4.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that there is a variety of information, groups and communities in digital environments that can support one’s physical, mental and/or social wellbeing."
    },
    "LO4.3.05": {
      "id": "LO4.3.05",
      "competenceId": "4.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise risks and benefits to one's own physical, mental and social wellbeing in digital environments."
    },
    "LO4.3.06": {
      "id": "LO4.3.06",
      "competenceId": "4.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify features of digital platforms or services, such as social media, that are designed to capture and maintain individuals' attention."
    },
    "LO4.3.07": {
      "id": "LO4.3.07",
      "competenceId": "4.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Identify limitations and risks of using virtual assistants and AI systems to support human wellbeing."
    },
    "LO4.3.08": {
      "id": "LO4.3.08",
      "competenceId": "4.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify strategies to support physical, mental and social wellbeing in digital environments."
    },
    "LO4.3.09": {
      "id": "LO4.3.09",
      "competenceId": "4.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise signs and potential effects of problematic usage of digital technologies."
    },
    "LO4.3.10": {
      "id": "LO4.3.10",
      "competenceId": "4.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that there are laws and regulations that help protect the wellbeing of individuals in digital environments."
    },
    "LO4.3.11": {
      "id": "LO4.3.11",
      "competenceId": "4.3",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Make a basic assessment of one's digital habits in relation to one’s physical, mental and social wellbeing."
    },
    "LO4.3.12": {
      "id": "LO4.3.12",
      "competenceId": "4.3",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Apply personalised strategies to support physical, mental and social wellbeing in digital environments."
    },
    "LO4.3.13": {
      "id": "LO4.3.13",
      "competenceId": "4.3",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the importance of one's own and others' right to disconnect."
    },
    "LO4.3.14": {
      "id": "LO4.3.14",
      "competenceId": "4.3",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the physical, mental and social benefits of analysing one's own digital usage patterns."
    },
    "LO4.3.15": {
      "id": "LO4.3.15",
      "competenceId": "4.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify reliable sources of information, and inclusive groups and communities in digital environments, that can support one’s physical, mental and/or social wellbeing."
    },
    "LO4.3.16": {
      "id": "LO4.3.16",
      "competenceId": "4.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe examples of harmful content and behaviour in digital environments and their potential impacts on oneself and others."
    },
    "LO4.3.17": {
      "id": "LO4.3.17",
      "competenceId": "4.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe ways in which some applications of digital technologies, such as social media, augment and perpetuate bias, stereotyping and exclusion."
    },
    "LO4.3.18": {
      "id": "LO4.3.18",
      "competenceId": "4.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe strategies to help protect against and respond effectively to harmful behaviour, content and deceptive design in digital environments."
    },
    "LO4.3.19": {
      "id": "LO4.3.19",
      "competenceId": "4.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify possible ways to flag or intervene if harmful behaviour or content is encountered in digital environments."
    },
    "LO4.3.20": {
      "id": "LO4.3.20",
      "competenceId": "4.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe impacts of harmful behaviour, content and deceptive design in digital environments on oneself and others."
    },
    "LO4.3.21": {
      "id": "LO4.3.21",
      "competenceId": "4.3",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Analyse and adapt one's own digital usage patterns to support physical, mental and social wellbeing."
    },
    "LO4.3.22": {
      "id": "LO4.3.22",
      "competenceId": "4.3",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Implement strategies to help protect oneself against and respond effectively to harmful behaviour, content and deceptive design in digital environments."
    },
    "LO4.3.23": {
      "id": "LO4.3.23",
      "competenceId": "4.3",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Adapt to changing digital technological developments and needs to support and maintain one's own and others' physical, mental and social wellbeing."
    },
    "LO4.3.24": {
      "id": "LO4.3.24",
      "competenceId": "4.3",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Continually scrutinise the role of digital technologies such as social media in augmenting and perpetuating bias, stereotyping and exclusion."
    },
    "LO4.3.25": {
      "id": "LO4.3.25",
      "competenceId": "4.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Assist others to review and adapt their usage of digital technologies to support and maintain their physical, mental and social wellbeing."
    },
    "LO4.3.26": {
      "id": "LO4.3.26",
      "competenceId": "4.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Flag or intervene effectively in instances of harmful behaviour or content in digital environments."
    },
    "LO4.3.27": {
      "id": "LO4.3.27",
      "competenceId": "4.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Help others to build capacity to counteract the role of digital technologies such as social media in augmenting and perpetuating bias, stereotyping and exclusion."
    },
    "LO4.3.28": {
      "id": "LO4.3.28",
      "competenceId": "4.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assist others to understand their rights in relation to wellbeing and/or inclusion in digital environments."
    },
    "LO4.3.29": {
      "id": "LO4.3.29",
      "competenceId": "4.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assist others to develop awareness of harmful behaviour, content and deceptive design in digital environments."
    },
    "LO4.3.30": {
      "id": "LO4.3.30",
      "competenceId": "4.3",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Promote actions that support wellbeing and inclusion in digital environments."
    },
    "LO4.3.31": {
      "id": "LO4.3.31",
      "competenceId": "4.3",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assess and evaluate evidence on wellbeing and/or inclusion in digital environments to guide decision-making."
    },
    "LO4.3.32": {
      "id": "LO4.3.32",
      "competenceId": "4.3",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to initiatives that support wellbeing and/or inclusion in digital environments."
    },
    "LO4.3.33": {
      "id": "LO4.3.33",
      "competenceId": "4.3",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Contribute to legal and regulatory decision-making in relation to individuals' wellbeing and/or inclusion in digital environments."
    },
    "LO4.4.01": {
      "id": "LO4.4.01",
      "competenceId": "4.4",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the role that individuals can play to help reduce the environmental impact of digital technologies."
    },
    "LO4.4.02": {
      "id": "LO4.4.02",
      "competenceId": "4.4",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise that some digital technologies and infrastructures such as AI systems and data centres have large impacts on the environment."
    },
    "LO4.4.03": {
      "id": "LO4.4.03",
      "competenceId": "4.4",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that the full environmental impacts of digital technologies are not immediately apparent to an individual user."
    },
    "LO4.4.04": {
      "id": "LO4.4.04",
      "competenceId": "4.4",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that digital technologies can support energy efficiency and sustainability."
    },
    "LO4.4.05": {
      "id": "LO4.4.05",
      "competenceId": "4.4",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify simple strategies to reduce energy and data consumption of digital technologies, such as minimising usage of energy-intensive applications and non-usage of digital technologies when not needed."
    },
    "LO4.4.06": {
      "id": "LO4.4.06",
      "competenceId": "4.4",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Apply simple strategies to reduce energy and data consumption of digital technologies, such as minimising usage of energy-intensive applications and non-usage of digital technologies when not needed."
    },
    "LO4.4.07": {
      "id": "LO4.4.07",
      "competenceId": "4.4",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Continually assess the environmental impacts of one's usage of digital technologies."
    },
    "LO4.4.08": {
      "id": "LO4.4.08",
      "competenceId": "4.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify environmental impacts of digital technologies that occur during manufacturing, usage and disposal."
    },
    "LO4.4.09": {
      "id": "LO4.4.09",
      "competenceId": "4.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe environmental impacts of data centres and e-commerce."
    },
    "LO4.4.10": {
      "id": "LO4.4.10",
      "competenceId": "4.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Describe examples of how digital tools can support sustainable living."
    },
    "LO4.4.11": {
      "id": "LO4.4.11",
      "competenceId": "4.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Define the concepts of sharing economy and circular economy, including risks, limitations and potential environmental benefits."
    },
    "LO4.4.12": {
      "id": "LO4.4.12",
      "competenceId": "4.4",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Apply a variety of strategies to reduce the environmental impact of one's use of digital technologies and digital devices, such as informed digital device purchasing decisions, device recycling and repair, environmentally conscious e-commerce practices, and environmentally conscious usage patterns."
    },
    "LO4.4.13": {
      "id": "LO4.4.13",
      "competenceId": "4.4",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Stay informed about the environmental impacts of digital technologies and ways in which digital technologies can support sustainability."
    },
    "LO4.4.14": {
      "id": "LO4.4.14",
      "competenceId": "4.4",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Evaluate the environmental impacts of digital technologies and infrastructures to support decision-making or advocacy."
    },
    "LO4.4.15": {
      "id": "LO4.4.15",
      "competenceId": "4.4",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Help others to assess their use of digital technologies to identify ways in which to reduce environmental impact."
    },
    "LO4.4.16": {
      "id": "LO4.4.16",
      "competenceId": "4.4",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Stay informed about the environmental and sustainability implications of digital technologies across a range of sectors."
    },
    "LO4.4.17": {
      "id": "LO4.4.17",
      "competenceId": "4.4",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Promote and support actions for environmentally sustainable usage of digital technologies."
    },
    "LO4.4.18": {
      "id": "LO4.4.18",
      "competenceId": "4.4",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to digital sustainability initiatives."
    },
    "LO4.4.19": {
      "id": "LO4.4.19",
      "competenceId": "4.4",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Contribute to improvements in or solutions for digital sustainability."
    },
    "LO5.1.01": {
      "id": "LO5.1.01",
      "competenceId": "5.1",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the commonplace nature of technical problems in digital environments."
    },
    "LO5.1.02": {
      "id": "LO5.1.02",
      "competenceId": "5.1",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the benefits of seeking assistance to help resolve technical problems."
    },
    "LO5.1.03": {
      "id": "LO5.1.03",
      "competenceId": "5.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Distinguish between operating systems and software."
    },
    "LO5.1.04": {
      "id": "LO5.1.04",
      "competenceId": "5.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Identify main features of hardware, software, connectivity, and common peripheral devices."
    },
    "LO5.1.05": {
      "id": "LO5.1.05",
      "competenceId": "5.1",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise signs of common technical problems such as lack of connectivity, forgot password, forgot file location, unsaved document, or error in email or web address."
    },
    "LO5.1.06": {
      "id": "LO5.1.06",
      "competenceId": "5.1",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Follow instructions to solve common technical problems such as lack of connectivity, forgot password, forgot file location, unsaved document, or error in email or web address."
    },
    "LO5.1.07": {
      "id": "LO5.1.07",
      "competenceId": "5.1",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Install and update software and applications, as needed."
    },
    "LO5.1.08": {
      "id": "LO5.1.08",
      "competenceId": "5.1",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the benefits of building capacity and autonomy in addressing technical issues."
    },
    "LO5.1.09": {
      "id": "LO5.1.09",
      "competenceId": "5.1",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Troubleshoot technical problems in digital environments using a variety of search and problem-solving strategies (whether human-assisted or digital technology-assisted)."
    },
    "LO5.1.10": {
      "id": "LO5.1.10",
      "competenceId": "5.1",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Update and adjust settings on main and peripheral digital devices to maintain good performance."
    },
    "LO5.1.11": {
      "id": "LO5.1.11",
      "competenceId": "5.1",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Prioritise the development of one's capacity to diagnose and solve technical issues in digital environments."
    },
    "LO5.1.12": {
      "id": "LO5.1.12",
      "competenceId": "5.1",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Assist others to diagnose and solve technical problems in digital environments."
    },
    "LO5.1.13": {
      "id": "LO5.1.13",
      "competenceId": "5.1",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use various solution-finding strategies to troubleshoot complex technical problems in digital environments."
    },
    "LO5.1.14": {
      "id": "LO5.1.14",
      "competenceId": "5.1",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Help others to develop confidence and autonomy to solve technical problems in digital environments."
    },
    "LO5.1.15": {
      "id": "LO5.1.15",
      "competenceId": "5.1",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Design or deliver training to support the use of digital devices or systems."
    },
    "LO5.2.01": {
      "id": "LO5.2.01",
      "competenceId": "5.2",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the importance of individual choice in digital environment configurations."
    },
    "LO5.2.02": {
      "id": "LO5.2.02",
      "competenceId": "5.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Recognise common ways in which features of digital environments can be adjusted to meet users' needs and preferences."
    },
    "LO5.2.03": {
      "id": "LO5.2.03",
      "competenceId": "5.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise the concept and purpose of a digital assistance tool."
    },
    "LO5.2.04": {
      "id": "LO5.2.04",
      "competenceId": "5.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Recognise the presence of AI systems in digital assistance tools."
    },
    "LO5.2.05": {
      "id": "LO5.2.05",
      "competenceId": "5.2",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify common assistive technologies and their purposes."
    },
    "LO5.2.06": {
      "id": "LO5.2.06",
      "competenceId": "5.2",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use assistive technologies, if and as required."
    },
    "LO5.2.07": {
      "id": "LO5.2.07",
      "competenceId": "5.2",
      "level": "Basic",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use digital assistance tools to support simple tasks, with awareness of their benefits and limitations."
    },
    "LO5.2.08": {
      "id": "LO5.2.08",
      "competenceId": "5.2",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the benefits of exploring adaptations to digital environment configurations and features of digital assistance tools."
    },
    "LO5.2.09": {
      "id": "LO5.2.09",
      "competenceId": "5.2",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Adjust features of one's digital environment to suit one's own and others' needs and preferences."
    },
    "LO5.2.10": {
      "id": "LO5.2.10",
      "competenceId": "5.2",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Make informed use of digital assistance tools to support one's own and others' needs, with awareness of their benefits and limitations."
    },
    "LO5.2.11": {
      "id": "LO5.2.11",
      "competenceId": "5.2",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Prioritise an ongoing assessment of how digital environmental configurations, digital assistance tools and/or assistive technologies can meet the needs of oneself and others."
    },
    "LO5.2.12": {
      "id": "LO5.2.12",
      "competenceId": "5.2",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Adjust features of digital environments, and use digital assistance tools and assistive technologies, to suit one's own and others' needs and preferences."
    },
    "LO5.2.13": {
      "id": "LO5.2.13",
      "competenceId": "5.2",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assess the accessibility, inclusivity, fairness and/or rights-sensitivity of digital technologies in a given context."
    },
    "LO5.2.14": {
      "id": "LO5.2.14",
      "competenceId": "5.2",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Support others to make informed use of digital assistance tools, and adjustments to digital environment configurations, to meet their own and others' needs."
    },
    "LO5.2.15": {
      "id": "LO5.2.15",
      "competenceId": "5.2",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Promote and support the use of inclusive and accessible digital technologies."
    },
    "LO5.2.16": {
      "id": "LO5.2.16",
      "competenceId": "5.2",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assess complex needs of individuals to identify and/or design tailored digital solutions."
    },
    "LO5.2.17": {
      "id": "LO5.2.17",
      "competenceId": "5.2",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Contribute to improvements in digital assistance tools, accessible digital environment configurations, and/or assistive technologies."
    },
    "LO5.3.01": {
      "id": "LO5.3.01",
      "competenceId": "5.3",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge that digital technologies can support, but not replace, human creativity."
    },
    "LO5.3.02": {
      "id": "LO5.3.02",
      "competenceId": "5.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify examples of how digital technologies are used to solve real-world problems and to make improvements to or create new solutions for products and services."
    },
    "LO5.3.03": {
      "id": "LO5.3.03",
      "competenceId": "5.3",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify examples of where digital technologies can support or augment human creativity."
    },
    "LO5.3.04": {
      "id": "LO5.3.04",
      "competenceId": "5.3",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the importance of placing human rights, values, needs and experiences at the centre of digital technologies design and use."
    },
    "LO5.3.05": {
      "id": "LO5.3.05",
      "competenceId": "5.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Define the concept of human-centric and its role in digital technologies development and usage."
    },
    "LO5.3.06": {
      "id": "LO5.3.06",
      "competenceId": "5.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify examples of the interplay between humans and digital technologies in creativity and problem-solving."
    },
    "LO5.3.07": {
      "id": "LO5.3.07",
      "competenceId": "5.3",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Explicit",
      "text": "Describe strengths, weaknesses and ethical considerations of digital technologies including AI systems in relation to human creativity and problem-solving."
    },
    "LO5.3.08": {
      "id": "LO5.3.08",
      "competenceId": "5.3",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Assess strengths and weaknesses of available digital technologies in relation to a particular problem-solving task."
    },
    "LO5.3.09": {
      "id": "LO5.3.09",
      "competenceId": "5.3",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use a variety of digital technologies responsibly and ethically to support problem-solving as an individual or in a group."
    },
    "LO5.3.10": {
      "id": "LO5.3.10",
      "competenceId": "5.3",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Prioritise human-centric approaches in one's own use of digital technologies for problem-solving."
    },
    "LO5.3.11": {
      "id": "LO5.3.11",
      "competenceId": "5.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Use a variety of digital technologies efficiently, responsibly and ethically to help solve complex problems."
    },
    "LO5.3.12": {
      "id": "LO5.3.12",
      "competenceId": "5.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Contribute to initiatives focused on the application of digital technologies to help solve complex problem-solving tasks."
    },
    "LO5.3.13": {
      "id": "LO5.3.13",
      "competenceId": "5.3",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Support others to develop their confidence and capabilities in using digital technologies to help solve real-world problems."
    },
    "LO5.3.14": {
      "id": "LO5.3.14",
      "competenceId": "5.3",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to initiatives focused on the application of digital technologies for highly complex or specialised problem-solving."
    },
    "LO5.3.15": {
      "id": "LO5.3.15",
      "competenceId": "5.3",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Lead or contribute to initiatives that use digital technologies to help make improvements to or find new solutions for real-world problems."
    },
    "LO5.3.16": {
      "id": "LO5.3.16",
      "competenceId": "5.3",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Support others to develop their capabilities to use digital technologies for complex or specialised problem-solving tasks."
    },
    "LO5.4.01": {
      "id": "LO5.4.01",
      "competenceId": "5.4",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the value of learning about digital technologies in relation to one's own interests and needs."
    },
    "LO5.4.02": {
      "id": "LO5.4.02",
      "competenceId": "5.4",
      "level": "Basic",
      "ksa": "Attitude",
      "aiLabel": "AI not Implicit or Explicit",
      "text": "Acknowledge the benefits and commonplace nature of seeking support in addressing digital competence needs."
    },
    "LO5.4.03": {
      "id": "LO5.4.03",
      "competenceId": "5.4",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that digital competence is much broader than technical skills."
    },
    "LO5.4.04": {
      "id": "LO5.4.04",
      "competenceId": "5.4",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Recognise that digital competence requires regular updating for daily life, working and learning."
    },
    "LO5.4.05": {
      "id": "LO5.4.05",
      "competenceId": "5.4",
      "level": "Basic",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify opportunities to improve one's digital competences."
    },
    "LO5.4.06": {
      "id": "LO5.4.06",
      "competenceId": "5.4",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Acknowledge the benefits of staying informed about developments in digital technologies."
    },
    "LO5.4.07": {
      "id": "LO5.4.07",
      "competenceId": "5.4",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Prioritise the identification of opportunities to learn about digital technologies."
    },
    "LO5.4.08": {
      "id": "LO5.4.08",
      "competenceId": "5.4",
      "level": "Intermediate",
      "ksa": "Knowledge",
      "aiLabel": "AI-Implicit",
      "text": "Identify relevant learning to meet one's digital competence needs."
    },
    "LO5.4.09": {
      "id": "LO5.4.09",
      "competenceId": "5.4",
      "level": "Intermediate",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Accurately assess one's own digital competences and digital competence needs."
    },
    "LO5.4.10": {
      "id": "LO5.4.10",
      "competenceId": "5.4",
      "level": "Intermediate",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Participate actively in learning to meet one's digital competence needs."
    },
    "LO5.4.11": {
      "id": "LO5.4.11",
      "competenceId": "5.4",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Continually assess digital technological developments and their implications for one’s own and others’ digital competence needs."
    },
    "LO5.4.12": {
      "id": "LO5.4.12",
      "competenceId": "5.4",
      "level": "Advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Engage in ongoing self-development to meet digital competence needs."
    },
    "LO5.4.13": {
      "id": "LO5.4.13",
      "competenceId": "5.4",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Support others to develop confidence, autonomy and problem-solving capabilities in digital environments."
    },
    "LO5.4.14": {
      "id": "LO5.4.14",
      "competenceId": "5.4",
      "level": "Advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Compile available digital competence learning opportunities for a particular purpose."
    },
    "LO5.4.15": {
      "id": "LO5.4.15",
      "competenceId": "5.4",
      "level": "Highly advanced",
      "ksa": "Attitude",
      "aiLabel": "AI-Implicit",
      "text": "Engage in ongoing self-development to meet complex or specialised digital competence needs."
    },
    "LO5.4.16": {
      "id": "LO5.4.16",
      "competenceId": "5.4",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Mentor others in identifying and addressing their digital competence needs."
    },
    "LO5.4.17": {
      "id": "LO5.4.17",
      "competenceId": "5.4",
      "level": "Highly advanced",
      "ksa": "Skill",
      "aiLabel": "AI-Implicit",
      "text": "Design learning material to help others to meet complex or specialised digital competence needs."
    }
  },
  "glossary": [
    {
      "term": "AI system",
      "explanation": "A machine-based system designed to operate with varying levels of autonomy, that may exhibit adaptiveness after deployment and that, for explicit or implicit objectives, infers from the input it receives how to generate output, such as predictions, content, recommendations or decisions that can influence physical or virtual environments."
    },
    {
      "term": "Generative AI",
      "explanation": "A subset of AI that uses specialised machine learning models designed to produce a wide and general variety of outputs, capable of a range of tasks and applications, such as generating text, image or audio."
    },
    {
      "term": "High-risk AI system",
      "explanation": "One which is likely to negatively affect health, safety or fundamental rights. High risk, in the AI Act, is placed between unacceptable risk, and hence forbidden, and limited risk, which has some requirements of transparency."
    },
    {
      "term": "Trustworthy AI",
      "explanation": "Trustworthy AI has three components: (1) it should be lawful, ensuring compliance with all applicable laws and regulations (2) it should be ethical, demonstrating respect for, and ensure adherence to, ethical principles and values and (3) it should be robust, both from a technical and social perspective, since, even with good intentions, AI systems can cause unintentional harm. Trustworthy AI concerns not only the trustworthiness of the AI system but also comprises the trustworthiness of all processes and actors that are part of the AI system’s life cycle."
    },
    {
      "term": "Human-AI collaboration",
      "explanation": "Process of one or more humans working with an AI system or systems to achieve a human-defined goal, based on the rationale that humans and AI systems have complementary strengths."
    },
    {
      "term": "Human-centric",
      "explanation": "An approach to developing and using digital technologies which strives to ensure that human values are central, by ensuring respect for fundamental rights, including those set out in the Treaties of the European Union and Charter of Fundamental Rights of the European Union, all of which are united by reference to a common foundation rooted in respect for human dignity, in which the human being enjoy a unique and inalienable moral status. Human-centric also entails consideration of the natural environment and of other living beings that are part of the human ecosystem, as well as a sustainable approach enabling the flourishing of future generations to come."
    },
    {
      "term": "Deceptive patterns",
      "explanation": "Unfair practices deployed through the structure, design or functionalities of digital interfaces or system architecture that can influence individuals to make decisions they would not have taken otherwise. Also (and formerly) referred to as dark patterns."
    },
    {
      "term": "Deep-fake",
      "explanation": "Generated or manipulated image, audio or video content that resembles existing persons, objects, places, entities or events and would falsely appear to a person to be authentic or truthful."
    },
    {
      "term": "Pre-bunking",
      "explanation": "A set of strategies that individuals can employ to build pre-emptive resilience to misinformation, by addressing misinformation sources at a higher level than their specific misinformation claims."
    },
    {
      "term": "De-bunking",
      "explanation": "The process of exposing inaccuracies, false information or myths in various theories, beliefs, or claims. It involves analysing evidence critically, disproving misconceptions, and revealing the truth or factual information about a certain topic or subject."
    },
    {
      "term": "Clickbait",
      "explanation": "A text or a thumbnail link that is designed to attract attention and to entice users to click on that link and view, read, stream or listen to the linked piece of online content. The content is typically deceptive, sensationalised, or otherwise misleading. Also referred to as linkbait."
    },
    {
      "term": "Filter bubble",
      "explanation": "An echo chamber (a bounded, enclosed media space that has the potential to both magnify the messages delivered within it and insulate them from rebuttal) primarily produced by ranking algorithms on digital platforms such as search engines and social media which personalises information without any active choice on the part of an individual."
    },
    {
      "term": "Nudging",
      "explanation": "A term from the behavioural sciences which refers to any attempt at influencing people’s judgment, choice or behaviour by making use of knowledge about cognitive boundaries, biases, routines, and habits in individual and social decision-making."
    },
    {
      "term": "Misinformation",
      "explanation": "False information regardless of intent to deceive or mislead people."
    },
    {
      "term": "Disinformation",
      "explanation": "False or misleading information intentionally created and disseminated to deceive people, including for economic gain or to cause political or public harm."
    },
    {
      "term": "Computational thinking",
      "explanation": "Computational thinking in DigComp 3.0 is consistent with the definition of the International Computer and Information Literacy Study (ICILS): an individual’s ability to recognise aspects of real-world problems which are appropriate for computational formulation and to evaluate and develop algorithmic solutions to those problems so that the solutions could be operationalised with a computer. In DigComp 3.0, computational thinking is considered a transversal competence, i.e. it relates to and facilitates many of the other DigComp competences such as problem solving, information and data, and content creation."
    },
    {
      "term": "Accessibility",
      "explanation": "Extent to which products, systems, services, environments and facilities can be used by people from a population with the widest range of user needs, characteristics and capabilities to achieve identified goals in identified contexts of use (which includes direct use or use supported by assistive technologies)."
    },
    {
      "term": "Assistive technologies",
      "explanation": "An umbrella term for assistive products and their related systems and services. In DigComp, assistive technologies refer to those used in digital environments. Examples include but are not limited to screen readers, adaptive keyboards, alternative input devices, reading assistants, augmented and alternative communication tools, and electronic magnifiers."
    },
    {
      "term": "Copyright",
      "explanation": "A type of intellectual property that protects original works of authorship as soon as an author fixes the work in a tangible form of expression."
    },
    {
      "term": "Creative Commons (licences)",
      "explanation": "A standardised way to grant permission to use creative work under copyright law. Depending on what the creative work is and how it is to be shared, the creator, whether an individual or an organisation, can choose from among six kinds of Creative Commons licences."
    },
    {
      "term": "Personal data",
      "explanation": "The data relating to a physical person who with this data can be identified directly or indirectly."
    },
    {
      "term": "Privacy",
      "explanation": "In the context of legislation such as the General Data Protection Regulation (GDPR, 2018), data privacy refers to the empowerment of users to make their own decisions about who can process their data, and for what purpose."
    },
    {
      "term": "Privacy tool",
      "explanation": "A digital technology that protects the privacy of the user, typically working together with internet usage to control or limit the amount of user information that is shared to third parties. There are two main types of privacy tools. The first type is protecting a user's Internet privacy from the World Wide Web. There are software products that will mask or hide a user's IP address from the outside world to protect the user from identity theft. The second type of protection is hiding or deleting a user's internet traces that are on their device as a result of using the internet."
    },
    {
      "term": "Phishing",
      "explanation": "See Social engineering"
    },
    {
      "term": "Baiting",
      "explanation": "See Social engineering"
    },
    {
      "term": "Social engineering",
      "explanation": "The act of manipulating or deceiving individuals, especially using psychological persuasion, to gain access to systems containing data, documents, and information that the social engineer should not have access to obtain. Two common approaches are (i) phishing, which uses deceptive emails, websites, or messages to trick users into revealing sensitive information or installing malware; and (ii) baiting, which uses attractive advertisements or offers to entice the user into clicking on a link which contains malware or which seeks sensitive or personal data from the user. Social engineering techniques in digital environments are considered an increasingly pervasive and sophisticated threat to cybersecurity, particularly due to the application of AI technologies (e.g. voice cloning, personalising content, automated profiling). Consequences to individuals include identity theft and reputational damage."
    },
    {
      "term": "Identity theft",
      "explanation": "The act of stealing another person's personal identifying information, such as their name, bank or credit card details, electronic signatures or passwords without their permission to commit fraud or other crimes. The person whose identity has been stolen may suffer adverse consequences, especially if they are falsely held responsible for the perpetrator's actions."
    },
    {
      "term": "Digital footprint",
      "explanation": "The history of a person's usage of digital devices, which includes, among others, web pages downloaded, websites logged into, text, chat and social media messages sent, links clicked and social media pages liked. This information is widely used to target ads to consumers. Also referred to as a digital fingerprint."
    },
    {
      "term": "Digital identity",
      "explanation": "In DigComp 3.0, digital identity refers to the collection of digital information about an individual, covering aspects such as personal details, online account information, username and password credentrials, behavioural and biometric data. Digital identity has several functions, such as access to services, privacy protection, and identity theft protection. Digital identity is verified through a variety of means, such as username and password, biometric verification, digital certificates, and government-issued IDs. Examples of digital identities include social media profile, email address, online banking account data, health records and educational portal credentials. Digital identity is multifaceted and evolving and can overlap with physical identity in its referents to physical realities such as home address or fingerprint data in biometric identification."
    },
    {
      "term": "Right to disconnect",
      "explanation": "Refers to a worker’s right to be able to disengage from work and refrain from engaging in work-related digital communication, such as emails or other messages, during non-work hours. This concept has developed as a result of advances in communication technologies and their impact on people’s daily lives. While there is currently no comprehensive EU-wide framework defining this right, the European Parliament passed a resolution in 2021 calling for a Directive to support this right."
    },
    {
      "term": "Wellbeing (in digital environments)",
      "explanation": "A state of physical, mental and social wellness in relation to an individual's usage of and presence in digital environments. The physical aspect refers to a range of characteristics, such as sleep and rest, balance of physical and sedentary activity, posture and musculoskeletal health and eyesight. The mental aspect also refers to a range of characteristics such as presence or absence of depression, anxiety, low self-esteem or problematic usage of digital technologies affecting mental wellbeing. The social wellbeing aspect refers to a sense of involvement with individuals and communities (e.g. access to and use of social capital; social trust; social connectedness)."
    },
    {
      "term": "Circular economy model",
      "explanation": "A system where products and materials are shared, leased, reused, repaired, refurbished and recycled instead of being thrown away."
    }
  ],
  "stats": {
    "pillars": 5,
    "competences": 21,
    "competenceStatements": 362,
    "aiExplicitCS": 49,
    "aiImplicitCS": 246,
    "learningOutcomes": 522,
    "aiExplicitLO": 69,
    "aiImplicitLO": 329,
    "aiOtherLO": 124,
    "knowledgeLO": 216,
    "skillLO": 199,
    "attitudeLO": 107
  },
  "errata": [
    {
      "id": "ERR-02",
      "date": "2026-01-27",
      "scope": "Competence Statements (AI-Explicit)",
      "summaryNl": "Het officiële aantal AI-Expliciete competentiestatements is 49 (van 362 totaal), in lijn met het JRC-databestand."
    },
    {
      "id": "ERR-05",
      "date": "2026-01-27",
      "scope": "LO2.5.09–LO2.5.20",
      "summaryNl": "Dubbele leeruitkomst LO2.5.09 (identiek aan LO2.5.07) verwijderd; LO2.5.08 behouden; oorspronkelijke LO2.5.10–LO2.5.21 hernummerd naar LO2.5.09–LO2.5.20 (totaal 522 leeruitkomsten, geen LO2.5.21)."
    },
    {
      "id": "ERR-06",
      "date": "2026-01-27",
      "scope": "LO2.5.14",
      "summaryNl": "Formulering gecorrigeerd (oorspronkelijk LO2.5.15): \"respectful communication and behaviour\" in plaats van \"respective\"."
    },
    {
      "id": "ERR-07",
      "date": "2026-01-27",
      "scope": "LO2.6.27",
      "summaryNl": "Formulering aangevuld met \"in relation to digital identity management and protection\"."
    },
    {
      "id": "ERR-08",
      "date": "2026-01-27",
      "scope": "LO4.3.18",
      "summaryNl": "Formulering uitgebreid met bescherming tegen \"deceptive design in digital environments\"."
    },
    {
      "id": "ERR-09",
      "date": "2026-01-27",
      "scope": "LO4.3.22",
      "summaryNl": "Formulering uitgebreid met toepassing van strategieën tegen \"deceptive design in digital environments\"."
    },
    {
      "id": "ERR-10",
      "date": "2026-01-27",
      "scope": "LO5.2.12",
      "summaryNl": "Formulering verduidelijkt met \"digital assistance tools and assistive technologies\" ter onderscheiding van LO5.2.09."
    },
    {
      "id": "ERR-11",
      "date": "2026-01-27",
      "scope": "LO5.4.13",
      "summaryNl": "Formulering aangevuld met \"confidence, autonomy and problem-solving capabilities in digital environments\"."
    }
  ]
};

  var CATALOG = [
  {
    "id": "n1-w1",
    "level": 1,
    "pillar": 0,
    "pillarAnchor": 1,
    "week": 1,
    "path": "niveau-1/week-1/index.html",
    "title": "Startdesk: Zoek & Sorteer",
    "subtitle": "Slim zoeken, nepadvertenties herkennen en bestanden ordenen",
    "competences": [
      "1.1",
      "1.2",
      "1.3"
    ],
    "loIds": [
      "LO1.1.04",
      "LO1.1.05",
      "LO1.2.07",
      "LO1.3.05",
      "LO1.3.07"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je oefent op een startwerkplek met gerichte zoekwoorden, het herkennen van nepadvertenties en het ordenen van stagebestanden in duidelijke mappen.",
    "subEngines": [
      "m03",
      "m01"
    ]
  },
  {
    "id": "n1-w2",
    "level": 1,
    "pillar": 0,
    "pillarAnchor": 2,
    "week": 2,
    "path": "niveau-1/week-2/index.html",
    "title": "Stage-Telefoon & Mailcoach",
    "subtitle": "Netjes mailen, appen, veilig delen en je online profiel instellen",
    "competences": [
      "2.1",
      "2.2",
      "2.5",
      "2.6"
    ],
    "loIds": [
      "LO2.1.10",
      "LO2.2.07",
      "LO2.5.05",
      "LO2.6.10"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je reageert op stageberichten via het juiste kanaal, kiest een beleefde toon en stelt je werkprofiel veilig en overzichtelijk in.",
    "subEngines": [
      "m05",
      "m08"
    ]
  },
  {
    "id": "n1-w3",
    "level": 1,
    "pillar": 0,
    "pillarAnchor": 3,
    "week": 3,
    "path": "niveau-1/week-3/index.html",
    "title": "Werkvloer-Poster Studio & AI-Check",
    "subtitle": "Een leesbare flyer maken, rechten checken en AI herkennen",
    "competences": [
      "3.1",
      "3.2",
      "3.3",
      "3.4"
    ],
    "loIds": [
      "LO3.1.06",
      "LO3.1.07",
      "LO3.2.04",
      "LO3.3.05",
      "LO3.3.07",
      "LO3.4.05",
      "LO3.4.07"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je maakt een duidelijke werkvloerposter met goed contrast, kiest rechtenvrije beelden en herkent eenvoudig wat door AI is gemaakt.",
    "subEngines": [
      "m09",
      "m12"
    ]
  },
  {
    "id": "n1-w4",
    "level": 1,
    "pillar": 0,
    "pillarAnchor": 4,
    "week": 4,
    "path": "niveau-1/week-4/index.html",
    "title": "Veilige Smartphone Simulator",
    "subtitle": "Veilig inloggen, nepberichten stoppen, schermbalans en energie sparen",
    "competences": [
      "4.1",
      "4.2",
      "4.3",
      "4.4"
    ],
    "loIds": [
      "LO4.1.06",
      "LO4.2.03",
      "LO4.2.08",
      "LO4.3.11",
      "LO4.3.12",
      "LO4.4.06"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je beveiligt een werktelefoon met schermvergrendeling, herkent verdachte sms’jes, dempt storende meldingen en bespaart batterij.",
    "subEngines": [
      "m13",
      "m14"
    ]
  },
  {
    "id": "n1-w5",
    "level": 1,
    "pillar": 0,
    "pillarAnchor": 5,
    "week": 5,
    "path": "niveau-1/week-5/index.html",
    "title": "Eerste Werkdag Rescue",
    "subtitle": "Kleine storingen oplossen en alle basisvaardigheden inzetten op stage",
    "competences": [
      "5.1",
      "5.2",
      "5.4",
      "1.1",
      "2.1",
      "4.1"
    ],
    "loIds": [
      "LO5.1.06",
      "LO5.1.07",
      "LO5.2.04",
      "LO5.2.06",
      "LO5.4.05",
      "LO1.1.05",
      "LO2.1.10",
      "LO4.1.06"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Tijdens je eerste stagedag los je zelf een kleine werkplekstoring op en combineer je zoeken, mailen en veilig werken in één opdracht.",
    "subEngines": [
      "m16",
      "m01",
      "m05",
      "m13"
    ]
  },
  {
    "id": "n2-p1-w1",
    "level": 2,
    "pillar": 1,
    "pillarAnchor": 1,
    "week": 1,
    "path": "niveau-2/pijler-1/week-1/index.html",
    "title": "Zoekbalk-Trainer",
    "subtitle": "Slim zoeken, filteren en de juiste zoekbron kiezen op de werkvloer",
    "competences": [
      "1.1"
    ],
    "loIds": [
      "LO1.1.04",
      "LO1.1.10",
      "LO1.1.11",
      "LO1.1.12"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m01",
    "durationMinutes": 90,
    "summary": "Je gebruikt gerichte zoektermen en filters in een bedrijfskennisbank om handleidingen en leveranciersinformatie snel terug te vinden."
  },
  {
    "id": "n2-p1-w2",
    "level": 2,
    "pillar": 1,
    "pillarAnchor": 1,
    "week": 2,
    "path": "niveau-2/pijler-1/week-2/index.html",
    "title": "Broncheck Balie",
    "subtitle": "Afzenders, clickbait en AI-fouten controleren via betrouwbare bronnen",
    "competences": [
      "1.2"
    ],
    "loIds": [
      "LO1.2.16",
      "LO1.2.17",
      "LO1.2.19",
      "LO1.2.20"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m02",
    "durationMinutes": 90,
    "summary": "Aan de servicebalie controleer je binnenkomende berichten en AI-antwoorden op afzender, bewijs en betrouwbaarheid voordat je handelt."
  },
  {
    "id": "n2-p1-w3",
    "level": 2,
    "pillar": 1,
    "pillarAnchor": 1,
    "week": 3,
    "path": "niveau-2/pijler-1/week-3/index.html",
    "title": "Cloud-Mappen Opruimer",
    "subtitle": "Bestanden hernoemen, mappenstructuur bouwen en e-mail beheren",
    "competences": [
      "1.3"
    ],
    "loIds": [
      "LO1.3.14",
      "LO1.3.15",
      "LO1.3.16"
    ],
    "aiFocus": "Basis",
    "engine": "m03",
    "durationMinutes": 90,
    "summary": "Je hernoemt rommelige werkbestanden volgens naamgevingsregels, plaatst ze in een logische mappenboom en houdt je postvak opgeruimd."
  },
  {
    "id": "n2-p1-w4",
    "level": 2,
    "pillar": 1,
    "pillarAnchor": 1,
    "week": 4,
    "path": "niveau-2/pijler-1/week-4/index.html",
    "title": "Rooster- & Voorraadgrid",
    "subtitle": "Werkblad opschonen, filteren en rekenen met basisformules",
    "competences": [
      "1.3"
    ],
    "loIds": [
      "LO1.3.17",
      "LO1.3.18",
      "LO1.3.19"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m04",
    "durationMinutes": 90,
    "summary": "In een praktisch magazijn- en roosterblad herstel je foutieve rijen en bereken je voorraadtotalen en uren met basisformules."
  },
  {
    "id": "n2-p1-w5",
    "level": 2,
    "pillar": 1,
    "pillarAnchor": 1,
    "week": 5,
    "path": "niveau-2/pijler-1/week-5/index.html",
    "title": "Stage-Onderzoek Missie",
    "subtitle": "Leveranciers zoeken, nepaanbod filteren, prijzen berekenen en opslaan",
    "competences": [
      "1.1",
      "1.2",
      "1.3"
    ],
    "loIds": [
      "LO1.1.11",
      "LO1.2.20",
      "LO1.3.14",
      "LO1.3.18"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je rondt een volledige inkoopopdracht af door leveranciers te zoeken, nepaanbiedingen te schrappen, prijzen te vergelijken en netjes te archiveren.",
    "subEngines": [
      "m01",
      "m02",
      "m04",
      "m03"
    ]
  },
  {
    "id": "n2-p2-w1",
    "level": 2,
    "pillar": 2,
    "pillarAnchor": 2,
    "week": 1,
    "path": "niveau-2/pijler-2/week-1/index.html",
    "title": "Werkplek-Inbox & Chatbot Coach",
    "subtitle": "Kanaal kiezen, respectvol communiceren en chatbot-prompts verbeteren",
    "competences": [
      "2.1",
      "2.5"
    ],
    "loIds": [
      "LO2.1.19",
      "LO2.1.20",
      "LO2.5.08",
      "LO2.5.09"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m05",
    "durationMinutes": 90,
    "summary": "Je kiest het passende communicatiekanaal voor collega’s en klanten, schrijft respectvolle antwoorden en verbetert onduidelijke chatbot-prompts."
  },
  {
    "id": "n2-p2-w2",
    "level": 2,
    "pillar": 2,
    "pillarAnchor": 2,
    "week": 2,
    "path": "niveau-2/pijler-2/week-2/index.html",
    "title": "Deel-Rechten Balie",
    "subtitle": "Bestandsrechten instellen, gevoelige info weglakken en nepberichten melden",
    "competences": [
      "2.2"
    ],
    "loIds": [
      "LO2.2.11",
      "LO2.2.12",
      "LO2.2.13"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m06",
    "durationMinutes": 90,
    "summary": "Je deelt documenten met de juiste lees- of bewerkrechten, verwijdert gevoelige persoonsgegevens vooraf en meldt misleidende berichten."
  },
  {
    "id": "n2-p2-w3",
    "level": 2,
    "pillar": 2,
    "pillarAnchor": 2,
    "week": 3,
    "path": "niveau-2/pijler-2/week-3/index.html",
    "title": "Team-Taakbord & Gedeeld Document",
    "subtitle": "Samenwerken op een Kanban-bord, suggesties verwerken en AI-samenvatting checken",
    "competences": [
      "2.4"
    ],
    "loIds": [
      "LO2.4.07",
      "LO2.4.08",
      "LO2.4.09",
      "LO2.4.10",
      "LO2.4.11"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m07",
    "durationMinutes": 90,
    "summary": "Je verdeelt taken op een digitaal teambord, verwerkt opmerkingen in een gezamenlijk document en controleert een AI-notulenoverzicht op fouten."
  },
  {
    "id": "n2-p2-w4",
    "level": 2,
    "pillar": 2,
    "pillarAnchor": 2,
    "week": 4,
    "path": "niveau-2/pijler-2/week-4/index.html",
    "title": "Digitale Overheid & Profiel-Check",
    "subtitle": "Veilig een burgerportaal doorlopen en je online profiel en tracking beheren",
    "competences": [
      "2.3",
      "2.6"
    ],
    "loIds": [
      "LO2.3.21",
      "LO2.6.16",
      "LO2.6.17",
      "LO2.6.18"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m08",
    "durationMinutes": 90,
    "summary": "Je doorloopt veilig een digitaal overheidsportaal, herkent echte aanmeldstappen en beperkt ongewenste zichtbaarheid in je online profiel."
  },
  {
    "id": "n2-p2-w5",
    "level": 2,
    "pillar": 2,
    "pillarAnchor": 2,
    "week": 5,
    "path": "niveau-2/pijler-2/week-5/index.html",
    "title": "Stage-Projectweek",
    "subtitle": "Integraal samenwerken, veilig delen en professioneel communiceren in een stageproject",
    "competences": [
      "2.1",
      "2.2",
      "2.3",
      "2.4",
      "2.5",
      "2.6"
    ],
    "loIds": [
      "LO2.1.19",
      "LO2.2.12",
      "LO2.3.21",
      "LO2.4.10",
      "LO2.5.09",
      "LO2.6.17"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "In een stageproject combineer je zakelijke communicatie, veilige bestandsrechten, taakbeheer en bewust profielbeheer tot een goed eindresultaat.",
    "subEngines": [
      "m05",
      "m06",
      "m07",
      "m08"
    ]
  },
  {
    "id": "n2-p3-w1",
    "level": 2,
    "pillar": 3,
    "pillarAnchor": 3,
    "week": 1,
    "path": "niveau-2/pijler-3/week-1/index.html",
    "title": "Toegankelijke Poster & Nieuwsbrief Bouwer",
    "subtitle": "Sjabloon opmaken met goed contrast, alt-tekst en kritisch bewerkte AI-tekst",
    "competences": [
      "3.1"
    ],
    "loIds": [
      "LO3.1.12",
      "LO3.1.13",
      "LO3.1.14",
      "LO3.1.15",
      "LO3.1.16"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m09",
    "durationMinutes": 90,
    "summary": "Je maakt een toegankelijke afdelingsnieuwsbrief met sterke koppen, alt-teksten en contrast, en verbetert een ruwe AI-concepttekst."
  },
  {
    "id": "n2-p3-w2",
    "level": 2,
    "pillar": 3,
    "pillarAnchor": 3,
    "week": 2,
    "path": "niveau-2/pijler-3/week-2/index.html",
    "title": "Document- & Grafiek-Remix",
    "subtitle": "Tekst, tabel en grafiek combineren met eerlijke assen en transparante AI-vermelding",
    "competences": [
      "3.2"
    ],
    "loIds": [
      "LO3.2.11",
      "LO3.2.12",
      "LO3.2.13",
      "LO3.2.14"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m10",
    "durationMinutes": 90,
    "summary": "Je voegt tekst, cijfertabel en grafiek samen tot een overzichtelijke update zonder misleidende schaalverdeling en met duidelijke AI-vermelding."
  },
  {
    "id": "n2-p3-w3",
    "level": 2,
    "pillar": 3,
    "pillarAnchor": 3,
    "week": 3,
    "path": "niveau-2/pijler-3/week-3/index.html",
    "title": "Licentie-Check Balie",
    "subtitle": "Copyright en Creative Commons controleren, bronvermelding bouwen en AI labelen",
    "competences": [
      "3.3"
    ],
    "loIds": [
      "LO3.3.05",
      "LO3.3.16",
      "LO3.3.17"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m11",
    "durationMinutes": 90,
    "summary": "Je controleert of foto’s, muziek en teksten gebruikt mogen worden, bouwt een correcte Creative Commons-bronvermelding en labelt AI-materiaal."
  },
  {
    "id": "n2-p3-w4",
    "level": 2,
    "pillar": 3,
    "pillarAnchor": 3,
    "week": 4,
    "path": "niveau-2/pijler-3/week-4/index.html",
    "title": "Stroomschema & Werkvloer-Bot",
    "subtitle": "Een werktaak opknippen in stappen en automatiseren met ALS/DAN en lussen",
    "competences": [
      "3.4"
    ],
    "loIds": [
      "LO3.4.18",
      "LO3.4.19",
      "LO3.4.20",
      "LO3.4.22",
      "LO3.4.24"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m12",
    "durationMinutes": 90,
    "summary": "Je zet een herhalende balie- of magazijntaak om in een helder stappenplan en test automatische ALS/DAN-regels zonder fouten."
  },
  {
    "id": "n2-p3-w5",
    "level": 2,
    "pillar": 3,
    "pillarAnchor": 3,
    "week": 5,
    "path": "niveau-2/pijler-3/week-5/index.html",
    "title": "Stage-Infopagina Maken",
    "subtitle": "Toegankelijke infokaart met cijfers, correcte licenties, AI-label en FAQ-stroomschema",
    "competences": [
      "3.1",
      "3.2",
      "3.3",
      "3.4"
    ],
    "loIds": [
      "LO3.1.14",
      "LO3.2.11",
      "LO3.3.16",
      "LO3.4.24"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je levert een verzorgde stage-infokaart op die toegankelijk is, eerlijke cijfers en licenties bevat en bezoekers via een keuzeschema helpt.",
    "subEngines": [
      "m09",
      "m11",
      "m12",
      "m10"
    ]
  },
  {
    "id": "n2-p4-w1",
    "level": 2,
    "pillar": 4,
    "pillarAnchor": 4,
    "week": 1,
    "path": "niveau-2/pijler-4/week-1/index.html",
    "title": "Phishing- & Apparaat-Schild",
    "subtitle": "Phishing herkennen, sterke wachtwoordzin en MFA instellen en updates uitvoeren",
    "competences": [
      "4.1"
    ],
    "loIds": [
      "LO4.1.06",
      "LO4.1.09",
      "LO4.1.10"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m13",
    "durationMinutes": 90,
    "summary": "Je onderschept phishingmails en nep-inlogpagina’s, stelt een sterke wachtwoordzin met tweestapsverificatie in en installeert veiligheidsupdates."
  },
  {
    "id": "n2-p4-w2",
    "level": 2,
    "pillar": 4,
    "pillarAnchor": 4,
    "week": 2,
    "path": "niveau-2/pijler-4/week-2/index.html",
    "title": "Privacy-Instellingen & AVG-Balie",
    "subtitle": "Cookies afwijzen, app-permissies beperken en klantgegevens veilig afschermen",
    "competences": [
      "4.2"
    ],
    "loIds": [
      "LO4.2.03",
      "LO4.2.08",
      "LO4.2.17",
      "LO4.2.18",
      "LO4.2.20"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m06",
    "durationMinutes": 90,
    "summary": "Je beperkt onnodige tracking en app-toegang en schermt klantgegevens op de werkvloer af volgens praktische AVG-regels."
  },
  {
    "id": "n2-p4-w3",
    "level": 2,
    "pillar": 4,
    "pillarAnchor": 4,
    "week": 3,
    "path": "niveau-2/pijler-4/week-3/index.html",
    "title": "Schermbalans & Dark-Pattern Spotter",
    "subtitle": "Meldingen in balans brengen, misleidend ontwerp herkennen en online pesten stoppen",
    "competences": [
      "4.3"
    ],
    "loIds": [
      "LO4.3.18",
      "LO4.3.21",
      "LO4.3.22"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m14",
    "durationMinutes": 90,
    "summary": "Je doorziet misleidende knoppen en nep-aftelklokken, schakelt prikkelende meldingen slim uit en kiest de juiste reactie bij online pestgedrag."
  },
  {
    "id": "n2-p4-w4",
    "level": 2,
    "pillar": 4,
    "pillarAnchor": 4,
    "week": 4,
    "path": "niveau-2/pijler-4/week-4/index.html",
    "title": "Groene ICT-Check",
    "subtitle": "Duurzame apparaatkeuze, cloud opruimen en energie- en AI-impact verlagen",
    "competences": [
      "4.4"
    ],
    "loIds": [
      "LO4.4.02",
      "LO4.4.06",
      "LO4.4.12"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m15",
    "durationMinutes": 90,
    "summary": "Je verlaagt het energie- en dataverbruik van een werkplek door apparaten slim in te stellen, dubbele cloudbestanden te wissen en bewust AI te kiezen."
  },
  {
    "id": "n2-p4-w5",
    "level": 2,
    "pillar": 4,
    "pillarAnchor": 4,
    "week": 5,
    "path": "niveau-2/pijler-4/week-5/index.html",
    "title": "Veilige Stage-Checkup",
    "subtitle": "Werkdag vol phishing, AVG-checks, dark patterns en duurzaam afsluiten",
    "competences": [
      "4.1",
      "4.2",
      "4.3",
      "4.4"
    ],
    "loIds": [
      "LO4.1.10",
      "LO4.2.20",
      "LO4.3.22",
      "LO4.4.12"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je doorloopt een realistische stagedag waarin je phishing afweert, klantprivacy beschermt, misleidend ontwerp ontwijkt en energiezuinig afsluit.",
    "subEngines": [
      "m13",
      "m06",
      "m14",
      "m15"
    ]
  },
  {
    "id": "n2-p5-w1",
    "level": 2,
    "pillar": 5,
    "pillarAnchor": 5,
    "week": 1,
    "path": "niveau-2/pijler-5/week-1/index.html",
    "title": "Storing-Oplosser Basis",
    "subtitle": "Alledaagse Wi-Fi-, printer-, browser- en audiostoringen systematisch oplossen",
    "competences": [
      "5.1"
    ],
    "loIds": [
      "LO5.1.06",
      "LO5.1.07",
      "LO5.1.09",
      "LO5.1.10"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m16",
    "durationMinutes": 90,
    "summary": "Je volgt een heldere storingsvolgorde om veelvoorkomende problemen met wifi, printers, geluid en browsers zelf op te lossen."
  },
  {
    "id": "n2-p5-w2",
    "level": 2,
    "pillar": 5,
    "pillarAnchor": 5,
    "week": 2,
    "path": "niveau-2/pijler-5/week-2/index.html",
    "title": "Werkplek-op-Maat Configurator",
    "subtitle": "Contrast, lettergrootte, spraak-naar-tekst en slimme hulpmiddelen instellen",
    "competences": [
      "5.2"
    ],
    "loIds": [
      "LO5.2.04",
      "LO5.2.06",
      "LO5.2.09",
      "LO5.2.10"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m16",
    "durationMinutes": 90,
    "summary": "Je past een digitale werkplek aan op eigen en andermans behoeften met leesondersteuning, hoog contrast, ondertiteling en spraakinvoer."
  },
  {
    "id": "n2-p5-w3",
    "level": 2,
    "pillar": 5,
    "pillarAnchor": 5,
    "week": 3,
    "path": "niveau-2/pijler-5/week-3/index.html",
    "title": "Slimme Werkplek-Verbeteraar",
    "subtitle": "Een knelpunt op stage analyseren en drie digitale tools inclusief AI vergelijken",
    "competences": [
      "5.3"
    ],
    "loIds": [
      "LO5.3.07",
      "LO5.3.08",
      "LO5.3.09"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m12",
    "durationMinutes": 90,
    "summary": "Je brengt een praktisch tijdverlies op de werkvloer in kaart en kiest de best passende digitale oplossing door drie hulpmiddelen te vergelijken."
  },
  {
    "id": "n2-p5-w4",
    "level": 2,
    "pillar": 5,
    "pillarAnchor": 5,
    "week": 4,
    "path": "niveau-2/pijler-5/week-4/index.html",
    "title": "Mijn DigComp-Kompas",
    "subtitle": "Eigen digitale vaardigheden eerlijk meten en een persoonlijk leerplan opstellen",
    "competences": [
      "5.4"
    ],
    "loIds": [
      "LO5.4.08",
      "LO5.4.09",
      "LO5.4.10"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m16",
    "durationMinutes": 90,
    "summary": "Je brengt je sterke punten en leerwensen in digitale vaardigheden in kaart en kiest concrete oefenstappen voor je stage en beroep."
  },
  {
    "id": "n2-p5-w5",
    "level": 2,
    "pillar": 5,
    "pillarAnchor": 5,
    "week": 5,
    "path": "niveau-2/pijler-5/week-5/index.html",
    "title": "Helpdesk & Slimmer Werken Dag",
    "subtitle": "Storingen verhelpen, werkplek aanpassen, proces verbeteren en leerdoel kiezen",
    "competences": [
      "5.1",
      "5.2",
      "5.3",
      "5.4"
    ],
    "loIds": [
      "LO5.1.09",
      "LO5.2.09",
      "LO5.3.09",
      "LO5.4.09"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je pakt op één werkdag achtereenvolgens een storing, een toegankelijkheidswens, een procesverbetering en je eigen ontwikkeldoel aan.",
    "subEngines": [
      "m16",
      "m12",
      "m10"
    ]
  },
  {
    "id": "n3-p1-w1",
    "level": 3,
    "pillar": 1,
    "pillarAnchor": 1,
    "week": 1,
    "path": "niveau-3/pijler-1/week-1/index.html",
    "title": "Multi-Bron Research Desk",
    "subtitle": "Booleaanse zoekqueries combineren met AI-zoektools en collega-zoekhulp",
    "competences": [
      "1.1"
    ],
    "loIds": [
      "LO1.1.11",
      "LO1.1.15",
      "LO1.1.16"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m01",
    "durationMinutes": 90,
    "summary": "Je bouwt nauwkeurige Booleaanse zoekopdrachten over vakdatabanken en AI-zoekhulp en begeleidt een collega naar de juiste vakbron."
  },
  {
    "id": "n3-p1-w2",
    "level": 3,
    "pillar": 1,
    "pillarAnchor": 1,
    "week": 2,
    "path": "niveau-3/pijler-1/week-2/index.html",
    "title": "Factcheck Redactie & Deepfake-Lab",
    "subtitle": "Lateraal lezen, deepfake-signalen spotten en cognitieve en AI-bias ontmaskeren",
    "competences": [
      "1.2"
    ],
    "loIds": [
      "LO1.2.15",
      "LO1.2.21",
      "LO1.2.25",
      "LO1.2.26"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m02",
    "durationMinutes": 90,
    "summary": "Je onderzoekt verdachte berichten en gemanipuleerde media met lateraal lezen en spoort eenzijdigheid en AI-hallucinaties op."
  },
  {
    "id": "n3-p1-w3",
    "level": 3,
    "pillar": 1,
    "pillarAnchor": 1,
    "week": 3,
    "path": "niveau-3/pijler-1/week-3/index.html",
    "title": "Team-Archief & Sync-Beheerder",
    "subtitle": "Gedeelde projectstructuur opzetten, versieconflicten oplossen en back-ups inrichten",
    "competences": [
      "1.3"
    ],
    "loIds": [
      "LO1.3.14",
      "LO1.3.16",
      "LO1.3.26",
      "LO1.3.29"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m03",
    "durationMinutes": 90,
    "summary": "Je ontwerpt een gedeelde projectmap voor een vakteam, herstelt botsende bestandsversies en controleert een betrouwbare back-upstrategie."
  },
  {
    "id": "n3-p1-w4",
    "level": 3,
    "pillar": 1,
    "pillarAnchor": 1,
    "week": 4,
    "path": "niveau-3/pijler-1/week-4/index.html",
    "title": "Data-Analyse Werkbank",
    "subtitle": "Verkoop- en enquêtedata opschonen met voorwaardelijke formules en afwijkingsanalyse",
    "competences": [
      "1.3"
    ],
    "loIds": [
      "LO1.3.18",
      "LO1.3.19",
      "LO1.3.27",
      "LO1.3.28"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m04",
    "durationMinutes": 90,
    "summary": "Je schoont een vervuilde afdelingsdataset op, past voorwaardelijke formules toe en signaleert opvallende uitschieters voor je teamleider."
  },
  {
    "id": "n3-p1-w5",
    "level": 3,
    "pillar": 1,
    "pillarAnchor": 1,
    "week": 5,
    "path": "niveau-3/pijler-1/week-5/index.html",
    "title": "Afdelingsadvies Datamissie",
    "subtitle": "Meerdere bronnen onderzoeken, AI-claims verifiëren, dataset analyseren en adviseren",
    "competences": [
      "1.1",
      "1.2",
      "1.3"
    ],
    "loIds": [
      "LO1.1.15",
      "LO1.2.25",
      "LO1.3.26",
      "LO1.3.28"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je stelt een onderbouwd afdelingsadvies op door vakbronnen te doorzoeken, AI-claims te factchecken, cijfers te analyseren en versiebeheer te borgen.",
    "subEngines": [
      "m01",
      "m02",
      "m04",
      "m03"
    ]
  },
  {
    "id": "n3-p2-w1",
    "level": 3,
    "pillar": 2,
    "pillarAnchor": 2,
    "week": 1,
    "path": "niveau-3/pijler-2/week-1/index.html",
    "title": "Klant- & Teamcommunicatie Simulator",
    "subtitle": "Multikanaal-dilemma’s afhandelen, gestructureerde AI-prompts verfijnen en inclusief blijven",
    "competences": [
      "2.1",
      "2.5"
    ],
    "loIds": [
      "LO2.1.21",
      "LO2.1.23",
      "LO2.1.24",
      "LO2.5.14"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m05",
    "durationMinutes": 90,
    "summary": "Je lost gespannen klant- en teamgesprekken op met respectvolle formuleringen en zet verfijnde AI-prompts in zonder de regie kwijt te raken."
  },
  {
    "id": "n3-p2-w2",
    "level": 3,
    "pillar": 2,
    "pillarAnchor": 2,
    "week": 2,
    "path": "niveau-3/pijler-2/week-2/index.html",
    "title": "Kennisdelen & Bron-Check Portal",
    "subtitle": "Veilig delen over interne en externe groepen met verloopdatums en misinformatie-flagging",
    "competences": [
      "2.2"
    ],
    "loIds": [
      "LO2.2.12",
      "LO2.2.13",
      "LO2.2.15",
      "LO2.2.16"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m06",
    "durationMinutes": 90,
    "summary": "Je richt gedeelde mappen met verloopdatums en minimale rechten in voor externe partners en markeert twijfelachtige ketenberichten tijdig."
  },
  {
    "id": "n3-p2-w3",
    "level": 3,
    "pillar": 2,
    "pillarAnchor": 2,
    "week": 3,
    "path": "niveau-3/pijler-2/week-3/index.html",
    "title": "Co-Creatie Studio",
    "subtitle": "Samenwerkingsstack kiezen, versieconflicten oplossen en ethische mens-AI taakverdeling",
    "competences": [
      "2.4"
    ],
    "loIds": [
      "LO2.4.13",
      "LO2.4.14",
      "LO2.4.15",
      "LO2.4.16",
      "LO2.4.17"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m07",
    "durationMinutes": 90,
    "summary": "Je kiest passende samenwerkingstools voor een projectteam, voegt tegenstrijdige bewerkingen samen en verdeelt taken eerlijk tussen mens en AI."
  },
  {
    "id": "n3-p2-w4",
    "level": 3,
    "pillar": 2,
    "pillarAnchor": 2,
    "week": 4,
    "path": "niveau-3/pijler-2/week-4/index.html",
    "title": "Rechten, Platformeconomie & Reputatie-Lab",
    "subtitle": "Platformalgoritmes beoordelen, professionele profielen cureren en digitale rechten uitleggen",
    "competences": [
      "2.3",
      "2.6"
    ],
    "loIds": [
      "LO2.3.22",
      "LO2.3.27",
      "LO2.3.30",
      "LO2.6.23",
      "LO2.6.25",
      "LO2.6.26"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m08",
    "durationMinutes": 90,
    "summary": "Je doorgrondt hoe platformalgoritmes zichtbaarheid sturen, beschermt een professionele reputatie en legt klanten hun digitale rechten uit."
  },
  {
    "id": "n3-p2-w5",
    "level": 3,
    "pillar": 2,
    "pillarAnchor": 2,
    "week": 5,
    "path": "niveau-3/pijler-2/week-5/index.html",
    "title": "Projectcoördinatie onder Druk",
    "subtitle": "Hybride project met boze klant, versieconflict, lekke link en gerucht integraal oplossen",
    "competences": [
      "2.1",
      "2.2",
      "2.3",
      "2.4",
      "2.5",
      "2.6"
    ],
    "loIds": [
      "LO2.1.24",
      "LO2.2.15",
      "LO2.3.27",
      "LO2.4.16",
      "LO2.5.14",
      "LO2.6.25"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je houdt een hybride afdelingsproject op koers door een lastige klant te kalmeren, een te brede deellink te sluiten en teamafspraken te herstellen.",
    "subEngines": [
      "m05",
      "m06",
      "m07",
      "m08"
    ]
  },
  {
    "id": "n3-p3-w1",
    "level": 3,
    "pillar": 3,
    "pillarAnchor": 3,
    "week": 1,
    "path": "niveau-3/pijler-3/week-1/index.html",
    "title": "Multi-Format Content Studio",
    "subtitle": "Content afstemmen op doelgroep en WCAG-eisen met doelgerichte ethische AI-inzet",
    "competences": [
      "3.1"
    ],
    "loIds": [
      "LO3.1.13",
      "LO3.1.14",
      "LO3.1.16",
      "LO3.1.18",
      "LO3.1.19",
      "LO3.1.20"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m09",
    "durationMinutes": 90,
    "summary": "Je vertaalt vakinhoud naar meerdere toegankelijke formats volgens WCAG-richtlijnen en stuurt AI-ondersteuning bij op toon, inclusie en juistheid."
  },
  {
    "id": "n3-p3-w2",
    "level": 3,
    "pillar": 3,
    "pillarAnchor": 3,
    "week": 2,
    "path": "niveau-3/pijler-3/week-2/index.html",
    "title": "Data-Storytelling & Co-Redactie",
    "subtitle": "Ruwe cijfers omzetten in eerlijke visuals en bronnen uit meerdere formats samenbrengen",
    "competences": [
      "3.2"
    ],
    "loIds": [
      "LO3.2.13",
      "LO3.2.14",
      "LO3.2.17",
      "LO3.2.18",
      "LO3.2.19"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m10",
    "durationMinutes": 90,
    "summary": "Je combineert tekst, spreadsheets en beeldmateriaal tot een overtuigend maar eerlijk dataverhaal met heldere bron- en AI-verantwoording."
  },
  {
    "id": "n3-p3-w3",
    "level": 3,
    "pillar": 3,
    "pillarAnchor": 3,
    "week": 3,
    "path": "niveau-3/pijler-3/week-3/index.html",
    "title": "Rechten- & Softwarelicentie Auditor",
    "subtitle": "CC-combinaties, open-source licenties en AI-trainingsdata versus AI-output risico’s toetsen",
    "competences": [
      "3.3"
    ],
    "loIds": [
      "LO3.3.16",
      "LO3.3.17",
      "LO3.3.21",
      "LO3.3.22",
      "LO3.3.23"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m11",
    "durationMinutes": 90,
    "summary": "Je toetst licentiecombinaties van media en open-source componenten en weegt auteursrechtelijke risico’s van AI-output voor een publicatie."
  },
  {
    "id": "n3-p3-w4",
    "level": 3,
    "pillar": 3,
    "pillarAnchor": 3,
    "week": 4,
    "path": "niveau-3/pijler-3/week-4/index.html",
    "title": "Routine-Automatisering Workbench",
    "subtitle": "Terugkerende meldingen ontleden, beslisboom en blokkencode testen en ML-stappen herkennen",
    "competences": [
      "3.4"
    ],
    "loIds": [
      "LO3.4.19",
      "LO3.4.22",
      "LO3.4.24",
      "LO3.4.32",
      "LO3.4.34"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m12",
    "durationMinutes": 90,
    "summary": "Je ontleedt terugkerende servicemeldingen, bouwt en debugt een beslislogica met uitzonderingen en onderscheidt vaste regels van machine learning."
  },
  {
    "id": "n3-p3-w5",
    "level": 3,
    "pillar": 3,
    "pillarAnchor": 3,
    "week": 5,
    "path": "niveau-3/pijler-3/week-5/index.html",
    "title": "Afdelings-Microsite & Automatisering",
    "subtitle": "Toegankelijke microsite met eerlijke datavisualisatie, licentie-audit en werkende routing",
    "competences": [
      "3.1",
      "3.2",
      "3.3",
      "3.4"
    ],
    "loIds": [
      "LO3.1.18",
      "LO3.2.17",
      "LO3.3.21",
      "LO3.4.32"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je bouwt een toegankelijke afdelingspagina met gecontroleerde visuals, sluitende licentiecheck en werkende automatische ticketrouting.",
    "subEngines": [
      "m09",
      "m11",
      "m12",
      "m10"
    ]
  },
  {
    "id": "n3-p4-w1",
    "level": 3,
    "pillar": 4,
    "pillarAnchor": 4,
    "week": 1,
    "path": "niveau-3/pijler-4/week-1/index.html",
    "title": "Cyber-Verdediging Werkplek",
    "subtitle": "Spearphishing en AI-scams herkennen, netwerkbeveiliging updaten en collega helpen",
    "competences": [
      "4.1"
    ],
    "loIds": [
      "LO4.1.09",
      "LO4.1.10",
      "LO4.1.13",
      "LO4.1.14",
      "LO4.1.15"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m13",
    "durationMinutes": 90,
    "summary": "Je doorziet gerichte spearphishing en geloofwaardige AI-scams, dicht kwetsbare netwerkinstellingen en helpt een collega veilig herstellen."
  },
  {
    "id": "n3-p4-w2",
    "level": 3,
    "pillar": 4,
    "pillarAnchor": 4,
    "week": 2,
    "path": "niveau-3/pijler-4/week-2/index.html",
    "title": "AVG-Werkvloer Inspector",
    "subtitle": "Privacyrisico’s in werkprocessen en AI-tools opsporen en AVG-rechten toepassen",
    "competences": [
      "4.2"
    ],
    "loIds": [
      "LO4.2.18",
      "LO4.2.20",
      "LO4.2.22",
      "LO4.2.23"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m08",
    "durationMinutes": 90,
    "summary": "Je onderzoekt waar persoonsgegevens onbedoeld weglekken in werkprocessen of AI-chats en handelt inzage- en verwijderverzoeken correct af."
  },
  {
    "id": "n3-p4-w3",
    "level": 3,
    "pillar": 4,
    "pillarAnchor": 4,
    "week": 3,
    "path": "niveau-3/pijler-4/week-3/index.html",
    "title": "Gezonde & Inclusieve Werkomgeving",
    "subtitle": "Dark patterns neutraliseren, veilig ingrijpen bij pestgedrag en filterbubbels herkennen",
    "competences": [
      "4.3"
    ],
    "loIds": [
      "LO4.3.22",
      "LO4.3.25",
      "LO4.3.26",
      "LO4.3.28",
      "LO4.3.29"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m14",
    "durationMinutes": 90,
    "summary": "Je maakt teamapps rustiger door dwingende ontwerpkeuzes aan te pakken, grijpt constructief in bij grensoverschrijdend gedrag en doorbreekt tunnelvisie."
  },
  {
    "id": "n3-p4-w4",
    "level": 3,
    "pillar": 4,
    "pillarAnchor": 4,
    "week": 4,
    "path": "niveau-3/pijler-4/week-4/index.html",
    "title": "Duurzame Werkplek Optimizer",
    "subtitle": "CO₂- en e-waste-voetafdruk van een afdeling verlagen via inkoop, cloud en bewuste AI",
    "competences": [
      "4.4"
    ],
    "loIds": [
      "LO4.4.12",
      "LO4.4.14",
      "LO4.4.15"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m15",
    "durationMinutes": 90,
    "summary": "Je rekent de ecologische impact van afdelingshardware, cloudopslag en AI-gebruik door en stelt een haalbaar reductieplan op."
  },
  {
    "id": "n3-p4-w5",
    "level": 3,
    "pillar": 4,
    "pillarAnchor": 4,
    "week": 5,
    "path": "niveau-3/pijler-4/week-5/index.html",
    "title": "Afdelings-Veiligheidsscan",
    "subtitle": "Beveiligingslekken patchen, AVG herstellen, pestgedrag stoppen en CO₂ halveren",
    "competences": [
      "4.1",
      "4.2",
      "4.3",
      "4.4"
    ],
    "loIds": [
      "LO4.1.14",
      "LO4.2.22",
      "LO4.3.28",
      "LO4.4.14"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je voert een complete veiligheidscheck uit op de afdeling door lekken te dichten, AVG-fouten te corrigeren, welzijn te borgen en energie te besparen.",
    "subEngines": [
      "m13",
      "m06",
      "m14",
      "m15"
    ]
  },
  {
    "id": "n3-p5-w1",
    "level": 3,
    "pillar": 5,
    "pillarAnchor": 5,
    "week": 1,
    "path": "niveau-3/pijler-5/week-1/index.html",
    "title": "IT-Support & Helpdesk",
    "subtitle": "Werkplektickets diagnosticeren met log- en netwerktools en collega op afstand helpen",
    "competences": [
      "5.1"
    ],
    "loIds": [
      "LO5.1.09",
      "LO5.1.10",
      "LO5.1.12",
      "LO5.1.13"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m16",
    "durationMinutes": 90,
    "summary": "Je analyseert foutmeldingen en verbindingslogs voor binnengekomen helpdesktickets en begeleidt collega’s stap voor stap naar een duurzame oplossing."
  },
  {
    "id": "n3-p5-w2",
    "level": 3,
    "pillar": 5,
    "pillarAnchor": 5,
    "week": 2,
    "path": "niveau-3/pijler-5/week-2/index.html",
    "title": "Inclusieve Tool-Match Studio",
    "subtitle": "Toegankelijkheidsbehoeften van vier persona’s matchen met ondersteunende technologie",
    "competences": [
      "5.2"
    ],
    "loIds": [
      "LO5.2.12",
      "LO5.2.13",
      "LO5.2.14"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m16",
    "durationMinutes": 90,
    "summary": "Je vergelijkt ondersteunende hulpmiddelen en instellingen voor vier collega’s met verschillende ondersteuningsbehoeften en richt hun werkplek passend in."
  },
  {
    "id": "n3-p5-w3",
    "level": 3,
    "pillar": 5,
    "pillarAnchor": 5,
    "week": 3,
    "path": "niveau-3/pijler-5/week-3/index.html",
    "title": "Innovatie-Sprint Simulator",
    "subtitle": "Praktijkprobleem mensgericht oplossen door tools en AI ethisch te combineren",
    "competences": [
      "5.3"
    ],
    "loIds": [
      "LO5.3.07",
      "LO5.3.08",
      "LO5.3.11",
      "LO5.3.12",
      "LO5.3.13"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m10",
    "durationMinutes": 90,
    "summary": "Je doorloopt een korte innovatiesprint waarin je digitale tools en AI creatief inzet voor een echt praktijkknelpunt en de neveneffecten toetst."
  },
  {
    "id": "n3-p5-w4",
    "level": 3,
    "pillar": 5,
    "pillarAnchor": 5,
    "week": 4,
    "path": "niveau-3/pijler-5/week-4/index.html",
    "title": "Team-Leercoach & Trend-Radar",
    "subtitle": "Leervragen van collega’s herkennen, leermiddelen kiezen en digitale trends duiden",
    "competences": [
      "5.4"
    ],
    "loIds": [
      "LO5.4.11",
      "LO5.4.13",
      "LO5.4.14"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m16",
    "durationMinutes": 90,
    "summary": "Je ondersteunt collega’s bij digitale leervragen met geschikte oefenbronnen en vertaalt een nieuwe technologietrend naar je eigen vakgebied."
  },
  {
    "id": "n3-p5-w5",
    "level": 3,
    "pillar": 5,
    "pillarAnchor": 5,
    "week": 5,
    "path": "niveau-3/pijler-5/week-5/index.html",
    "title": "Team-Support & Innovatie-Missie",
    "subtitle": "Storing oplossen, inclusieve werkplek inrichten, proces vernieuwen en team bijscholen",
    "competences": [
      "5.1",
      "5.2",
      "5.3",
      "5.4"
    ],
    "loIds": [
      "LO5.1.12",
      "LO5.2.12",
      "LO5.3.11",
      "LO5.4.13"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Als aanspreekpunt op de werkvloer verhelp je een hardnekkige storing, pas je hulpmiddelen aan, vernieuw je een werkproces en coach je het team.",
    "subEngines": [
      "m16",
      "m12",
      "m10"
    ]
  },
  {
    "id": "n4-p1-w1",
    "level": 4,
    "pillar": 1,
    "pillarAnchor": 1,
    "week": 1,
    "path": "niveau-4/pijler-1/week-1/index.html",
    "title": "OSINT & Research Strategie-Lab",
    "subtitle": "Zoekstrategieën combineren, AI-zoektools op brondekking toetsen en teamgids ontwerpen",
    "competences": [
      "1.1"
    ],
    "loIds": [
      "LO1.1.16",
      "LO1.1.18",
      "LO1.1.19",
      "LO1.1.20"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m01",
    "durationMinutes": 90,
    "summary": "Je ontwerpt een reproduceerbare onderzoeksstrategie over open bronnen en AI-zoekmachines, toetst blinde vlekken en legt een teamwerkwijze vast."
  },
  {
    "id": "n4-p1-w2",
    "level": 4,
    "pillar": 1,
    "pillarAnchor": 1,
    "week": 2,
    "path": "niveau-4/pijler-1/week-2/index.html",
    "title": "Desinformatie & AI-Audit Bureau",
    "subtitle": "Tegenstrijdige bronnen, framing en subtiele AI-hallucinaties auditen voor directieadvies",
    "competences": [
      "1.2"
    ],
    "loIds": [
      "LO1.2.22",
      "LO1.2.24",
      "LO1.2.26",
      "LO1.2.29"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m02",
    "durationMinutes": 90,
    "summary": "Je audit een strategisch dossier vol tegenstrijdige rapporten, framing en subtiele AI-verzinsels en schrijft een scherp kwaliteitsadvies."
  },
  {
    "id": "n4-p1-w3",
    "level": 4,
    "pillar": 1,
    "pillarAnchor": 1,
    "week": 3,
    "path": "niveau-4/pijler-1/week-3/index.html",
    "title": "Informatie-Architectuur & Data-Governance",
    "subtitle": "Bedrijfsbrede mappen-, bewaartermijn- en migratie-architectuur met metadata inrichten",
    "competences": [
      "1.3"
    ],
    "loIds": [
      "LO1.3.26",
      "LO1.3.29",
      "LO1.3.32"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m03",
    "durationMinutes": 90,
    "summary": "Je richt een organisatiebrede datastructuur in met metadatastandaarden, wettelijke bewaartermijnen en veilige overdracht bij systeemmigratie."
  },
  {
    "id": "n4-p1-w4",
    "level": 4,
    "pillar": 1,
    "pillarAnchor": 1,
    "week": 4,
    "path": "niveau-4/pijler-1/week-4/index.html",
    "title": "KPI-Dashboard & Beslismodel",
    "subtitle": "Databronnen normaliseren, outliers en bias opsporen en scenario-beslismodel bouwen",
    "competences": [
      "1.3"
    ],
    "loIds": [
      "LO1.3.28",
      "LO1.3.32",
      "LO1.3.33"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m04",
    "durationMinutes": 90,
    "summary": "Je koppelt ongelijksoortige bedrijfsdata in een KPI-model, corrigeert vertekening en uitschieters en rekent beslisscenario’s transparant door."
  },
  {
    "id": "n4-p1-w5",
    "level": 4,
    "pillar": 1,
    "pillarAnchor": 1,
    "week": 5,
    "path": "niveau-4/pijler-1/week-5/index.html",
    "title": "Directie-Onderzoek & Crisis-Briefing",
    "subtitle": "Onder tijdsdruk AI-memo auditen, ruwe data analyseren en geversioneerd beslisdossier leveren",
    "competences": [
      "1.1",
      "1.2",
      "1.3"
    ],
    "loIds": [
      "LO1.1.18",
      "LO1.2.24",
      "LO1.2.29",
      "LO1.3.32",
      "LO1.3.33"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Onder tijdsdruk valideer je een foutgevoelige AI-memo, verifieer je ruwe KPI-data en lever je een reproduceerbaar beslisdossier aan de directie.",
    "subEngines": [
      "m01",
      "m02",
      "m04",
      "m03"
    ]
  },
  {
    "id": "n4-p2-w1",
    "level": 4,
    "pillar": 2,
    "pillarAnchor": 2,
    "week": 1,
    "path": "niveau-4/pijler-2/week-1/index.html",
    "title": "Communicatieregisseur & Escalatie-Desk",
    "subtitle": "Hybride klantevent modereren, prompt-templates ontwerpen en online gedragscode opstellen",
    "competences": [
      "2.1",
      "2.5"
    ],
    "loIds": [
      "LO2.1.24",
      "LO2.1.27",
      "LO2.1.29",
      "LO2.5.15",
      "LO2.5.16",
      "LO2.5.17",
      "LO2.5.20"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m05",
    "durationMinutes": 90,
    "summary": "Je regisseert complexe klant- en teamcommunicatie, ontwikkelt herbruikbare AI-promptsjablonen en stelt een heldere online gedragscode op."
  },
  {
    "id": "n4-p2-w2",
    "level": 4,
    "pillar": 2,
    "pillarAnchor": 2,
    "week": 2,
    "path": "niveau-4/pijler-2/week-2/index.html",
    "title": "Informatiedeling & Crisis-Communicatie",
    "subtitle": "Ketensamenwerking met rechtenmatrix en embargo inrichten en misinformatie indammen",
    "competences": [
      "2.2"
    ],
    "loIds": [
      "LO2.2.15",
      "LO2.2.16",
      "LO2.2.18",
      "LO2.2.20"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m06",
    "durationMinutes": 90,
    "summary": "Je beheert een strikte toegangs- en embargomatrix tussen ketenpartners en grijpt snel en transparant in wanneer onjuiste informatie uitlekt."
  },
  {
    "id": "n4-p2-w3",
    "level": 4,
    "pillar": 2,
    "pillarAnchor": 2,
    "week": 3,
    "path": "niveau-4/pijler-2/week-3/index.html",
    "title": "Projectregie & Mens-AI Workflow Architect",
    "subtitle": "Multi-team samenwerkingsstrategie en ethische AI-copilot workflows ontwerpen",
    "competences": [
      "2.4"
    ],
    "loIds": [
      "LO2.4.16",
      "LO2.4.17",
      "LO2.4.20",
      "LO2.4.22"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m07",
    "durationMinutes": 90,
    "summary": "Je ontwerpt een samenwerkingsarchitectuur over meerdere teams waarin AI-copilots met duidelijke menselijke controlemomenten zijn ingebed."
  },
  {
    "id": "n4-p2-w4",
    "level": 4,
    "pillar": 2,
    "pillarAnchor": 2,
    "week": 4,
    "path": "niveau-4/pijler-2/week-4/index.html",
    "title": "Digitale Rechten, EU AI Act & Organisatie-Reputatie",
    "subtitle": "Verboden en hoog-risico AI toetsen aan wetgeving en identiteitsbeleid ontwerpen",
    "competences": [
      "2.3",
      "2.6"
    ],
    "loIds": [
      "LO2.3.25",
      "LO2.3.26",
      "LO2.3.30",
      "LO2.3.33",
      "LO2.6.24",
      "LO2.6.27",
      "LO2.6.28"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m08",
    "durationMinutes": 90,
    "summary": "Je beoordeelt AI-toepassingen aan de hand van de EU AI Act, borgt burger- en klantrechten en stelt beleid op voor bescherming van digitale identiteit."
  },
  {
    "id": "n4-p2-w5",
    "level": 4,
    "pillar": 2,
    "pillarAnchor": 2,
    "week": 5,
    "path": "niveau-4/pijler-2/week-5/index.html",
    "title": "Crisis- & Veranderproject Middenkader",
    "subtitle": "Klantportal met AI-assistent uitrollen: team leiden, AI Act toetsen en reputatie bewaken",
    "competences": [
      "2.1",
      "2.2",
      "2.3",
      "2.4",
      "2.5",
      "2.6"
    ],
    "loIds": [
      "LO2.1.29",
      "LO2.2.20",
      "LO2.3.34",
      "LO2.4.22",
      "LO2.5.20",
      "LO2.6.29"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je stuurt de lancering van een nieuw klantportaal met AI-assistent aan, borgt naleving van de EU AI Act en voorkomt reputatieschade bij weerstand.",
    "subEngines": [
      "m05",
      "m06",
      "m07",
      "m08"
    ]
  },
  {
    "id": "n4-p3-w1",
    "level": 4,
    "pillar": 3,
    "pillarAnchor": 3,
    "week": 1,
    "path": "niveau-4/pijler-3/week-1/index.html",
    "title": "Campagne- & WCAG-Productieleider",
    "subtitle": "Cross-media campagne auditen op WCAG-toegankelijkheid en ethisch AI-beleid",
    "competences": [
      "3.1"
    ],
    "loIds": [
      "LO3.1.18",
      "LO3.1.19",
      "LO3.1.20",
      "LO3.1.22",
      "LO3.1.23",
      "LO3.1.24"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m09",
    "durationMinutes": 90,
    "summary": "Je keurt een organisatiebrede cross-mediacampagne op WCAG 2.1 AA-toegankelijkheid en legt kwaliteitscriteria vast voor verantwoorde AI-content."
  },
  {
    "id": "n4-p3-w2",
    "level": 4,
    "pillar": 3,
    "pillarAnchor": 3,
    "week": 2,
    "path": "niveau-4/pijler-3/week-2/index.html",
    "title": "Interactief Rapportage-Atelier",
    "subtitle": "Multi-bron data herstructureren tot interactief beslisrapport met AI-herkomstverantwoording",
    "competences": [
      "3.2"
    ],
    "loIds": [
      "LO3.2.17",
      "LO3.2.18",
      "LO3.2.19",
      "LO3.2.23",
      "LO3.2.25"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m10",
    "durationMinutes": 90,
    "summary": "Je combineert kwalitatieve en kwantitatieve bronnen tot een interactief managementrapport met volledige traceerbaarheid van AI-bewerkingen."
  },
  {
    "id": "n4-p3-w3",
    "level": 4,
    "pillar": 3,
    "pillarAnchor": 3,
    "week": 3,
    "path": "niveau-4/pijler-3/week-3/index.html",
    "title": "IP-Compliance & Licentiebeleid Desk",
    "subtitle": "Bedrijfsrelease auditen op auteursrecht, softwarelicenties en AI-aansprakelijkheid",
    "competences": [
      "3.3"
    ],
    "loIds": [
      "LO3.3.21",
      "LO3.3.22",
      "LO3.3.23",
      "LO3.3.26",
      "LO3.3.27"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m11",
    "durationMinutes": 90,
    "summary": "Je voert een juridische licentie-audit uit op een digitale release, lost onverenigbare open-source voorwaarden op en regelt AI-aansprakelijkheid."
  },
  {
    "id": "n4-p3-w4",
    "level": 4,
    "pillar": 3,
    "pillarAnchor": 3,
    "week": 4,
    "path": "niveau-4/pijler-3/week-4/index.html",
    "title": "Workflow- & AI-Automatisering Studio",
    "subtitle": "Bedrijfsworkflow automatiseren met human-oversight poort, ML-keuze en validatietests",
    "competences": [
      "3.4"
    ],
    "loIds": [
      "LO3.4.25",
      "LO3.4.26",
      "LO3.4.28",
      "LO3.4.33",
      "LO3.4.34",
      "LO3.4.38"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m12",
    "durationMinutes": 90,
    "summary": "Je ontwerpt en test een geautomatiseerde bedrijfsworkflow met expliciete menselijke controlepoorten en onderbouwt wanneer AI wel of niet past."
  },
  {
    "id": "n4-p3-w5",
    "level": 4,
    "pillar": 3,
    "pillarAnchor": 3,
    "week": 5,
    "path": "niveau-4/pijler-3/week-5/index.html",
    "title": "Digitale Productlancering (End-to-End)",
    "subtitle": "Klanttool opleveren met WCAG-audit, KPI-visuals, IP-compliance en human-in-the-loop",
    "competences": [
      "3.1",
      "3.2",
      "3.3",
      "3.4"
    ],
    "loIds": [
      "LO3.1.24",
      "LO3.2.25",
      "LO3.3.27",
      "LO3.4.38"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je begeleidt een klanttool tot vrijgave met geslaagde WCAG-audit, eerlijke KPI-rapportage, sluitend licentiedossier en menselijke toezichtpoort.",
    "subEngines": [
      "m09",
      "m11",
      "m12",
      "m10"
    ]
  },
  {
    "id": "n4-p4-w1",
    "level": 4,
    "pillar": 4,
    "pillarAnchor": 4,
    "week": 1,
    "path": "niveau-4/pijler-4/week-1/index.html",
    "title": "SOC-Junior & Incident Response Desk",
    "subtitle": "Ransomware en AI-phishing indammen, configuratie harden en meldplicht toetsen",
    "competences": [
      "4.1"
    ],
    "loIds": [
      "LO4.1.13",
      "LO4.1.14",
      "LO4.1.15",
      "LO4.1.17",
      "LO4.1.18",
      "LO4.1.19"
    ],
    "aiFocus": "AI-Expliciet",
    "engine": "m13",
    "durationMinutes": 90,
    "summary": "Vanuit een gesimuleerde security-desk isoleer je verdachte endpoints, hard je zwakke configuraties en toets je de wettelijke meldplicht bij datalekken."
  },
  {
    "id": "n4-p4-w2",
    "level": 4,
    "pillar": 4,
    "pillarAnchor": 4,
    "week": 2,
    "path": "niveau-4/pijler-4/week-2/index.html",
    "title": "Data-Protection & AVG-Adviseur",
    "subtitle": "Mini-DPIA uitvoeren op een bedrijfsapp en AI-tool en dataminimalisatie afdwingen",
    "competences": [
      "4.2"
    ],
    "loIds": [
      "LO4.2.22",
      "LO4.2.23",
      "LO4.2.25",
      "LO4.2.26"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m08",
    "durationMinutes": 90,
    "summary": "Je voert een gestructureerde mini-DPIA uit op een nieuwe AI-HR- of klanttool, schrapt overbodige datavelden en legt AVG-waarborgen vast."
  },
  {
    "id": "n4-p4-w3",
    "level": 4,
    "pillar": 4,
    "pillarAnchor": 4,
    "week": 3,
    "path": "niveau-4/pijler-4/week-3/index.html",
    "title": "Digitaal Welzijn & Ethisch Ontwerp Auditor",
    "subtitle": "Intranet auditen op deceptive design en uitsluiting en UX-aanpassingen doorvoeren",
    "competences": [
      "4.3"
    ],
    "loIds": [
      "LO4.3.25",
      "LO4.3.26",
      "LO4.3.28",
      "LO4.3.29",
      "LO4.3.31",
      "LO4.3.32"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m14",
    "durationMinutes": 90,
    "summary": "Je beoordeelt een bedrijfsportaal op misleidende patronen, overbelasting en uitsluiting en ontwerpt gezonde standaardinstellingen inclusief recht op onbereikbaarheid."
  },
  {
    "id": "n4-p4-w4",
    "level": 4,
    "pillar": 4,
    "pillarAnchor": 4,
    "week": 4,
    "path": "niveau-4/pijler-4/week-4/index.html",
    "title": "Green-IT Beleidsmaker & Carbon-Simulator",
    "subtitle": "Duurzaamheidsbudget inrichten voor hardware, datacenters, AI-modellen en e-waste",
    "competences": [
      "4.4"
    ],
    "loIds": [
      "LO4.4.14",
      "LO4.4.15",
      "LO4.4.18",
      "LO4.4.19"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m15",
    "durationMinutes": 90,
    "summary": "Je bouwt een zakelijke Green-IT businesscase waarin levensduurverlenging, zuinige cloudkeuzes, modelgrootte en circulaire hardwareverwerking samenkomen."
  },
  {
    "id": "n4-p4-w5",
    "level": 4,
    "pillar": 4,
    "pillarAnchor": 4,
    "week": 5,
    "path": "niveau-4/pijler-4/week-5/index.html",
    "title": "Integrale Security-, Privacy-, Welzijns- & Green-IT Audit",
    "subtitle": "Organisatie van rood naar groen brengen op vier live compliance- en duurzaamheidsmeters",
    "competences": [
      "4.1",
      "4.2",
      "4.3",
      "4.4"
    ],
    "loIds": [
      "LO4.1.18",
      "LO4.2.26",
      "LO4.3.32",
      "LO4.4.19"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je brengt een organisatie onder audittijdsdruk naar aantoonbare naleving op informatiebeveiliging, AVG-privacy, digitaal welzijn en CO₂-reductie.",
    "subEngines": [
      "m13",
      "m06",
      "m14",
      "m15"
    ]
  },
  {
    "id": "n4-p5-w1",
    "level": 4,
    "pillar": 5,
    "pillarAnchor": 5,
    "week": 1,
    "path": "niveau-4/pijler-5/week-1/index.html",
    "title": "Escalatie-Engineer & Preventie-Lab",
    "subtitle": "Kettingstoringen met root-cause-analyse oplossen en korte troubleshooting-training bouwen",
    "competences": [
      "5.1"
    ],
    "loIds": [
      "LO5.1.12",
      "LO5.1.13",
      "LO5.1.15"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m16",
    "durationMinutes": 90,
    "summary": "Je achterhaalt de grondoorzaak van een samenhangende ketenstoring, voorkomt herhaling en zet een helder preventieprotocol op voor collega’s."
  },
  {
    "id": "n4-p5-w2",
    "level": 4,
    "pillar": 5,
    "pillarAnchor": 5,
    "week": 2,
    "path": "niveau-4/pijler-5/week-2/index.html",
    "title": "Toegankelijkheids- & Assistentie-Architect",
    "subtitle": "Klantsysteem auditen op toegankelijkheid en eerlijkheid en maatwerkoplossingen ontwerpen",
    "competences": [
      "5.2"
    ],
    "loIds": [
      "LO5.2.12",
      "LO5.2.13",
      "LO5.2.14",
      "LO5.2.16",
      "LO5.2.17"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m16",
    "durationMinutes": 90,
    "summary": "Je beoordeelt een digitaal dienstverleningssysteem op brede inzetbaarheid met ondersteunende technologie en ontwerpt een inclusieve standaardconfiguratie."
  },
  {
    "id": "n4-p5-w3",
    "level": 4,
    "pillar": 5,
    "pillarAnchor": 5,
    "week": 3,
    "path": "niveau-4/pijler-5/week-3/index.html",
    "title": "Digitaal Verbeterproject (Human-Centric Design)",
    "subtitle": "Ketenprobleem ontleden, ethische AI-afweging maken en procesverbetering simuleren",
    "competences": [
      "5.3"
    ],
    "loIds": [
      "LO5.3.11",
      "LO5.3.12",
      "LO5.3.14",
      "LO5.3.15",
      "LO5.3.16"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m12",
    "durationMinutes": 90,
    "summary": "Je herontwerpt een knellend ketenproces vanuit gebruikersperspectief, toetst AI-opties op risico’s en draagvlak en simuleert de doorlooptijdwinst."
  },
  {
    "id": "n4-p5-w4",
    "level": 4,
    "pillar": 5,
    "pillarAnchor": 5,
    "week": 4,
    "path": "niveau-4/pijler-5/week-4/index.html",
    "title": "L&D-Coördinator Digitale Vaardigheden",
    "subtitle": "Team-competentiegaps analyseren, micro-training ontwerpen en collega’s mentoren",
    "competences": [
      "5.4"
    ],
    "loIds": [
      "LO5.4.13",
      "LO5.4.14",
      "LO5.4.16",
      "LO5.4.17"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "m16",
    "durationMinutes": 90,
    "summary": "Je vertaalt digitale competentiebehoeften van een heel team naar een gericht micro-leerplan en begeleidt collega’s duurzaam in hun ontwikkeling."
  },
  {
    "id": "n4-p5-w5",
    "level": 4,
    "pillar": 5,
    "pillarAnchor": 5,
    "week": 5,
    "path": "niveau-4/pijler-5/week-5/index.html",
    "title": "Middenkader Transformatie-Opdracht",
    "subtitle": "Vastgelopen afdeling herstarten met incidentherstel, inclusieve workflow en teamplan",
    "competences": [
      "5.1",
      "5.2",
      "5.3",
      "5.4"
    ],
    "loIds": [
      "LO5.1.15",
      "LO5.2.16",
      "LO5.3.14",
      "LO5.4.16"
    ],
    "aiFocus": "AI-Impliciet",
    "engine": "capstone",
    "durationMinutes": 90,
    "summary": "Je leidt een integrale digitale herstart op afdelingsniveau waarin grondoorzaakanalyse, toegankelijkheid, procesverbetering en teamontwikkeling samenkomen.",
    "subEngines": [
      "m16",
      "m12",
      "m10"
    ]
  }
];

  var catalogIndex = Object.create(null);
  var i;
  for (i = 0; i < CATALOG.length; i += 1) {
    catalogIndex[CATALOG[i].id] = CATALOG[i];
  }

  var pillarIndex = Object.create(null);
  for (i = 0; i < DIGCOMP_3_0.pillars.length; i += 1) {
    var p = DIGCOMP_3_0.pillars[i];
    pillarIndex[String(p.id)] = p;
    pillarIndex[p.slug] = p;
  }

  function getCatalogLesson(id) {
    if (typeof id !== 'string' || !id) {
      return null;
    }
    return Object.prototype.hasOwnProperty.call(catalogIndex, id) ? catalogIndex[id] : null;
  }

  function getLearningOutcome(loId) {
    if (typeof loId !== 'string' || !loId) {
      return null;
    }
    return Object.prototype.hasOwnProperty.call(DIGCOMP_3_0.learningOutcomes, loId)
      ? DIGCOMP_3_0.learningOutcomes[loId]
      : null;
  }

  function getPillar(pillarId) {
    if (pillarId === null || pillarId === undefined) {
      return null;
    }
    var key = String(pillarId).trim();
    return Object.prototype.hasOwnProperty.call(pillarIndex, key) ? pillarIndex[key] : null;
  }

  function getCompetence(compId) {
    if (typeof compId !== 'string' || !compId) {
      return null;
    }
    return Object.prototype.hasOwnProperty.call(DIGCOMP_3_0.competences, compId)
      ? DIGCOMP_3_0.competences[compId]
      : null;
  }

  DigComp.DIGCOMP_3_0 = DIGCOMP_3_0;
  DigComp.CATALOG = CATALOG;
  DigComp.getCatalogLesson = getCatalogLesson;
  DigComp.getLearningOutcome = getLearningOutcome;
  DigComp.getPillar = getPillar;
  DigComp.getCompetence = getCompetence;
})(typeof window !== 'undefined' ? window : globalThis);
