import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// ============================================
// KNOWLEDGE DATA - Rich encyclopedia data
// ============================================

const knowledgeData = {
  // AI & Technology
  "Artificial Intelligence": {
    category: "Technology",
    description: "AI simulates human intelligence in machines. From chess-playing computers to generative art, AI is transforming every industry. Key branches include machine learning, deep learning, and natural language processing.",
    related: ["Machine Learning", "Deep Learning", "Neural Networks", "Computer Vision", "NLP", "Robotics"],
    year: 1956
  },
  "Machine Learning": {
    category: "Technology",
    description: "Systems that learn from data without explicit programming. Powers Netflix recommendations, fraud detection, and predictive analytics.",
    related: ["Artificial Intelligence", "Deep Learning", "Data Science", "Statistics"],
    year: 1959
  },
  "Deep Learning": {
    category: "Technology",
    description: "Neural networks with multiple layers learning complex patterns. Behind GPT, DALL-E, AlphaFold, and self-driving cars.",
    related: ["Machine Learning", "Neural Networks", "Artificial Intelligence", "Computer Vision"],
    year: 2010
  },
  "Neural Networks": {
    category: "Technology",
    description: "Computing systems inspired by biological neurons. The foundation of modern AI, capable of learning intricate patterns from vast data.",
    related: ["Deep Learning", "Machine Learning", "Brain", "Cognitive Science"],
    year: 1943
  },
  "Computer Vision": {
    category: "Technology",
    description: "Enabling machines to interpret visual world. Used in facial recognition, medical imaging, autonomous vehicles, and quality control.",
    related: ["Artificial Intelligence", "Deep Learning", "Robotics", "Image Processing"],
    year: 1966
  },
  "NLP": {
    category: "Technology",
    description: "Natural Language Processing bridges human language and computers. Powers translators, chatbots, sentiment analysis, and voice assistants.",
    related: ["Artificial Intelligence", "Machine Learning", "Linguistics", "Deep Learning"],
    year: 1950
  },
  "Robotics": {
    category: "Technology",
    description: "Where mechanical engineering meets AI. From manufacturing arms to Mars rovers, robots extend human capabilities.",
    related: ["Artificial Intelligence", "Computer Vision", "Automation", "Engineering"],
    year: 1954
  },
  "Quantum Computing": {
    category: "Technology",
    description: "Computing using quantum mechanics. Promises to solve problems impossible for classical computers: cryptography, drug discovery, climate modeling.",
    related: ["Physics", "Computer Science", "Cryptography", "Mathematics"],
    year: 1981
  },
  "Cryptography": {
    category: "Technology",
    description: "The art of secure communication. From ancient ciphers to quantum-resistant encryption, protecting information in the digital age.",
    related: ["Quantum Computing", "Mathematics", "Computer Science", "Security"],
    year: -1900
  },
  "Blockchain": {
    category: "Technology",
    description: "Decentralized, immutable ledgers. The technology behind cryptocurrencies, smart contracts, and trustless systems.",
    related: ["Cryptography", "Computer Science", "Finance", "Security"],
    year: 2008
  },
  "Cybersecurity": {
    category: "Technology",
    description: "Protecting systems from digital attacks. As everything goes online, security becomes paramount for individuals, companies, and nations.",
    related: ["Cryptography", "Blockchain", "AI", "Privacy"],
    year: 1970
  },
  
  // Science
  "Physics": {
    category: "Science",
    description: "The fundamental science seeking to understand matter, energy, space, and time. From quantum particles to cosmic strings, physics reveals the universe's rules.",
    related: ["Mathematics", "Quantum Mechanics", "Relativity", "Astronomy"],
    year: -600
  },
  "Quantum Mechanics": {
    category: "Science",
    description: "Physics of the subatomic realm. Particles exist in superpositions, tunnel through barriers, and entangle across vast distances.",
    related: ["Physics", "Quantum Computing", "Chemistry", "Relativity"],
    year: 1900
  },
  "Relativity": {
    category: "Science",
    description: "Einstein's theory of space-time. Time slows down near massive objects; mass and energy are equivalent (E=mc²).",
    related: ["Physics", "Quantum Mechanics", "Astronomy", "Cosmology"],
    year: 1905
  },
  "Astronomy": {
    category: "Science",
    description: "The oldest science. Studying stars, galaxies, and the cosmos. From Galileo's telescope to the James Webb Space Telescope.",
    related: ["Space", "Physics", "Cosmology", "Astrophysics"],
    year: -3000
  },
  "Astrophysics": {
    category: "Science",
    description: "Applying physics to understand celestial objects. Explains stars, black holes, dark matter, and the universe's large-scale structure.",
    related: ["Astronomy", "Physics", "Cosmology", "Space"],
    year: 1800
  },
  "Cosmology": {
    category: "Science",
    description: "The study of the universe's origin and fate. From the Big Bang to dark energy, cosmology tackles existence's biggest questions.",
    related: ["Astronomy", "Physics", "Relativity", "Big Bang"],
    year: 1700
  },
  "Big Bang": {
    category: "Science",
    description: "The explosive beginning of everything. 13.8 billion years ago, space, time, and matter emerged from an infinitely hot, dense point.",
    related: ["Cosmology", "Astronomy", "Physics", "Relativity"],
    year: 1927
  },
  "Black Holes": {
    category: "Science",
    description: "Regions where gravity is so extreme that nothing escapes. Stephen Hawking proved they radiate energy and eventually evaporate.",
    related: ["Astronomy", "Relativity", "Astrophysics", "Space"],
    year: 1783
  },
  "Biology": {
    category: "Science",
    description: "The study of life. From DNA to ecosystems, biology explores how living systems function, evolve, and interact.",
    related: ["Genetics", "Evolution", "Chemistry", "Medicine"],
    year: -400
  },
  "Genetics": {
    category: "Science",
    description: "The code of life. DNA carries instructions for building and maintaining organisms. CRISPR enables precise gene editing.",
    related: ["Biology", "Evolution", "Medicine", "DNA"],
    year: 1865
  },
  "DNA": {
    category: "Science",
    description: "The double helix of life. Contains instructions for building every living organism, from bacteria to humans.",
    related: ["Genetics", "Biology", "Medicine", "Evolution"],
    year: 1953
  },
  "Evolution": {
    category: "Science",
    description: "Life changes over time through natural selection. Darwin's theory explains the diversity of life on Earth.",
    related: ["Biology", "Genetics", "Paleontology", "Ecology"],
    year: 1859
  },
  "Neuroscience": {
    category: "Science",
    description: "Mapping the brain's mysteries. How do 86 billion neurons create consciousness, memory, and identity?",
    related: ["Brain", "Psychology", "Consciousness", "Biology"],
    year: 1960
  },
  "Brain": {
    category: "Science",
    description: "The most complex object in the known universe. Processing information, generating emotions, and creating the experience of being.",
    related: ["Neuroscience", "Consciousness", "Psychology", "AI"],
    year: -7000
  },
  "Chemistry": {
    category: "Science",
    description: "The science of matter and its transformations. Creates drugs, materials, fuels, and explains biology's molecular basis.",
    related: ["Physics", "Biology", "Quantum Mechanics", "Materials Science"],
    year: -1661
  },
  "Materials Science": {
    category: "Science",
    description: "Engineering new materials at the atomic level. From superconductors to graphene, enabling technological breakthroughs.",
    related: ["Chemistry", "Physics", "Engineering", "Nanotechnology"],
    year: 1960
  },
  "Nanotechnology": {
    category: "Science",
    description: "Manipulating matter at the atomic and molecular scale. Promises targeted drug delivery, stronger materials, and new electronics.",
    related: ["Materials Science", "Chemistry", "Physics", "Medicine"],
    year: 1959
  },
  "Medicine": {
    category: "Science",
    description: "The art of healing. From ancient herbs to mRNA vaccines, medicine has transformed human lifespan and quality of life.",
    related: ["Biology", "Genetics", "Chemistry", "Neuroscience"],
    year: -3000
  },
  
  // Mathematics
  "Mathematics": {
    category: "Mathematics",
    description: "The abstract language of the universe. From counting to calculus, math reveals patterns invisible to the naked eye.",
    related: ["Physics", "Computer Science", "Statistics", "Philosophy"],
    year: -3000
  },
  "Statistics": {
    category: "Mathematics",
    description: "The science of data. Turns noisy information into insights, powers ML, and quantifies uncertainty.",
    related: ["Mathematics", "Machine Learning", "Data Science", "Probability"],
    year: 1749
  },
  "Probability": {
    category: "Mathematics",
    description: "The mathematics of uncertainty. From gambling to weather forecasts, probability governs chance.",
    related: ["Statistics", "Mathematics", "Quantum Mechanics", "Game Theory"],
    year: 1654
  },
  "Game Theory": {
    category: "Mathematics",
    description: "Strategic decision-making. Explains competition, cooperation, and conflict in economics, biology, and politics.",
    related: ["Economics", "Probability", "Philosophy", "AI"],
    year: 1944
  },
  "Computer Science": {
    category: "Mathematics",
    description: "The study of computation. From algorithms to quantum computing, CS transforms every field it touches.",
    related: ["Mathematics", "AI", "Quantum Computing", "Programming"],
    year: 1936
  },
  "Programming": {
    category: "Mathematics",
    description: "Giving instructions to computers. The skill of our age, turning ideas into software that runs the modern world.",
    related: ["Computer Science", "AI", "Software Engineering", "Web Development"],
    year: 1843
  },
  
  // Humanities
  "Philosophy": {
    category: "Humanities",
    description: "The love of wisdom. Examining existence, knowledge, values, and mind. Questions that define what it means to be human.",
    related: ["Consciousness", "Ethics", "Logic", "Mathematics"],
    year: -600
  },
  "Consciousness": {
    category: "Humanities",
    description: "The hard problem: why does experience exist? Philosophy, neuroscience, and AI converge on existence's greatest mystery.",
    related: ["Philosophy", "Neuroscience", "Brain", "AI"],
    year: -400
  },
  "Ethics": {
    category: "Humanities",
    description: "Moral philosophy. What is right and wrong? As technology advances, ethical frameworks become crucial for humanity's future.",
    related: ["Philosophy", "AI", "Law", "Politics"],
    year: -400
  },
  "Logic": {
    category: "Humanities",
    description: "The science of valid reasoning. From Aristotle to computers, logic is the foundation of mathematics and AI.",
    related: ["Philosophy", "Mathematics", "Computer Science", "AI"],
    year: -400
  },
  "History": {
    category: "Humanities",
    description: "Humanity's story. Learning from the past to understand the present. Patterns of civilization, conflict, and innovation.",
    related: ["Philosophy", "Archaeology", "Sociology", "Politics"],
    year: -500
  },
  "Archaeology": {
    category: "Humanities",
    description: "Excavating the past. Unearthing ancient civilizations, artifacts, and stories that reshape our understanding of history.",
    related: ["History", "Anthropology", "Paleontology", "Art"],
    year: 1802
  },
  "Sociology": {
    category: "Humanities",
    description: "The study of human society. How do individuals, groups, and institutions interact? Understanding social structures.",
    related: ["History", "Psychology", "Economics", "Politics"],
    year: 1838
  },
  "Psychology": {
    category: "Humanities",
    description: "The study of mind and behavior. From psychotherapy to cognitive science, understanding why humans think and act.",
    related: ["Neuroscience", "Brain", "Sociology", "Philosophy"],
    year: 1879
  },
  
  // Arts & Culture
  "Art": {
    category: "Arts",
    description: "Human creativity expressed. From cave paintings to digital art, art reflects culture and challenges perception.",
    related: ["Design", "Music", "Literature", "Film"],
    year: -40000
  },
  "Design": {
    category: "Arts",
    description: "Intentional creation for function and aesthetics. Product design, UI/UX, architecture—shaping how humans interact with the world.",
    related: ["Art", "Engineering", "Technology", "Architecture"],
    year: -10000
  },
  "Music": {
    category: "Arts",
    description: "Organized sound that evokes emotion. From prehistoric flutes to AI-generated symphonies, music transcends language.",
    related: ["Art", "Math", "Film", "Culture"],
    year: -40000
  },
  "Literature": {
    category: "Arts",
    description: "Written works that capture human experience. Stories, poetry, and ideas that shape cultures and minds across time.",
    related: ["Art", "History", "Philosophy", "Film"],
    year: -2400
  },
  "Film": {
    category: "Arts",
    description: "The art of moving pictures. Cinema combines storytelling, visual art, music, and technology to create magic.",
    related: ["Art", "Music", "Literature", "Technology"],
    year: 1895
  },
  "Architecture": {
    category: "Arts",
    description: "Designing buildings and spaces. From pyramids to sustainable skyscrapers, architecture reflects civilization's ambitions.",
    related: ["Design", "Engineering", "Art", "History"],
    year: -10000
  },
  
  // Space & Exploration
  "Space": {
    category: "Space",
    description: "The final frontier. Human curiosity drives exploration beyond Earth, expanding our understanding of the cosmos.",
    related: ["Astronomy", "Rocket Science", "Mars", "Cosmology"],
    year: 1957
  },
  "Rocket Science": {
    category: "Space",
    description: "The physics of sending payloads into space. The engineering marvel that made human spaceflight possible.",
    related: ["Space", "Physics", "Engineering", "Mars"],
    year: 1903
  },
  "Mars": {
    category: "Space",
    description: "The Red Planet. Humanity's next frontier. Mars colonization represents our species' bid to become multi-planetary.",
    related: ["Space", "Rocket Science", "Astronomy", "AI"],
    year: 1960
  },
  "Exoplanets": {
    category: "Space",
    description: "Planets beyond our solar system. Thousands discovered, some in habitable zones, raising hopes of finding life.",
    related: ["Astronomy", "Space", "Cosmology", "Biology"],
    year: 1995
  },
  
  // Society & Economy
  "Economics": {
    category: "Society",
    description: "How societies allocate scarce resources. From markets to monetary policy, economics shapes modern life.",
    related: ["Mathematics", "Politics", "Game Theory", "Finance"],
    year: -600
  },
  "Finance": {
    category: "Society",
    description: "The management of money. Investments, banking, and markets that drive economic growth and create wealth.",
    related: ["Economics", "Mathematics", "Blockchain", "Data Science"],
    year: -2000
  },
  "Politics": {
    category: "Society",
    description: "The exercise of power. How societies govern themselves, from ancient democracies to modern nation-states.",
    related: ["History", "Philosophy", "Economics", "Sociology"],
    year: -600
  },
  "Environment": {
    category: "Society",
    description: "Our planetary home. Climate science, conservation, and sustainability define humanity's greatest challenge.",
    related: ["Biology", "Physics", "Economics", "Energy"],
    year: 1960
  },
  "Energy": {
    category: "Society",
    description: "Powering civilization. From fossil fuels to renewables, energy transitions shape economies and the planet's future.",
    related: ["Physics", "Environment", "Technology", "Economics"],
    year: 1769
  },
  "Climate Science": {
    category: "Society",
    description: "Understanding Earth's climate system. Data-driven research on climate change impacts and solutions.",
    related: ["Environment", "Physics", "Data Science", "Energy"],
    year: 1820
  },
  
  // Interdisciplinary
  "Cognitive Science": {
    category: "Interdisciplinary",
    description: "The study of mind across disciplines. Combines philosophy, psychology, neuroscience, AI, and linguistics.",
    related: ["Neuroscience", "Psychology", "AI", "Consciousness"],
    year: 1978
  },
  "Bioinformatics": {
    category: "Interdisciplinary",
    description: "Applying CS to biological data. Analyzing genomes, protein structures, and accelerating drug discovery.",
    related: ["Biology", "Genetics", "Computer Science", "AI"],
    year: 1970
  },
  "Space Exploration": {
    category: "Interdisciplinary",
    description: "Humanity's journey beyond Earth. Combines engineering, physics, biology, and courage to reach new worlds.",
    related: ["Space", "Rocket Science", "AI", "Astronomy"],
    year: 1957
  },
  "Climate Change": {
    category: "Interdisciplinary",
    description: "The defining challenge of our time. Interdisciplinary solutions spanning science, policy, technology, and behavior.",
    related: ["Climate Science", "Energy", "Environment", "Politics"],
    year: 1988
  },
  "The Moon": {
    category: "Space",
    description: "Earth's celestial companion. Landing on the Moon in 1969 was humanity's greatest achievement. Now we return.",
    related: ["Space", "Rocket Science", "Astronomy", "Mars"],
    year: 1959
  }
};

