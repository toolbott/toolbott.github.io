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
      id: 'pairing-flow',
      era: 'now',
      title: 'Intelligent Eyewear Emulator Pairing',
      subtitle: 'From 20 painful steps to one flow — pairing virtual glasses with a virtual phone in Android Studio',
      company: 'Google',
      category: 'Google',
      year: '2025–2026',
      banner: 'assets/cases/pairing-flow/banner.jpg',
      summary:
        'To test a glasses app on a computer, developers pair virtual glasses with a virtual phone. XR pairing didn’t exist yet, so I designed it from scratch.',
      meta: {
        client: 'Android Developer UX · Android Studio',
        type: 'Display & Audio Intelligent Eyewear',
        role: 'Lead interaction designer'
      },
      team: ['Product', 'Engineering', 'UX research'],
      sections: [
        {
          step: '00',
          accent: 'c-purple',
          heading: 'The short version.',
          headingLight: 'Problem, approach, outcome.',
          lead:
            'To test an Intelligent Eyewear app on a computer, developers pair virtual glasses with a virtual phone. XR pairing didn’t exist yet, so I designed it from scratch. The closest precedent — Wear OS watch pairing — was notoriously painful.',
          highlights: [
            { badge: 'The problem', title: 'Most devs gave up', text: 'Research showed our closest precedent, Wear OS watch pairing, was cumbersome — most developers abandoned it.' },
            { badge: 'What I did', title: 'Designed for developers', text: 'Reframed setup around developers, not glasses consumers. 4 iterations, 2 user studies.' },
            { badge: 'The outcome', title: '6 screens, 3 clicks', text: 'Login-free pairing shipped. Partners now build and ship without hardware.' }
          ]
        },
        {
          step: '01',
          accent: 'c-purple',
          heading: 'Most developers',
          headingLight: 'abandoned the flow.',
          paragraphs: [
            'With nothing to build on, we looked at how watches pair with phones in Android Studio: <strong>20 screens</strong>, two emulators, and a Google sign-in that corporate accounts can’t do.',
            'In our benchmark study, experienced developers hit repeated crashes or quit at sign-in. One said it felt like a <strong>phishing attack</strong>.',
            'Real glasses setup was no model either: <strong>23–47 screens</strong>, built for someone unboxing new hardware.'
          ],
          callout: {
            tone: 'purple',
            label: 'Experienced Android developer · Wear OS pairing benchmark (Aug 2025)',
            text: '“If I were alone, I would have quit the process already.”'
          },
          stepBars: {
            title: 'Pairing a Wear OS emulator today',
            groups: [
              { label: 'Launch both apps', count: 2 },
              { label: 'Find the pairing assistant', note: 'hidden menu', count: 2 },
              { label: 'Sign into Google Play', note: 'corporate accounts blocked · major drop-off', count: 7, tone: 'bad' },
              { label: 'Accept terms, install app', count: 3 },
              { label: 'Bridge & verify', note: 'crashes & errors', count: 5, tone: 'bad' },
              { label: 'Factory reset', note: 'to re-pair', count: 1 }
            ]
          },
          pills: ['High drop-off', '20 screens', 'Top Wear OS pain point']
        },
        {
          step: '02',
          accent: 'c-blue',
          heading: 'Developers aren’t',
          headingLight: 'unboxing a new gadget.',
          paragraphs: [
            'The team assumed the emulator should copy real glasses setup. I pushed back: <strong>we don’t make developers sit through phone setup every time they open a phone emulator.</strong>',
            'I audited the full real-world setup — Play Store login, companion app install, Google account, terms, Bluetooth pairing, confirmation codes, streaming and media permissions, assistant setup — and asked one question of every step: <em>can it be pre-installed, skipped or automated?</em>'
          ],
          table: {
            head: ['', 'Glasses consumer', 'Developer'],
            rows: [
              ['Setup', 'Once', 'Many times a day'],
              ['Google account', 'Signed in', 'Often blocked at work'],
              ['Wants', 'A guided tour', 'To run their code']
            ]
          },
          callout: {
            tone: 'green',
            label: 'Partner developer · Wear OS developer survey',
            text: '“Setting up linking between a Wear OS emulator and an Android phone emulator currently requires a Google Play account… corporate accounts cannot be used on unmanaged devices or emulators.”'
          },
          images: [
            { src: 'assets/cases/pairing-flow/setup-audit.svg', caption: 'My audit of real glasses setup — every step pre-installed, automated or skipped. (Diagram recreated from my original working notes.)' }
          ],
          subsections: [
            {
              paragraphs: ['This side-by-side comparison got product leadership behind a <strong>developer-first flow</strong>.']
            }
          ]
        },
        {
          step: '03',
          accent: 'c-green',
          heading: 'I cut every step I could,',
          headingLight: 'then tested it.',
          paragraphs: [
            'Each iteration removed a whole category of friction. Then the same developers who had just struggled with Wear OS tried my prototype.'
          ],
          highlights: [
            { badge: 'v1', title: 'Pre-install the companion app', text: 'Everything the phone needs is already there — no store, no download.' },
            { badge: 'v2', title: 'Automate terms, permissions, pairing', text: 'One checklist wizard instead of a dozen separate prompts.' },
            { badge: 'v3', title: 'Drop Google sign-in', text: 'The step where developers quit simply disappears.' },
            { badge: 'v4', title: 'Rethink how paired devices are grouped', text: 'So a paired phone + glasses read as one setup in the device list.' }
          ],
          images: [
            { src: 'assets/cases/pairing-flow/early-wizard.svg', caption: 'Early wizard: everything pre-installed, one checklist. (Diagram recreated from my early sketches.)' }
          ],
          pills: ['“much more efficient”', '“crisp, step-by-step”', '“very quick and very like automatic”', '4 iterations', '2 user studies']
        },
        {
          step: '04',
          accent: 'c-purple',
          heading: 'Three calls',
          headingLight: 'that shaped the flow.',
          splitBlocks: [
            {
              kicker: '1 · Setup',
              title: 'How much of real setup should the emulator copy?',
              image: 'assets/cases/pairing-flow/step5-allow-permissions.webp',
              bullets: [
                '<s>Copy real glasses setup</s> (23–47 screens)',
                '✓ <strong>Pre-installed & login-free</strong> — one flow',
                '<strong>Why:</strong> sign-in was where developers quit.'
              ]
            },
            {
              kicker: '2 · Grouping — research changed my mind',
              title: 'How should paired devices show up in the device list?',
              image: 'assets/cases/pairing-flow/device-manager-nested.webp',
              bullets: [
                '<s>Flat list, like Wear OS</s>',
                '<s>Locked 1:1 bundle</s> (my own v4 idea)',
                '✓ <strong>Glasses nested under their phone</strong>',
                '<strong>Why:</strong> developers unanimously preferred nesting.'
              ]
            },
            {
              kicker: '3 · Launch',
              title: 'How should paired devices open?',
              image: 'assets/cases/pairing-flow/shipped-side-by-side.webp',
              bullets: [
                '<s>Separate tabs, one setup for all glasses</s>',
                '✓ <strong>Side by side</strong>, with separate Display and Audio setups',
                '<strong>Why:</strong> most developers wanted both devices in one view.'
              ]
            }
          ]
        },
        {
          step: '05',
          accent: 'c-blue',
          heading: 'Shipped,',
          headingLight: 'and proven by partners.',
          lead: 'Login-free pairing for Display and Audio Intelligent Eyewear, shipped in Android Studio.',
          highlights: [
            { badge: 'Unanimous', title: 'Parent-child nesting won', text: 'Developers consistently chose glasses nested under their phone.' },
            { badge: 'Validated', title: 'Strong partner satisfaction', text: 'Most early-access partners reported being satisfied with the new flow.' },
            { badge: 'Shipped', title: '6 screens, 3 clicks, no sign-in', text: 'Down from 20 screens and a blocked Google sign-in.' }
          ],
          bullets: [
            '<strong>An audio-glasses partner</strong> built and verified their app on the emulator while their own hardware wouldn’t stay connected — then launched on the Play Store.',
            '<strong>A partner developer</strong> extended their phone app to display glasses using only the emulator, at the I/O 2026 developer onboarding event.'
          ],
          callout: {
            tone: 'gold',
            label: 'Same developer, same study · Aug 2025',
            text: 'Wear OS flow: “If I were alone, I would have quit the process already.”<br>My prototype: <strong>“Much more convenient than the last time, that was a huge process.”</strong>'
          }
        },
        {
          step: '06',
          accent: 'c-green',
          heading: 'The shipped flow.',
          headingLight: '6 screens · 3 clicks · no sign-in.',
          stepBars: {
            compare: [
              { label: 'Wear OS flow', count: 20, tone: 'muted', note: '20 screens' },
              { label: 'Shipped', count: 6, tone: 'good', note: '6 screens' }
            ]
          },
          imageLayout: 'carousel',
          images: [
            { src: 'assets/cases/pairing-flow/step1-pick-phone.webp', caption: '1 · Pick a phone — one click' },
            { src: 'assets/cases/pairing-flow/step2-devices-start.webp', caption: '2 · Both devices start — automatic' },
            { src: 'assets/cases/pairing-flow/step3-pairing.webp', caption: '3 · Pairing connects — automatic' },
            { src: 'assets/cases/pairing-flow/step4-companion-app.webp', caption: '4 · Companion app opens — automatic' },
            { src: 'assets/cases/pairing-flow/step5-allow-permissions.webp', caption: '5 · Allow on the phone — one click' },
            { src: 'assets/cases/pairing-flow/step6-paired.webp', caption: '6 · Paired — one click' }
          ]
        },
        {
          step: '07',
          accent: 'c-purple',
          heading: 'Still hard,',
          headingLight: 'and what I learned.',
          columns: [
            {
              tone: 'blue',
              title: 'Still hard',
              bullets: [
                'Staying paired across updates — a recurring snag for early-access developers that’s now shaping inline pairing in Android Device Hub.'
              ]
            },
            {
              tone: 'green',
              title: 'What I learned',
              bullets: ['Test your own ideas honestly. My bundle lost — and the product is better for it.']
            }
          ],
          pills: ['✓ Shipped', 'Shaped Device Hub']
        }
      ]
    },
    {
      id: 'google-enterprise',
      title: 'Google Cloud — Internal Infrastructure Tools',
      subtitle: 'Resource management & deep infrastructure on the Unified Fulfillment & Optimization (UFO) team',
      company: 'Google Cloud',
      category: 'Google',
      year: '2019–2023',
      banner: 'assets/cases/google/banner.jpg',
      summary:
        'Internal resource management and deep infrastructure tools built on Google Cloud’s UFO team — including Resource Symphony and CRUX for Google Data Centers.',
      meta: {
        client: 'Google Cloud (UFO Team)',
        type: 'Internal Infrastructure & Resource Management',
        role: 'UX Research · Workshops · CUJs · Wireframing · Design Systems · Validation'
      },
      nda:
        'On Google Cloud’s Unified Fulfillment & Optimization (UFO) team, I designed internal resource management and deep infrastructure tools supporting the business. Due to NDA, I cannot show internal UI screens online—here is an overview of my role and design process.',
      sections: [
        {
          step: '01',
          accent: 'c-purple',
          heading: 'Two core product areas.',
          headingLight: 'Enterprise forecasting & data center operations.',
          columns: [
            {
              tone: 'purple',
              title: 'Resource Symphony',
              bullets: [
                'Used by Executives, Resource Managers, and internal personas to order, manage, monitor, and optimize internal resources across product areas.'
              ]
            },
            {
              tone: 'green',
              title: 'CRUX',
              bullets: [
                'Built for Technicians at Google Data Centers to manage maintenance and repair work orders across assets and locations.'
              ]
            }
          ]
        },
        {
          step: '02',
          accent: 'c-blue',
          heading: 'Resource Symphony.',
          headingLight: 'Unifying finance, forecasting & utilization.',
          paragraphs: [
            'Resource Symphony was an undertaking to streamline and consolidate internal finance and resource management tools. It spans a broad range of user journeys—from finance and forecasting to efficiency and utilization—and grew into an integral daily workflow that keeps Google’s product areas running smoothly.',
            'As part of a larger team of Product Designers, I owned multiple end-to-end workflows, partnering closely with cross-functional teams to shape both day-to-day usability and long-term product direction.'
          ],
          pills: [
            'User research',
            'Whiteboard sessions',
            'Design thinking workshops',
            'Wireframing & iteration',
            'Design system contributions',
            'Post-launch adoption checks'
          ]
        },
        {
          step: '03',
          accent: 'c-green',
          heading: 'CRUX — Data Center Maintenance.',
          headingLight: 'Replacing a legacy 3rd-party tool from the ground up.',
          paragraphs: [
            'CRUX was designed to replace a 3rd-party tool used by Google Data Center technicians to track maintenance work orders across hardware assets and physical locations.',
            'Partnering closely with an incredible UX researcher (Bella Chu), I started from a deeply researched design brief and collaborated end-to-end with engineering and technicians.'
          ],
          callout: {
            tone: 'gold',
            label: 'On-Site Validation',
            text: 'We took our prototypes straight into an active Google data center for an on-site design validation and usability testing workshop—making sure we were solving technicians’ real floor-level problems.'
          },
          highlights: [
            {
              title: 'CUJs anchored in real interviews',
              text: 'Translated Bella’s technician interviews into Critical User Journeys (CUJs) to align product and engineering around what mattered most.'
            },
            {
              title: 'Workshops to flows',
              text: 'Sketched UI options, site flows, and user paths directly from cross-functional design thinking workshops.'
            },
            {
              title: 'Audit through launch',
              text: 'Iterated on data-center workshop learnings, handed off redlines, ran design audits on built pages, and kept testing post-launch.'
            }
          ]
        }
      ]
    },
    {
      id: 'sap-chatbot-builder',
      title: 'Chatbot Builder',
      subtitle: 'A Conversational AI platform for enterprise teams to build their own chatbots',
      company: 'SAP',
      category: 'SAP',
      year: '2017',
      banner: 'assets/cases/chatbot/banner.jpg',
      summary:
        'Designing a Conversational AI builder at SAP’s Innovation Center Network so enterprise teams can train and launch chatbots with branching dialog flows.',
      meta: {
        client: 'SAP Innovation Center Network',
        type: 'Enterprise Conversational AI',
        role: 'Stakeholder Interviews · Design Thinking Workshops · Flows · Wireframing & Mockups'
      },
      nda:
        'While at SAP’s Innovation Center Network, I worked on internal and external Conversational AI projects. Due to NDAs, final UI wireframes and application flows are omitted, though I’m happy to discuss the work in person with permission.',
      sections: [
        {
          step: '01',
          accent: 'c-purple',
          heading: 'The goal & the team.',
          headingLight: 'Making ML and NLP approachable for enterprise builders.',
          lead:
            'Build a platform powered by machine learning and natural language processing so enterprise teams can create chatbots for their customers and employees.',
          images: [
            { src: 'assets/cases/chatbot/team.png', caption: 'The chatbot project team at SAP Innovation Center Network.' }
          ],
          imageLayout: 'full'
        },
        {
          step: '02',
          accent: 'c-blue',
          heading: 'Wrapping my head around chatbots.',
          headingLight: 'Sketching the pipeline before designing the UI.',
          paragraphs: [
            'Before jumping into screens, I talked to engineers and stakeholders across the org and spent hours sketching how chatbots are actually trained and built. That exploration turned into an end-to-end visual infographic used across the team.'
          ],
          images: [
            { src: 'assets/cases/chatbot/diagram.png', caption: 'End-to-end infographic depicting how the chatbot creation process works (tap to zoom).' }
          ],
          imageLayout: 'full'
        },
        {
          step: '03',
          accent: 'c-green',
          heading: 'Research & design thinking workshops.',
          headingLight: 'Aligning stakeholders before locking features.',
          paragraphs: [
            'We ran trend and competitive analyses alongside multiple design thinking workshops with stakeholders and engineering to map user mental models and prioritize what a chatbot creator actually needs.'
          ],
          images: [
            { src: 'assets/cases/chatbot/research-1.png', caption: 'Research synthesis and competitive landscape.' },
            { src: 'assets/cases/chatbot/research-2.jpg', caption: 'Design thinking workshop walls.' },
            { src: 'assets/cases/chatbot/research-3.jpg', caption: 'Mapping concepts with stakeholders.' }
          ]
        },
        {
          step: '04',
          accent: 'c-purple',
          heading: 'All of the flows!',
          headingLight: 'Context, memory, branching & paper prototyping.',
          paragraphs: [
            'We mapped full user journeys and application flows, then ran a focused workshop specifically to crack the dialog flow builder. To test our thinking fast, we built a paper prototype of the dialog builder and put it in front of users.'
          ],
          callout: {
            tone: 'gold',
            label: 'Dialog Builder Insights',
            text: 'Real conversations aren’t linear—our workshop surfaced three must-haves for the builder: context and memory across turns, branching dialog paths, and the ability to switch cleanly between intents.'
          },
          images: [
            { src: 'assets/cases/chatbot/flows.jpg', caption: 'Paper prototyping and dialog flow workshop.' }
          ],
          imageLayout: 'full'
        },
        {
          step: '05',
          accent: 'c-blue',
          heading: 'Wireframes & user testing.',
          headingLight: 'Validating whether the builder actually felt intuitive.',
          paragraphs: [
            'Translating every workshop insight into wireframes and mockups (under NDA), we ran usability testing sessions to see how intuitive the builder truly felt—uncovering findings that drove meaningful structural refinements.'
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
      subtitle: 'Learning & visualizing how chatbots work end-to-end',
      company: 'SAP',
      category: 'SAP',
      year: '2017',
      banner: 'assets/cases/infographic/banner.jpg',
      summary:
        'Translating a highly technical ML/NLP chatbot training pipeline into a clear, friendly visual diagram for non-technical stakeholders.',
      meta: {
        client: 'SAP Innovation Center Network',
        type: 'Visual Storytelling & Information Architecture',
        role: 'Technical Synthesis · Sketching · Infographic Design'
      },
      sections: [
        {
          step: '01',
          accent: 'c-purple',
          heading: 'The challenge.',
          headingLight: 'Making a dense ML pipeline easy to digest at a glance.',
          lead:
            'To help stakeholders understand the highly technical process of how chatbots are trained, structured, and created, SAP asked me to turn the entire pipeline into a single clear infographic.'
        },
        {
          step: '02',
          accent: 'c-blue',
          heading: 'From whiteboard chaos to clear narrative.',
          headingLight: 'Sketching until the technical steps clicked.',
          paragraphs: [
            'I started at the whiteboard with engineers to unpack every technical step, then iterated in my sketchbook to turn a tangled backend flow into a clean left-to-right story anyone in the room could follow.'
          ],
          images: [
            { src: 'assets/cases/infographic/whiteboard.jpg', caption: 'Early white-boarding sessions unpacking the NLP pipeline.' },
            { src: 'assets/cases/infographic/sketches.jpg', caption: 'Notebook sketches translating technical steps into a narrative flow.' }
          ]
        },
        {
          step: '03',
          accent: 'c-green',
          heading: 'The final outcome.',
          headingLight: 'One visual reference shared across the org.',
          images: [
            { src: 'assets/cases/infographic/final.png', caption: 'Final Chatbot Platform End-to-End Diagram (tap to zoom).' }
          ],
          imageLayout: 'full'
        }
      ]
    },
    {
      id: 'sap-kaleidoscope',
      title: 'SAP — Kaleidoscope',
      subtitle: 'Exploring Voice UI (Amazon Alexa) integration for an interactive showroom app',
      company: 'SAP',
      category: 'SAP',
      year: '2017',
      banner: 'assets/cases/kaleidoscope/banner.jpg',
      summary:
        'Exploring whether adding Amazon Alexa Voice UI to an interactive touch-screen showroom app added real user value—and discovering when to say no.',
      meta: {
        client: 'SAP Innovation Center (ICN)',
        type: 'Voice UI Exploration',
        role: 'User & Market Research · Ideation · Script Writing · Wizard-of-Oz Testing · Eng Support'
      },
      sections: [
        {
          step: '01',
          accent: 'c-purple',
          heading: 'The brief & starting point.',
          headingLight: 'Could Alexa elevate a walk-up touch screen?',
          lead:
            'Kaleidoscope was a touch UI application letting visitors at SAP’s Innovation Center browse active projects. I was asked to explore whether integrating Voice UI (Amazon Alexa) could make the experience richer.',
          paragraphs: [
            'We started by observing and interviewing visitors using the existing touch screen, pairing that with market research into how voice platforms actually work under the hood.'
          ],
          callout: {
            tone: 'purple',
            label: 'Market Research Reality',
            text: 'Some voice systems use NLP and machine learning to hold a real conversation—while others only recognize rigid, pre-programmed commands. Alexa at the time sat firmly in the command-based camp.'
          },
          images: [
            { src: 'assets/cases/kaleidoscope/research.jpg', caption: 'Observing visitors and mapping voice flows.' }
          ],
          imageLayout: 'full'
        },
        {
          step: '02',
          accent: 'c-blue',
          heading: 'Playing “Wizard of Oz”.',
          headingLight: 'Role-playing Alexa to discover what people actually wanted.',
          paragraphs: [
            'Before writing code, we ran exploratory sessions where we role-played Alexa ourselves. Watching how visitors naturally wanted to talk to the screen gave us a clear ideal wishlist:'
          ],
          pills: [
            'Greet nearby visitors to draw them in',
            'Make the app’s purpose obvious upfront',
            'Act as a conversational help guide',
            'Support voice navigation end-to-end'
          ]
        },
        {
          step: '03',
          accent: 'c-green',
          heading: 'Scripted testing & real friction.',
          headingLight: 'Putting a low-fi Alexa prototype in front of visitors.',
          imagesFirst: true,
          images: [
            { src: 'assets/cases/kaleidoscope/testing.jpg', caption: 'User testing our Alexa conversation script with a low-fidelity prototype.' }
          ],
          imageLayout: 'full',
          paragraphs: [
            'We drafted an Alexa conversation script and ran low-fidelity usability tests—planning for weekly validation as engineering built it. Testing immediately surfaced six clear realities:'
          ],
          highlights: [
            {
              title: 'The name tripped voice recognition',
              text: 'Neither “Kaleidoscope” nor “Kali” worked reliably with Alexa’s speech recognition.'
            },
            {
              title: 'A guide, not a tap replacement',
              text: 'Visitors saw Alexa as an occasional guide—they had zero desire to speak commands for actions faster with a quick tap.'
            },
            {
              title: 'One strike and users gave up',
              text: 'If Alexa missed or misunderstood a command on the first try, visitors rarely bothered speaking to it again.'
            },
            {
              title: 'Constant re-activation broke flow',
              text: 'Having to re-trigger the Alexa skill repeatedly in a single session felt jarring, and first-time visitors needed much stronger onboarding.'
            }
          ]
        },
        {
          step: '04',
          accent: 'c-purple',
          heading: 'The honest call.',
          headingLight: 'Knowing when not to ship a feature.',
          paragraphs: [
            'Because first-time showroom visitors “happen upon” the screen—and Alexa couldn’t initiate conversations, maintain a session without re-activation, or handle open NLP—we stepped back and asked the hardest UX question: what value is this actually adding?'
          ],
          callout: {
            tone: 'gold',
            label: 'Outcome',
            text: 'In the end, we chose to de-prioritize the voice integration in favor of higher-value work—saving engineering months on a feature users didn’t truly need.'
          }
        }
      ]
    },
    {
      id: 'whitehat-sentinel',
      title: 'WhiteHat Sentinel',
      subtitle: 'Web Application Security (SAST & DAST) for security teams and developers',
      company: 'WhiteHat Security',
      category: 'WhiteHat Security',
      year: '2017–2019',
      banner: 'assets/cases/sentinel/banner.jpg',
      summary:
        'Designing new capabilities for a mature 10–15 year old security platform used daily by security teams and developers to catch web vulnerabilities.',
      meta: {
        client: 'WhiteHat Security',
        type: 'Enterprise Web Security (SAST & DAST)',
        role: 'User Research · Brainstorming · Sketching · Wireframes & Mockups · Usability Testing'
      },
      nda:
        'Due to NDA, wireframes and UI artifacts cannot be shown here, though I am always happy to walk through my process and learnings upon request.',
      sections: [
        {
          step: '01',
          accent: 'c-purple',
          heading: 'The product & its users.',
          headingLight: 'High-stakes security workflows with 15 years of history.',
          lead:
            'Sentinel is a SAST (Static Application Security Testing) and DAST (Dynamic Application Security Testing) platform that lets companies scan web applications for vulnerabilities both before and after launch.',
          paragraphs: [
            'Its primary users—security teams and developers—were deeply passionate and involved. In security, unexpected disruptions are costly, and even a sudden UI shift can slow down critical work.'
          ]
        },
        {
          step: '02',
          accent: 'c-blue',
          heading: 'How I worked inside a 15-year-old codebase.',
          headingLight: 'From roadmap request to post-launch monitoring.',
          highlights: [
            {
              title: 'Start with the “why” & the history',
              text: 'Whenever a roadmap feature came from my PM, I met with engineering leads, security experts, and customer success managers to understand why past decisions were made over the previous 10–15 years and how they shaped today’s constraints.'
            },
            {
              title: 'Sketch early with engineering in the room',
              text: 'I brought engineers into early white-boarding and sketching sessions—critical for navigating technical restrictions, earning buy-in, and tapping into their great problem-solving ideas.'
            },
            {
              title: 'Iterate in the open & test with users',
              text: 'Moved from rough sketches into wireframes and high-fidelity mockups, sharing progress constantly with the team and validating with real users along the way.'
            },
            {
              title: 'Stay close past launch',
              text: 'Partnered tightly with engineering through implementation, then monitored post-release feedback with customer service so we could act quickly whenever users hit friction.'
            }
          ]
        },
        {
          step: '03',
          accent: 'c-green',
          heading: 'The biggest takeaway.',
          headingLight: 'Separating one loud voice from the majority.',
          paragraphs: [
            'Having an engaged, vocal user base made recruiting for research and testing a dream—but it also taught me one of the most valuable lessons of my UX career.'
          ],
          callout: {
            tone: 'gold',
            label: 'Career Lesson',
            text: 'Always pause and ask your PM why a sudden requirement appeared: was there one extra-loud user making their opinion known? Do other users share it? How does it tie to business goals—and are we risking hurting the vast majority to satisfy a vocal few?'
          }
        }
      ]
    },
    {
      id: 'whitehat-scout',
      title: 'WhiteHat Scout',
      subtitle: 'Static Application Security Testing built for agile developers',
      company: 'WhiteHat Security',
      category: 'WhiteHat Security',
      year: '2018',
      banner: 'assets/cases/scout/banner.jpg',
      summary:
        'Helping developers make security scanning an early, painless habit inside agile workflows—and learning the hard truth about behavior change.',
      meta: {
        client: 'WhiteHat Security',
        type: 'Developer Security Tool (SAST)',
        role: 'Wireframing · Engineering Partnership · User Interviews & Testing · Adoption Strategy'
      },
      nda: 'Due to NDA, wireframes and UI artifacts cannot be shown here, though I am happy to discuss my process and learnings upon request.',
      sections: [
        {
          step: '01',
          accent: 'c-purple',
          heading: 'The goal.',
          headingLight: 'Making security an early, painless developer habit.',
          lead:
            'Scout was built so developers could quickly check their own code for vulnerabilities on an ongoing basis—fitting naturally into agile development cycles instead of waiting for late-stage security reviews.',
          pills: [
            'Wireframes from research & requirements',
            'Close engineering implementation',
            'Developer interviews & usability testing',
            'Team adoption brainstorming'
          ]
        },
        {
          step: '02',
          accent: 'c-blue',
          heading: 'What I learned.',
          headingLight: 'The hard truth about behavior change & upfront research.',
          callout: {
            tone: 'gold',
            label: 'Key Lesson',
            text: 'Changing deeply ingrained developer workflows is hard—and thorough upfront research is non-negotiable. Earlier research would have surfaced real-world blockers right away, like developers not having permission to upload confidential code to an external web tool.'
          },
          paragraphs: [
            'That experience permanently shaped how I approach developer tools today: understand trust boundaries, permissions, and existing habits before designing a single screen.'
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
