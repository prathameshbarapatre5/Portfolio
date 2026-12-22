export const SITE = {
    name: 'Prathmesh Barapatre',
    shortName: 'PRATHMESH BARAPATRE',
    email: 'barapatre.p@northeastern.edu',
    github: 'https://github.com/prathameshbarapatre5',
    linkedin: 'https://www.linkedin.com/in/prathmesh-barapatre/',
    resumeUrl: 'https://drive.google.com/file/d/1UYtFGYJ5PeoDPQmqAXmmgFycHgr7IgrG/view?usp=sharing',
    nss30Url: 'https://nss.org/meet-the-inaugural-nss-30-under-30-class-of-2026/',
    spotifyShowUrl: 'https://open.spotify.com/show/53qLtKpPs8qg8SNY3fHrSs',
}

export type ProjectFilter = 'all' | 'autonomy' | 'rl' | 'perception' | 'hardware'

export interface ProjectItem {
    no: string
    slug: string
    filter: Exclude<ProjectFilter, 'all'>
    domain: string
    metric: string
    title: string
    summary: string
    flow: string[]
    problem: string
    approach: string
    result: string
    bars?: { label: string; value: number }[]
    stack: string
    github: string
}

export const PROJECTS: ProjectItem[] = [
    {
        no: '01',
        slug: 'iss-rl',
        filter: 'rl',
        domain: 'Reinforcement Learning · ISS',
        metric: 'PPO vs SAC',
        title: 'Navigating the ISS with Goal-Conditioned RL',
        summary: 'Custom Gymnasium environment for goal-conditioned 3D navigation inside the ISS, inspired by NASA’s Astrobee. Compares PPO and SAC across velocity and acceleration control regimes aligned to APIARY.',
        flow: ['ISS Module Env', 'Goal State', 'PPO / SAC Policy', 'Vel & Accel Ctrl'],
        problem: 'Standard planar RL benchmarks omit microgravity 6-DOF drift, narrow cabin clearances, and thruster bounds encountered by orbital free-flyers.',
        approach: 'Built a custom Gymnasium environment mirroring ISS module constraints and benchmarked on-policy (PPO) vs off-policy (SAC) across velocity and acceleration action spaces.',
        result: 'Trajectory stability and control trade-offs align with findings from real ISS free-flyer deployment (APIARY).',
        stack: 'Python · Gymnasium · PPO · SAC · NASA Astrobee',
        github: 'https://github.com/prathameshbarapatre5/Navigating-ISS-with-Reinforcement-Learning',
    },
    {
        no: '02',
        slug: 'lunar-trn',
        filter: 'autonomy',
        domain: 'Terrain-Relative Navigation',
        metric: 'PF + Vision',
        title: 'Lunar Crater Localization via Particle Filter',
        summary: 'Autonomous navigation stack for lunar rovers in GPS-denied environments. Particle Filter fusing wheel odometry with visual crater detections for bounded localization.',
        flow: ['Wheel Odometry', 'Crater Detector', 'Particle Filter', 'Bounded Pose'],
        problem: 'Without GNSS on the lunar surface, loose regolith wheel slip rapidly degrades open-loop dead reckoning.',
        approach: 'Implemented a ROS Particle Filter coupling noisy motion prediction with visual crater detection measurement likelihoods.',
        result: 'Significantly bounds localization drift relative to raw odometry across simulated lunar traverses.',
        stack: 'ROS · Particle Filter · Computer Vision · Navigation',
        github: 'https://github.com/prathameshbarapatre5/Lunar-Crater-Navigation-and-Terrain-Relative-Localization',
    },
    {
        no: '03',
        slug: 'mars-drone',
        filter: 'autonomy',
        domain: '6-DOF GNC & SLAM',
        metric: 'Visual SLAM + EKF',
        title: 'GPS-Denied Martian Rotorcraft Navigation',
        summary: 'MATLAB simulation combining Visual SLAM, EKF sensor fusion (IMU, barometer, LiDAR), A* planning, and cascaded PID control under 6-DOF Martian flight dynamics.',
        flow: ['IMU / LiDAR / Cam', 'Visual SLAM + EKF', 'A* Planner', 'Cascaded PID'],
        problem: 'Thin Martian atmosphere, zero GPS, and communication latency demand fully autonomous onboard estimation and control.',
        approach: 'Modeled 6-DOF flight dynamics with noisy IMU, barometer, and LiDAR sensors feeding EKF state estimation, A* planning, and cascaded PID control.',
        result: 'Validated closed-loop autonomous waypoint flight across simulated Martian terrain.',
        stack: 'MATLAB · Visual SLAM · EKF · A* · Cascaded PID',
        github: 'https://github.com/prathameshbarapatre5/GPS-Denied-Martian-Drone-Navigation-System',
    },
    {
        no: '04',
        slug: 'deforestation',
        filter: 'perception',
        domain: 'Computer Vision & ML',
        metric: '77.87% mIoU',
        title: 'Deforestation Sentinel (CNN vs. Vision Transformer)',
        summary: 'Satellite tropical deforestation segmentation using Sentinel-2 imagery. Benchmarks U-Net/ResNet-34 vs SegFormer-B2 with PyTorch, Streamlit, and Planetary Computer.',
        flow: ['Sentinel-2 API', 'Multispectral Tiles', 'U-Net vs ViT', '77.87% mIoU'],
        problem: 'Automated canopy-loss monitoring requires pixel-accurate segmentation across noisy multispectral orbital tiles at regional scale.',
        approach: 'Built a reproducible PyTorch pipeline comparing U-Net/ResNet-34 vs SegFormer-B2 on Sentinel-2 imagery.',
        result: 'Achieved 77.87% mIoU packaged inside an interactive Streamlit application.',
        bars: [
            { label: 'SegFormer-B2 (ViT)', value: 77.87 },
        ],
        stack: 'PyTorch · SegFormer-B2 · U-Net · Sentinel-2 · Streamlit',
        github: 'https://github.com/prathameshbarapatre5/deforestation-sentinel',
    },
    {
        no: '05',
        slug: 'ros2-rover',
        filter: 'autonomy',
        domain: 'ROS 2 & Gazebo',
        metric: 'ROS 2 Humble',
        title: 'ROS 2 Autonomous Rover Navigation',
        summary: 'ROS 2 Humble package simulating a 4-wheel differential-drive rover navigating autonomously between dynamic waypoints inside Gazebo.',
        flow: ['Waypoint Goal', 'ROS 2 Node', 'cmd_vel Twist', 'Gazebo 4-WD'],
        problem: 'Rapid autonomy iteration requires clean modular ROS 2 middleware validated in simulation prior to hardware bring-up.',
        approach: 'Engineered ROS 2 Humble publishers, TF frames, and waypoint controllers driving a 4-WD Gazebo rover.',
        result: 'Reliable dynamic waypoint traversal ready for hardware-in-the-loop deployment.',
        stack: 'ROS 2 Humble · Python · Gazebo',
        github: 'https://github.com/prathameshbarapatre5/ros2-rover-navigation',
    },
    {
        no: '06',
        slug: 'ur3-ik',
        filter: 'rl',
        domain: 'Manipulation & Control',
        metric: '6-DOF DLS',
        title: 'UR3 Numerical Inverse Kinematics Simulation',
        summary: '6-DOF UR3 manipulator solver implementing Newton-Raphson IK with Damped Least Squares and smooth task-space trajectory control.',
        flow: ['Target SE(3)', 'Jacobian J(q)', 'DLS Update', 'Joint Angles q'],
        problem: 'Standard Jacobian inversion diverges near manipulator singularities during smooth Cartesian motion.',
        approach: 'Implemented iterative Newton-Raphson IK with Damped Least Squares regularization across task-space trajectories.',
        result: 'Smooth, bounded joint velocities through 6-DOF workspace trajectories.',
        stack: 'Python · Kinematics · DLS · Trajectory Control',
        github: 'https://github.com/prathameshbarapatre5/UR3-Inverse_kinematics-Simulation',
    },
    {
        no: '07',
        slug: 'cv-cpp',
        filter: 'perception',
        domain: 'Real-Time Vision (C++)',
        metric: 'C++ / OpenCV',
        title: 'CS5330 C++ Computer Vision Suite',
        summary: 'Real-time C++/CMake computer vision modules: camera calibration, AR overlay, content-based image retrieval, and 2D object recognition.',
        flow: ['Camera Feed', 'Calibration', 'Feature Match', 'AR / Recognition'],
        problem: 'Onboard robotics vision pipelines demand low-latency deterministic C++ execution.',
        approach: 'Built calibration, feature descriptors, matching, and AR projection directly in C++ with OpenCV and CMake.',
        result: 'Real-time AR overlays and object recognition over live video streams.',
        stack: 'C++ · OpenCV · CMake',
        github: 'https://github.com/prathameshbarapatre5/Computer-Vision-Projects',
    },
    {
        no: '08',
        slug: 'ev-vcu',
        filter: 'hardware',
        domain: 'Embedded & Automotive',
        metric: 'BMS + Power',
        title: 'Vehicle Control Unit for Electric Vehicle',
        summary: 'Supervisory control system for an electric vehicle managing power distribution, battery telemetry monitoring, and vehicle dynamics.',
        flow: ['BMS Sensors', 'VCU Firmware', 'Power Rail', 'Telemetry'],
        problem: 'Coordinating battery safety telemetry, power distribution switching, and drive commands in prototype EVs.',
        approach: 'Designed embedded controller logic combining BMS telemetry monitoring with supervisory state management.',
        result: 'Unified EV control architecture built for prototype integration.',
        stack: 'Embedded · IoT · EV · Controls',
        github: 'https://github.com/prathameshbarapatre5/Vehicle-Control-Unit-for-Electric-Vehicle',
    },
]