const categories = {
  "Technology": { color: 0x00d4ff, gradient: "linear-gradient(135deg, #00d4ff 0%, #0099cc 100%)" },
  "Science": { color: 0xa855f7, gradient: "linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)" },
  "Mathematics": { color: 0x22d3ee, gradient: "linear-gradient(135deg, #22d3ee 0%, #0891b2 100%)" },
  "Humanities": { color: 0xf97316, gradient: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)" },
  "Arts": { color: 0xec4899, gradient: "linear-gradient(135deg, #ec4899 0%, #db2777 100%)" },
  "Space": { color: 0x84cc16, gradient: "linear-gradient(135deg, #84cc16 0%, #65a30d 100%)" },
  "Society": { color: 0xeab308, gradient: "linear-gradient(135deg, #eab308 0%, #ca8a04 100%)" },
  "Interdisciplinary": { color: 0x14b8a6, gradient: "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)" }
};

// ============================================
// THREE.JS SETUP
// ============================================

const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 15);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
container.appendChild(renderer.domElement);

// Post-processing
const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  1.5,  // strength
  0.4,  // radius
  0.85  // threshold
);
composer.addPass(bloomPass);

const outputPass = new OutputPass();
composer.addPass(outputPass);

// Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enablePan = false;
controls.minDistance = 8;
controls.maxDistance = 30;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.3;

