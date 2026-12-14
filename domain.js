
const domains = {

    "computer-science": {
        title: "Computer Science Engineering",
        description: "Explore the foundations of computing, software development, algorithms and the technologies powering the digital world.",
        overview: "Computer Science Engineering focuses on designing, developing and understanding computer systems and software. It combines logical thinking, mathematics and programming to solve real-world problems.",
        areas: [
            "Programming",
            "Data Structures and Algorithms",
            "Software Engineering",
            "Cybersecurity",
            "Cloud Computing",
            "Operating Systems",
            "Database Systems",
            "Computer Networks"
        ],
        careers: [
            ["Software Engineer", "Design and develop software applications and systems."],
            ["Cybersecurity Analyst", "Help identify vulnerabilities and protect digital systems."],
            ["Backend Developer", "Build the server-side logic and databases behind applications."],
            ["Systems Engineer", "Work with computer infrastructure and complex systems."]
        ],
        skills: [
            "Python", "Java", "C/C++", "Data Structures",
            "Problem Solving", "SQL", "Git and GitHub"
        ],
        projects: [
            ["Student Management System", "Create an application to manage student information, attendance and academic records."],
            ["Personal Portfolio Website", "Build a website to showcase your projects, skills and achievements."],
            ["Password Strength Checker", "Create a beginner-friendly program that evaluates password strength."]
        ]
    },

    "information-science": {
        title: "Information Science Engineering",
        description: "Discover how data, software and information systems help organisations make better decisions.",
        overview: "Information Science Engineering combines computing, information management and software development. It focuses on collecting, organising, processing and securing information.",
        areas: [
            "Database Management",
            "Data Analytics",
            "Information Systems",
            "Web Technologies",
            "Cloud Computing",
            "Artificial Intelligence",
            "Cybersecurity",
            "Software Development"
        ],
        careers: [
            ["Data Analyst", "Interpret information and identify useful patterns."],
            ["Database Administrator", "Manage and maintain databases."],
            ["Business Intelligence Developer", "Build systems that support data-driven decisions."],
            ["Information Systems Engineer", "Develop and maintain organisational information systems."]
        ],
        skills: [
            "Python", "SQL", "Java", "Statistics",
            "Data Visualisation", "Database Design", "Communication"
        ],
        projects: [
            ["Expense Analytics Dashboard", "Analyse expenses and display useful patterns through charts."],
            ["Library Management System", "Create a system to manage books, users and borrowing records."],
            ["Student Performance Analyser", "Explore student performance using basic data analysis."]
        ]
    },

    "ai-ml": {
        title: "Artificial Intelligence and Machine Learning",
        description: "Explore intelligent systems that learn from data, recognise patterns and assist humans in solving complex problems.",
        overview: "Artificial Intelligence aims to build systems capable of performing tasks that usually require human intelligence. Machine Learning is a branch of AI that allows systems to learn patterns from data.",
        areas: [
            "Machine Learning",
            "Deep Learning",
            "Natural Language Processing",
            "Computer Vision",
            "Generative AI",
            "Reinforcement Learning",
            "Robotics",
            "Data Science"
        ],
        careers: [
            ["Machine Learning Engineer", "Build and improve systems that learn from data."],
            ["AI Researcher", "Investigate new methods and approaches in artificial intelligence."],
            ["Computer Vision Engineer", "Develop systems that interpret images and videos."],
            ["Data Scientist", "Use statistics and computing to extract insights from data."]
        ],
        skills: [
            "Python", "Linear Algebra", "Statistics",
            "Machine Learning", "Data Analysis", "PyTorch", "SQL"
        ],
        projects: [
            ["House Price Predictor", "Build a simple machine learning model that estimates house prices using sample data."],
            ["Handwritten Digit Recognition", "Explore how a model can identify handwritten numbers."],
            ["Movie Recommendation System", "Create a basic recommendation system using movie preferences."]
        ]
    },

    "ece": {
        title: "Electronics and Communication Engineering",
        description: "Discover the technology behind electronic devices, communication networks, embedded systems and modern electronics.",
        overview: "Electronics and Communication Engineering focuses on electronic circuits, signals, communication systems and hardware technologies used in everyday devices.",
        areas: [
            "Digital Electronics",
            "Analog Circuits",
            "Communication Systems",
            "Signal Processing",
            "Embedded Systems",
            "VLSI Design",
            "Internet of Things",
            "Wireless Networks"
        ],
        careers: [
            ["Embedded Systems Engineer", "Develop software and hardware for electronic devices."],
            ["VLSI Design Engineer", "Work on the design of integrated circuits and chips."],
            ["Communication Engineer", "Develop and maintain communication technologies."],
            ["Electronics Engineer", "Design, test and improve electronic systems."]
        ],
        skills: [
            "Circuit Design", "Digital Electronics", "C Programming",
            "Microcontrollers", "Signal Processing", "Verilog", "Python"
        ],
        projects: [
            ["Digital Stopwatch", "Build a basic stopwatch using digital logic concepts."],
            ["Smart Dustbin", "Explore sensors and microcontrollers to automate a dustbin."],
            ["Temperature Monitoring System", "Measure and display temperature using a sensor."]
        ]
    },

    "electrical": {
        title: "Electrical and Electronics Engineering",
        description: "Understand the systems that generate, distribute and control electrical energy.",
        overview: "Electrical and Electronics Engineering deals with electrical power, machines, control systems and electronic technologies. It plays an important role in energy, automation and infrastructure.",
        areas: [
            "Power Systems",
            "Electrical Machines",
            "Control Systems",
            "Power Electronics",
            "Renewable Energy",
            "Electric Vehicles",
            "Automation",
            "Smart Grids"
        ],
        careers: [
            ["Electrical Design Engineer", "Design electrical systems and components."],
            ["Power Systems Engineer", "Work with electricity generation and distribution."],
            ["Control Systems Engineer", "Develop systems that control machines and processes."],
            ["EV Systems Engineer", "Work on electrical technologies used in electric vehicles."]
        ],
        skills: [
            "Circuit Analysis", "Electrical Machines", "MATLAB",
            "Power Electronics", "Control Systems", "Programming"
        ],
        projects: [
            ["Automatic Street Light", "Explore how sensors can control street lighting."],
            ["Solar Energy Monitor", "Create a simple system to monitor solar energy output."],
            ["Basic Motor Control", "Study how electrical signals can control a motor."]
        ]
    },

    "mechanical": {
        title: "Mechanical Engineering",
        description: "Explore the design, manufacturing and operation of machines, mechanical systems and physical products.",
        overview: "Mechanical Engineering applies principles of physics, mathematics and materials science to design and improve machines, structures and mechanical processes.",
        areas: [
            "Machine Design",
            "Thermodynamics",
            "Manufacturing",
            "Robotics",
            "Fluid Mechanics",
            "Automotive Engineering",
            "CAD and Simulation",
            "Materials Engineering"
        ],
        careers: [
            ["Design Engineer", "Create and improve mechanical products and components."],
            ["Automotive Engineer", "Work on vehicle design and engineering systems."],
            ["Robotics Engineer", "Design mechanical and robotic systems."],
            ["Manufacturing Engineer", "Improve production processes and manufacturing systems."]
        ],
        skills: [
            "Engineering Drawing", "CAD", "Thermodynamics",
            "Material Science", "MATLAB", "Problem Solving"
        ],
        projects: [
            ["Mini Robotic Arm", "Explore basic mechanical movement and simple control systems."],
            ["CAD Model of a Gearbox", "Design a basic mechanical assembly using CAD software."],
            ["Mini Wind Turbine", "Study how wind energy can be converted into mechanical energy."]
        ]
    },

    "civil": {
        title: "Civil Engineering",
        description: "Discover how engineers plan, design and build the infrastructure that shapes our communities.",
        overview: "Civil Engineering focuses on the design, construction and maintenance of infrastructure such as buildings, bridges, roads, water systems and transportation networks.",
        areas: [
            "Structural Engineering",
            "Transportation Engineering",
            "Geotechnical Engineering",
            "Environmental Engineering",
            "Construction Management",
            "Water Resources",
            "Surveying",
            "Smart Cities"
        ],
        careers: [
            ["Structural Engineer", "Analyse and design safe structures."],
            ["Transportation Engineer", "Plan and improve transportation systems."],
            ["Environmental Engineer", "Work on environmental protection and sustainable infrastructure."],
            ["Construction Project Engineer", "Coordinate engineering and construction activities."]
        ],
        skills: [
            "AutoCAD", "Structural Analysis", "Surveying",
            "Project Management", "Mathematics", "Environmental Science"
        ],
        projects: [
            ["Bridge Design Model", "Create a small model to explore structural concepts."],
            ["Rainwater Harvesting Model", "Design a basic system for collecting and storing rainwater."],
            ["Traffic Flow Study", "Observe and analyse traffic patterns using sample data."]
        ]
    },

    "aerospace": {
        title: "Aerospace Engineering",
        description: "Explore aircraft, spacecraft, propulsion systems and the engineering behind flight and space exploration.",
        overview: "Aerospace Engineering focuses on the design, development and testing of aircraft and spacecraft. It combines aerodynamics, propulsion, materials and control systems.",
        areas: [
            "Aerodynamics",
            "Aircraft Design",
            "Spacecraft Systems",
            "Propulsion",
            "Flight Mechanics",
            "Avionics",
            "Orbital Mechanics",
            "Materials Science"
        ],
        careers: [
            ["Aerodynamics Engineer", "Study airflow and improve aircraft and vehicle designs."],
            ["Propulsion Engineer", "Work on systems that generate thrust."],
            ["Spacecraft Systems Engineer", "Help design and integrate spacecraft systems."],
            ["Avionics Engineer", "Develop electronic systems used in aircraft and spacecraft."]
        ],
        skills: [
            "Physics", "Mathematics", "CAD",
            "Fluid Mechanics", "Programming", "Simulation"
        ],
        projects: [
            ["Paper Glider Aerodynamics Study", "Compare simple glider designs and investigate how design affects flight."],
            ["Satellite Orbit Visualiser", "Create a simple visualisation of an idealised satellite orbit."],
            ["Aircraft Design Model", "Explore the basic components of an aircraft through a conceptual model."]
        ]
    },

    "emerging-tech": {
        title: "Emerging Technologies",
        description: "Explore new and evolving technologies that are changing industries and creating entirely new possibilities.",
        overview: "Emerging Technologies brings together rapidly developing fields such as robotics, quantum computing, biotechnology, advanced materials and intelligent systems. It encourages interdisciplinary thinking and experimentation.",
        areas: [
            "Robotics",
            "Quantum Computing",
            "Internet of Things",
            "Blockchain",
            "Extended Reality",
            "Biotechnology",
            "Nanotechnology",
            "Autonomous Systems"
        ],
        careers: [
            ["Robotics Engineer", "Develop robots and intelligent automated systems."],
            ["IoT Developer", "Build connected devices and sensor-based applications."],
            ["Research Engineer", "Explore and test new technological ideas."],
            ["Technology Consultant", "Help organisations understand and adopt emerging technologies."]
        ],
        skills: [
            "Python", "Electronics", "Research",
            "Problem Solving", "Prototyping", "Data Analysis"
        ],
        projects: [
            ["Smart Plant Monitoring System", "Explore sensors and connected devices to monitor plant conditions."],
            ["Gesture-Controlled Interface Prototype", "Investigate how simple gestures can interact with a computer."],
            ["Interactive 3D Learning Model", "Create a simple interactive model to explain a technical concept."]
        ]
    }

};