export interface PublicationItem {
    year: string
    venue: string
    group: 'IAC' | 'SpaceOps'
    title: string
    abstract: string
    link: string
    key: string
}

export const PUBLICATIONS: PublicationItem[] = [
    {
        year: '2026',
        venue: 'IAC 2026',
        group: 'IAC',
        title: 'Decentralized Network for Coordinated Lunar Robotic Activity',
        abstract: 'Proposes a decentralized coordination framework for multi-robot lunar surface operations, enabling resilient task allocation and communication without reliance on Earth-based control.',
        link: 'https://dl.iafastro.directory/event/IAC-2026/paper/105770/',
        key: 'barapatre2026decentralized',
    },
    {
        year: '2024',
        venue: '75th IAC',
        group: 'IAC',
        title: 'Smart Transportation for Terrestrial Flooding and Lunar Search and Rescue',
        abstract: 'ISU white paper on dual-use smart transportation architectures bridging terrestrial disaster response and lunar Search & Rescue operations.',
        link: 'https://isulibrary.isunet.edu/index.php?lvl=notice_display&id=12066',
        key: 'barapatre2024smart',
    },
    {
        year: '2023',
        venue: 'SpaceOps 2023',
        group: 'SpaceOps',
        title: 'Space-based Solar Power Satellite and Assembly using Space Robotics',
        abstract: 'Model for sustaining space-based solar power satellite assembly using modular space robotics and global platform collaboration.',
        link: 'https://star.spaceops.org/2023/user_manudownload.php?doc=519__89sqyus0.pdf',
        key: 'barapatre2023sspss',
    },
    {
        year: '2023',
        venue: 'SpaceOps 2023',
        group: 'SpaceOps',
        title: 'Titan Robotic Mission: Mapping and Sampling of Land and Lake',
        abstract: 'Rover mission concept for Titan to map shorelines and collect samples from methane lakes.',
        link: 'https://star.spaceops.org/2023/user_manudownload.php?doc=371__0s5sq3vn.pdf',
        key: 'barapatre2023titan',
    },
    {
        year: '2021',
        venue: 'IAC 2021',
        group: 'IAC',
        title: 'Lunar Mining and Mapping using Multipurpose Autonomous Rover',
        abstract: 'Autonomous rover technology for lunar regolith resource extraction and surface mapping.',
        link: 'https://dl.iafastro.directory/event/IAC-2021/paper/66095/',
        key: 'barapatre2021mining',
    },
    {
        year: '2021',
        venue: 'IAC 2021',
        group: 'IAC',
        title: 'Titan Exploration using Autonomous Droneboat',
        abstract: 'Autonomous droneboat design for exploring Titan’s methane lakes with in-situ sample analysis.',
        link: 'https://dl.iafastro.directory/event/IAC-2021/paper/66117/',
        key: 'barapatre2021droneboat',
    },
    {
        year: '2021',
        venue: 'IAC 2021',
        group: 'IAC',
        title: 'Lunar Cave Exploration using Autonomous Rover',
        abstract: 'Autonomous exploration of lunar caves and lava tubes for potential habitation and scientific discovery.',
        link: 'https://dl.iafastro.directory/event/IAC-2021/paper/66112/',
        key: 'barapatre2021cave',
    },
]