// ============================================
// SCENE OBJECTS
// ============================================

// Stars background
const createStars = () => {
  const geometry = new THREE.BufferGeometry();
  const count = 3000;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const radius = 50 + Math.random() * 50;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    
    positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = radius * Math.cos(phi);

    const color = new THREE.Color();
    color.setHSL(0.6 + Math.random() * 0.2, 0.5, 0.5 + Math.random() * 0.5);
    colors[i3] = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;

    sizes[i] = Math.random() * 2 + 0.5;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.PointsMaterial({
    size: 0.15,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true
  });

  return new THREE.Points(geometry, material);
};

const stars = createStars();
scene.add(stars);

// Main globe
const globeGroup = new THREE.Group();
scene.add(globeGroup);

// Globe core
const globeGeometry = new THREE.IcosahedronGeometry(4, 3);
const globeMaterial = new THREE.MeshStandardMaterial({
  color: 0x0a0a1a,
  metalness: 0.9,
  roughness: 0.4,
  emissive: 0x0a0a2a,
  emissiveIntensity: 0.3
});
const globe = new THREE.Mesh(globeGeometry, globeMaterial);
globeGroup.add(globe);

// Wireframe overlay
const wireframeGeo = new THREE.IcosahedronGeometry(4.05, 2);
const wireframeMat = new THREE.MeshBasicMaterial({
  color: 0x4a9eff,
  wireframe: true,
  transparent: true,
  opacity: 0.08
});
const wireframe = new THREE.Mesh(wireframeGeo, wireframeMat);
globeGroup.add(wireframe);