// ========================================
// GET SELECTED DOMAIN
// ========================================

const params = new URLSearchParams(window.location.search);
const domainKey = params.get("domain");

const domain = domains[domainKey];


// ========================================
// DISPLAY DOMAIN INFORMATION
// ========================================

function createCard(title, description) {
    const card = document.createElement("article");
    card.className = "domain-info-card";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = description;

    card.append(heading, paragraph);

    return card;
}


function displayDomain(selectedDomain) {

    document.title = `${selectedDomain.title} | Pathfinder`;

    document.getElementById("domainTitle").textContent =
        selectedDomain.title;

    document.getElementById("domainDescription").textContent =
        selectedDomain.description;

    const overview = document.getElementById("domainOverview");

    const overviewText = document.createElement("p");
    overviewText.textContent = selectedDomain.overview;
    overviewText.style.lineHeight = "1.8";

    overview.appendChild(overviewText);


    // AREAS

    const areasContainer = document.getElementById("domainAreas");

    selectedDomain.areas.forEach(area => {
        const tag = document.createElement("span");
        tag.className = "domain-tag";
        tag.textContent = area;

        areasContainer.appendChild(tag);
    });


    // CAREERS

    const careersContainer = document.getElementById("domainCareers");

    selectedDomain.careers.forEach(career => {
        careersContainer.appendChild(
            createCard(career[0], career[1])
        );
    });


    // SKILLS

    const skillsContainer = document.getElementById("domainSkills");

    selectedDomain.skills.forEach(skill => {
        const tag = document.createElement("span");
        tag.className = "domain-tag";
        tag.textContent = skill;

        skillsContainer.appendChild(tag);
    });


    // PROJECTS

    const projectsContainer = document.getElementById("domainProjects");

    selectedDomain.projects.forEach(project => {
        const card = document.createElement("article");
        card.className = "domain-project";

        const heading = document.createElement("h3");
        heading.textContent = project[0];

        const paragraph = document.createElement("p");
        paragraph.textContent = project[1];

        card.append(heading, paragraph);
        projectsContainer.appendChild(card);
    });

}


// ========================================
// HANDLE INVALID DOMAIN
// ========================================

if (domain) {

    displayDomain(domain);

} else {

    document.title = "Domain Not Found | Pathfinder";

    document.getElementById("domainContent").innerHTML = `
        <div class="domain-error">
            <h1>Domain not found</h1>
            <p>Please return to Explore and select an engineering domain.</p>
            <a href="explore.html">Back to Explore →</a>
        </div>
    `;

}