export const TALKS = [
    {
        meta: 'The Awaara Musaafir Show · Ep 46',
        title: 'Mind Bending News of Space, Science & Universe',
        description: 'Career pathways in the global space industry and transitioning into space robotics engineering.',
        link: 'https://youtu.be/ttAQ8XNq97I?si=3N6W2xkjo5_v4LcB',
    },
    {
        meta: 'Technical Presentation',
        title: 'Commercial LEO Space Stations & NASA CLD Program',
        description: 'Role of robotics and autonomy inside future commercial orbital habitats.',
        link: 'https://youtu.be/jTZgHB3ZYWI?si=JFOsomS8inejVwCD',
    },
]

export const PRESS_FEATURES = [
    {
        org: 'National Space Society · 2026',
        kind: 'Feature',
        title: 'Inaugural NSS 30 Under 30 (Class of 2026)',
        description: 'Selected among 30 young leaders worldwide for contributions to space exploration, development, and lunar robotics advocacy.',
        cta: 'Read Feature ↗',
        href: 'https://nss.org/meet-the-inaugural-nss-30-under-30-class-of-2026/',
        highlight: true,
    },
    {
        org: 'Northeastern University · 2026',
        kind: 'University News',
        title: 'Spotlight: Robotics Grad Selected for NSS 30 Under 30',
        description: 'Highlights graduate research in autonomous perception, sensor fusion, decentralized lunar robotic coordination (IAC), and in-orbit robotics.',
        cta: 'Find Article ↗',
        href: 'https://www.google.com/search?q=site%3Anortheastern.edu+%22Prathmesh+Barapatre%22',
        highlight: false,
    },
    {
        org: 'National Space Society',
        kind: 'Profile',
        title: 'NSS Space Ambassador Official Profile',
        description: 'Documents leadership as NSS Mumbai President, LIGO-India Certified Gravitational Wave Communicator, and 2 EV builds (2018–2020).',
        cta: 'View Profile ↗',
        href: 'https://space.nss.org/space-ambassador-prathmesh-barapatre/',
        highlight: false,
    },
    {
        org: 'ISEC · International',
        kind: 'Affiliation',
        title: 'India Representative, International Space Elevator Consortium',
        description: 'Representing India in ISEC’s global outreach and technical initiatives advancing next-generation space infrastructure.',
        cta: 'Visit ISEC ↗',
        href: 'https://www.isec.org/',
        highlight: false,
    },
]