// Atmosphere glow
const atmosphereGeo = new THREE.IcosahedronGeometry(4.5, 3);
const atmosphereMat = new THREE.ShaderMaterial({
  vertexShader: `
    varying vec3 vNormal;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    varying vec3 vNormal;
    void main() {
      float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
      gl_FragColor = vec4(0.3, 0.6, 1.0, 1.0) * intensity * 0.4;
    }
  `,
  blending: THREE.AdditiveBlending,
  side: THREE.BackSide,
  transparent: true
});
const atmosphere = new THREE.Mesh(atmosphereGeo, atmosphereMat);
scene.add(atmosphere);

// ============================================
// KNOWLEDGE NODES
// ============================================

const nodes = [];
const connections = [];
const nodeGroup = new THREE.Group();
globeGroup.add(nodeGroup);

// Fibonacci sphere distribution
const fibonacciSphere = (samples, radius) => {
  const points = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  
  for (let i = 0; i < samples; i++) {
    const y = 1 - (i / (samples - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = phi * i;
    
    points.push(new THREE.Vector3(
      Math.cos(theta) * radiusAtY * radius,
      y * radius,
      Math.sin(theta) * radiusAtY * radius
    ));
  }
  return points;
};

const topics = Object.keys(knowledgeData);
const nodePositions = fibonacciSphere(topics.length, 4.3);

// Create nodes
const nodeGeo = new THREE.SphereGeometry(0.12, 16, 16);

topics.forEach((topic, i) => {
  const data = knowledgeData[topic];
  const cat = categories[data.category] || categories["Technology"];
  
  // Node mesh
  const mat = new THREE.MeshStandardMaterial({
    color: cat.color,
    emissive: cat.color,
    emissiveIntensity: 0.5,
    metalness: 0.8,
    roughness: 0.2
  });
  
  const node = new THREE.Mesh(nodeGeo, mat);
  node.position.copy(nodePositions[i]);
  node.userData = { topic, data, originalPos: nodePositions[i].clone(), index: i };
  
  // Glow ring
  const ringGeo = new THREE.RingGeometry(0.18, 0.22, 32);
  const ringMat = new THREE.MeshBasicMaterial({
    color: cat.color,
    transparent: true,
    opacity: 0.4,
    side: THREE.DoubleSide
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.lookAt(node.position.clone().multiplyScalar(2));
  node.add(ring);
  
  // Point light for each node
  const light = new THREE.PointLight(cat.color, 0.3, 2);
  node.add(light);
  
  nodeGroup.add(node);
  nodes.push(node);
});

// Create connections
const lineMat = new THREE.LineBasicMaterial({
  color: 0x4a9eff,
  transparent: true,
  opacity: 0.15
});

topics.forEach((topic, i) => {
  const data = knowledgeData[topic];
  data.related.forEach(relatedTopic => {
    const j = topics.indexOf(relatedTopic);
    if (j > i && j !== -1) {
      const geo = new THREE.BufferGeometry().setFromPoints([
        nodePositions[i],
        nodePositions[j]
      ]);
      const line = new THREE.Line(geo, lineMat.clone());
      line.userData = { topic1: topic, topic2: relatedTopic };
      line.material.opacity = 0.1 + Math.random() * 0.1;
      nodeGroup.add(line);
      connections.push(line);
    }
  });
});

// ============================================
// LIGHTING
// ============================================

const ambientLight = new THREE.AmbientLight(0x404060, 0.5);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(0xffffff, 1);
mainLight.position.set(5, 5, 5);
scene.add(mainLight);

const fillLight = new THREE.DirectionalLight(0x4a9eff, 0.5);
fillLight.position.set(-5, -5, -5);
scene.add(fillLight);

// ============================================
// INTERACTION
// ============================================

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
let hoveredNode = null;
let selectedNode = null;
let isDragging = false;
let isNeuralView = false;

// Event listeners
window.addEventListener('resize', onResize);
window.addEventListener('mousemove', onMouseMove);
window.addEventListener('click', onClick);
window.addEventListener('wheel', onWheel);

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
}

function onMouseMove(event) {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(nodes);
  
  // Reset previous hover
  if (hoveredNode && (!intersects.length || intersects[0].object !== hoveredNode)) {
    gsap.to(hoveredNode.scale, { x: 1, y: 1, z: 1, duration: 0.3 });
    hoveredNode.children[0].material.opacity = 0.4;
    hoveredNode = null;
    document.body.style.cursor = 'grab';
  }
  
  // New hover
  if (intersects.length > 0) {
    const node = intersects[0].object;
    if (node !== hoveredNode) {
      hoveredNode = node;
      gsap.to(node.scale, { x: 1.8, y: 1.8, z: 1.8, duration: 0.3 });
      node.children[0].material.opacity = 0.8;
      document.body.style.cursor = 'pointer';
      
      // Show tooltip
      showTooltip(node.userData.topic, event.clientX, event.clientY);
    }
  } else {
    hideTooltip();
  }
}

function onClick(event) {
  if (event.target.closest('#info-panel') || event.target.closest('.ui-overlay')) return;
  
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(nodes);
  
  if (intersects.length > 0) {
    const node = intersects[0].object;
    selectNode(node);
    hideTooltip();
  } else {
    closePanel();
  }
}

function onWheel(event) {
  camera.position.z += event.deltaY * 0.01;
  camera.position.z = Math.max(8, Math.min(25, camera.position.z));
}

// Tooltip
const tooltip = document.createElement('div');
tooltip.className = 'tooltip';
tooltip.style.cssText = `
  position: fixed;
  padding: 8px 14px;
  background: rgba(10, 15, 30, 0.9);
  border: 1px solid rgba(74, 158, 255, 0.4);
  border-radius: 8px;
  color: #fff;
  font-size: 13px;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.2s;
  z-index: 1000;
  backdrop-filter: blur(10px);
`;
document.body.appendChild(tooltip);

function showTooltip(text, x, y) {
  tooltip.textContent = text;
  tooltip.style.left = (x + 15) + 'px';
  tooltip.style.top = (y - 10) + 'px';
  tooltip.style.opacity = '1';
}

function hideTooltip() {
  tooltip.style.opacity = '0';
}

// ============================================
// UI PANEL
// ============================================

const panel = document.getElementById('info-panel');
const panelTitle = document.getElementById('panel-title');
const panelCategory = document.getElementById('panel-category');
const panelDescription = document.getElementById('panel-description');
const panelRelated = document.getElementById('panel-related');

function selectNode(node) {
  selectedNode = node;
  const { topic, data } = node.userData;
  const cat = categories[data.category];
  
  // Animate panel in
  panel.classList.add('active');
  
  // Update content
  panelTitle.textContent = topic;
  panelTitle.style.background = cat.gradient;
  panelTitle.style.webkitBackgroundClip = 'text';
  panelTitle.style.webkitTextFillColor = 'transparent';
  
  panelCategory.textContent = data.category;
  panelCategory.style.color = '#' + cat.color.toString(16).padStart(6, '0');
  
  panelDescription.textContent = data.description;
  
  // Related topics
  panelRelated.innerHTML = '';
  data.related.forEach(related => {
    const tag = document.createElement('span');
    tag.className = 'topic-tag';
    tag.textContent = related;
    tag.style.borderColor = '#' + (categories[knowledgeData[related]?.category]?.color || 0x4a9eff).toString(16).padStart(6, '0');
    tag.onclick = () => {
      const relatedNode = nodes.find(n => n.userData.topic === related);
      if (relatedNode) {
        gsap.to(camera.position, {
          z: 12,
          duration: 1,
          onUpdate: () => camera.lookAt(0, 0, 0)
        });
        selectNode(relatedNode);
      }
    };
    panelRelated.appendChild(tag);
  });
  
  // Highlight connections
  connections.forEach(line => {
    const isConnected = line.userData.topic1 === topic || line.userData.topic2 === topic;
    line.material.opacity = isConnected ? 0.7 : 0.08;
    line.material.color.setHex(isConnected ? cat.color : 0x4a9eff);
  });
  
  // Stop auto-rotation when exploring
  controls.autoRotate = false;
}

function closePanel() {
  panel.classList.remove('active');
  selectedNode = null;
  
  // Reset connections
  connections.forEach(line => {
    line.material.opacity = 0.15;
    line.material.color.setHex(0x4a9eff);
  });
  
  controls.autoRotate = true;
}

// Close button
document.getElementById('close-panel').addEventListener('click', closePanel);

// ============================================
// SEARCH
// ============================================

const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

searchInput.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase().trim();
  
  if (query.length < 2) {
    searchResults.classList.remove('active');
    return;
  }
  
  const matches = topics.filter(topic => 
    topic.toLowerCase().includes(query) ||
    knowledgeData[topic].category.toLowerCase().includes(query)
  ).slice(0, 6);
  
  if (matches.length > 0) {
    searchResults.innerHTML = matches.map(topic => `
      <div class="search-result" data-topic="${topic}">
        <span class="search-topic">${topic}</span>
        <span class="search-cat">${knowledgeData[topic].category}</span>
      </div>
    `).join('');
    searchResults.classList.add('active');
    
    // Add click handlers
    document.querySelectorAll('.search-result').forEach(el => {
      el.addEventListener('click', () => {
        const topic = el.dataset.topic;
        const node = nodes.find(n => n.userData.topic === topic);
        if (node) {
          selectNode(node);
          searchInput.value = '';
          searchResults.classList.remove('active');
        }
      });
    });
  } else {
    searchResults.classList.remove('active');
  }
});

// Close search on outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-container')) {
    searchResults.classList.remove('active');
  }
});

