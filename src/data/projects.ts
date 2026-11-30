import type { Category, Project, Relationship } from '../types'

const gh = (repo: string) => ({ label: 'Repository', url: `https://github.com/SparshSunilNaik/${repo}`, kind: 'repository' as const })
const site = (repo: string) => ({ label: 'Project site', url: `https://sparshsunilnaik.github.io/${repo}/`, kind: 'demo' as const })

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All evidence' }, { id: 'experience', label: 'Professional experience' }, { id: 'robotics', label: 'Autonomy' }, { id: 'infrastructure', label: 'Infrastructure' },
  { id: 'agents', label: 'Agents & RAG' }, { id:'research', label:'ML research' }, { id:'products', label:'Products & voice' }, { id:'tooling', label:'Backend & tooling' },
  { id:'achievement', label:'Achievements' }, { id:'education', label:'Foundations' },
]

export const projects: Project[] = [
  {
    id:'elma-labs', caseNo:'E-002', title:'Elma Labs — SmartGlass Systems Engineering', shortTitle:'Elma Labs', category:'experience', status:'Current', year:'2026 — PRESENT', kind:'dossier', featured:true, recordType:'experience', employer:'Elma Labs', jobTitle:'SmartGlass Systems Engineering', employmentDates:'2026 – Present',
    position:{x:1045,y:670,width:390,height:260,rotation:-1.2}, summary:'Current SmartGlass OS engineering across ESP32-S3 firmware, deterministic HUD rendering, simulation, and browser-based vision.',
    problem:'Build a testable SmartGlass software foundation before physical display, camera, power, and wearable hardware are available for validation.',
    engineered:['Portable C core and modular ESP-IDF/FreeRTOS firmware architecture targeting ESP32-S3','Device lifecycle, state, configuration, provisioning, endpoint, and recovery contracts','Dual-layer HUD rendering with bounded annotations, labels, confidence output, and deterministic frame validation','QEMU, headless, and SDL3 simulation plus Windows webcam and YOLOv8n host workflows','Browser-based webcam detection using YOLOv8n through ONNX Runtime Web/WASM','Automated unit, integration, firmware-build, and deterministic-output checks in CI'],
    approach:['Keep the portable state and rendering core independent of ESP-IDF, desktop simulation, and HTTP adapters','Use shared annotation contracts across firmware experiments, Windows simulation, and browser preview','Label host-only camera and optical previews explicitly so simulation is not presented as physical hardware output'],
    challenges:['Maintaining deterministic behavior across embedded and host environments','Validating visual output and inference integration without physical SmartGlass hardware','Keeping memory, image-budget, lifecycle, and failure boundaries explicit'],
    results:['ESP-IDF firmware builds for ESP32-S3 flash profiles, exercised end-to-end in QEMU','Host webcam and YOLOv8n detection, browser preview, shared HUD masks, endpoint integration, and deterministic frame checks implemented and documented','Next milestone: bring-up on the physical display, embedded camera, and power hardware; this work remains planned'],
    technologies:['C','ESP-IDF','FreeRTOS','ESP32-S3','QEMU','CMake','SDL3','YOLOv8n','ONNX Runtime Web','Computer Vision','CI'], links:[], source:'Owner-confirmed current Elma Labs affiliation; authenticated private implementation documentation, code tree, CI configuration, and Sparsh contribution history reviewed 2026-11-10'
  },
  {
    id:'entropy-systems', caseNo:'E-001', title:'Entropy Systems — Software Engineering Internship', shortTitle:'Entropy Systems', category:'experience', status:'Completed', year:'2026 · COMPLETED', kind:'dossier', featured:true, recordType:'experience', employer:'Entropy Systems', jobTitle:'Software Engineering Intern', employmentDates:'July 2026 · approximately 4.5 months',
    position:{x:1045,y:950,width:390,height:230,rotation:-1.4}, summary:'Completed internship contributing to Polaris, Polaris Ground, computer vision, integration, and testing.',
    problem:'Translate engineering requirements into working, testable software components inside an active robotics-engineering environment.',
    engineered:['Built and evaluated computer-vision modules and software services for AI-driven pipelines','Contributed to Polaris autonomy software and Polaris Ground operator and control workflows','Participated in software-component integration, automated test validation, debugging, and technical documentation'],
    approach:['Bridge algorithms and application software through testable implementations','Validate components during integration rather than treating models as isolated demos'],
    challenges:['Integrating AI and software components across an evolving engineering system','Diagnosing integration and test failures across a fast-moving team codebase'],
    results:['Contributed to Polaris autonomy software and the Polaris Ground operator console, both public on GitHub','Delivered computer-vision modules, software services, integration tests, and technical documentation','Client systems and metrics are confidential and not disclosed here'],
    technologies:['Python','Computer Vision','PX4','MAVSDK','Software Engineering','Test Automation'], links:[{label:'Company profile',url:'https://www.linkedin.com/company/entropy-systems-org/',kind:'profile'}], source:'Owner-confirmed completed engagement and Polaris scope + public personal portfolio + Entropy Systems LinkedIn listing + public Polaris repositories'
  },
  {
    id:'entropy-assignment', caseNo:'E-001/A', title:'Engineering Assignment Record — Polaris & Software Integration', shortTitle:'Polaris Assignment', category:'experience', status:'Supporting evidence', year:'2026', kind:'note', recordType:'assignment', employer:'Entropy Systems', jobTitle:'Technical Contribution Record', employmentDates:'During completed Software Engineering Internship',
    position:{x:730,y:1040,width:270,height:200,rotation:2.2}, summary:'Contribution areas across Polaris, Polaris Ground, computer vision, integration, test validation, debugging, and documentation.',
    problem:'Summarise the engineering areas I worked on during the Entropy Systems internship while respecting client confidentiality.',
    engineered:['Polaris autonomy and perception workflows','Polaris Ground operator, mission, command, and diagnostics workflows','Computer-vision and application functionality','Integration, automated tests, debugging, and documentation'],
    approach:['Describe contribution areas rather than proprietary implementation details'], challenges:['Working across autonomy, ground-control, and vision code in a shared codebase'],
    results:['Client systems and metrics are confidential; happy to discuss scope in conversation'], technologies:['Python','PX4','MAVSDK','Computer Vision','Testing','Documentation'], links:[], source:'Owner-confirmed professional scope + public Polaris and Polaris Ground repositories; bounded to non-confidential contribution areas'
  },
  {
    id:'cobot', caseNo:'R-03', title:'COBOT — Collaborative Project Assessment Bot', shortTitle:'COBOT', category:'agents', status:'In development', year:'2026', kind:'blueprint', featured:true,
    position:{x:1010,y:1190,width:440,height:345,rotation:-1.1}, summary:'A faculty-controlled academic assessment platform that grounds adaptive vivas and evaluations in bounded project evidence.',
    projectRole:'Full-stack and AI systems engineer on a collaborative team.',
    problem:'Assess individual understanding and contribution within team projects while preserving faculty authority, project boundaries, and evidence traceability.',
    engineered:['Next.js faculty/student workflows backed by FastAPI services','Bounded static GitHub ingestion that never executes student repositories','Adaptive viva and mixed-assessment workflows using local Ollama inference','Hierarchical role and project authorization, faculty approvals, retests, and published results'],
    approach:['Separate deterministic assessment control from bounded LLM question generation','Use opaque revocable HttpOnly sessions and backend-enforced project/team scope','Persist academic workflows with SQLAlchemy, SQLite WAL, and Alembic migrations'],
    challenges:['Grounding questions in approved project and curriculum evidence','Coordinating concurrent local-model requests without duplicate questions','Maintaining isolation across students, teams, projects, departments, and colleges'],
    results:['Production startup workflows for the Next.js frontend and FastAPI backend','Extensive backend and frontend test suites','Bounded concurrent local inference on a single workstation; not yet publicly deployed'],
    technologies:['Python','FastAPI','Next.js','TypeScript','SQLAlchemy','Alembic','SQLite','Ollama','Qwen3','RBAC'], links:[], source:'Private Cobot repository README, architecture documentation, code tree, and commit history reviewed 2026-10-26'
  },
  {
    id:'egonav', caseNo:'R-01', title:'Vision-Language-Action Autonomous Robotics System', shortTitle:'EgoNav VLA', category:'robotics', status:'Built', year:'2026', kind:'polaroid', featured:true,
    position:{x:420,y:390,width:390,height:320,rotation:-2.2}, summary:'A hybrid perception-to-action platform for zero-shot indoor object-goal navigation on consumer hardware.',
    problem:'Navigate toward natural-language object goals without task-specific training or a pre-built map while keeping slow VLM inference from compromising safety.',
    engineered:['Three-camera panoramic perception and stateful ego-context memory','Asynchronous Qwen2.5-VL deliberation with deterministic momentum control','FastAPI robot actuation and an independent YOLO obstacle veto'],
    approach:['Separate semantic reasoning from reactive safety','Validate every proposed action before timed motor pulses','Close the loop with post-action visual observations'],
    challenges:['4–7 second VLM inference latency','RGB-only distance cues and dynamic indoor obstacles'],
    results:['12.5 Hz control loop with 45 ms mean action latency','Manual override, person detection, bounded recovery, and stale-frame handling'],
    technologies:['Python','FastAPI','OpenCV','Qwen2.5-VL','YOLOv8n','Raspberry Pi 5'], links:[gh('EgoNav'),gh('VLA-Bot-Controller')], source:'Resume + public EgoNav repositories'
  },
  {
    id:'polaris', caseNo:'R-02', title:'Polaris: RGB-Only Autonomous Drone Navigation', shortTitle:'Polaris', category:'robotics', status:'In development', year:'2026', kind:'telemetry', featured:true,
    position:{x:310,y:910,width:410,height:300,rotation:1.4}, summary:'GPS-denied drone navigation using monocular vision, offboard control, confidence-aware recovery, and no dedicated depth sensor.',
    problem:'Build a navigation stack for visually challenging, GPS-denied environments using only RGB perception.',
    engineered:['PX4 SITL integration with Gazebo Harmonic and MAVSDK','Telemetry and ego-state collection across pose, velocity, orientation, and battery','Local-goal navigation with reactive avoidance and deterministic yaw-scan recovery'],
    approach:['Desired-motion generation feeds a safety-supervised offboard controller','Active viewpoint selection is used when confidence or progress drops'],
    challenges:['Monocular depth uncertainty','Safe recovery during weak perception'], results:['Connection, arming, takeoff, telemetry, landing, and disarming workflows validated in simulation'],
    technologies:['Python','PX4','MAVSDK','Gazebo Harmonic','Monocular Depth','Offboard Control'], links:[gh('Polaris'),gh('Polaris-ground')], source:'Resume + public Polaris repositories'
  },
  {
    id:'network-slicing', caseNo:'I-01', title:'QoS-Aware 5G Network Slicing & Edge Orchestration', shortTitle:'5G Edge Orchestrator', category:'infrastructure', status:'Built', year:'2026', kind:'blueprint', featured:true,
    position:{x:2720,y:350,width:430,height:325,rotation:1.1}, summary:'A 5G Standalone experimentation platform for eMBB, URLLC, and mMTC traffic classes across a Kubernetes MEC cluster.',
    problem:'Allocate shared edge resources while preserving differentiated QoS for competing traffic classes.',
    engineered:['Open5GS and UERANSIM 5G SA slicing environment','Multi-node Kubernetes MEC with containerized network functions','Predictive orchestration, telemetry, and workload-level QoS policies'],
    approach:['Instrument traffic and resource pressure','Adapt scheduling while retaining repeatable Linux/container deployment'], challenges:['Cross-layer observability','Tail-latency and packet-loss control'],
    results:['Over 40% lower tail latency and 70% fewer packet-loss events'], technologies:['Linux','Open5GS','UERANSIM','Kubernetes','Docker','Python','Prometheus'], links:[], source:'Resume'
  },
  {
    id:'gpu-platform', caseNo:'I-02', title:'GPU Resource Scheduling & Autoscaling Platform', shortTitle:'GPU Scheduler', category:'infrastructure', status:'Built', year:'2026', kind:'terminal',
    position:{x:3260,y:780,width:400,height:300,rotation:-1.5}, summary:'Kubernetes scheduling and metrics-driven autoscaling for containerized ML training and inference workloads.',
    problem:'Make scarce GPU capacity visible, schedulable, observable, and repeatably deployable.', engineered:['Linux GPU workers and NVIDIA container runtime','GPU resource advertisement and workload validation','Monitoring services and metrics-based autoscaling'],
    approach:['Treat accelerator setup as reproducible infrastructure','Capture troubleshooting procedures alongside deployment'], challenges:['Runtime and driver alignment','Resource utilization versus workload reliability'], results:['Validated GPU-enabled workloads inside Kubernetes'],
    technologies:['Kubernetes','Docker','Linux','NVIDIA Container Runtime','Autoscaling'], links:[gh('GPU-Slicing-Platform-Documentation')], source:'Resume + public documentation repository'
  },
  {
    id:'edge-retraining', caseNo:'I-03', title:'Edge–Cloud Retraining Infrastructure', shortTitle:'MLOps Pipeline', category:'infrastructure', status:'Supporting evidence', year:'2026', kind:'blueprint',
    position:{x:2780,y:1190,width:390,height:270,rotation:2}, summary:'Architecture and operations for an edge–cloud GPU retraining pipeline.', problem:'Connect edge data and cloud/GPU retraining as an inspectable, repeatable workflow.',
    engineered:['Architecture and deployment documentation','Operational boundaries for GPU-backed retraining'], approach:['Treat retraining as versioned, reproducible infrastructure'], challenges:['Cross-environment reproducibility'], results:['Architecture and deployment guide published on GitHub'],
    technologies:['Python','MLOps','Edge Computing','GPU Infrastructure'], links:[gh('MLOps-Pipeline-Documentation')], source:'Public repository metadata'
  },
  {
    id:'splitbrain', caseNo:'A-01', title:'SplitBrain-RAG: Cross-Device Retrieval System', shortTitle:'SplitBrain-RAG', category:'agents', status:'Built', year:'2026', kind:'terminal', featured:true,
    position:{x:770,y:1540,width:420,height:310,rotation:1.3}, summary:'Distributed RAG: document processing and retrieval on Windows, local Qwen inference on macOS over HTTP.', problem:'Keep document processing local to one machine while using dedicated local inference hardware on another.',
    engineered:['Haystack ingestion, cleaning, splitting, embedding, and retrieval','FastAPI query/ingestion endpoints and Streamlit interface','Remote Ollama generator with InMemory or Qdrant document stores'], approach:['Separate retrieval and generation by a narrow HTTP boundary','Expose health checks and repeatable smoke/integration tests'],
    challenges:['Cross-OS networking and configuration','Data locality with independently operated components'], results:['Unit, integration, and end-to-end smoke tests'],
    technologies:['Python','Haystack','FastAPI','Streamlit','Ollama','Qwen','Qdrant'], links:[gh('SplitBrain-RAG')], source:'Resume + public repository'
  },
  {
    id:'sentinel', caseNo:'A-02', title:'Sentinel: Financial AI Agent Governance', shortTitle:'Sentinel', category:'agents', status:'Built', year:'2026', kind:'report', featured:true,
    position:{x:1380,y:1700,width:430,height:330,rotation:-1.2}, summary:'A control plane that evaluates autonomous financial-agent actions before execution.', problem:'Prevent autonomous agents from bypassing identity, permission, budget, risk, and policy controls.',
    engineered:['FastAPI decision pipeline and configurable policy engine','Next.js operator dashboard with live request monitoring','JWT authentication, SQLAlchemy persistence, approvals, and immutable audit records'], approach:['Identity → permission → budget → risk → decision','Expose policy outcomes and risk factors for each decision'],
    challenges:['Human escalation without losing traceability','Dynamic spend limits and emergency intervention'], results:['Implements approval workflows, behaviour monitoring, and a kill switch'],
    technologies:['FastAPI','Next.js','React','TypeScript','SQLAlchemy','SQLite','JWT','Pydantic'], links:[gh('Sentinel')], source:'Resume + public repository'
  },
  {
    id:'sage', caseNo:'A-03', title:'SAGE: Control Plane for Autonomous Coding Agents', shortTitle:'SAGE', category:'agents', status:'In development', year:'2026', kind:'blueprint', featured:true,
    position:{x:350,y:2040,width:400,height:320,rotation:-2}, summary:'Runs autonomous coding agents on OpenCode with a crash-safe journal, policy on every tool call, independent verification, and human approval before merge.',
    problem:'A single AI coding session has no durable lifecycle, isolation, policy, or trustworthy verification, so its output cannot be merged with confidence.',
    engineered:['Event-sourced SQLite journal with run and task state machines that resume after a crash','Planner that turns a goal into a Zod-validated task graph, with one git worktree and one OpenCode server per task','Guard plugin that routes every tool call through a policy engine: path jail, command allow/deny lists, network off by default','Verifier that runs the project’s own test gates and checks for test tampering, plus USD and token budgets'],
    approach:['Treat the model as untrusted: authority lives in the policy engine, not the prompt','Seven architecture decision records and a threat model; CI runs on Ubuntu and Windows'],
    challenges:['Exactly-once recovery when the process is killed mid-task','Proving a change is correct without trusting the agent that wrote it'],
    results:['Crash-resume chaos suite: resumes from 7 kill points with 0 steps re-executed','Resolves 7/7 hidden-test tasks on the deterministic fake engine; live-model numbers are not yet measured'],
    technologies:['TypeScript','Bun','SQLite','Zod','OpenCode','Git worktrees','GitHub Actions'], links:[gh('sage'),site('sage')], source:'Public sage repository, README, docs/EVALUATION.md',
    pipeline:['PLAN','WORKTREE','POLICY','VERIFY','APPROVE']
  },
  {
    id:'peter', caseNo:'A-04', title:'PETER: Permissioned Desktop AI Companion', shortTitle:'PETER', category:'agents', status:'In development', year:'2026', kind:'polaroid',
    position:{x:1270,y:2200,width:400,height:300,rotation:1.8}, summary:'A private Windows desktop companion built around deterministic routing, local voice, explicit memory, and one-use approvals.', problem:'Combine useful local assistance with inspectable security boundaries rather than unconstrained agent authority.',
    engineered:['PySide6 companion UI and offline review-before-routing voice','Typed capability registry with deterministic intent routing','Bounded web/document operations and one-use approval binding'], approach:['Keep model output outside authorization paths','Fail closed on changed targets, stale approvals, and protected paths'], challenges:['Desktop safety and race resistance','Local-model latency and privacy'], results:['Deterministic test suite and staged validation; source is private'],
    technologies:['Python','PySide6','SQLite','Ollama','whisper.cpp','Pydantic'], links:[], source:'Private repository reviewed locally; no public link'
  },
  {
    id:'dynamic-pricing', caseNo:'M-01', title:'Dynamic Pricing Using Reinforcement Learning', shortTitle:'RL Dynamic Pricing', category:'research', status:'Research', year:'2025–2026', kind:'clipping', featured:true,
    position:{x:2130,y:1540,width:430,height:330,rotation:-1.7}, summary:'Single- and multi-agent pricing research comparing PPO, SAC, DDPG, and MASAC under changing demand.', problem:'Adapt prices under interacting agents, non-stationary demand, and competing objectives.',
    engineered:['Experimentation across PPO, SAC, and DDPG','Multi-agent SAC formulation for coordinated pricing','Evaluation across revenue, stability, demand response, and convergence'], approach:['Compare policies under shared evaluation criteria'], challenges:['Multi-agent non-stationarity','Balancing revenue with stable pricing'],
    results:['Best Paper Award at COMSIA 2026','Accepted for publication'], technologies:['Python','PPO','SAC','DDPG','Multi-Agent RL','Data Analysis'], links:[], source:'Resume'
  },
  {
    id:'domainbed', caseNo:'M-02', title:'Domain Generalization Benchmarking with DomainBed', shortTitle:'DomainBed Study', category:'research', status:'Research', year:'2025', kind:'report',
    position:{x:2200,y:2110,width:380,height:280,rotation:1.1}, summary:'Reproducible benchmarking of model behavior under source-to-target distribution shift.', problem:'Measure how learning methods generalize to unseen domains rather than only held-out in-distribution samples.', engineered:['Baseline algorithm and dataset configuration','Cross-domain training and evaluation workflows','Structured analysis of generalization gaps'], approach:['Use DomainBed for comparable experimental protocols'], challenges:['Model selection under distribution shift'], results:['Experimental findings documented in a technical report'],
    technologies:['Python','PyTorch','DomainBed','Experiment Tracking'], links:[gh('domain-bed')], source:'Resume + repository (upstream DomainBed fork/codebase)'
  },
  {
    id:'compression', caseNo:'M-03', title:'Deep Learning Model Compression Study', shortTitle:'Model Compression', category:'research', status:'Research', year:'2025', kind:'report',
    position:{x:2690,y:1900,width:370,height:280,rotation:-1}, summary:'A comparative SVHN study of pruning, post-training quantization, QAT, and knowledge distillation.', problem:'Reduce deployment cost while making the accuracy and efficiency trade-offs measurable.', engineered:['Repeatable compression experiments','Accuracy, size, inference-efficiency, and trade-off evaluation'], approach:['Compare four compression families against a common baseline'], challenges:['Preserving predictive quality under compression'], results:['Comparative study completed on SVHN'],
    technologies:['TensorFlow','Python','SVHN','Pruning','Quantization','Distillation'], links:[], source:'Resume'
  },
  {
    id:'cifar-cnn', caseNo:'M-04', title:'Custom CNN Architecture for CIFAR-100', shortTitle:'CIFAR-100 CNN', category:'research', status:'Built', year:'2025', kind:'blueprint',
    position:{x:3170,y:1670,width:380,height:275,rotation:1.5}, summary:'An efficient CNN combining depthwise-separable residual blocks with Squeeze-and-Excitation attention.', problem:'Balance representation quality and computational cost for fine-grained 100-class recognition.', engineered:['Custom residual architecture','Channel-wise feature recalibration','Training and architecture-level evaluation'], approach:['Pair efficient convolutions with residual learning and SE attention'], challenges:['Fine-grained class separation within a compact network'], results:['Training and evaluation workflow completed'],
    technologies:['Python','TensorFlow','CNN','Depthwise Convolution','Squeeze-and-Excitation'], links:[], source:'Resume'
  },
  {
    id:'smart-helmet', caseNo:'M-05', title:'Smart Helmet with Embedded Activity Classification', shortTitle:'Smart Helmet', category:'research', status:'Prototype', year:'2024–2025', kind:'telemetry',
    position:{x:3180,y:2240,width:390,height:270,rotation:-1.6}, summary:'ESP32 and IMU prototype for lightweight activity and motion-state classification.', problem:'Turn inertial sensor readings into useful embedded motion-state predictions.', engineered:['Sensing, preprocessing, classification, and device logic','Compact 16–8–4 multilayer perceptron'], approach:['Use sensor-derived features suitable for constrained inference'], challenges:['Noisy motion signals and embedded limits'], results:['Integrated IoT prototype completed'],
    technologies:['ESP32','IMU','Python','Neural Networks','IoT'], links:[], source:'Resume'
  },
  {
    id:'the-web', caseNo:'P-05', title:'THE-WEB: Interactive Investigation Board', shortTitle:'THE-WEB', category:'products', status:'Built', year:'2026', kind:'polaroid',
    position:{x:4040,y:820,width:390,height:275,rotation:-1}, summary:'A React/Vite spatial evidence-wall experiment exploring graph-based storytelling and direct canvas interaction.', problem:'Make a large connected narrative explorable without conventional page structure.', engineered:['Pannable, zoomable board and SVG graph layer','Typed evidence relationships and hash-addressable focus','GitHub Pages deployment workflow'], approach:['Use a data-driven graph over a fixed spatial coordinate system'], challenges:['Balancing dense visual composition with navigation'], results:['Live public deployment on GitHub Pages'],
    technologies:['React','TypeScript','Vite','SVG','Vitest'], links:[gh('THE-WEB'),{label:'Live site',url:'https://sparshsunilnaik.github.io/THE-WEB/',kind:'demo'}], source:'Public repository and deployment'
  },

  // ---- Autonomy -------------------------------------------------------------
  {
    id:'polaris-ground', caseNo:'R-04', title:'Polaris Ground: Operator Ground Control Station', shortTitle:'Polaris Ground', category:'robotics', status:'In development', year:'2026', kind:'blueprint',
    position:{x:220,y:1250,width:380,height:260,rotation:1.6}, summary:'A native desktop ground control station that shows vehicle health, mission progress, and safety state in operator language instead of protocol fields.',
    problem:'Operators need to monitor autonomous vehicles without reading raw MAVLink telemetry, and the console must not expose dangerous commands by accident.',
    engineered:['Tauri 2 / Rust shell with a React and TypeScript operator UI','VehicleProvider abstraction with a deterministic mock provider, so MAVLink framing stays below one boundary','Leaflet operator map, mission workspace, manual-flight controls, and validated MAVLink UDP connection settings','Zustand state stores with Vitest and React Testing Library coverage'],
    approach:['Strict layering: UI → product services → vehicle provider','A deliberately small command surface with no parameter writes, firmware changes, or autonomous commands'],
    challenges:['Presenting autonomy and safety state clearly to non-specialist operators','Keeping the UI testable before the real transport adapter exists'],
    results:['v0.5.0-beta.1 desktop build; the UI runs in the browser against the mock vehicle','A real MAVLink transport adapter remains planned'],
    technologies:['Tauri 2','Rust','React','TypeScript','Zustand','Leaflet','Vitest'], links:[gh('Polaris-ground'),{label:'Live UI (mock vehicle)',url:'https://sparshsunilnaik.github.io/Polaris-ground/app/',kind:'demo'}], source:'Public Polaris-ground repository and GitHub Pages build'
  },
  // ---- Agents, assessment & retrieval --------------------------------------
  {
    id:'local-interviewer', caseNo:'A-05', title:'Local Interviewer: Private AI Mock-Interview Simulator', shortTitle:'Local Interviewer', category:'agents', status:'Built', year:'2026', kind:'report', featured:true,
    position:{x:240,y:1560,width:380,height:300,rotation:-1.4}, summary:'A voice-capable mock interviewer that runs entirely on local models, so your resume, voice, and answers never leave the machine.',
    problem:'Practising interviews with AI usually means sending your voice, resume, and answers to a cloud service.',
    engineered:['FastAPI interview engine with an explicit state machine, question banks, and question-quality checks','Evidence-bound grader with a weighted rubric','Speech adapters for mlx-whisper and faster-whisper, plus Kokoro or OS text-to-speech','Resume and job-description parsing with Markdown, JSON, and PDF report export'],
    approach:['The backend owns all Ollama traffic and only allows approved model profiles','React client talks to FastAPI over HTTP and WebSocket; SQLite runs in WAL mode with Alembic migrations'],
    challenges:['Keeping a natural interview flow while grading only on evidence the candidate actually gave','Real-time speech on consumer hardware'],
    results:['15 interview categories across four difficulty levels','Backend pytest suite plus frontend Vitest and Playwright tests running in CI'],
    technologies:['Python','FastAPI','SQLAlchemy','Ollama','Whisper','React','TypeScript','WebSocket'], links:[gh('Local-Interviewer'),site('Local-Interviewer')], source:'Public Local-Interviewer repository'
  },
  {
    id:'prashnopatra', caseNo:'A-06', title:'Prashnopatra: Agentic Question-Paper Generation & Validation', shortTitle:'Prashnopatra', category:'agents', status:'Built', year:'2026', kind:'blueprint',
    position:{x:760,y:1940,width:400,height:290,rotation:1.2}, summary:'Ten cooperating agents draft, de-duplicate, and validate university question papers, with faculty approval as the final gate.',
    problem:'Setting balanced, syllabus-compliant papers is slow manual work, and LLM-written questions can repeat or drift off-syllabus.',
    engineered:['Coordinator over ten agents: intake, bank, blueprint, selection, generation, similarity, composition, valuation, validation, and export','Layered duplicate detection: exact match, then TF-IDF, then MiniLM embeddings with block and warn thresholds','Rule-based PASS / WARN / FAIL validation and DOCX/PDF export behind a faculty-approval gate'],
    approach:['About 70% of each paper comes from an approved question bank; the LLM writes the rest','The LLM only generates and classifies; arithmetic, slotting, similarity, and validation are plain Python'],
    challenges:['Avoiding near-duplicate questions across a large bank','Working with any OpenAI-compatible provider, including a mock mode for tests'],
    results:['FastAPI backend and Next.js frontend with a pytest suite'],
    technologies:['Python','FastAPI','Next.js','sentence-transformers','scikit-learn','SQLite','ReportLab'], links:[gh('Prashnopatra'),site('Prashnopatra')], source:'Public Prashnopatra repository'
  },
  {
    id:'web-vla-agent', caseNo:'A-07', title:'Multi-Domain Vision-Language-Action Web Agent', shortTitle:'Web VLA Agent', category:'agents', status:'Research', year:'2026', kind:'telemetry',
    position:{x:300,y:2420,width:400,height:290,rotation:-1.8}, summary:'A local-LLM agent that turns plain-English instructions into grounded browser actions across several self-hosted web apps.',
    problem:'Multi-step, cross-site web tasks fail when an agent clicks elements that do not exist or acts without a safety check.',
    engineered:['DOM tagging with stable element IDs, so every proposed action is checked against what is actually on the page','Composite orchestrator that splits tasks across domains and passes validated variables between steps, with retry, fallback, and human hand-off','Login, create, edit, and delete flows on self-hosted forum and GitLab instances from the WebArena benchmark','Verifier, risk scorer, and action gate compared against an ungated baseline'],
    approach:['Plan first, then ground each step before acting','Layered design: orchestration → domain router → per-domain agents → Playwright'],
    challenges:['LLM hallucinated selectors and fragile multi-step state','Blocking risky actions without stalling useful ones'],
    results:['20-task, 3-mode safety comparison documented in the experiment reports','Paper draft in progress'],
    technologies:['Python','Playwright','Ollama','Qwen3','WebArena','GitLab'], links:[gh('Multi-Domain-Vision-Language-Action-Agent-Framework'),site('Multi-Domain-Vision-Language-Action-Agent-Framework')], source:'Public repository and experiment reports'
  },
  {
    id:'pulseboard', caseNo:'A-08', title:'Pulseboard: Fully Local Support Agent Network', shortTitle:'Pulseboard Agents', category:'agents', status:'Built', year:'2026', kind:'terminal',
    position:{x:820,y:2560,width:400,height:300,rotation:1.5}, summary:'A LangGraph network that answers product-support questions from a knowledge base, checks its own citations, and escalates when unsure. No hosted LLM API.',
    problem:'Support answers must be grounded in documentation and hand off to a human instead of guessing.',
    engineered:['Typed LangGraph state machine: triage → retrieval → generate → verify → finalize or safe response','MiniLM retrieval with a cross-encoder reranker','Deterministic verifier that checks citations against evidence, with exactly one retry and a hard loop guard','Structured JSONL node traces and end-to-end scenario tests'],
    approach:['Deterministic logic is kept separate from model calls','All Hugging Face models pinned to exact commits and able to run offline'],
    challenges:['Grounded answers from a 0.5B-parameter local model on CPU'],
    results:['Mean 6.32 s per query on CPU; unanswerable questions exit in under 0.2 s'],
    technologies:['Python','LangGraph','Transformers','sentence-transformers','Qwen2.5','Pydantic','pytest'], links:[gh('Pulseboard-Support-Agent-Network'),site('Pulseboard-Support-Agent-Network')], source:'Public repository (take-home assignment)'
  },
  // ---- Infrastructure --------------------------------------------------------
  {
    id:'openstack', caseNo:'I-04', title:'Three-Node OpenStack Private Cloud Automation', shortTitle:'OpenStack Cloud', category:'infrastructure', status:'Built', year:'2026', kind:'terminal',
    position:{x:3240,y:250,width:390,height:320,rotation:-1.3}, summary:'Bash automation that installs OpenStack Yoga across controller, network, and compute nodes from a single environment file.',
    problem:'A multi-node OpenStack install by hand is long, fragile, and easy to misconfigure.',
    engineered:['Controller, Neutron, and compute install scripts driven by one cluster.env','About 20 config templates for Keystone, Glance, Nova, Neutron (ML2/OVS), Horizon, MariaDB, and libvirt','Two-NIC management/provider network model and a verification checklist'],
    approach:['Template-based configuration generated from one source of truth','Ordered bring-up: controller, then network, then compute'],
    challenges:['Getting networking right across three machines'],
    results:['Repeatable three-node OpenStack Yoga deployment on Ubuntu'],
    technologies:['Bash','OpenStack','Open vSwitch','KVM','libvirt','MariaDB','Ubuntu'], links:[gh('Openstack-Setup-3-nodes'),site('Openstack-Setup-3-nodes')], source:'Public repository'
  },
  // ---- Research --------------------------------------------------------------
  {
    id:'smart-traffic', caseNo:'M-06', title:'Adaptive Traffic Signals with Computer Vision', shortTitle:'Smart Traffic CV', category:'research', status:'Prototype', year:'2025', kind:'telemetry',
    position:{x:2660,y:2380,width:390,height:300,rotation:1.2}, summary:'YOLOv3 vehicle counts drive a signal controller that gives green time to the approach with the highest queue-and-wait score.',
    problem:'Fixed-cycle traffic lights waste green time while queues build up on other approaches.',
    engineered:['SUMO/TraCI controllers for one and two linked junctions with baseline, max-pressure, and priority modes','Priority score 0.5·(1.025^wait + vehicles), so long waits eventually beat any queue and side streets are not starved','YOLOv3 and OpenCV controller over four CCTV feeds per junction','Gymnasium environment with trained PPO checkpoints'],
    approach:['The same scoring rule runs in simulation and on camera feeds'],
    challenges:['Fairness between busy and quiet approaches'],
    results:['Simulation and camera controllers implemented; no benchmark results published yet'],
    technologies:['Python','YOLOv3','OpenCV','SUMO','Gymnasium','PPO'], links:[gh('Smart-Traffic-Management-using-CV'),site('Smart-Traffic-Management-using-CV')], source:'Public repository'
  },
  // ---- Products & voice ----------------------------------------------------
  {
    id:'vaani', caseNo:'P-01', title:'Vaani: Voice-First Form Filling in Kannada, Hindi & English', shortTitle:'Vaani', category:'products', status:'Hackathon', year:'2026', kind:'polaroid', featured:true,
    position:{x:3980,y:300,width:450,height:345,rotation:-1.2}, summary:'Speak your answers in Kannada, Hindi, English, or a mix, confirm each field, and download a correctly rendered PDF of the application form.',
    problem:'Long government-style forms are hard for people who would rather speak in their own language than type.',
    engineered:['Rule-based language understanding with no LLM: lakh/hazaar numbers, dates, phone digits, and spoken corrections','Session state machine where every answer stays provisional until confirmed, with field-by-field confirmation for critical values','PDF output with embedded Noto fonts so Kannada and Devanagari names render correctly','Cloudflare Pages Functions for speech-to-text and text-to-speech, plus a Durable Object that enforces atomic spending caps'],
    approach:['The API key never reaches the browser; audio goes mic → voice detection → 16 kHz WAV → Pulse STT → interpreter → review → PDF','A typing mode works for everyone; voice needs an explicit consent tick'],
    challenges:['Mixed-language numbers and names','Keeping a public speech API demo inside a fixed budget'],
    results:['Parser: 24/24 fields correct on ground-truth text','Speech: 75% field accuracy and 93% on critical numbers, measured with synthetic voices'],
    technologies:['React','TypeScript','Cloudflare Workers','Durable Objects','Smallest.ai','pdf-lib','Playwright'], links:[gh('Vaani'),{label:'Live app',url:'https://vaani-2gz.pages.dev/',kind:'demo'}], source:'Public Vaani repository, eval/results/SUMMARY.md, live deployment',
    pipeline:['SPEECH','PULSE STT','NLU','CONFIRM','PDF']
  },
  {
    id:'voice-prompt-builder', caseNo:'P-02', title:'Voice Prompt Builder: Chrome Side-Panel Extension', shortTitle:'Voice Prompt Builder', category:'products', status:'Hackathon', year:'2026', kind:'blueprint',
    position:{x:4580,y:260,width:410,height:300,rotation:1.4}, summary:'Say a rough request out loud; a short adaptive interview turns it into a structured prompt and inserts it into ChatGPT, Claude, or Gemini.',
    projectRole:'Co-built with one teammate.',
    problem:'Vague prompts get vague answers, and most people never learn prompting techniques.',
    engineered:['React Manifest V3 extension with site-specific composer adapters for ChatGPT, Claude, and Gemini','Insertion only after explicit approval, after checking the destination tab and hostname, and never over an existing draft','FastAPI backend with speech-to-text and FFmpeg conversion to 16 kHz WAV under bounded decoding','Adaptive multiple-choice interview of up to five questions that re-plans when an earlier answer changes'],
    approach:['Provider keys stay in a local backend with token auth and body-size limits that refuses public bind addresses'],
    challenges:['Reliable insertion into three different chat editors'],
    results:['Working MVP with a hands-free voice mode and regenerate-with-feedback'],
    technologies:['TypeScript','React','Chrome MV3','Python','FastAPI','OpenRouter','FFmpeg'], links:[gh('Voice-Prompt-Builder'),site('Voice-Prompt-Builder')], source:'Public repository (two contributors)'
  },
  {
    id:'stillvoice', caseNo:'P-03', title:'StillVoice: Voice-Only Notes', shortTitle:'StillVoice', category:'products', status:'Prototype', year:'2026', kind:'clipping',
    position:{x:4600,y:760,width:380,height:285,rotation:1.1}, summary:'A notes app with no keyboard: speak, watch a live draft appear, then a local Whisper model refines the final transcript.',
    problem:'Capturing thoughts quickly and privately without typing.',
    engineered:['Live browser speech draft followed by a local faster-whisper pass with voice activity detection','Prompting that preserves Hinglish and proper nouns','Next.js API routes with a Prisma/SQLite schema for notes and audio recordings'],
    approach:['Fast draft in the browser, accurate transcript on the machine'], challenges:['Code-switched speech and names'],
    results:['Working prototype'],
    technologies:['Next.js','React','TypeScript','Prisma','SQLite','faster-whisper'], links:[gh('StillVoice'),site('StillVoice')], source:'Public repository'
  },
  {
    id:'repvault', caseNo:'P-04', title:'RepVault: Offline-First Android Workout Tracker', shortTitle:'RepVault', category:'products', status:'Built', year:'2026', kind:'polaroid',
    position:{x:5160,y:330,width:380,height:290,rotation:-1.6}, summary:'A Jetpack Compose app for logging sets, reps, and weight, with progress charts and a training heatmap. No account, no cloud.',
    problem:'Tracking workout progress without handing personal data to a cloud service.',
    engineered:['Room database with DAOs and a seeder of 59 pre-loaded exercises','Custom calendar heatmap and line-chart Compose components','JSON backup and import through the system file picker','Auto-fill of the previous session’s sets and per-exercise stats'],
    approach:['MVVM with repositories, Navigation Compose, and DataStore preferences'], challenges:['Fast logging between sets with one hand'],
    results:['Complete offline app with backup and restore'],
    technologies:['Kotlin','Jetpack Compose','Material 3','Room','DataStore'], links:[gh('RepVault'),site('RepVault')], source:'Public repository'
  },
  // ---- Backend & tooling -----------------------------------------------------
  {
    id:'ledgercore', caseNo:'B-01', title:'LedgerCore: Loan Servicing on a Double-Entry Ledger', shortTitle:'LedgerCore', category:'tooling', status:'Built', year:'2026', kind:'report', featured:true,
    position:{x:3980,y:1780,width:450,height:345,rotation:-1.1}, summary:'A loan-servicing backend where every rupee lives in an immutable double-entry ledger and stays correct under retries, duplicates, and concurrency.',
    problem:'Loan balances drift when payments arrive twice, out of order, or at the same time.',
    engineered:['No balance column: amounts owed are always derived from journals; money is stored as integer paise','PostgreSQL triggers that reject unbalanced or modified journals','Idempotency keys, request fingerprints, source-event de-duplication, and per-loan row locks','Flat-rate and reducing-balance EMI schedules, daily penalty accrual, reversals, roles, and an audit log'],
    approach:['The database enforces the rules as well as the application','Repayments allocated in a fixed order: penalty → interest → due principal → future principal'],
    challenges:['Exactly-once money movement under concurrent and duplicated requests'],
    results:['Replayed 5,000 repayment deliveries across 400 loans: 0 unbalanced journals and 0 reconciliation differences','398 backend tests, 36 frontend unit tests, and 24 browser workflow tests'],
    technologies:['Python','FastAPI','PostgreSQL','SQLAlchemy','Alembic','Pydantic','Next.js'], links:[gh('loan-account-and-ledger-service'),site('loan-account-and-ledger-service')], source:'Public loan-account-and-ledger-service repository README',
    pipeline:['API','IDEMPOTENCY','ROW LOCK','JOURNAL','RECONCILE']
  },
  {
    id:'code-atlas', caseNo:'B-02', title:'Code Atlas: Evidence-Bound Codebase Intelligence', shortTitle:'Code Atlas', category:'tooling', status:'Built', year:'2026', kind:'blueprint', featured:true,
    position:{x:4580,y:1740,width:440,height:340,rotation:1.2}, summary:'Paste a GitHub URL and get a map of files, symbols, calls, routes, and execution flows, plus an assistant that cites exact lines and refuses to guess.',
    problem:'AI assistants confidently describe code that does not exist.',
    engineered:['Static analyzers for Python (ast) and TypeScript, JavaScript, Go, and Java (Tree-sitter) with import and inheritance resolution','Evidence records with file, line range, commit, and a hash of those lines, re-verified before use','Hybrid search on SQLite FTS5, a NetworkX code graph, snapshot comparison, and change-impact queries','Background job worker, Alembic migrations, token auth, and an ELK-laid-out graph UI'],
    approach:['The LLM gets no tools, shell, or repository access, only verified evidence records','Repository code is analysed and never executed; shallow clones without hooks, submodules, or LFS'],
    challenges:['Accurate cross-language symbol and call resolution'],
    results:['Symbol and relationship precision/recall 1.000 on the benchmark fixtures; 104/104 citations valid','All 574 evidence records re-verify on a real open-source repository; 230+ automated tests'],
    technologies:['Python','FastAPI','Tree-sitter','SQLite FTS5','NetworkX','Next.js','React'], links:[gh('Ingestion-Pipeline'),site('Ingestion-Pipeline')], source:'Public Ingestion-Pipeline repository README',
    pipeline:['CLONE','PARSE','GRAPH','EVIDENCE','ASK']
  },
  {
    id:'speech-api-qa', caseNo:'B-03', title:'Speech API QA Investigation Harness', shortTitle:'Speech API QA', category:'tooling', status:'Built', year:'2026', kind:'terminal',
    position:{x:5170,y:1800,width:390,height:300,rotation:-1.5}, summary:'A budget-capped, evidence-driven harness that tested a commercial text-to-speech and speech-to-text API and its Python SDK, and found real defects.',
    problem:'Finding contract, SDK, and documentation defects in a paid third-party API without overspending or leaking secrets.',
    engineered:['Instrumented client with a reserve-first, append-only request ledger and budget caps enforced in code','Sequential requests at least 1.5 s apart with no retries, timeouts, size caps, and automatic halt','Redaction before every write, atomic checkpoints, and SHA-256 evidence manifests','Offline replay of recorded live bytes through the unmodified SDK'],
    approach:['Phased, gated live testing that needs explicit approval for each phase'],
    challenges:['Streaming SSE, WebSocket, and WAV handling under a strict request budget'],
    results:['137 live requests, 5 confirmed findings including an SSE endpoint that yields no audio','101 offline tests using local SSE and WebSocket doubles'],
    technologies:['Python','httpx','pytest','WebSockets','SSE','uv'], links:[gh('smallest-ai-qa-test')], source:'Public smallest-ai-qa-test repository (QA assessment)'
  },
  {
    id:'react-xray', caseNo:'B-04', title:'React Codebase X-Ray', shortTitle:'React X-Ray', category:'tooling', status:'Prototype', year:'2026', kind:'blueprint',
    position:{x:4060,y:2330,width:390,height:280,rotation:1.3}, summary:'A local web UI and CLI that maps a React or Next.js codebase: dependency graph, circular imports, routes, unused packages, and lint issues.',
    problem:'Large React codebases are hard to understand quickly.',
    engineered:['Analyzer for dependency graphs, circular imports, Next.js and React Router routes, unused packages, and ESLint findings','Opt-in diagnostics runner limited to whitelisted npm commands with a timeout','Express API with a React Flow graph UI and a CLI that writes JSON or Markdown reports'],
    approach:['npm-workspaces monorepo with fixture apps that contain deliberate circular imports and orphaned files'],
    challenges:['Supporting both Next.js routers and React Router'],
    results:['Working web UI and CLI'],
    technologies:['TypeScript','React','Express','React Flow','madge','ESLint'], links:[gh('React-Codebase-Xray'),site('React-Codebase-Xray')], source:'Public repository'
  },
  {
    id:'nvidia-claude', caseNo:'B-05', title:'nvidia-claude: Claude Code on NVIDIA NIM', shortTitle:'nvidia-claude', category:'tooling', status:'Prototype', year:'2026', kind:'note',
    position:{x:4700,y:2330,width:320,height:230,rotation:-2}, summary:'A launcher that runs Claude Code against NVIDIA NIM coding models through a managed local LiteLLM proxy.',
    problem:'Using NVIDIA-hosted coding models from inside Claude Code.',
    engineered:['Launcher that starts, checks, restarts, and stops a local LiteLLM proxy','Model mapping that drops parameters NIM rejects','Key storage with restricted permissions and isolation from other provider settings'],
    approach:['Claude Code → local LiteLLM proxy → NVIDIA NIM'], challenges:['Protocol differences between Anthropic- and OpenAI-style APIs'],
    results:['Early macOS prototype'],
    technologies:['Bash','LiteLLM','Python','NVIDIA NIM'], links:[gh('nvidia-claude')], source:'Public repository'
  },
]