export const PODCASTS = [
    {
        ep: 'EPISODE 01 · SPOTIFY',
        title: 'Space Exploration Insights',
        description: 'Mission trends, emerging startups, and space-tech careers.',
        href: 'https://open.spotify.com/episode/2JQuT3FOwkgpc0Vebqwo5o',
    },
    {
        ep: 'EPISODE 02 · SPOTIFY',
        title: 'Black Holes and AGNs',
        description: 'Active galactic nuclei and observational astrophysics.',
        href: 'https://open.spotify.com/episode/6vyMIsAapzFZei1kduEwSZ',
    },
    {
        ep: 'EPISODE 03 · SPOTIFY',
        title: 'Future with Artificial Intelligence',
        description: 'How AI and autonomy reshape robotics and exploration.',
        href: 'https://open.spotify.com/episode/2DAsZd26EPPtrh61dLnrT3',
    },
]

export const MAGAZINES = [
    {
        meta: 'SPECIAL EDITION · 2024 · 15 MIN',
        title: 'Gravity’s Echo: Waves of the Cosmos',
        description: 'Gravitational waves and their impact on modern astrophysics.',
        href: 'https://online.fliphtml5.com/mydwa/wtjf/',
    },
    {
        meta: 'EDITION 7 · 2024 · 20 MIN',
        title: 'Future of Space Exploration',
        description: 'Latest developments in spaceflight and science from NSS Mumbai.',
        href: 'https://pubhtml5.com/ajfv/ikqe/',
    },
    {
        meta: 'LATEST · 2024 · 20 MIN',
        title: 'CosmicWeb: Exoplanets',
        description: 'Coverage of NASA missions and emerging exploration tech.',
        href: 'https://online.pubhtml5.com/ajfv/kxij/#p=2',
    },
    {
        meta: 'SPECIAL · 2024 · 18 MIN',
        title: 'Dark Matter & Dark Energy',
        description: 'Breakthrough discoveries in astronomy and space tech.',
        href: 'https://online.pubhtml5.com/dwjz/oeue/#p=2',
    },
]