// ============================================
// VIEW MODES
// ============================================

const resetBtn = document.getElementById('reset-btn');
const networkBtn = document.getElementById('network-btn');
const timelineBtn = document.getElementById('timeline-btn');

resetBtn.addEventListener('click', () => {
  gsap.to(globeGroup.rotation, { x: 0, y: 0, z: 0, duration: 1 });
  gsap.to(camera.position, { z: 15, duration: 1 });
  closePanel();
  isNeuralView = false;
  networkBtn.classList.remove('active');
  networkBtn.textContent = 'Neural View';
  globe.visible = true;
  wireframe.visible = true;
});

networkBtn.addEventListener('click', () => {
  isNeuralView = !isNeuralView;
  networkBtn.classList.toggle('active');
  networkBtn.textContent = isNeuralView ? 'Globe View' : 'Neural View';
  
  if (isNeuralView) {
    // Neural network mode - spread nodes in 3D space
    nodes.forEach((node, i) => {
      const angle1 = (i / nodes.length) * Math.PI * 2;
      const angle2 = Math.random() * Math.PI * 2;
      const radius = 6 + Math.random() * 5;
      const x = Math.cos(angle1) * Math.cos(angle2) * radius;
      const y = Math.sin(angle2) * radius * 0.6;
      const z = Math.sin(angle1) * Math.cos(angle2) * radius;
      
      gsap.to(node.position, { x, y, z, duration: 1.5, ease: 'power2.inOut' });
    });
    
    globe.visible = false;
    wireframe.visible = false;
    controls.autoRotate = false;
  } else {
    // Globe mode
    nodes.forEach((node, i) => {
      gsap.to(node.position, {
        x: nodePositions[i].x,
        y: nodePositions[i].y,
        z: nodePositions[i].z,
        duration: 1.5,
        ease: 'power2.inOut'
      });
    });
    
    globe.visible = true;
    wireframe.visible = true;
    controls.autoRotate = true;
  }
});

