// Auto AI Question Generator - Creates questions instantly after user registration
// Uses user details to generate personalized questions

const AI_QUESTIONS = {
    'Web Development': {
        beginner: [
            { q: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Language', 'Home Tool Markup Language'], correct: 0 },
            { q: 'Which CSS property changes text color?', options: ['text-color', 'font-color', 'color', 'text-style'], correct: 2 },
            { q: 'How do you declare a JavaScript variable?', options: ['var x = 5', 'variable x = 5', 'v x = 5', 'let: x = 5'], correct: 0 },
            { q: 'Which HTML tag is for largest heading?', options: ['<heading>', '<h6>', '<h1>', '<head>'], correct: 2 },
            { q: 'What does CSS stand for?', options: ['Creative Style Sheets', 'Cascading Style Sheets', 'Computer Style Sheets', 'Colorful Style Sheets'], correct: 1 },
            { q: 'Which JS method selects element by ID?', options: ['document.getElement()', 'document.querySelector()', 'document.getElementById()', 'document.select()'], correct: 2 },
            { q: 'Default display of <div>?', options: ['inline', 'block', 'inline-block', 'flex'], correct: 1 },
            { q: 'Which CSS creates space between elements?', options: ['spacing', 'margin', 'padding', 'gap'], correct: 1 },
            { q: 'Purpose of viewport meta tag?', options: ['Set title', 'Responsive design', 'Animations', 'Cookies'], correct: 1 },
            { q: 'Which JS declares a constant?', options: ['var', 'let', 'const', 'static'], correct: 2 },
            { q: 'What does JSON stand for?', options: ['JavaScript Object Notation', 'Java Standard Object', 'Joint System Object', 'Java Online Network'], correct: 0 },
            { q: 'Which tag creates hyperlink?', options: ['<link>', '<a>', '<href>', '<url>'], correct: 1 },
            { q: 'What is Bootstrap?', options: ['Programming language', 'CSS framework', 'Database', 'Server'], correct: 1 },
            { q: 'Valid JS comment style?', options: ['<!-- comment -->', '// comment', '/* comment */', '# comment'], correct: 1 },
            { q: 'What does API mean?', options: ['Application Programming Interface', 'Advanced Program Integration', 'Application Program Interface', 'Active Programming Interface'], correct: 0 }
        ],
        intermediate: [
            { q: 'Arrow function syntax?', options: ['function => ()', '() => {}', '->function()', '=> function()'], correct: 1 },
            { q: '404 status means?', options: ['200', '301', '404', '500'], correct: 2 },
            { q: 'Flexbox is used for?', options: ['Database', 'Layout design', 'Server', 'Images'], correct: 1 },
            { q: 'What is REST?', options: ['REpresentational State Transfer', 'Remote Execution', 'Resource State Transfer', 'Response State Transfer'], correct: 0 },
            { q: 'Which animates elements?', options: ['animation', 'transition', 'transform', 'All above'], correct: 3 },
            { q: 'Purpose of localStorage?', options: ['Server', 'Browser storage', 'Database', 'Cache'], correct: 1 },
            { q: 'Which is a JS framework?', options: ['Laravel', 'React', 'Django', 'Flask'], correct: 1 },
            { q: 'What is CORS?', options: ['Cross-Origin Resource Sharing', 'Computer OS', 'Centralized Registry', 'Common Object'], correct: 0 },
            { q: 'async/await purpose?', options: ['Styling', 'Async programming', 'Database', 'Server calls'], correct: 1 },
            { q: 'Highest specificity?', options: ['ID', 'Class', 'Element', 'Universal'], correct: 0 }
        ],
        advanced: [
            { q: 'What is Next.js?', options: ['Database', 'React framework', 'CSS library', 'Server'], correct: 1 },
            { q: 'What is GraphQL?', options: ['Database', 'Query language', 'Server', 'Styling'], correct: 1 },
            { q: 'What is TypeScript?', options: ['Database', 'Programming language', 'Server', 'Framework'], correct: 1 },
            { q: 'What is SSR?', options: ['Server Side Rendering', 'Secure Socket', 'System Service', 'Simple Response'], correct: 0 },
            { q: 'WebSocket used for?', options: ['One-way', 'Bidirectional', 'Database', 'Styling'], correct: 1 },
            { q: 'What is Redis?', options: ['Database', 'Cache', 'Server', 'Framework'], correct: 1 },
            { q: 'What is Docker?', options: ['Language', 'Container platform', 'Database', 'Server OS'], correct: 1 },
            { q: 'What is Microservices?', options: ['Single code', 'Architecture', 'Database', 'Server'], correct: 1 },
            { q: 'useEffect purpose?', options: ['State', 'Side effects', 'Routing', 'Styling'], correct: 1 },
            { q: 'What is MongoDB?', options: ['Relational', 'NoSQL', 'Server', 'Framework'], correct: 1 }
        ]
    },
    'Data Science': {
        beginner: [
            { q: 'Python provides for data analysis?', options: ['Game dev', 'Database', 'Pandas library', 'Web servers'], correct: 2 },
            { q: 'NumPy used for?', options: ['Web dev', 'Numerical computing', 'Images', 'Network'], correct: 1 },
            { q: 'Library for machine learning?', options: ['Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'], correct: 2 },
            { q: 'What is a DataFrame?', options: ['3D viz', '2D data structure', 'Database', 'Server'], correct: 1 },
            { q: 'Chart for distributions?', options: ['Line', 'Pie', 'Histogram', 'Bar'], correct: 2 },
            { q: 'Supervised learning?', options: ['No labels', 'With labeled data', 'Unsupervised', 'Manual'], correct: 1 },
            { q: 'CSV means?', options: ['Computer Value', 'Comma Separated Values', 'Centralized', 'Code Structured'], correct: 1 },
            { q: 'Visualization library?', options: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'], correct: 2 },
            { q: 'ML means?', options: ['Machine Learning', 'Main Language', 'Multiple Learning', 'Module Library'], correct: 0 },
            { q: 'Train-test split purpose?', options: ['Save memory', 'Evaluate model', 'Compress', 'Speed up'], correct: 1 },
            { q: 'pandas used for?', options: ['Time series', 'Data manipulation', 'Web scraping', 'GUI'], correct: 1 },
            { q: 'Probability range?', options: ['0 to 1', '0 to 100', '-1 to 1', 'Any'], correct: 0 },
            { q: 'Bar chart shows?', options: ['Trend', 'Comparison', 'Distribution', 'Relationship'], correct: 1 },
            { q: 'Data cleaning is?', options: ['Delete files', 'Remove errors', 'Compress', 'Encrypt'], correct: 1 },
            { q: 'Variable is?', options: ['Fixed value', 'Storage container', 'Function', 'Loop'], correct: 1 }
        ],
        intermediate: [
            { q: 'RMSE means?', options: ['Root Mean Square Error', 'Relative Mean Error', 'Random Mean', 'Right Mean'], correct: 0 },
            { q: 'Classification algorithm?', options: ['Linear', 'Logistic', 'K-Means', 'PCA'], correct: 1 },
            { q: 'Overfitting is?', options: ['Too simple', 'Fits too well', 'Too complex', 'Fails'], correct: 2 },
            { q: 'Feature scaling?', options: ['Make look good', 'Normalize values', 'Reduce size', 'Compress'], correct: 1 },
            { q: 'Confusion matrix?', options: ['Confusion', 'Prediction results', 'Database', 'Error'], correct: 1 },
            { q: 'Clustering algorithm?', options: ['Linear', 'Logistic', 'K-Means', 'Decision Tree'], correct: 2 },
            { q: 'Cross-validation?', options: ['Test only', 'Train only', 'Validate model', 'Clean data'], correct: 2 },
            { q: 'Correlation purpose?', options: ['Prediction', 'Relationship', 'Classification', 'Clustering'], correct: 1 },
            { q: 'Scatter plot?', options: ['Trend', 'Relationship', 'Distribution', 'Comparison'], correct: 1 },
            { q: 'Regularization?', options: ['Add features', 'Prevent overfitting', 'Reduce data', 'Increase complexity'], correct: 1 }
        ],
        advanced: [
            { q: 'Deep learning?', options: ['Simple ML', 'ML with neural networks', 'Basic stats', 'Traditional code'], correct: 1 },
            { q: 'Neural network?', options: ['Computer network', 'Brain-inspired model', 'Internet', 'Database'], correct: 1 },
            { q: 'CNN means?', options: ['Computer Network', 'Convolutional NN', 'Central Network', 'Cloud Network'], correct: 1 },
            { q: 'TensorFlow?', options: ['Database', 'ML framework', 'Web server', 'Language'], correct: 1 },
            { q: 'Backpropagation?', options: ['Forward pass', 'Weight update', 'Activation', 'Loss'], correct: 1 },
            { q: 'PyTorch?', options: ['Database', 'DL framework', 'Web', 'Statistics'], correct: 1 },
            { q: 'LSTM?', options: ['Linear', 'Long Short-Term Memory', 'Loss', 'Learning rate'], correct: 1 },
            { q: 'Transformer?', options: ['Database', 'Neural architecture', 'Server', 'Hardware'], correct: 1 },
            { q: 'GPT?', options: ['Database', 'Language model', 'Server', 'Framework'], correct: 1 },
            { q: 'Computer vision?', options: ['Visual effects', 'AI for images', 'Graphics', 'Photo editing'], correct: 1 }
        ]
    },
    'Artificial Intelligence': {
        beginner: [
            { q: 'Main goal of AI?', options: ['Create robots', 'Mimic human intelligence', 'Build computers', 'Process data'], correct: 1 },
            { q: 'Machine learning?', options: ['Teaching machines', 'Subset of AI', 'Hardware', 'Software'], correct: 1 },
            { q: 'Neural network?', options: ['Computer network', 'Brain-inspired', 'Internet', 'Database'], correct: 1 },
            { q: 'AI stands for?', options: ['Artificial Intelligence', 'Advanced Integration', 'Automated Input', 'Algorithmic'], correct: 0 },
            { q: 'Deep learning?', options: ['Simple', 'ML with layers', 'Basic math', 'Traditional'], correct: 1 },
            { q: 'TensorFlow?', options: ['Database', 'ML framework', 'Server', 'Language'], correct: 1 },
            { q: 'NLP means?', options: ['New Language', 'Natural Language Processing', 'Network Link', 'Node Logic'], correct: 1 },
            { q: 'PyTorch?', options: ['Database', 'DL framework', 'Web tool', 'Statistics'], correct: 1 },
            { q: 'Computer vision?', options: ['Visual', 'AI for images', 'Graphics', 'Photo editing'], correct: 1 },
            { q: 'Machine learning?', options: ['Hardware', 'Software that learns', 'Storage', 'Network'], correct: 1 },
            { q: 'Algorithm?', options: ['Data', 'Step-by-step', 'Server', 'Database'], correct: 1 },
            { q: 'Training data?', options: ['Test files', 'Data for learning', 'Storage', 'Output'], correct: 1 },
            { q: 'Model in ML?', options: ['Database', 'Trained system', 'Server', 'Hardware'], correct: 1 },
            { q: 'Prediction?', options: ['Looking back', 'Forecasting', 'Storing', 'Processing'], correct: 1 },
            { q: 'Classification?', options: ['Grouping', 'Ranking', 'Sorting', 'Filtering'], correct: 0 }
        ],
        intermediate: [
            { q: 'CNN?', options: ['Computer', 'Convolutional NN', 'Central', 'Cloud'], correct: 1 },
            { q: 'RNN?', options: ['Random', 'Recurrent NN', 'Regional', 'Real'], correct: 1 },
            { q: 'Activation function?', options: ['Activate', 'Introduce non-linearity', 'Speed', 'Reduce memory'], correct: 1 },
            { q: 'Transfer learning?', options: ['Move data', 'Use pre-trained models', 'Send files', 'Quick learning'], correct: 1 },
            { q: 'Dropout purpose?', options: ['Remove data', 'Prevent overfitting', 'Speed training', 'Reduce accuracy'], correct: 1 },
            { q: 'Reinforcement learning?', options: ['By rewards', 'By examples', 'Unsupervised', 'Manual'], correct: 0 },
            { q: 'Object detection?', options: ['Find code', 'Find objects in images', 'Create', 'Delete'], correct: 1 },
            { q: 'Perceptron?', options: ['Robot', 'Single neuron', 'Database', 'Cable'], correct: 1 },
            { q: 'Feature extraction?', options: ['Delete', 'Create', 'Select', 'All'], correct: 3 },
            { q: 'Data augmentation?', options: ['Delete', 'Create more', 'Compress', 'Encrypt'], correct: 1 }
        ],
        advanced: [
            { q: 'Transformer?', options: ['Database', 'Neural architecture', 'Server', 'Hardware'], correct: 1 },
            { q: 'GPT?', options: ['Database', 'Language model', 'Server', 'Framework'], correct: 1 },
            { q: 'BERT?', options: ['Database', 'Language model', 'Server', 'Algorithm'], correct: 1 },
            { q: 'GAN?', options: ['General', 'Generative Adversarial', 'Graphical', 'Global'], correct: 1 },
            { q: 'Autonomous AI?', options: ['Learns', 'Acts independently', 'Stores', 'Processes'], correct: 1 },
            { q: 'AGI?', options: ['Advanced Graphics', 'Artificial General Intelligence', 'Automated Generation', 'Algorithmic Growth'], correct: 1 },
            { q: 'Multimodal?', options: ['Single mode', 'Multiple types', 'One type', 'No mode'], correct: 1 },
            { q: 'Few-shot learning?', options: ['Many examples', 'Few examples', 'No learning', 'Quick'], correct: 1 },
            { q: 'Zero-shot?', options: ['All', 'None', 'Without examples', 'No learning'], correct: 2 },
            { q: 'LLM?', options: ['Large Language Model', 'Long Learning', 'Linear Logic', 'Layer Learning'], correct: 0 }
        ]
    },
    'Mobile Development': {
        beginner: [
            { q: 'Flutter by?', options: ['Facebook', 'Google', 'Microsoft', 'Apple'], correct: 1 },
            { q: 'Flutter uses?', options: ['Swift', 'Kotlin', 'Dart', 'Java'], correct: 2 },
            { q: 'React Native for?', options: ['Web', 'Mobile', 'Desktop', 'Servers'], correct: 1 },
            { q: 'XML means?', options: ['eXtensible Markup Language', 'Extra Metal', 'Extended Meta', 'Express Markup'], correct: 0 },
            { q: 'Android Studio?', options: ['Text editor', 'IDE for Android', 'Database', 'Browser'], correct: 1 },
            { q: 'Widget in Flutter?', options: ['Small app', 'UI component', 'Database', 'Network'], correct: 1 },
            { q: 'API means?', options: ['Application Interface', 'Advanced Program', 'Application Program', 'Active Program'], correct: 0 },
            { q: 'Firebase?', options: ['Database', 'Backend-as-a-Service', 'UI', 'Language'], correct: 1 },
            { q: 'Material Design?', options: ['Design system', 'Database', 'Language', 'Network'], correct: 0 },
            { q: 'APK means?', options: ['Android Package', 'Application', 'Android Program', 'App Program'], correct: 0 },
            { q: 'Swift?', options: ['Database', 'iOS language', 'Web', 'Design'], correct: 1 },
            { q: 'Hot reload?', options: ['Refresh', 'Update without restart', 'Load data', 'Restart'], correct: 1 },
            { q: 'Responsive design?', options: ['Quick', 'Adapts to screen', 'Fast', 'Memory'], correct: 1 },
            { q: 'SQLite?', options: ['Database', 'Language', 'Framework', 'Network'], correct: 0 },
            { q: 'Debug APK?', options: ['Release', 'Testing build', 'Beta', 'Old'], correct: 1 }
        ],
        intermediate: [
            { q: 'State management?', options: ['Save files', 'Manage data', 'Run servers', 'Create DB'], correct: 1 },
            { q: 'Intent in Android?', options: ['Message', 'Database', 'UI', 'Network'], correct: 0 },
            { q: 'Push notification?', options: ['Email', 'Server to device', 'SMS', 'Call'], correct: 1 },
            { q: 'Gradle?', options: ['Language', 'Build tool', 'Database', 'Network'], correct: 1 },
            { q: 'ViewModel?', options: ['Database', 'Architecture', 'UI', 'Network'], correct: 1 },
            { q: 'REST API?', options: ['Database', 'Web service', 'Server', 'Framework'], correct: 1 },
            { q: 'JSON?', options: ['Language', 'Data format', 'Server', 'Database'], correct: 1 },
            { q: 'API integration?', options: ['Delete', 'Connect external', 'Remove', 'Block'], correct: 1 },
            { q: 'Local storage?', options: ['Server', 'Device', 'Cloud', 'Network'], correct: 1 },
            { q: 'Navigation?', options: ['Database', 'Screen flow', 'Server', 'Network'], correct: 1 }
        ],
        advanced: [
            { q: 'Jetpack Compose?', options: ['Database', 'Modern UI', 'Server', 'Network'], correct: 1 },
            { q: 'Kotlin Coroutines?', options: ['Database', 'Async programming', 'Server', 'UI'], correct: 1 },
            { q: 'Clean Architecture?', options: ['Database', 'Code organization', 'Server', 'Network'], correct: 1 },
            { q: 'CI/CD?', options: ['Code Integration', 'Continuous Integration', 'Database', 'Styling'], correct: 1 },
            { q: 'Firebase Firestore?', options: ['Real-time database', 'Auth', 'Storage', 'Hosting'], correct: 0 },
            { q: 'ProGuard?', options: ['Database', 'Code obfuscation', 'Server', 'Build'], correct: 1 },
            { q: 'Koin?', options: ['Database', 'Dependency injection', 'Server', 'Network'], correct: 1 },
            { q: 'Room?', options: ['Network', 'Local database', 'Cloud', 'Remote'], correct: 1 },
            { q: 'Hilt?', options: ['Database', 'Dependency injection', 'Server', 'Network'], correct: 1 },
            { q: 'WorkManager?', options: ['Database', 'Background scheduler', 'Server', 'Network'], correct: 1 }
        ]
    },
    'Cloud Computing': {
        beginner: [
            { q: 'AWS?', options: ['Web Service', 'Amazon Web Services', 'Advanced Web', 'Application'], correct: 1 },
            { q: 'SaaS means?', options: ['Software as Service', 'System as Service', 'Server as Service', 'Storage as Service'], correct: 0 },
            { q: 'Cloud computing?', options: ['Weather', 'Computing via internet', 'Desktop', 'Offline'], correct: 1 },
            { q: 'S3?', options: ['Storage service', 'Compute service', 'Database', 'Network'], correct: 0 },
            { q: 'EC2?', options: ['Elastic Compute Cloud', 'Enhanced', 'Elastic', 'Edge Computing'], correct: 0 },
            { q: 'Docker?', options: ['Container platform', 'Virtual machine', 'Database', 'Language'], correct: 0 },
            { q: 'Kubernetes?', options: ['Container orchestration', 'Database', 'Language', 'Server'], correct: 0 },
            { q: 'Serverless?', options: ['No server', 'Computing without servers', 'Cloud service', 'Offline'], correct: 1 },
            { q: 'PaaS?', options: ['Platform as Service', 'Process as Service', 'Product as Service', 'Programming'], correct: 0 },
            { q: 'IaaS?', options: ['Internet', 'Infrastructure', 'Instance', 'Integration'], correct: 1 }
        ],
        intermediate: [
            { q: 'Auto-scaling?', options: ['Automatic', 'Manual', 'Data', 'Network'], correct: 0 },
            { q: 'VPC?', options: ['Virtual Private Cloud', 'Virtual Public', 'Very Private', 'Virtual Personal'], correct: 0 },
            { q: 'Microservices?', options: ['Small services', 'Architecture', 'Database', 'Network'], correct: 1 },
            { q: 'Docker Compose?', options: ['Docker file', 'Multi-container', 'Database', 'Network'], correct: 1 },
            { q: 'Terraform?', options: ['IaC', 'Language', 'Database', 'Network'], correct: 0 },
            { q: 'CI/CD?', options: ['Continuous', 'Code Integration', 'Central', 'Computer'], correct: 0 },
            { q: 'Load balancer?', options: ['Weighing', 'Distributing traffic', 'Storage', 'Computing'], correct: 1 },
            { q: 'CDN?', options: ['Content Delivery', 'Central', 'Cloud', 'Computer'], correct: 0 },
            { q: 'IAM?', options: ['Internet Access', 'Identity Access', 'Internal App', 'Infrastructure'], correct: 1 },
            { q: 'Security group?', options: ['Firewall rules', 'Database', 'Network', 'User'], correct: 0 }
        ],
        advanced: [
            { q: 'Kubernetes?', options: ['Database', 'Container orchestration', 'Server', 'Programming'], correct: 1 },
            { q: 'Helm?', options: ['Database', 'Package manager', 'Server', 'Network'], correct: 1 },
            { q: 'Istio?', options: ['Database', 'Service mesh', 'Server', 'Network'], correct: 1 },
            { q: 'Prometheus?', options: ['Database', 'Monitoring', 'Server', 'Framework'], correct: 1 },
            { q: 'Grafana?', options: ['Database', 'Visualization', 'Server', 'Network'], correct: 1 },
            { q: 'ELK stack?', options: ['Database', 'Logging stack', 'Server', 'Network'], correct: 1 },
            { q: 'GitOps?', options: ['Git usage', 'Operations via Git', 'Database', 'Network'], correct: 1 },
            { q: 'Multi-cloud?', options: ['Single', 'Multiple', 'No', 'Local'], correct: 1 },
            { q: 'Hybrid cloud?', options: ['Public', 'Private', 'Combined', 'No'], correct: 2 },
            { q: 'Edge computing?', options: ['Central', 'Edge device', 'Database', 'Network'], correct: 1 }
        ]
    },
    'Cybersecurity': {
        beginner: [
            { q: 'Firewall?', options: ['Wall of fire', 'Security system', 'Network', 'Storage'], correct: 1 },
            { q: 'VPN means?', options: ['Virtual Private Network', 'Very Private', 'Virtual Public', 'Visual'], correct: 0 },
            { q: 'Encryption?', options: ['Data conversion', 'Data deletion', 'Data storage', 'Data sharing'], correct: 0 },
            { q: 'Phishing?', options: ['Fishing', 'Social engineering', 'Protocol', 'Security'], correct: 1 },
            { q: 'Malware?', options: ['Bad software', 'Malicious software', 'Good software', 'Hardware'], correct: 1 },
            { q: 'Virus?', options: ['Biological', 'Malicious program', 'Security tool', 'Protocol'], correct: 1 },
            { q: '2FA?', options: ['Login twice', 'Two methods', 'Password only', 'Biometric'], correct: 1 },
            { q: 'Cybersecurity?', options: ['Online safety', 'Protection', 'Internet', 'Computer use'], correct: 1 },
            { q: 'Password?', options: ['Username', 'Secret phrase', 'Email', 'ID'], correct: 1 },
            { q: 'Strong password?', options: ['Short', 'Complex', 'Single letter', 'Number'], correct: 1 }
        ],
        intermediate: [
            { q: 'SQL injection?', options: ['Query', 'Injection attack', 'Network', 'Storage'], correct: 1 },
            { q: 'DDoS?', options: ['Direct', 'Distributed denial', 'Database', 'Design'], correct: 1 },
            { q: 'Penetration testing?', options: ['Hardware', 'Security testing', 'Network', 'Software'], correct: 1 },
            { q: 'Password hash?', options: ['Protection', 'Encrypted', 'Plain', 'Deleted'], correct: 1 },
            { q: 'Honeypot?', options: ['Sweet', 'Decoy', 'Security', 'Password'], correct: 1 },
            { q: 'Social engineering?', options: ['Engineering', 'Psychological', 'Social media', 'Community'], correct: 1 },
            { q: 'Endpoint security?', options: ['End point', 'Mobile device', 'Network', 'Desktop'], correct: 1 },
            { q: 'Zero Trust?', options: ['No trust', 'Always verify', 'One time', 'No verify'], correct: 1 },
            { q: 'Network segmentation?', options: ['Single', 'Divide', 'Merge', 'Remove'], correct: 1 },
            { q: 'SIEM?', options: ['Security tool', 'Detection', 'Database', 'Network'], correct: 1 }
        ],
        advanced: [
            { q: 'Zero-day?', options: ['Day zero', 'Unknown vulnerability', 'Fixed', 'New'], correct: 1 },
            { q: 'APT?', options: ['Advanced Threat', 'Advanced Persistent', 'Alert', 'Attack Prevention'], correct: 1 },
            { q: 'Automation?', options: ['Manual', 'Automated', 'No', 'Basic'], correct: 1 },
            { q: 'Threat intelligence?', options: ['Ignore', 'Understand', 'Delete', 'Create'], correct: 1 },
            { q: 'Forensics?', options: ['Future', 'Crime investigation', 'Audit', 'Analysis'], correct: 1 },
            { q: 'Cryptography?', options: ['Hidden writing', 'Secure communication', 'Database', 'Network'], correct: 1 },
            { q: 'Public key?', options: ['Public', 'Public address', 'Private', 'Secret'], correct: 1 },
            { q: 'Private key?', options: ['Public', 'Secret', 'Access', 'Login'], correct: 1 },
            { q: 'Digital signature?', options: ['Handwritten', 'Electronic', 'Password', 'ID'], correct: 1 },
            { q: 'OAuth?', options: ['Database', 'Auth protocol', 'Server', 'Styling'], correct: 1 }
        ]
    },
    'DevOps': {
        beginner: [
            { q: 'DevOps?', options: ['Developer Operations', 'Development + Operations', 'Device', 'Data'], correct: 1 },
            { q: 'Docker?', options: ['Container platform', 'Virtual', 'Language', 'Database'], correct: 0 },
            { q: 'Git?', options: ['Version control', 'Database', 'Network', 'OS'], correct: 0 },
            { q: 'CI/CD?', options: ['Continuous', 'Code Integration', 'Central', 'Computer'], correct: 0 },
            { q: 'Jenkins?', options: ['Build tool', 'Language', 'Database', 'Server'], correct: 0 },
            { q: 'Ansible?', options: ['Config tool', 'Database', 'Language', 'Network'], correct: 0 },
            { q: 'Repository?', options: ['Data storage', 'Code location', 'Network', 'System'], correct: 1 },
            { q: 'Version control?', options: ['Control versions', 'Version management', 'Both', 'Neither'], correct: 2 },
            { q: 'Automation?', options: ['Manual', 'Automatic', 'Monitoring', 'Testing'], correct: 1 },
            { q: 'Monitoring?', options: ['Watching', 'Testing', 'Building', 'Deploying'], correct: 0 }
        ],
        intermediate: [
            { q: 'Kubernetes?', options: ['Container orchestration', 'Database', 'Language', 'Server'], correct: 0 },
            { q: 'Docker Compose?', options: ['File', 'Multi-container', 'Database', 'Network'], correct: 1 },
            { q: 'Pipeline?', options: ['Water', 'CI/CD process', 'Network', 'Data'], correct: 1 },
            { q: 'Maven?', options: ['Build tool', 'Database', 'Language', 'Network'], correct: 0 },
            { q: 'Gradle?', options: ['Build', 'Database', 'Language', 'Network'], correct: 0 },
            { q: 'Terraform?', options: ['IaC', 'Language', 'Database', 'Network'], correct: 0 },
            { q: 'Config management?', options: ['Delete', 'Manage', 'No', 'Basic'], correct: 1 },
            { q: 'Continuous deployment?', options: ['Manual', 'Automatic', 'No', 'One-time'], correct: 1 },
            { q: 'GitHub?', options: ['Database', 'Code hosting', 'Server', 'Network'], correct: 1 },
            { q: 'GitLab?', options: ['Database', 'DevOps platform', 'Server', 'Network'], correct: 1 }
        ],
        advanced: [
            { q: 'GitOps?', options: ['Git usage', 'Operations via Git', 'Database', 'Network'], correct: 1 },
            { q: 'IaC?', options: ['Physical', 'Manage infra', 'Network', 'Database'], correct: 1 },
            { q: 'Service mesh?', options: ['Database', 'Service network', 'Server', 'Network'], correct: 1 },
            { q: 'Istio?', options: ['Database', 'Service mesh', 'Server', 'Network'], correct: 1 },
            { q: 'Prometheus?', options: ['Database', 'Monitoring', 'Server', 'Framework'], correct: 1 },
            { q: 'Grafana?', options: ['Database', 'Visualization', 'Server', 'Network'], correct: 1 },
            { q: 'ELK?', options: ['Database', 'Logging', 'Server', 'Network'], correct: 1 },
            { q: 'Splunk?', options: ['Monitoring tool', 'Language', 'Database', 'Network'], correct: 0 },
            { q: 'Chaos Engineering?', options: ['Order', 'Deliberate failure', 'Database', 'Network'], correct: 1 },
            { q: 'SRE?', options: ['Simple', 'Site Reliability', 'Server', 'System'], correct: 1 }
        ]
    },
    'Blockchain': {
        beginner: [
            { q: 'Bitcoin?', options: ['Currency', 'Cryptocurrency', 'Bank', 'Coin'], correct: 1 },
            { q: 'Blockchain?', options: ['Chain of blocks', 'Database', 'Network', 'Currency'], correct: 0 },
            { q: 'Decentralization?', options: ['Central control', 'Distributed control', 'No control', 'Single'], correct: 1 },
            { q: 'Smart contract?', options: ['Legal', 'Self-executing', 'Digital', 'Paper'], correct: 1 },
            { q: 'Ethereum?', options: ['Currency', 'Blockchain platform', 'Company', 'Network'], correct: 1 },
            { q: 'Crypto mining?', options: ['Mine coins', 'Validate', 'Create', 'Find'], correct: 1 },
            { q: 'Wallet?', options: ['Physical', 'Software', 'Bank', 'Card'], correct: 1 },
            { q: 'Block?', options: ['Building', 'Data unit', 'Transaction', 'Currency'], correct: 1 },
            { q: 'Hash?', options: ['Encryption', 'One-way function', 'Password', 'Key'], correct: 1 },
            { q: 'Consensus?', options: ['Agreement', 'Disagreement', 'Transaction', 'Block'], correct: 0 }
        ],
        intermediate: [
            { q: 'DeFi?', options: ['Digital', 'Decentralized Finance', 'Direct', 'Data'], correct: 1 },
            { q: 'Gas?', options: ['Fuel', 'Transaction fee', 'Currency', 'Token'], correct: 1 },
            { q: 'Proof of stake?', options: ['Stake proof', 'Consensus', 'Transaction', 'Currency'], correct: 1 },
            { q: 'Proof of work?', options: ['Work proof', 'Consensus', 'Transaction', 'Block'], correct: 1 },
            { q: 'DAO?', options: ['Organization', 'Distributed Org', 'Database', 'Network'], correct: 1 },
            { q: 'Private key?', options: ['Public', 'Secret', 'Access', 'Login'], correct: 1 },
            { q: 'Trading?', options: ['Buy/sell', 'Hold', 'Delete', 'Share'], correct: 0 },
            { q: 'Token?', options: ['Coin', 'Digital asset', 'Item', 'ID'], correct: 1 },
            { q: 'Staking?', options: ['Delete', 'Lock for reward', 'Withdraw', 'Transfer'], correct: 1 },
            { q: 'DEX?', options: ['Database', 'Decentralized Exchange', 'Digital', 'Direct'], correct: 1 }
        ],
        advanced: [
            { q: 'Web3.js?', options: ['Web library', 'Blockchain library', 'Network', 'Database'], correct: 1 },
            { q: 'Solidity?', options: ['Database', 'Smart contract language', 'Server', 'Network'], correct: 1 },
            { q: 'Oracle?', options: ['Database', 'External data', 'Server', 'Network'], correct: 1 },
            { q: 'Layer 2?', options: ['Main chain add-on', 'Database', 'Network', 'Server'], correct: 0 },
            { q: 'Sharding?', options: ['Delete', 'Split data', 'Combine', 'No action'], correct: 1 },
            { q: 'Protocol?', options: ['Rules only', 'Set of rules', 'Database', 'Network'], correct: 1 },
            { q: 'Interop?', options: ['Delete', 'Cross-chain', 'No', 'Single'], correct: 1 },
            { q: 'Multi-sig?', options: ['Single signature', 'Multiple', 'No', 'Basic'], correct: 1 },
            { q: 'Governance?', options: ['No rules', 'Decision making', 'Delete', 'Single'], correct: 1 },
            { q: 'EVM?', options: ['Virtual Machine', 'Ethereum VM', 'External VM', 'Network VM'], correct: 1 }
        ]
    }
};

// Determine difficulty based on year of study
function getUserDifficulty(user) {
    const year = user.yearOfStudy || '';
    if (year.includes('Passed') || year.includes('4th') || year.includes('3rd')) {
        return 'advanced';
    } else if (year.includes('2nd')) {
        return 'intermediate';
    } else {
        return 'beginner';
    }
}

// MAIN AI FUNCTION - Generates exactly 20 questions instantly
function generateInstantQuestions(user) {
    let interest = user.interest || 'Web Development';
    const difficulty = getUserDifficulty(user);
    
    // If interest not in predefined categories, map to closest category
    const interestMap = {
        'App Development': 'Web Development',
        'Machine Learning': 'Data Science',
        'Robotics': 'Artificial Intelligence',
        'Digital Marketing': 'Web Development',
        'Content Writing': 'Web Development',
        'Graphic Design': 'Web Development',
        'Video Editing': 'Web Development',
        'UI/UX Design': 'Web Development',
        'Business Analysis': 'Data Science',
        'Finance & Accounting': 'Data Science',
        'Human Resources': 'Data Science',
        'Sales': 'Data Science',
        'Operations': 'Data Science',
        'Supply Chain': 'Data Science',
        'Teaching': 'Data Science',
        'Healthcare': 'Data Science',
        'Agriculture': 'Data Science',
        'Environmental': 'Data Science'
    };
    
    // Map to valid category
    if (!AI_QUESTIONS[interest]) {
        if (interestMap[interest]) {
            interest = interestMap[interest];
        } else {
            interest = 'Web Development'; // Default fallback
        }
    }
    
    // Get questions for user's interest
    let categoryQuestions = AI_QUESTIONS[interest] || AI_QUESTIONS['Web Development'];
    let questions = categoryQuestions[difficulty] || categoryQuestions['beginner'];
    
    // If not enough, add from other difficulties in same category
    if (questions.length < 20) {
        const diffs = ['beginner', 'intermediate', 'advanced'];
        for (let d of diffs) {
            if (questions.length >= 20) break;
            if (categoryQuestions[d]) {
                questions = [...questions, ...categoryQuestions[d]];
            }
        }
    }
    
    // If still not enough, get from other categories
    if (questions.length < 20) {
        const otherCategories = Object.keys(AI_QUESTIONS).filter(c => c !== interest);
        for (let cat of otherCategories) {
            if (questions.length >= 20) break;
            const catQuestions = AI_QUESTIONS[cat][difficulty] || AI_QUESTIONS[cat]['beginner'];
            if (catQuestions) {
                questions = [...questions, ...catQuestions];
            }
        }
    }
    
    // Shuffle and select exactly 20
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    const selectedQuestions = shuffled.slice(0, 20);
    
    // Add unique IDs
    return selectedQuestions.map((q, index) => ({
        ...q,
        id: index + 1,
        category: interest,
        difficulty: difficulty
    }));
}

// Call this immediately after user registration
function createAIPackForUser(user) {
    const questions = generateInstantQuestions(user);
    const pack = {
        userId: user.email,
        userName: user.fullName,
        interest: user.interest,
        difficulty: getUserDifficulty(user),
        questions: questions,
        createdAt: new Date().toISOString()
    };
    
    // Store the question pack
    const key = 'launchpath_question_packs';
    const packs = JSON.parse(localStorage.getItem(key) || '[]');
    packs.push(pack);
    localStorage.setItem(key, JSON.stringify(packs));
    
    return pack;
}

// Export for use
window.generateInstantQuestions = generateInstantQuestions;
window.createAIPackForUser = createAIPackForUser;
window.AI_QUESTIONS = AI_QUESTIONS;