export const SKILL_CATEGORIES = [
    {
        title: 'Robotics & Mechatronics',
        skills: ['Robotics', 'Mechatronics', 'ROS / ROS 2', 'Control Systems', 'Mobile Robotics', 'Sensor Fusion'],
    },
    {
        title: 'Programming & Embedded',
        skills: ['Python', 'C++', 'MATLAB', 'Simulink', 'CMake', 'Arduino', 'ESP32', 'Raspberry Pi'],
    },
    {
        title: 'Design & CAD',
        skills: ['SolidWorks', 'Fusion 360', '3D Printing', 'Prototyping', 'CFD'],
    },
    {
        title: 'AI & Machine Learning',
        skills: ['Deep Learning', 'PyTorch', 'OpenCV', 'Scikit-learn', 'CNN', 'Computer Vision', 'Edge AI', 'PPO / SAC'],
    },
    {
        title: 'Space Technology',
        skills: ['Space Systems', 'Satellite Tech', 'Mission Planning', 'Orbital Mechanics', 'Lunar Exploration'],
    },
    {
        title: 'Leadership & Teaching',
        skills: ['Research', 'Teaching', 'Team Management', 'Public Speaking', 'Science Comm.'],
    },
]

export const EXPERIENCE = [
    {
        period: 'Sept 2026 — Dec 2026',
        role: 'Robotics Lab Manager',
        org: 'DigitalReady · Internship',
        description: 'Managing robotics lab operations, hardware equipment, prototyping workflows, and hands-on engineering projects.',
    },
    {
        period: 'Aug 2023 — Present',
        role: 'Chapter Assembly Chair',
        note: '(prev. Exec. Secretary)',
        org: 'National Space Society · United States',
        description: 'Leading Chapter Assembly coordination across global NSS chapters to advance space exploration advocacy and education.',
    },
    {
        period: 'Aug 2021 — Present',
        role: 'President & Space Ambassador',
        org: 'NSS Mumbai · Mumbai, India',
        description: 'Building a space community, directing CosmicWeb magazine & podcast, and providing opportunities for students to work on space-related projects.',
    },
    {
        period: 'Jan 2024 — Apr 2024',
        role: 'Robotics Engineer',
        org: 'JBCN International Schools · Mumbai, India',
        description: 'Mentored students in robotics design, programming, and implementation using Arduino, 3D CAD, and various platforms.',
    },
    {
        period: 'Jul 2022 — Oct 2023',
        role: 'Sr. STEM Innovation Engineer',
        org: 'STEMROBO Technologies · Mumbai, India',
        description: 'Developed STEM curricula for K-12 students, teaching 3D design, electronics, C++/Python, and AI.',
    },
    {
        period: '2018 — 2020',
        role: 'Electric Vehicle Builder & Lead',
        org: 'TEC TEAM Aditya · Terna Engineering College',
        description: 'Designed and completed two electric vehicles covering powertrain integration, chassis fabrication, and embedded control.',
    },
]

export const AFFILIATIONS = [
    {
        tag: 'ISEC',
        title: 'India Representative',
        description: 'International Space Elevator Consortium, global outreach & infrastructure programs.',
    },
    {
        tag: 'GWIW · Nov 2024',
        title: 'Inaugural Cohort',
        description: 'Gravitational Wave Instrumentation Workshop: end-to-end GW detector training from theory to detection, with hands-on tabletop interferometer & Fabry–Pérot cavity operation paired with live laptop data-acquisition scripts.',
    },
    {
        tag: 'LIGO-India · Mar 2021',
        title: 'Certified Science Communicator',
        description: 'Gravitational Wave Science Communicator Programme for public outreach.',
    },
]