export const relationships: Relationship[] = [
  {id:'entropy-assignment-record',source:'entropy-assignment',target:'entropy-systems',type:'engineered-at',label:'ENGINEERED_AT',note:'The assignment record documents contribution areas performed during the Entropy Systems internship.'},
  {id:'entropy-polaris-contribution',source:'entropy-systems',target:'polaris',type:'contributed-to',label:'PROFESSIONAL CONTRIBUTION',note:'Polaris and Polaris Ground were part of my work during the Entropy Systems internship; both repositories are public.'},
  {id:'cobot-splitbrain-local-inference',source:'cobot',target:'splitbrain',type:'shares-method',label:'local inference boundary',note:'Both systems place local Ollama inference behind an explicit application-service boundary; their products and data flows remain distinct.'},
  {id:'e-p',source:'egonav',target:'polaris',type:'informs',label:'confidence-aware autonomy',note:'Both separate deliberative perception from bounded safety and recovery control.'},
  {id:'p-g',source:'polaris',target:'gpu-platform',type:'shares-method',label:'simulation → compute',note:'Autonomy validation and accelerated workloads both depend on reproducible infrastructure.'},
  {id:'g-n',source:'gpu-platform',target:'network-slicing',type:'extends',label:'Kubernetes orchestration',note:'Shared cluster scheduling, telemetry, and adaptive resource-allocation methods.'},
  {id:'g-m',source:'gpu-platform',target:'edge-retraining',type:'powers',label:'GPU capacity',note:'GPU scheduling provides the compute substrate for retraining workflows.'},
  {id:'s-p',source:'splitbrain',target:'peter',type:'informs',label:'local inference boundary',note:'Both place local model inference behind explicit cross-process or cross-device boundaries.'},
  {id:'s-s',source:'sage',target:'sentinel',type:'shares-method',label:'bounded agent authority',note:'Tool execution and autonomous actions are constrained by validation and explicit policy.'},
  {id:'p-s',source:'peter',target:'sage',type:'extends',label:'safe local tooling',note:'PETER’s permission model demonstrates the safety questions Sage is designed to address.'},
  {id:'d-c',source:'domainbed',target:'compression',type:'shares-method',label:'controlled evaluation',note:'Both studies emphasize reproducible baselines and trade-off analysis.'},
  {id:'c-c',source:'compression',target:'cifar-cnn',type:'informs',label:'efficient inference',note:'Compression findings inform choices in efficient architecture design.'},
  {id:'h-c',source:'smart-helmet',target:'compression',type:'informs',label:'edge constraints',note:'Embedded deployment constraints motivate compact models and compression.'},
  {id:'r-s',source:'dynamic-pricing',target:'sentinel',type:'informs',label:'financial AI → governance',note:'Autonomous financial decision systems create the governance need Sentinel addresses.'},
  {id:'w-t',source:'the-web',target:'react-xray',type:'shares-method',label:'visual code & graphs',note:'Both turn a connected structure into an explorable React graph view.'},
  {id:'pg-polaris',source:'polaris-ground',target:'polaris',type:'extends',label:'operator console',note:'Polaris Ground is the operator-facing ground control station for the Polaris autonomy stack.'},
  {id:'entropy-polaris-ground',source:'entropy-systems',target:'polaris-ground',type:'contributed-to',label:'PROFESSIONAL CONTRIBUTION',note:'Polaris Ground operator workflows were part of the Entropy Systems internship.'},
  {id:'li-cobot',source:'local-interviewer',target:'cobot',type:'shares-method',label:'local AI assessment',note:'Both run question-and-answer assessment on local Ollama models with evidence-bound grading.'},
  {id:'pp-cobot',source:'prashnopatra',target:'cobot',type:'informs',label:'academic assessment',note:'Faculty-approved paper generation complements COBOT’s faculty-controlled vivas.'},
  {id:'pulse-split',source:'pulseboard',target:'splitbrain',type:'shares-method',label:'grounded retrieval',note:'Both answer only from retrieved evidence and keep inference local.'},
  {id:'vla-egonav',source:'web-vla-agent',target:'egonav',type:'extends',label:'vision-language-action',note:'EgoNav grounds actions in a physical scene; the web agent grounds them in a live DOM.'},
  {id:'vla-sentinel',source:'web-vla-agent',target:'sentinel',type:'shares-method',label:'action gating',note:'Both check and gate an agent’s proposed action before it executes.'},
  {id:'sage-atlas',source:'code-atlas',target:'sage',type:'shares-method',label:'evidence-bound agents',note:'Code Atlas feeds the model only verified evidence; SAGE verifies agent output independently before merge.'},
  {id:'atlas-xray',source:'react-xray',target:'code-atlas',type:'extends',label:'codebase intelligence',note:'Code Atlas generalises the React X-Ray dependency analysis to multiple languages with line-level evidence.'},
  {id:'nim-sage',source:'nvidia-claude',target:'sage',type:'informs',label:'coding-agent tooling',note:'Both wrap coding agents with local infrastructure the developer controls.'},
  {id:'ledger-sentinel',source:'ledgercore',target:'sentinel',type:'shares-method',label:'financial correctness',note:'Both put money movement behind immutable audit records and explicit rules.'},
  {id:'vaani-vpb',source:'vaani',target:'voice-prompt-builder',type:'shares-method',label:'voice-first interfaces',note:'Both turn messy speech into structured, user-confirmed output.'},
  {id:'still-vaani',source:'stillvoice',target:'vaani',type:'informs',label:'speech pipeline',note:'StillVoice’s draft-then-refine transcription is the same idea as Vaani’s provisional-until-confirmed answers.'},
  {id:'qa-vaani',source:'speech-api-qa',target:'vaani',type:'validates',label:'speech API evaluation',note:'The QA harness probes the commercial speech API contract that Vaani depends on.'},
  {id:'traffic-pricing',source:'smart-traffic',target:'dynamic-pricing',type:'shares-method',label:'RL control (PPO)',note:'Both frame a control problem as reinforcement learning with PPO policies.'},
  {id:'openstack-gpu',source:'openstack',target:'gpu-platform',type:'shares-method',label:'private cloud ops',note:'Both treat compute infrastructure as reproducible, scripted deployment.'},
  {id:'repvault-still',source:'repvault',target:'stillvoice',type:'shares-method',label:'private by default',note:'Both keep personal data on the device instead of in a cloud account.'},
]

export const achievements = [
  { value:'BEST PAPER', label:'COMSIA 2026 · Dynamic Pricing using RL' },
  { value:'#17 GLOBAL', label:'Women in Data Science Datathon' },
  { value:'9.00 / 10', label:'B.E. CSE (Artificial Intelligence) CGPA' },
  { value:'FORMER PRESIDENT', label:'Data Science Club' },
]
