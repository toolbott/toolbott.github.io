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
      subtitle: 'Giving the League of Women Voters a platform to digitally engage their constituents',
      company: 'General Assembly',
      category: 'General Assembly',
      year: '2016',
      banner: 'assets/cases/lwv/banner.jpg',
      summary:
        'Designing “Making Democracy Work”—a mobile storytelling platform giving constituents a voice and helping the League understand real-world impact.',
      meta: {
        type: 'Student Project at General Assembly (Hypothetical)',
        client: 'The League of Women Voters',
        role: 'Ideation · Persona creation · Interaction Design · Prototyping · Wireframing'
      },
      sections: [
        {
          heading: 'Project Brief',
          lead:
            'To better gauge the interests of their constituents and understand the impact of certain issues on their lives, the League wants a digital platform through which members can share their stories.'
        },
        {
          heading: 'Solution',
          paragraphs: [
            'A mobile application which allows users to share their personal stories related to certain causes. This will help give them a voice and a community, and enable the League to better understand and connect with its constituents.'
          ],
          images: [
            { src: 'assets/cases/lwv/solution.jpg', caption: 'Key screens of the Making Democracy Work mobile storytelling app.' }
          ],
          imageLayout: 'full',
          subsections: [
            {
              heading: 'Features',
              bullets: [
                'Platform for sharing stories in video, audio or written format',
                'Educating users on causes championed by the League',
                'Allowing users to connect and help each other'
              ]
            }
          ]
        },
        { divider: 'Process' },
        {
          heading: 'Research',
          imagesFirst: true,
          images: [
            { src: 'assets/cases/lwv/personas-team.jpg', caption: 'Persona notes and early synthesis.' },
            { src: 'assets/cases/lwv/alice-leoul.jpg', caption: 'Synthesizing research findings on the wall.' },
            { src: 'assets/cases/lwv/postit-discussion.jpg', caption: 'Group post-it discussion and affinity mapping.' },
            { src: 'assets/cases/lwv/ray-working.jpg', caption: 'Mapping research insights with the team.' }
          ],
          imageLayout: 'quad',
          subsections: [
            {
              heading: 'Primary Research',
              bullets: [
                '<strong>Interviews:</strong> Female activists who talked about struggles faced fighting for their causes.',
                '<strong>Survey:</strong> To better gauge people’s awareness of the League. We learned that from those who know of the League, a large percent are under the impression that it caters exclusively to women.'
              ],
              images: [
                { src: 'assets/cases/lwv/primary-research.jpg', caption: 'Survey breakdown of awareness and gender perception of the League.' }
              ],
              imageLayout: 'full'
            },
            {
              heading: 'Secondary Research',
              bullets: [
                '<strong>Comparative analysis:</strong> Studied constituent interaction and social media presence of organizations like “Asian American Legal Defense and Education Fund” and “Rock The Vote”.',
                '<strong>Examined the League’s existing online presence:</strong> Unclear objectives and role, and decline in site visits in recent months — which is alarming considering that it is an election year.'
              ],
              images: [
                { src: 'assets/cases/lwv/secondary-research.jpg', caption: 'Website engagement metrics and traffic trends.' }
              ],
              imageLayout: 'full'
            }
          ]
        },
        {
          heading: 'Personas',
          paragraphs: ['Three main users emerged from our research:'],
          bullets: [
            'The enthusiastic activist, wanting to make a difference in the world',
            'The person directly affected by the issues being championed',
            'Individual seeking information on the causes'
          ],
          images: [
            { src: 'assets/cases/lwv/personas-chart.jpg', caption: 'Key personas — Sarah, Catherine, and Luke — and their engagement arcs.' }
          ],
          imageLayout: 'full'
        },
        {
          heading: 'User Journey Through App',
          images: [
            { src: 'assets/cases/lwv/user-journey.jpg', caption: 'Catherine’s journey through the app, starting at the home screen.' }
          ],
          imageLayout: 'full'
        },
        {
          heading: 'Inspiration from Successful Sharing Platforms',
          images: [
            { src: 'assets/cases/lwv/inspiration.jpg', caption: 'Studying how Facebook, Instagram, Humans of NY, and Taktica drive sharing and engagement.' }
          ],
          imageLayout: 'full'
        },
        {
          heading: 'Changes Based on User Testing',
          imagesFirst: true,
          images: [
            { src: 'assets/cases/lwv/testing-changes.jpg', caption: 'Paper wireframes and live usability testing sessions.' }
          ],
          imageLayout: 'full',
          highlights: [
            {
              title: 'More Focus',
              text: 'In our original idea, the app allowed for people to post about any issues they had. However, we decided to restrict story topics to the causes that were currently of interest to the League.'
            },
            {
              title: 'Enabling Comments',
              text: 'Users desired a means to comment, connect and help one another. We originally didn’t include this feature to avoid cyber bullying.'
            },
            {
              title: 'Enabling Sharing',
              text: 'Users wanted to share posts with friends and family outside the app community. We realized that this would help generate more traction for the cause, and rally support from people not directly affected by the issue. This is based on the hypothesis that a person is more likely to get involved when an issue affects someone they know.'
            },
            {
              title: 'Resolved Heuristic Problems',
              text: 'We discovered and resolved issues regarding “clickability”, “visibility” and functionality of design elements.'
            },
            {
              title: 'The Name of the App',
              text: 'Since research showed that “League of Women Voters” was misleading, we chose to advise the client to call the app by the League’s slogan: “Making Democracy Work”. This is in line with the League’s agenda and is a very powerful phrase that makes a big impression.'
            }
          ]
        },
        {
          heading: 'Iterations',
          images: [
            { src: 'assets/cases/lwv/iterations.jpg', caption: 'Screen-by-screen design iterations and the shift to “Making Democracy Work”.' }
          ],
          imageLayout: 'full'
        },
        {
          heading: 'Future Possibilities',
          images: [
            { src: 'assets/cases/lwv/future.png', caption: 'Flagging/moderation, search & filtering, and live pop-up recording booths at events.' }
          ],
          imageLayout: 'full'
        }
      ],
      team: ['Batool Husain', 'Alice Fu', 'Leoul Samson', 'Raymond Hsia']
    },
    {
      id: 'peakfoqus',
      title: 'Project: Peakfoqus',
      subtitle: 'Designing a smart solution to connect seniors with caregivers',
      company: 'General Assembly',
      category: 'General Assembly',
      year: '2016',
      banner: 'assets/cases/peakfoqus/banner.jpg',
      summary:
        'Empowering independent seniors to age in place while giving caregivers peace of mind around medication, heart rate, and emergencies.',
      meta: {
        type: 'Student Project at General Assembly',
        client: 'Peakfoqus',
        role: 'Ideation · Persona creation · Interaction Design · Paper prototyping · Wireframing'
      },
      sections: [
        {
          heading: 'Project Brief',
          lead:
            'Create a smart solution for independent seniors to connect with their caregivers. Provide them with the assistance they require while empowering them to live independently.'
        },
        {
          heading: 'Solution',
          paragraphs: [
            'We designed a system where the caregivers would have a mobile app that linked up to a smartwatch app used by the senior:'
          ],
          splitBlocks: [
            {
              title: 'Mobile app for Caretakers',
              image: 'assets/cases/peakfoqus/caretaker-app.jpg',
              bullets: [
                'Managing medication/appointment schedule',
                'Setting up medication reminders',
                'Tracking location',
                'Sending text messages and stickers',
                'Tracking heart rate',
                'Receiving alerts on senior’s health, safety and medicine intake'
              ]
            },
            {
              title: 'Smart Watch app for Seniors',
              image: 'assets/cases/peakfoqus/watch-app.jpg',
              bullets: [
                'Reminders for medication and appointments',
                'Alerts for low battery, too much distance from phone',
                'Reminder to put watch on again after charging',
                'Ability to receive text and sticker messages from loved ones',
                'Ability to send a sticker or message from templates',
                'Emergency 911 button (built-in)'
              ]
            }
          ]
        },
        { divider: 'Process' },
        {
          heading: 'Research',
          subsections: [
            {
              heading: '1) Competitive Analysis',
              paragraphs: [
                'We conducted market research on health apps and senior wearable devices.'
              ],
              images: [
                { src: 'assets/cases/peakfoqus/competitive.jpg', caption: 'Competitive landscape of senior health wearables and caregiver apps.' }
              ],
              imageLayout: 'full'
            },
            {
              heading: '2) Surveys & Interviews',
              paragraphs: [
                'We surveyed and interviewed both aging-in-place seniors and their family caregivers to understand daily routines, pain points, and attitudes toward wearable technology.'
              ]
            },
            {
              heading: '3) Creating Personas',
              images: [
                { src: 'assets/cases/peakfoqus/personas.jpg', caption: 'Three personas: Gladys (independent senior), Nancy (caregiver), and Sara (caregiver).' }
              ],
              imageLayout: 'full'
            }
          ],
          columns: [
            {
              title: 'Research Insights — Aging-in-place Seniors',
              bullets: [
                'Value independence',
                'Dislike wearing pendants/specialized devices',
                'Want to feel technologically relevant',
                'Intrigued by smart watches'
              ]
            },
            {
              title: 'Research Insights — Caregivers',
              bullets: [
                'Want to keep a check on seniors’ medicine intake',
                'Location tracking for emergencies',
                'Being able to reach them easily',
                'Don’t want another social media/messaging app'
              ]
            }
          ]
        },
        {
          heading: 'Ideation & Feature Prioritization',
          images: [
            { src: 'assets/cases/peakfoqus/ideation-1.jpg', caption: 'Sticky-note ideation and feature mapping with the team.' },
            { src: 'assets/cases/peakfoqus/ideation-2.jpg', caption: 'Prioritizing core senior and caregiver workflows.' }
          ]
        },
        {
          heading: 'Early Sketches',
          images: [
            { src: 'assets/cases/peakfoqus/sketch-1.jpg', caption: 'Early UI exploration sketches.' },
            { src: 'assets/cases/peakfoqus/sketch-2.jpg', caption: 'Exploring caregiver dashboard layouts.' },
            { src: 'assets/cases/peakfoqus/sketch-reminders-1.jpg', caption: 'Medication reminders flow sketch (part 1).' },
            { src: 'assets/cases/peakfoqus/sketch-reminders-2.jpg', caption: 'Medication reminders flow sketch (part 2).' }
          ],
          imageLayout: 'quad'
        },
        {
          heading: 'Final Concept',
          images: [
            { src: 'assets/cases/peakfoqus/final-concept.jpg', caption: 'Hand-drawn storyboard illustrating the smartwatch-to-caregiver connection.' }
          ],
          imageLayout: 'full'
        },
        {
          heading: 'Prototype',
          vimeo: 'https://player.vimeo.com/video/176713686',
          subsections: [
            {
              heading: 'Home page: Important information at first glance',
              paragraphs: [
                'Medical data and messaging screen are one tap away for quick access.'
              ],
              images: [
                { src: 'assets/cases/peakfoqus/proto-home.jpg', caption: 'Home screen connecting messaging, daily overview, and medical data.' }
              ],
              imageLayout: 'full'
            },
            {
              heading: 'Medicine intake & emergency location',
              paragraphs: [
                'Loved ones can keep track of seniors’ medicine intake, and detect location during emergencies.'
              ],
              images: [
                { src: 'assets/cases/peakfoqus/proto-meds.jpg', caption: 'Emergency location map and live alert notifications.' }
              ],
              imageLayout: 'full'
            },
            {
              heading: 'Setting reminders for medication',
              images: [
                { src: 'assets/cases/peakfoqus/proto-reminders.jpg', caption: 'Step-by-step medication reminder setup flow.' }
              ],
              imageLayout: 'full'
            }
          ]
        },
        {
          heading: 'User Testing Insights',
          bullets: [
            'Features important to users: Fall detection, Medication Reminders, Location Tracking.',
            'Seniors not eager to use their phones, or learn a new app.',
            'Various changes needed to UI for clarity and usability.',
            'Home screen optimization required.'
          ]
        },
        {
          heading: 'Iterations',
          paragraphs: [
            'Sample of iterative process: The evolution of the home screen.'
          ],
          images: [
            { src: 'assets/cases/peakfoqus/iterations.jpg', caption: 'How the caregiver home screen evolved across testing rounds.' }
          ],
          imageLayout: 'full'
        },
        {
          heading: 'Conclusions and Recommendations',
          subsections: [
            {
              heading: '1) Seniors and smartwatches',
              bullets: [
                'Interested in watch, but can they comfortably use it? (Issues like deteriorating sight and motor skills were common)',
                'They need convincing to adopt a new device, and learning curve is high.'
              ]
            },
            {
              heading: '2) Look into other devices, such as:',
              bullets: [
                '<strong>iPads:</strong> Seniors are already using them.',
                '<strong>Fitbits:</strong> Water resistant and durable, and have a long battery life.'
              ]
            },
            {
              heading: '3) If client decides to stick with smart watch:',
              bullets: [
                'Long term testing recommended to evaluate seniors’ usage of watch.',
                'Help seniors learn how to use emergency button on watch: We suggest utilizing memory tricks like creating jingles and rhymes to help seniors remember functionality.',
                'Since we are working with the Apple Watch, if/when Apple launches the built-in fall alert feature, steps should be taken to incorporate fall alerts into the mobile app.',
                'A senior-friendly watch strap should be designed.'
              ]
            }
          ]
        }
      ],
      team: ['Batool Husain', 'Carolina Yeomans', 'Gladia Castro']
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
