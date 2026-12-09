// Structured portfolio data — Batool Husain
// Includes recreated Squarespace case studies, 2D animations, personal crafts, and Android XR form factor highlights.

window.PORTFOLIO_DATA = {
  xrFormFactors: [
    {
      id: 'headset',
      label: 'XR Headset',
      title: 'Full Immersive XR Headset',
      description:
        'Designed the Android Studio Emulator viewport, spatial controls, and workflow ergonomics for full-immersion headsets—helping developers test 3D panels, spatial audio, and passthrough without constantly putting on hardware.',
      tags: ['Android Studio Emulator', 'Spatial Viewport', 'Layout Inspector', 'New Project Template']
    },
    {
      id: 'tethered-glasses',
      label: 'XR Glasses (Tethered)',
      title: 'Tethered XR Glasses',
      description:
        'Tailored emulation controls, companion-device workflows, and project scaffolding for tethered XR glasses—bridging familiar Android phone development with optical see-through spatial UI.',
      tags: ['Tethered Companion Flow', 'Emulator Controls', 'Compose Previews', 'Starter Template']
    },
    {
      id: 'audio-glasses',
      label: 'Audio Glasses',
      title: 'AI & Audio Glasses',
      description:
        'Shaped developer tooling and emulator experiences for screen-free, audio-first glasses—making voice interactions, audio cues, and companion testing intuitive right inside Android Studio.',
      tags: ['Audio-First UX', 'Voice & Feedback Testing', 'Emulator Simulation', 'Project Template']
    },
    {
      id: 'display-glasses',
      label: 'Display Glasses',
      title: 'Display Glasses',
      description:
        'Crafted dedicated preview, layout inspection, and template experiences for lightweight glanceable display glasses—accounting for field-of-view constraints, legibility, and quick heads-up interactions.',
      tags: ['Glanceable UI', 'Compose Previews', 'Layout Inspector', 'Form-Factor Template']
    }
  ],

  caseStudies: [
    {
      id: 'google-enterprise',
      title: 'Enterprise Tools at Google',
      subtitle: 'What I can say under NDA — Resource Symphony & CRUX',
      company: 'Google',
      category: 'Google',
      year: '2019–2023',
      banner: 'assets/cases/google/banner.jpg',
      summary:
        'Streamlining internal resource forecasting (Resource Symphony) and designing a ground-up maintenance work-order app for Google Data Center technicians (CRUX).',
      nda:
        'During this chapter at Google, I worked on internal enterprise products used by Googlers. Due to NDA, I cannot show internal UI screens online—here is an overview of my role and design process.',
      sections: [
        {
          heading: 'Overview — Two Core Product Areas',
          bullets: [
            'Resource Symphony: A product used by multiple personas such as Resource Managers to order, manage, monitor, and optimize internal resources utilized by their product areas.',
            'CRUX: A tool used by Technicians at Google Data Centers to manage work orders for maintenance and repair.'
          ]
        },
        {
          heading: 'Resource Symphony',
          paragraphs: [
            'Resource Symphony was an undertaking to streamline and consolidate internal finance and resource management tools used by Executives, Resource Managers, and other internal personas. It covers a broad range of user journeys, from finance and forecasting, to efficiency and utilization.',
            'This application grew into an extensive product offering users a means to order, manage, and monitor their resources—becoming an integral part of their workflow so product areas within Google run more efficiently.',
            'I was part of a bigger team of Product Designers supporting all aspects of this product. We were each responsible for multiple workflows—conducting user research, partnering closely with cross-functional teams, and shaping the overall vision and direction.'
          ],
          bullets: [
            'User research to understand needs and requirements.',
            'Brainstorming and whiteboard sessions with partners to explore product and design direction.',
            'Conducting and contributing to design thinking workshops for various parts of the tool.',
            'Wireframing and iterating based on feedback throughout the design process.',
            'Creating mockups for implementation and contributing to the product design system.',
            'Working closely with engineering through implementation and talking to users post-launch to gauge adoption.'
          ]
        },
        {
          heading: 'CRUX — Data Center Maintenance Tool',
          paragraphs: [
            'The purpose of CRUX was to replace a 3rd-party tool used by technicians to track maintenance work orders across assets and locations in Google data centers.',
            'Partnering with an incredible UX researcher (Bella Chu), I received a thorough, well-researched design brief and collaborated end-to-end with engineering and technicians.'
          ],
          bullets: [
            'Created Critical User Journeys (CUJs) together from Bella’s user interviews to anchor product requirements.',
            'Sketched UI options, site flows, and user paths from design thinking workshop insights.',
            'Conducted an on-site design validation and usability testing workshop inside one of the data centers to ensure the real problem was being solved.',
            'Iterated on workshop learnings, handed off designs, marked up redlines, and ran design audits on built pages alongside ongoing usability testing.'
          ]
        }
      ]
    },
    {
      id: 'sap-chatbot-builder',
      title: 'Chatbot Builder',
      subtitle: 'A platform to create enterprise chatbots',
      company: 'SAP',
      category: 'SAP',
      year: '2017',
      banner: 'assets/cases/chatbot/banner.jpg',
      summary:
        'Designing a Conversational AI builder at SAP’s Innovation Center Network so enterprise teams can train and launch chatbots with branching dialog flows.',
      nda:
        'While at SAP’s Innovation Center Network, I worked on internal and external Conversational AI projects. Due to NDAs, final UI wireframes are omitted, but process photos and my end-to-end infographic are included below.',
      sections: [
        {
          heading: 'Goal & My Role',
          paragraphs: [
            'Goal: Build a platform utilizing machine learning and natural language processing so enterprise users can create chatbots for their customers and employees.'
          ],
          bullets: [
            'Stakeholder interviews',
            'Conducting design thinking workshops',
            'Brainstorming with the team for best solutions',
            'Wireframing & creating mockups'
          ],
          images: [
            { src: 'assets/cases/chatbot/team.png', caption: 'The chatbot project team at SAP Innovation Center Network.' }
          ]
        },
        {
          heading: 'Step 1: Wrapping My Head Around How Chatbots Work',
          paragraphs: [
            'This involved talking to lots of engineers and stakeholders and spending hours sketching out a visual representation of how chatbots are trained and created—which turned into an end-to-end infographic used across the org.'
          ],
          images: [
            { src: 'assets/cases/chatbot/diagram.png', caption: 'Infographic depicting how the chatbot creation process works end-to-end.' }
          ]
        },
        {
          heading: 'Step 2: Research & Workshops',
          paragraphs: [
            'Trend and competitive analysis with the team, paired with multiple design thinking workshops with stakeholders and team members.'
          ],
          images: [
            { src: 'assets/cases/chatbot/research-1.png', caption: 'Research synthesis and competitive analysis.' },
            { src: 'assets/cases/chatbot/research-2.jpg', caption: 'Design thinking workshop walls.' },
            { src: 'assets/cases/chatbot/research-3.jpg', caption: 'Mapping concepts with stakeholders.' }
          ]
        },
        {
          heading: 'Step 3: All of the Flows!',
          paragraphs: [
            'We created user journey flows and an application flow for the product, then ran a workshop specifically to define how the dialog flow builder should work. Key insights included the need for context and memory, branching flows, and switching between intents. We built a paper prototype of the dialog builder to test early with users.'
          ],
          images: [
            { src: 'assets/cases/chatbot/flows.jpg', caption: 'Paper prototyping and dialog flow workshop.' }
          ]
        },
        {
          heading: 'Steps 4 & 5: Wireframes & User Testing',
          paragraphs: [
            'Using insights from the workshops, I created wireframes and mockups for the chatbot builder (under NDA) and ran usability testing sessions to validate how intuitive the builder felt—leading to meaningful structural refinements.'
          ],
          images: [
            { src: 'assets/cases/chatbot/wireframes.jpg', caption: 'Sketching & wireframing sessions.' },
            { src: 'assets/cases/chatbot/testing.png', caption: 'Synthesizing user testing findings.' }
          ]
        }
      ]
    },
    {
      id: 'chatbot-infographic',
      title: 'Chatbot Builder Infographic',
      subtitle: 'Learning & visualizing how chatbots work',
      company: 'SAP',
      category: 'SAP',
      year: '2017',
      banner: 'assets/cases/infographic/banner.jpg',
      summary:
        'Translating a highly technical ML/NLP chatbot training pipeline into a clear, friendly visual diagram for non-technical stakeholders.',
      sections: [
        {
          heading: 'The Challenge',
          paragraphs: [
            'To help stakeholders understand the highly technical process of how chatbots are trained, structured, and created, I was asked at SAP to design an infographic that made the entire pipeline easy to digest at a glance.'
          ]
        },
        {
          heading: 'From Whiteboard Chaos to Visual Clarity',
          paragraphs: [
            'This project married my illustration roots with UX information architecture—moving from messy engineering whiteboards to structured notebook sketches to the final clean end-to-end visual.'
          ],
          images: [
            { src: 'assets/cases/infographic/whiteboard.jpg', caption: 'Early white-boarding sessions unpacking the NLP pipeline.' },
            { src: 'assets/cases/infographic/sketches.jpg', caption: 'Sketches translating technical steps into a narrative flow.' }
          ]
        },
        {
          heading: 'The Final Outcome',
          images: [
            { src: 'assets/cases/infographic/final.png', caption: 'Final Chatbot Platform End-to-End Diagram (click to zoom!).' }
          ]
        }
      ]
    },
    {
      id: 'sap-kaleidoscope',
      title: 'SAP — Kaleidoscope',
      subtitle: 'Voice UI (Amazon Alexa) integration exploration',
      company: 'SAP',
      category: 'SAP',
      year: '2017',
      banner: 'assets/cases/kaleidoscope/banner.jpg',
      summary:
        'Exploring whether adding Amazon Alexa Voice UI to an interactive touch-screen showroom app added real user value—and discovering when to say no.',
      sections: [
        {
          heading: 'Context & My Role',
          paragraphs: [
            'Kaleidoscope was a touch UI application allowing visitors at SAP’s Innovation Center (ICN) to browse and learn about active projects. I was tasked with exploring Voice UI (Amazon Alexa) integration to enhance the visitor experience.'
          ],
          bullets: [
            'User Research & Secondary Research',
            'Ideation & Brainstorming',
            'Script Writing & Wizard-of-Oz Prototyping',
            'User Testing & Engineering Support'
          ]
        },
        {
          heading: 'Research & Playing "Wizard of Oz"',
          paragraphs: [
            'We observed visitors using the existing touch app, studied NLP vs. command-based voice devices, and ran exploratory sessions where we role-played Alexa ourselves to uncover a wishlist: greeting nearby visitors, clarifying the product’s purpose upfront, acting as a guide, and supporting hands-free navigation.'
          ],
          images: [
            { src: 'assets/cases/kaleidoscope/research.jpg', caption: 'Exploratory research & voice flow brainstorming.' },
            { src: 'assets/cases/kaleidoscope/testing.jpg', caption: 'User testing our Alexa conversation script with a low-fidelity prototype.' }
          ]
        },
        {
          heading: 'User Testing Feedback & Honest Outcome',
          bullets: [
            'The app name “Kaleidoscope” / “Kali” did not work well in voice recognition.',
            'Visitors saw Alexa as a guide, not a replacement for actions easier with a quick tap.',
            'If Alexa missed a command on the first try, users rarely tried speaking to it again.',
            'Having to repeatedly re-activate the Alexa skill broke the conversational flow.'
          ],
          paragraphs: [
            'Key Takeaway: Because first-time showroom visitors “happen upon” the screen and Alexa lacked natural conversation initiation at the time, we honestly questioned the value added—and decided to de-prioritize the voice feature in favor of higher-impact work.'
          ]
        }
      ]
    },
    {
      id: 'whitehat-sentinel',
      title: 'WhiteHat Sentinel',
      subtitle: 'Web Application Security (SAST & DAST)',
      company: 'WhiteHat Security',
      category: 'WhiteHat Security',
      year: '2017–2019',
      banner: 'assets/cases/sentinel/banner.jpg',
      summary:
        'Designing new capabilities for a mature 10–15 year old security platform used daily by security teams and developers to catch web vulnerabilities.',
      nda:
        'Due to NDA, wireframes and UI artifacts cannot be shown here, though I am always happy to walk through my process and learnings in conversation.',
      sections: [
        {
          heading: 'Overview',
          paragraphs: [
            'Sentinel is a SAST (Static Application Security Testing) and DAST (Dynamic Application Security Testing) product enabling companies to scan web applications for vulnerabilities both before and after launch. Primary users: Security teams and developers.'
          ],
          bullets: [
            'Conducted user research to understand requirements for new roadmap features.',
            'Organized cross-functional brainstorming sessions and created rough sketches early.',
            'Iterated into wireframes and high-fidelity mockups validated via user testing.',
            'Partnered closely with engineering through implementation and customer success post-launch.'
          ]
        },
        {
          heading: 'My Process & Key Takeaways',
          paragraphs: [
            'Working on a mission-critical 10–15 year old product meant respecting legacy decisions and understanding why things were built the way they were before proposing change. In security workflows, sudden UI disruption is costly.',
            'Biggest lesson: When a sudden feature request arrives, always pause and ask why—was it one extra-loud user, or do the majority of users share that pain point? And how does it tie to business goals so we don’t inadvertently hurt the broader user base?'
          ]
        }
      ]
    },
    {
      id: 'whitehat-scout',
      title: 'WhiteHat Scout',
      subtitle: 'Static Application Security Testing for Developers',
      company: 'WhiteHat Security',
      category: 'WhiteHat Security',
      year: '2018',
      banner: 'assets/cases/scout/banner.jpg',
      summary:
        'Helping developers make security scanning an early, painless habit inside agile workflows—and learning the hard truth about behavior change.',
      nda: 'Due to NDA, UI wireframes and screens are omitted.',
      sections: [
        {
          heading: 'Overview & Goal',
          paragraphs: [
            'Scout is a SAST product built so developers can quickly check code for vulnerabilities on an ongoing basis within agile development cycles. Goal: encourage developers to make security an early, regular habit.'
          ],
          bullets: [
            'Created wireframes based on research & requirements.',
            'Worked closely with engineering on implementation.',
            'Conducted user interviews and testing to gather feedback and brainstormed adoption improvements.'
          ]
        },
        {
          heading: 'What I Learned',
          bullets: [
            'It is genuinely hard to get users to change deeply ingrained workflows!',
            'Upfront, thorough user research is vital—earlier research would have surfaced blockers like developers not having permission to upload confidential code to an external web tool.'
          ]
        }
      ]
    },
    {
      id: 'league-of-women-voters',
      title: 'League of Women Voters',
      subtitle: 'Digital platform for civic storytelling & engagement',
      company: 'General Assembly',
      category: 'General Assembly',
      year: '2016',
      banner: 'assets/cases/lwv/banner.jpg',
      summary:
        'Designing “Making Democracy Work”—a mobile storytelling app giving constituents a voice and helping the League understand real-world impact.',
      sections: [
        {
          heading: 'Project Brief & Solution',
          paragraphs: [
            'Student Project at General Assembly (2-week sprint with Alice Fu, Leoul Samson, and Raymond Hsia). Role: Ideation, Persona Creation, Interaction Design, Prototyping, Wireframing.',
            'Solution: A mobile app where constituents share personal stories in video, audio, or text tied to League-championed causes—educating users and letting community members support each other.'
          ],
          images: [
            { src: 'assets/cases/lwv/solution.jpg', caption: 'Mobile storytelling solution concept.' }
          ]
        },
        {
          heading: 'Research & Personas',
          paragraphs: [
            'We interviewed female activists and ran an awareness survey—discovering many people mistakenly thought the League catered exclusively to women! Comparative research against Rock The Vote and AALDEF revealed opportunities to clarify the mission.',
            'Three core personas emerged: the enthusiastic activist, the person directly affected by an issue, and the curious citizen seeking information.'
          ],
          images: [
            { src: 'assets/cases/lwv/postit-discussion.jpg', caption: 'Post-it synthesis with the team.' },
            { src: 'assets/cases/lwv/primary-research.jpg', caption: 'Primary research highlights.' },
            { src: 'assets/cases/lwv/secondary-research.jpg', caption: 'Secondary & comparative research.' },
            { src: 'assets/cases/lwv/personas-chart.jpg', caption: 'Three core user personas.' }
          ]
        },
        {
          heading: 'User Journey, Testing & Iterations',
          bullets: [
            'More Focus: Scoped story topics to causes actively championed by the League.',
            'Enabled Comments & External Sharing: Users wanted to rally friends and support one another.',
            'Renamed the App: Recommended naming it after the League’s powerful slogan “Making Democracy Work” to avoid the misleading gender assumption.'
          ],
          images: [
            { src: 'assets/cases/lwv/user-journey.jpg', caption: 'User journey through the app.' },
            { src: 'assets/cases/lwv/testing-changes.jpg', caption: 'Changes driven by usability testing.' },
            { src: 'assets/cases/lwv/iterations.jpg', caption: 'Design iterations across testing rounds.' },
            { src: 'assets/cases/lwv/future.png', caption: 'Future possibilities roadmap.' }
          ]
        }
      ]
    },
    {
      id: 'peakfoqus',
      title: 'Project: Peakfoqus',
      subtitle: 'Smartwatch + Mobile app connecting seniors & caregivers',
      company: 'General Assembly',
      category: 'General Assembly',
      year: '2016',
      banner: 'assets/cases/peakfoqus/banner.jpg',
      summary:
        'Empowering aging-in-place seniors to live independently while giving loved ones peace of mind around medication, heart rate, and emergencies.',
      sections: [
        {
          heading: 'Brief & Dual-Device Solution',
          paragraphs: [
            'Client project at General Assembly (with Carolina Yeomans & Gladia Castro). Role: Ideation, Persona Creation, Interaction Design, Paper Prototyping, Wireframing.',
            'Aging-in-place seniors disliked stigmatizing medical pendants—they wanted to feel tech-savvy and intrigued by smartwatches! We paired a Caregiver Mobile App (medication schedules, location, heart rate, stickers/texts) with a Senior Smartwatch App (medication reminders, charge/wear nudges, template replies, built-in 911).'
          ],
          images: [
            { src: 'assets/cases/peakfoqus/caretaker-app.jpg', caption: 'Mobile app features for caregivers.' },
            { src: 'assets/cases/peakfoqus/watch-app.jpg', caption: 'Smartwatch features for independent seniors.' }
          ]
        },
        {
          heading: 'Research, Personas & Sketching',
          images: [
            { src: 'assets/cases/peakfoqus/competitive.jpg', caption: 'Competitive analysis of senior health wearables.' },
            { src: 'assets/cases/peakfoqus/personas.jpg', caption: 'Senior & caregiver personas.' },
            { src: 'assets/cases/peakfoqus/ideation-1.jpg', caption: 'Feature prioritization & ideation.' },
            { src: 'assets/cases/peakfoqus/sketch-1.jpg', caption: 'Early UI sketches.' }
          ]
        },
        {
          heading: 'Prototype & Home Screen Evolution',
          paragraphs: [
            'Testing showed caregivers prioritized fall detection, medication reminders, and location tracking at a single glance—leading to a streamlined home screen evolution. We also gave honest hardware recommendations (evaluating iPads/Fitbits, designing senior-friendly watch straps, and using rhymes/jingles to help remember emergency actions).'
          ],
          images: [
            { src: 'assets/cases/peakfoqus/proto-home.jpg', caption: 'Home screen: critical info at first glance.' },
            { src: 'assets/cases/peakfoqus/proto-meds.jpg', caption: 'Medicine intake & emergency location view.' },
            { src: 'assets/cases/peakfoqus/proto-reminders.jpg', caption: 'Setting medication reminders.' },
            { src: 'assets/cases/peakfoqus/iterations.jpg', caption: 'Iterative evolution of the home screen.' }
          ],
          vimeo: 'https://player.vimeo.com/video/176713686'
        }
      ]
    }
  ],

  personalItems: [
    {
      src: 'assets/personal/ig-01-elephant-rattle.jpg',
      category: 'Crochet',
      caption: 'There’s an elephant in the room, and this one rattles. #crochetamigurumi'
    },
    {
      src: 'assets/personal/ig-18-cake.jpg',
      category: 'Baking',
      caption: 'Daydreaming about this delicious beast from a few months ago #idreamofcake'
    },
    {
      src: 'assets/personal/ig-03-newyear-doodles.jpg',
      category: 'Illustration',
      caption: 'Breakfast, carefree doodles, and finding joy & inspiration in ordinary everyday things.'
    },
    {
      src: 'assets/personal/ig-02-giraffe-rattle.jpg',
      category: 'Crochet',
      caption: 'Obsessed with crocheting rattles these days. #amigurumi'
    },
    {
      src: 'assets/personal/ig-14-walter-dirtydancing.jpg',
      category: 'Illustration',
      caption: 'Nobody puts baby in a corner. #dirtydancing #ohwalter #iguessthisisaseriesnow?'
    },
    {
      src: 'assets/personal/ig-19-babka.jpg',
      category: 'Baking',
      caption: 'Sometimes, the things I make are edible. Nutella babka!'
    },
    {
      src: 'assets/personal/ig-04-cat-farewell.jpg',
      category: 'Illustration',
      caption: 'Of farewell cards for coworkers with cats.'
    },
    {
      src: 'assets/personal/ig-05-wall-art.jpg',
      category: 'Crafts',
      caption: 'The carpet is a little green in the corner, but the 3-year-old approves *phew*'
    },
    {
      src: 'assets/personal/ig-08-mouse-bear.jpg',
      category: 'Crochet',
      caption: 'A mouse or a bear? #crochet #amigurumirattle'
    },
    {
      src: 'assets/personal/ig-10-tuesdays-mood.jpg',
      category: 'Illustration',
      caption: 'Tuesdays, amiright? #mood #procreate'
    },
    {
      src: 'assets/personal/ig-17-cookies.jpg',
      category: 'Baking',
      caption: 'Sacrificing me-time to make two stupidly labor-intensive cookies because no one asked you to.'
    },
    {
      src: 'assets/personal/ig-15-walter-tango.jpg',
      category: 'Illustration',
      caption: 'Tango. #ohwalter'
    },
    {
      src: 'assets/personal/ig-06-rattle-alina.jpg',
      category: 'Crochet',
      caption: 'Another one. #rattlesonrattles #AlinasFavouriteToy'
    },
    {
      src: 'assets/personal/ig-20-inktober-moon.jpg',
      category: 'Illustration',
      caption: 'Actual paper and ink for Inktober — prompt: "Moon".'
    },
    {
      src: 'assets/personal/ig-11-aunty-doodles.jpg',
      category: 'Illustration',
      caption: 'Aunty doodles #onemesseduphand #procreate'
    },
    {
      src: 'assets/personal/ig-09-crochet-rattle.jpg',
      category: 'Crochet',
      caption: 'I’ve really started to love crocheting rattles #crochet #amigurumirattle'
    },
    {
      src: 'assets/personal/ig-07-fashion-illus.jpg',
      category: 'Illustration',
      caption: 'An experiment in fashion illustration.'
    },
    {
      src: 'assets/personal/ig-13-walter-ballet.jpg',
      category: 'Illustration',
      caption: 'Ballet. #ohwalter'
    },
    {
      src: 'assets/personal/ig-12-bear-bee.jpg',
      category: 'Illustration',
      caption: 'Bear & bee doodle.'
    },
    {
      src: 'assets/personal/ig-16-tracing-fav.jpg',
      category: 'Illustration',
      caption: 'Is there a limit to how many active hobbies you can have? Still love sketching old favorites.'
    }
  ],

  animations: [
    {
      title: 'Board To Death',
      meta: 'VFS Classical Animated Short · April 2013',
      description:
        'My final student film at Vancouver Film School—classically hand-animated! Follow Walter as he tries to take a refreshing dive into his pool on a sunny day.',
      vimeo: 'https://player.vimeo.com/video/64461940'
    },
    {
      title: 'The Perplexing Predicament of Leroy McPluckinheimer',
      meta: 'VFS Flash Short Film · April 2013',
      description: 'My first ever Flash short film. Silly, expressive, and full of character.',
      vimeo: 'https://player.vimeo.com/video/64461971'
    },
    {
      title: 'Animation Demo Reel',
      meta: 'VFS & Agnitus iPad Apps',
      description:
        'Shots from Vancouver Film School alongside pre-VFS work at Agnitus designing animated educational iPad apps for young kids.',
      vimeo: 'https://player.vimeo.com/video/64204706'
    },
    {
      title: 'Animated Pre-roll (Ford Dealership)',
      meta: 'Freelance · June 2015',
      description: 'A snappy 15-second animated pre-roll spot—character design, storyboards, animation, and editing.',
      vimeo: 'https://player.vimeo.com/video/134769202'
    },
    {
      title: 'Daydreaming',
      meta: 'Experimental Classical Clip · Dec 2009',
      description:
        'My very first classical animation experiment before I even knew how animation worked—this is the clip that sparked my love for animation.',
      vimeo: 'https://player.vimeo.com/video/50938614'
    }
  ]
};
