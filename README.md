<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:081E29,50:115E59,100:0F766E&height=220&section=header&text=FLUENTA&fontSize=72&fontColor=FFFFFF&animation=fadeIn&fontAlignY=38&desc=Intelligence%20Beyond%20Language%20Barriers&descAlignY=60&descSize=18" width="100%"/>

### ᱥᱟᱱᱛᱟᱲᱤ · हिन्दी · English

**One platform. Multiple languages. Equal opportunities.**

![SIH](https://img.shields.io/badge/SMART_INDIA_HACKATHON-2026-0F766E?style=for-the-badge)
![Domain](https://img.shields.io/badge/DOMAIN-MULTILINGUAL_AI-164E63?style=for-the-badge)
![Focus](https://img.shields.io/badge/FOCUS-INCLUSIVE_EDUCATION-115E59?style=for-the-badge)

<br/>

<a href="https://fluenta-2026.netlify.app/">
<img src="https://img.shields.io/badge/EXPLORE_FLUENTA-LIVE_EXPERIENCE-0F766E?style=for-the-badge&logo=netlify&logoColor=white"/>
</a>

<br/><br/>

[Vision](#vision) ·
[Capabilities](#capabilities) ·
[Architecture](#architecture) ·
[Engineering](#engineering) ·
[Research](#research-direction) ·
[Installation](#installation)

</div>

---

## Vision

> Language should never determine a learner's
> access to knowledge.

Fluenta is a multilingual education and translation
platform developed for Smart India Hackathon 2026,
exploring the intersection of low-resource language
technology, human-centric computing and inclusive
digital education.

With an initial focus on Hindi and Santhali,
Fluenta brings linguistic accessibility,
interactive learning and community-driven language
resources into a unified digital environment.

The project envisions a future in which indigenous
languages are not merely preserved, but actively
integrated into modern educational technology.

<div align="center">

| **02** | **03** | **01** |
|:---:|:---:|:---:|
| Core Languages | Writing Systems | Unified Platform |

</div>

---

## The Challenge

```text
Underrepresented Languages
            |
            v
Limited Digital Learning Resources
            |
            v
Language Barriers in Primary Education
            |
            v
Reduced Educational Accessibility
```

Fluenta approaches this challenge through
mother-tongue-oriented learning, multilingual
interfaces and accessible linguistic resources.

---

## Capabilities

<table>
<tr>
<td width="50%" valign="top">

### 01 / Translation

<img src="assets/images/tile_translator.png" width="100%"/>

Hindi–Santhali translation interfaces designed
to facilitate cross-language communication.

</td>
<td width="50%" valign="top">

### 02 / Interactive Learning

<img src="assets/images/tile_lessons.png" width="100%"/>

Bilingual educational resources supporting
mother-tongue-based learning experiences.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 03 / Linguistic Resources

<img src="assets/images/tile_phrasebook.png" width="100%"/>

Digital phrasebooks and regional-language
resources for practical communication.

</td>
<td width="50%" valign="top">

### 04 / Gamified Education

<img src="assets/images/tile_quest.png" width="100%"/>

Interactive learning activities designed
to encourage learner engagement.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 05 / Community Intelligence

<img src="assets/images/tile_contribute.png" width="100%"/>

Community-oriented interfaces for contributing
and expanding linguistic resources.

</td>
<td width="50%" valign="top">

### 06 / Educator Insights

<img src="assets/images/tile_dashboard.png" width="100%"/>

Teacher-facing interfaces supporting
educational monitoring and learning insights.

</td>
</tr>
</table>

---

## Architecture

The following diagram presents the conceptual
architecture of the Fluenta platform.

```mermaid
flowchart TD

    U["Learners · Educators · Communities"]
    U --> UI["Fluenta Experience Layer"]

    UI --> T["Translation"]
    UI --> L["Interactive Learning"]
    UI --> P["Digital Phrasebook"]
    UI --> Q["Gamified Activities"]
    UI --> C["Community Contributions"]
    UI --> D["Educator Dashboard"]

    T --> R["Linguistic Resources"]
    L --> R
    P --> R
    Q --> R

    UI --> API["Node.js / Express Backend"]

    API --> F["File Handling"]
    API --> CM["Contribution Management"]

    classDef primary fill:#0f766e,color:#fff,stroke:#14b8a6
    classDef secondary fill:#164e63,color:#fff,stroke:#22d3ee
    classDef resource fill:#134e4a,color:#fff,stroke:#5eead4

    class U,UI primary
    class T,L,P,Q,C,D secondary
    class R,API,F,CM resource
```

---

## Engineering

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)

</div>

| Engineering Layer | Implementation |
|---|---|
| Presentation | HTML5, CSS3 |
| Application Logic | JavaScript |
| Server Runtime | Node.js |
| Backend Framework | Express.js |
| API Middleware | CORS |
| File Processing | Multer |
| Linguistic Resources | JavaScript-based language data |
| Frontend Deployment | Netlify |
| Version Control | Git and GitHub |

### Design Principles

- Modular application architecture
- Language-oriented resource organisation
- Human-centric interface design
- Accessible educational interactions
- Extensible multilingual capabilities

---

## Repository Anatomy

```text
Fluenta-Multilingual-AI/
│
├── assets/              # Visual resources
├── contributions/       # Contribution-related resources
├── data/                # Linguistic and learning data
├── modules/             # Functional application modules
│
├── app.js               # Application logic
├── index.html           # Main web interface
├── index.css            # Visual styling
├── server.js            # Express backend
│
├── package.json         # Project configuration
├── package-lock.json    # Dependency lockfile
├── walkthrough.md       # Project documentation
├── .gitignore
└── README.md
```

---

## Research Direction

Fluenta provides a platform for exploring
research challenges in multilingual computing
and educational accessibility.

| Research Area | Potential Investigation |
|---|---|
| Low-Resource NLP | Translation under limited linguistic data |
| Multilingual Computing | Cross-language and cross-script interaction |
| Speech Processing | Regional-language speech interfaces |
| Human-Centric AI | Accessible and inclusive interaction design |
| Educational Technology | Mother-tongue-oriented digital learning |
| Language Preservation | Community-driven linguistic resources |

### Proposed Evaluation Framework

Future experimental evaluation may investigate:

- Translation accuracy and semantic consistency
- Coverage of regional-language vocabulary
- Cross-script usability
- Speech recognition performance
- Learner engagement and accessibility
- Performance under limited connectivity

These are proposed research directions,
not completed experimental results.

---

## Installation

### Prerequisites

- Node.js
- npm
- Git
- Modern web browser

### Local Setup

```bash
git clone https://github.com/tejaswinachiyar/Fluenta-Multilingual-AI.git

cd Fluenta-Multilingual-AI

npm ci

npm start
```

Refer to the server terminal output for the
local address and port.

### Live Experience

The deployed frontend can be explored at:

https://fluenta-2026.netlify.app/

---

## Beyond the Prototype

- Advanced multilingual model integration
- Expansion to additional indigenous languages
- Context-aware translation
- Improved speech recognition and synthesis
- Community-validated linguistic datasets
- Offline-first learning enhancements
- Systematic translation benchmarking
- Personalised educational experiences

---

## Origin

**Smart India Hackathon 2026**

Fluenta was developed as a collaborative
student innovation initiative addressing
language barriers and educational accessibility.

Acknowledgement to all team members who
contributed to its conceptualisation, design
and implementation.

---

<div align="center">

### Language is identity.
### Education is opportunity.
### Technology should connect both.

**FLUENTA**

*Engineering intelligence for linguistic inclusion.*

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:081E29,50:115E59,100:0F766E&height=120&section=footer" width="100%"/>

</div>