export const CERTIFICATIONS = [
    {
        title: 'Robotics Certification',
        issuer: 'Robotics Education & Competition Foundation · ID DRHLX2IBY6',
        date: 'Nov 2026 to Nov 2030',
        href: 'https://www.linkedin.com/in/prathmesh-barapatre/overlay/Certifications/823344025/treasury/?profileId=ACoAACFuHAwBC73FwY0ZtN9L3ls_hN8EAPeJeLU',
    },
    {
        title: 'Pre-Engineering Certification',
        issuer: 'Robotics Education & Competition Foundation · ID DRHLX2IBY6',
        date: 'Nov 2026 to Nov 2030',
        href: 'https://www.linkedin.com/in/prathmesh-barapatre/overlay/Certifications/823223878/treasury/?profileId=ACoAACFuHAwBC73FwY0ZtN9L3ls_hN8EAPeJeLU',
    },
    {
        title: 'Global Student Mentorship',
        issuer: 'Northeastern University',
        date: 'Apr 2025',
        href: 'https://www.linkedin.com/in/prathmesh-barapatre/overlay/Certifications/368570324/treasury/?profileId=ACoAACFuHAwBC73FwY0ZtN9L3ls_hN8EAPeJeLU',
    },
]

export const EDUCATION = [
    {
        period: 'Jan 2025 — 2026',
        degree: 'Master of Science in Robotics Engineering',
        school: 'Northeastern University · Boston, MA',
        details: 'Courses: Deep Learning, Robot Sensing & Navigation, Robot Mechanics & Control, Mobile Robotics',
    },
    {
        period: 'Jun 2024 — Aug 2024',
        degree: 'Space Studies Program (SSP ’24)',
        school: 'International Space University',
        details: 'Intensive program at Rice University with NASA JSC. Completed 55+ courses in space science, engineering, and business.',
    },
    {
        period: '2018 — 2021',
        degree: 'Bachelor of Engineering in Mechatronics',
        school: 'Terna Engineering College (Mumbai University)',
        details: 'Comprehensive program in robotics, automation systems, and mechatronics design.',
    },
    {
        period: 'Diploma',
        degree: 'Diploma in Mechanical Engineering',
        school: 'Shivajirao S Jondhale, Polytechnic (MSBTE)',
        details: 'Core mechanical design, manufacturing, and fabrication foundation.',
    },
]

export const FEATURED_AWARDS = [
    {
        tag: 'Featured',
        date: 'Oct 2026',
        title: 'NSS 30 Under 30',
        subtitle: 'Inaugural Class of 2026 · National Space Society',
        link: 'https://nss.org/meet-the-inaugural-nss-30-under-30-class-of-2026/',
        highlight: true,
    },
    {
        tag: 'ISDC 2025',
        date: 'Jun 2025',
        title: 'Claire McMurry Chapter Advocate of the Year',
        subtitle: 'National Space Society',
        link: null,
        highlight: false,
    },
    {
        tag: 'ISDC 2025',
        date: 'Jun 2025',
        title: 'Dave Dunlop International Chapter Award',
        subtitle: 'National Space Society',
        link: null,
        highlight: false,
    },
]

export const OTHER_AWARDS = [
    { no: '01', title: 'Excellence Chapter Award', issuer: 'National Space Society', date: 'May 2024' },
    { no: '02', title: 'Special Merit Outstanding International Chapter Award', issuer: 'National Space Society', date: 'May 2023' },
    { no: '03', title: '3rd Place: Electrifying Transportation', issuer: 'IIT Bombay Techfest', date: 'Feb 2022' },
    { no: '04', title: '5th Place (Top 22): Start-a-thon 3.0', issuer: 'SP-TBI', date: 'Mar 2022' },
    { no: '05', title: '2nd Place: AVALON National Level Project Competition', issuer: 'Terna Engineering College / L&T', date: 'Mar 2018' },
]