// ============================================
// VOICE SEARCH (Web Speech API)
// ============================================

const micBtn = document.getElementById('mic-btn');

if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  
  recognition.continuous = false;
  recognition.interimResults = false;
  
  recognition.onstart = () => {
    micBtn.classList.add('listening');
    micBtn.textContent = '🎤';
  };
  
  recognition.onend = () => {
    micBtn.classList.remove('listening');
    micBtn.textContent = '🎤';
  };
  
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.toLowerCase();
    searchInput.value = transcript;
    
    const matches = topics.filter(topic => 
      topic.toLowerCase().includes(transcript)
    );
    
    if (matches.length > 0) {
      const node = nodes.find(n => n.userData.topic === matches[0]);
      if (node) selectNode(node);
    }
  };
  
  recognition.onerror = () => {
    micBtn.classList.remove('listening');
    micBtn.textContent = '🎤';
  };
  
  micBtn.addEventListener('click', () => {
    recognition.start();
  });
} else {
  micBtn.style.opacity = '0.3';
  micBtn.style.cursor = 'not-allowed';
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closePanel();
    searchResults.classList.remove('active');
  }
  
  // Arrow key navigation
  if (selectedNode && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    const { data } = selectedNode.userData;
    const relatedList = data.related;
    const currentIndex = relatedList.indexOf(selectedNode.userData.topic);
    
    if (e.key === 'ArrowRight') {
      const nextRelated = relatedList[(relatedList.indexOf(selectedNode.userData.topic) + 1) % relatedList.length];
      const nextNode = nodes.find(n => n.userData.topic === nextRelated);
      if (nextNode) selectNode(nextNode);
    }
  }
});

// ============================================
// ANIMATION LOOP
// ============================================

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  
  const time = clock.getElapsedTime();
  
  // Update controls
  controls.update();
  
  // Rotate stars slowly
  stars.rotation.y += 0.0001;
  stars.rotation.x += 0.00005;
  
  // Animate nodes
  nodes.forEach((node, i) => {
    // Gentle floating animation
    const floatOffset = Math.sin(time * 0.5 + i * 0.5) * 0.02;
    node.position.y += floatOffset * 0.1;
    
    // Rotate rings
    node.children[0].rotation.z += 0.01;
    node.children[0].lookAt(camera.position);
  });
  
  // Pulse connections
  connections.forEach((line, i) => {
    line.material.opacity = 0.1 + Math.sin(time + i * 0.1) * 0.05;
  });
  
  // Render with post-processing
  composer.render();
}

// Hide loading screen
setTimeout(() => {
  document.getElementById('loading').classList.add('hidden');
}, 1500);

animate();

console.log('🌍 Knowledge Globe initialized with', topics.length, 'topics');
