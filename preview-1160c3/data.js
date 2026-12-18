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
      subtitle: 'Giving constituents a digital platform to share stories and rally around civic causes',
      company: 'General Assembly',
      category: 'General Assembly',
      year: '2016',
      banner: 'assets/cases/lwv/banner.jpg',
      summary:
        'Designing “Making Democracy Work”—a mobile storytelling platform giving constituents a voice and helping the League understand real-world impact.',
      meta: {
        client: 'The League of Women Voters',
        type: 'General Assembly Sprint (Hypothetical)',
        role: 'Ideation · Personas · Interaction Design · Wireframing · Prototyping'
      },
      team: ['Batool Husain', 'Alice Fu', 'Leoul Samson', 'Raymond Hsia'],
      sections: [
        {
          step: '01',
          accent: 'c-purple',
          heading: 'The challenge & the idea.',
          headingLight: 'A pocket-sized stage for civic stories.',
          lead:
            'The League wanted a better way to understand what issues actually move their constituents—not through dry polls, but through lived experience.',
          paragraphs: [
            'We designed a mobile storytelling platform where people can share personal stories tied to League-championed causes. It gives everyday constituents a voice and a community, while giving the League a real-time pulse on the issues affecting the people they represent.'
          ],
          pills: [
            'Share in video, audio, or text',
            'Learn about League-championed causes',
            'Connect & support one another'
          ],
          images: [
            { src: 'assets/cases/lwv/solution.jpg', caption: 'Core screens of the mobile storytelling platform.' }
          ],
          imageLayout: 'full'
        },
        {
          step: '02',
          accent: 'c-blue',
          heading: 'Listening first.',
          headingLight: 'An election-year surprise in our research.',
          paragraphs: [
            'We started by talking directly with female activists about the real friction of fighting for a cause, paired with an awareness survey and an audit of the League’s existing digital footprint alongside peers like Rock The Vote and the Asian American Legal Defense and Education Fund.'
          ],
          callout: {
            tone: 'gold',
            label: 'Key Research Insight',
            text: 'Among people who had heard of the League, a large share assumed it catered exclusively to women—while the League’s own website had unclear objectives and declining traffic right in the middle of an election year.'
          },
          images: [
            { src: 'assets/cases/lwv/personas-team.jpg', caption: 'Early research notes and persona sketches.' },
            { src: 'assets/cases/lwv/alice-leoul.jpg', caption: 'Affinity mapping insights on the wall.' },
            { src: 'assets/cases/lwv/postit-discussion.jpg', caption: 'Synthesizing activist interviews with the team.' },
            { src: 'assets/cases/lwv/ray-working.jpg', caption: 'Connecting survey findings to product direction.' }
          ],
          imageLayout: 'quad',
          subsections: [
            {
              heading: 'What the data showed',
              images: [
                { src: 'assets/cases/lwv/primary-research.jpg', caption: 'Awareness survey: the gender perception gap around the League’s name.' },
                { src: 'assets/cases/lwv/secondary-research.jpg', caption: 'Traffic dip and unclear digital role during an election year.' }
              ]
            }
          ]
        },
        {
          step: '03',
          accent: 'c-green',
          heading: 'Who we designed for.',
          headingLight: 'Three civic journeys, one shared flow.',
          paragraphs: [
            'Our interviews clustered into three distinct people we needed to serve: the enthusiastic activist trying to move the needle (Sarah), the person directly affected by an issue (Catherine), and the curious citizen looking to understand a cause (Luke).'
          ],
          images: [
            { src: 'assets/cases/lwv/personas-chart.jpg', caption: 'Three key personas and how their engagement evolves over time.' }
          ],
          imageLayout: 'full',
          subsections: [
            {
              heading: 'Mapping Catherine’s journey & studying sharing habits',
              paragraphs: [
                'We mapped Catherine’s end-to-end flow from the home screen through recording and posting her story, and studied what makes sharing feel effortless on platforms like Facebook, Instagram, Humans of NY, and Taktica.'
              ],
              images: [
                { src: 'assets/cases/lwv/user-journey.jpg', caption: 'Catherine’s step-by-step journey through the app.' },
                { src: 'assets/cases/lwv/inspiration.jpg', caption: 'Patterns borrowed from successful storytelling and sharing platforms.' }
              ],
              imageLayout: 'full'
            }
          ]
        },
        {
          step: '04',
          accent: 'c-purple',
          heading: 'What user testing changed.',
          headingLight: 'Five pivots that sharpened the product.',
          imagesFirst: true,
          images: [
            { src: 'assets/cases/lwv/testing-changes.jpg', caption: 'Paper wireframes and usability testing sessions.' }
          ],
          imageLayout: 'full',
          paragraphs: [
            'Putting paper prototypes in front of real users quickly challenged several of our earliest assumptions—including what the app should even be called.'
          ],
          highlights: [
            {
              title: 'Sharper focus on League causes',
              text: 'Originally users could post about anything. Testing showed that anchoring stories specifically to causes the League actively champions made the platform far clearer and more actionable.'
            },
            {
              title: 'Opening up comments',
              text: 'We initially left comments out to avoid cyber-bullying—but testers genuinely wanted to encourage, advise, and connect with one another around shared experiences.'
            },
            {
              title: 'Sharing beyond the app',
              text: 'Users wanted to send stories to friends and family outside the community. People are far more likely to care about an issue when it affects someone they know.'
            },
            {
              title: 'Fixing usability friction',
              text: 'Testing surfaced heuristic snags around tap targets, visual hierarchy, and visibility of key actions—all cleaned up in the next round.'
            },
            {
              badge: 'Big pivot',
              title: 'Renaming it “Making Democracy Work”',
              text: 'Because “League of Women Voters” misled people into thinking it was women-only, we recommended naming the app after the League’s own powerful slogan instead.'
            }
          ],
          subsections: [
            {
              heading: 'How the screens evolved',
              images: [
                { src: 'assets/cases/lwv/iterations.jpg', caption: 'Screen-by-screen iterations and the rebrand to “Making Democracy Work”.' }
              ],
              imageLayout: 'full'
            }
          ]
        },
        {
          step: '05',
          accent: 'c-blue',
          heading: 'Where it could go next.',
          headingLight: 'Growing safely into the real world.',
          paragraphs: [
            'With a two-week sprint wrapped, we sketched three natural next steps: community flagging to keep comments safe, richer search and filtering by cause, and live pop-up recording booths at League events so attendees can share stories on the spot.'
          ],
          images: [
            { src: 'assets/cases/lwv/future.png', caption: 'Future roadmap: moderation, discovery filters, and live event recording booths.' }
          ],
          imageLayout: 'full'
        }
      ]
    },
    {
      id: 'peakfoqus',
      title: 'Project: Peakfoqus',
      subtitle: 'Designing a smart companion system that connects independent seniors with caregivers',
      company: 'General Assembly',
      category: 'General Assembly',
      year: '2016',
      banner: 'assets/cases/peakfoqus/banner.jpg',
      summary:
        'Empowering aging-in-place seniors to live independently while giving loved ones peace of mind around medication, heart rate, and emergencies.',
      meta: {
        client: 'Peakfoqus',
        type: 'General Assembly Client Project',
        role: 'Ideation · Personas · Interaction Design · Paper Prototyping · Wireframing'
      },
      team: ['Batool Husain', 'Carolina Yeomans', 'Gladia Castro'],
      sections: [
        {
          step: '01',
          accent: 'c-purple',
          heading: 'The brief & the ecosystem.',
          headingLight: 'Independence for seniors, calm for caregivers.',
          lead:
            'Peakfoqus asked us to design a smart solution that lets aging-in-place seniors stay independent while keeping their family caregivers informed and reassured.',
          paragraphs: [
            'We paired a dedicated caregiver mobile app with a lightweight smartwatch companion for seniors—each tailored to what that person actually wants to see and do.'
          ],
          splitBlocks: [
            {
              kicker: 'For loved ones',
              title: 'Caregiver Mobile App',
              image: 'assets/cases/peakfoqus/caretaker-app.jpg',
              bullets: [
                'Manage medication & appointment schedules and set reminders',
                'Check heart rate and receive health, safety & intake alerts',
                'Track location during emergencies',
                'Send quick text messages and cheerful stickers'
              ]
            },
            {
              kicker: 'For independent seniors',
              title: 'Senior Smartwatch App',
              image: 'assets/cases/peakfoqus/watch-app.jpg',
              bullets: [
                'Gentle medication and appointment reminders on the wrist',
                'Smart nudges for low battery, phone distance, and putting the watch back on after charging',
                'Receive texts & stickers and reply effortlessly with one-tap templates',
                'Built-in Emergency 911 button'
              ]
            }
          ]
        },
        {
          step: '02',
          accent: 'c-blue',
          heading: 'What research uncovered.',
          headingLight: 'Nobody wanted a stigmatizing medical pendant.',
          paragraphs: [
            'We started with a competitive landscape of health apps and senior wearables, then surveyed and interviewed both aging-in-place seniors and family caregivers. Those conversations shaped three grounded personas: Gladys (independent senior), Nancy, and Sara (caregivers).'
          ],
          callout: {
            tone: 'gold',
            label: 'The Core Tension',
            text: 'Seniors fiercely valued independence and hated stigmatizing medical pendants—they wanted to feel tech-savvy and were intrigued by smartwatches. Caregivers, meanwhile, wanted peace of mind without having to juggle yet another messaging app.'
          },
          columns: [
            {
              tone: 'purple',
              title: 'Aging-in-place seniors',
              bullets: [
                'Value independence above all',
                'Dislike wearing pendants or specialized medical devices',
                'Want to feel technologically relevant',
                'Genuinely intrigued by smartwatches'
              ]
            },
            {
              tone: 'green',
              title: 'Family caregivers',
              bullets: [
                'Want a simple check on daily medicine intake',
                'Need reliable location tracking for emergencies',
                'Want to reach their loved one easily',
                'Don’t want another social media or chat app'
              ]
            }
          ],
          images: [
            { src: 'assets/cases/peakfoqus/competitive.jpg', caption: 'Competitive landscape of senior health wearables and caregiver tools.' },
            { src: 'assets/cases/peakfoqus/personas.jpg', caption: 'Personas: Gladys (independent senior), Nancy, and Sara (caregivers).' }
          ],
          imageLayout: 'full'
        },
        {
          step: '03',
          accent: 'c-green',
          heading: 'From sticky notes to storyboard.',
          headingLight: 'Prioritizing fast and sketching the human moment.',
          paragraphs: [
            'With both sides’ needs clear, we ran feature prioritization workshops to strip out bloat, sketched rapid caregiver dashboard and reminder flows on paper, and storyboarded the everyday wrist-to-phone connection.'
          ],
          images: [
            { src: 'assets/cases/peakfoqus/ideation-1.jpg', caption: 'Sticky-note ideation and feature mapping.' },
            { src: 'assets/cases/peakfoqus/ideation-2.jpg', caption: 'Narrowing down core senior and caregiver flows.' }
          ],
          subsections: [
            {
              heading: 'Early paper sketches & final storyboard',
              images: [
                { src: 'assets/cases/peakfoqus/sketch-1.jpg', caption: 'Early UI exploration.' },
                { src: 'assets/cases/peakfoqus/sketch-2.jpg', caption: 'Caregiver dashboard layouts.' },
                { src: 'assets/cases/peakfoqus/sketch-reminders-1.jpg', caption: 'Medication reminders flow (1).' },
                { src: 'assets/cases/peakfoqus/sketch-reminders-2.jpg', caption: 'Medication reminders flow (2).' }
              ],
              imageLayout: 'quad'
            },
            {
              images: [
                { src: 'assets/cases/peakfoqus/final-concept.jpg', caption: 'Hand-drawn storyboard showing the smartwatch-to-caregiver connection.' }
              ],
              imageLayout: 'full'
            }
          ]
        },
        {
          step: '04',
          accent: 'c-purple',
          heading: 'Bringing it to life.',
          headingLight: 'Interactive prototype & key workflows.',
          paragraphs: [
            'We turned the sketches into an interactive prototype centered on three moments: checking status at a single glance, tracking medicine intake and emergency location, and setting up reminders without friction.'
          ],
          vimeo: 'https://player.vimeo.com/video/176713686',
          subsections: [
            {
              heading: 'Home at a glance',
              paragraphs: ['Critical info sits front and center, with medical data and messaging one tap away.'],
              images: [
                { src: 'assets/cases/peakfoqus/proto-home.jpg', caption: 'Home screen linking messaging, daily overview, and medical data.' }
              ],
              imageLayout: 'full'
            },
            {
              heading: 'Medicine intake & emergency location',
              paragraphs: ['Loved ones can confirm daily medication intake and locate seniors immediately during emergencies.'],
              images: [
                { src: 'assets/cases/peakfoqus/proto-meds.jpg', caption: 'Emergency location map and live alert notifications.' }
              ],
              imageLayout: 'full'
            },
            {
              heading: 'Setting medication reminders',
              images: [
                { src: 'assets/cases/peakfoqus/proto-reminders.jpg', caption: 'Step-by-step medication reminder setup.' }
              ],
              imageLayout: 'full'
            }
          ]
        },
        {
          step: '05',
          accent: 'c-blue',
          heading: 'Testing, iterating & honest advice.',
          headingLight: 'When research asks you to question the hardware.',
          paragraphs: [
            'Usability testing confirmed that caregivers cared most about three things—fall detection, medication reminders, and location tracking—while seniors were reluctant to pick up their phones or learn another app. That clarity drove a focused redesign of the home screen.'
          ],
          images: [
            { src: 'assets/cases/peakfoqus/iterations.jpg', caption: 'How the caregiver home screen evolved across testing rounds.' }
          ],
          imageLayout: 'full',
          subsections: [
            {
              heading: 'Strategic recommendations we gave Peakfoqus',
              paragraphs: [
                'Just as important as the UI was being honest with the client about the real-world hardware tradeoffs we observed in testing:'
              ]
            }
          ],
          highlights: [
            {
              badge: '01 · Reality check',
              title: 'Smartwatch ergonomics for seniors',
              text: 'Seniors were intrigued by smartwatches, but deteriorating eyesight and fine motor skills made small screens tough—and the learning curve requires real onboarding.'
            },
            {
              badge: '02 · Alternatives',
              title: 'Consider iPads & Fitbits too',
              text: 'Many seniors already own and feel comfortable with iPads, while Fitbits offer water resistance, durability, and multi-day battery life.'
            },
            {
              badge: '03 · If sticking with Apple Watch',
              title: 'Long-term testing, rhymes & a better strap',
              text: 'Run extended field testing, design a senior-friendly watch strap, integrate Apple’s built-in fall alerts once available, and use playful memory tricks—like short jingles and rhymes—to help seniors remember how to trigger the emergency button.'
            }
          ]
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
