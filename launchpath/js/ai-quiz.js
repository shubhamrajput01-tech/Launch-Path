// AI Question Generator based on User Details
// Generates exactly 20 personalized questions

const AI_QUESTION_TEMPLATES = {
    'Web Development': {
        beginner: [
            { q: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Language', 'Home Tool Markup Language'], correct: 0 },
            { q: 'Which CSS property is used to change text color?', options: ['text-color', 'font-color', 'color', 'text-style'], correct: 2 },
            { q: 'What is the correct way to declare a JavaScript variable?', options: ['var x = 5', 'variable x = 5', 'v x = 5', 'let: x = 5'], correct: 0 },
            { q: 'Which HTML tag is used for the largest heading?', options: ['<heading>', '<h6>', '<h1>', '<head>'], correct: 2 },
            { q: 'What does CSS stand for?', options: ['Creative Style Sheets', 'Cascading Style Sheets', 'Computer Style Sheets', 'Colorful Style Sheets'], correct: 1 },
            { q: 'Which JavaScript method selects an element by ID?', options: ['document.getElement()', 'document.querySelector()', 'document.getElementById()', 'document.select()'], correct: 2 },
            { q: 'What is the default display property of a <div>?', options: ['inline', 'block', 'inline-block', 'flex'], correct: 1 },
            { q: 'Which CSS property creates space between elements?', options: ['spacing', 'margin', 'padding', 'gap'], correct: 1 },
            { q: 'What is the purpose of the viewport meta tag?', options: ['Set page title', 'Enable responsive design', 'Create animations', 'Manage cookies'], correct: 1 },
            { q: 'Which JavaScript keyword declares a constant?', options: ['var', 'let', 'const', 'static'], correct: 2 },
            { q: 'What does JSON stand for?', options: ['JavaScript Object Notation', 'Java Standard Object', 'Joint System Object', 'Java Online Network'], correct: 0 },
            { q: 'Which tag defines a hyperlink?', options: ['<link>', '<a>', '<href>', '<url>'], correct: 1 },
            { q: 'What is Bootstrap?', options: ['Programming language', 'CSS framework', 'Database', 'Server'], correct: 1 },
            { q: 'Which is a valid JavaScript comment?', options: ['<!-- comment -->', '// comment', '/* comment */', '# comment'], correct: 1 },
            { q: 'What does API stand for?', options: ['Application Programming Interface', 'Advanced Program Integration', 'Application Program Interface', 'Active Programming Interface'], correct: 0 }
        ],
        intermediate: [
            { q: 'What is the correct syntax for a JavaScript arrow function?', options: ['function => ()', '() => {}', '->function()', '=> function()'], correct: 1 },
            { q: 'Which HTTP status code indicates "Not Found"?', options: ['200', '301', '404', '500'], correct: 2 },
            { q: 'What is Flexbox used for?', options: ['Database connections', 'Layout design', 'Server configuration', 'Image editing'], correct: 1 },
            { q: 'What is REST?', options: ['REpresentational State Transfer', 'Remote Execution Standard', 'Resource State Transfer', 'Response State Transfer'], correct: 0 },
            { q: 'Which CSS property animates elements?', options: ['animation', 'transition', 'transform', 'All of above'], correct: 3 },
            { q: 'What is the purpose of localStorage?', options: ['Server storage', 'Browser storage', 'Database', 'Cache'], correct: 1 },
            { q: 'Which is a JavaScript framework?', options: ['Laravel', 'React', 'Django', 'Flask'], correct: 1 },
            { q: 'What is CORS?', options: ['Cross-Origin Resource Sharing', 'Computer Operating System', 'Centralized Online Registry', 'Common Object Request'], correct: 0 },
            { q: 'What is the purpose of async/await?', options: ['Styling', 'Asynchronous programming', 'Database queries', 'Server calls'], correct: 1 },
            { q: 'Which CSS selector has highest specificity?', options: ['ID', 'Class', 'Element', 'Universal'], correct: 0 },
            { q: 'What is the purpose of CSS Grid?', options: ['Animations', 'Two-dimensional layout', 'Database', 'API'], correct: 1 },
            { q: 'What is Webpack?', options: ['Server', 'Task runner', 'Bundle tool', 'Database'], correct: 2 },
            { q: 'What does JWT stand for?', options: ['Java Web Token', 'JSON Web Token', 'JavaScript Web Tool', 'Java Write Transfer'], correct: 1 },
            { q: 'What is the purpose of Promise.all?', options: ['Sequential execution', 'Parallel execution', 'Error handling', 'Logging'], correct: 1 },
            { q: 'Which hook manages state in React?', options: ['useEffect', 'useState', 'useContext', 'useReducer'], correct: 1 }
        ],
        advanced: [
            { q: 'What is Next.js?', options: ['Database', 'React framework', 'CSS library', 'Server'], correct: 1 },
            { q: 'What is GraphQL?', options: ['Database', 'Query language', 'Server', 'Styling'], correct: 1 },
            { q: 'What is TypeScript?', options: ['Database', 'Programming language', 'Server', 'Framework'], correct: 1 },
            { q: 'What is SSR?', options: ['Server Side Rendering', 'Secure Socket Request', 'System Service Request', 'Simple Server Response'], correct: 0 },
            { q: 'What is WebSocket used for?', options: ['One-way communication', 'Bidirectional communication', 'Database', 'Styling'], correct: 1 },
            { q: 'What is Redis?', options: ['Database', 'Cache', 'Server', 'Framework'], correct: 1 },
            { q: 'What is Docker?', options: ['Programming language', 'Container platform', 'Database', 'Server OS'], correct: 1 },
            { q: 'What is Microservices?', options: ['Single code', 'Architecture approach', 'Database', 'Server'], correct: 1 },
            { q: 'What is the purpose of useEffect?', options: ['State management', 'Side effects', 'Routing', 'Styling'], correct: 1 },
            { q: 'What is MongoDB?', options: ['Relational database', 'NoSQL database', 'Server', 'Framework'], correct: 1 },
            { q: 'What is GraphQL used for?', options: ['Styling', 'API queries', 'Database', 'Testing'], correct: 1 },
            { q: 'What is CI/CD?', options: ['Code Integration', 'Continuous Integration/Deployment', 'Database', 'Styling'], correct: 1 },
            { q: 'What is Kubernetes?', options: ['Database', 'Container orchestration', 'Server', 'Framework'], correct: 1 },
            { q: 'What is Redux?', options: ['Database', 'Server', 'State management', 'Styling'], correct: 2 },
            { q: 'What is OAuth?', options: ['Database', 'Authentication protocol', 'Server', 'Styling'], correct: 1 }
        ]
    },
    'Data Science': {
        beginner: [
            { q: 'What does Python provide for data analysis?', options: ['Game development', 'Database management', 'Pandas library', 'Web servers'], correct: 2 },
            { q: 'What is NumPy used for?', options: ['Web development', 'Numerical computing', 'Image processing', 'Network programming'], correct: 1 },
            { q: 'Which library is used for machine learning?', options: ['Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'], correct: 2 },
            { q: 'What is a DataFrame?', options: ['3D visualization', '2D data structure', 'Database', 'Server'], correct: 1 },
            { q: 'Which chart shows distributions?', options: ['Line chart', 'Pie chart', 'Histogram', 'Bar chart'], correct: 2 },
            { q: 'What is supervised learning?', options: ['Learning without labels', 'Learning with labeled data', 'Unsupervised training', 'Manual learning'], correct: 1 },
            { q: 'What does CSV stand for?', options: ['Computer Style Value', 'Comma Separated Values', 'Centralized Storage', 'Code Structured'], correct: 1 },
            { q: 'Which Python library is for visualization?', options: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'], correct: 2 },
            { q: 'What does ML stand for?', options: ['Machine Learning', 'Main Language', 'Multiple Learning', 'Module Library'], correct: 0 },
            { q: 'What is the purpose of train-test split?', options: ['Save memory', 'Evaluate model', 'Compress data', 'Speed up'], correct: 1 },
            { q: 'What is pandas used for?', options: ['Time series', 'Data manipulation', 'Web scraping', 'GUI development'], correct: 1 },
            { q: 'What is the range of probability?', options: ['0 to 1', '0 to 100', '-1 to 1', 'Any number'], correct: 0 },
            { q: 'What is a bar chart?', options: ['Trend display', 'Comparison display', 'Distribution', 'Relationship'], correct: 1 },
            { q: 'What is data cleaning?', options: ['Deleting files', 'Removing errors', 'Compressing', 'Encrypting'], correct: 1 },
            { q: 'What is a variable?', options: ['Fixed value', 'Storage container', 'Function', 'Loop'], correct: 1 }
        ],
        intermediate: [
            { q: 'What is RMSE?', options: ['Root Mean Square Error', 'Relative Mean Error', 'Random Mean Square', 'Right Mean Standard Error'], correct: 0 },
            { q: 'Which algorithm is for classification?', options: ['Linear Regression', 'Logistic Regression', 'K-Means', 'PCA'], correct: 1 },
            { q: 'What is overfitting?', options: ['Model too simple', 'Model fits too well', 'Model too complex', 'Model fails'], correct: 2 },
            { q: 'What is feature scaling?', options: ['Make features look good', 'Normalize values', 'Reduce size', 'Compress data'], correct: 1 },
            { q: 'What is a confusion matrix?', options: ['Matrix of confusion', 'Prediction results', 'Database matrix', 'Error matrix'], correct: 1 },
            { q: 'Which is a clustering algorithm?', options: ['Linear Regression', 'Logistic Regression', 'K-Means', 'Decision Tree'], correct: 2 },
            { q: 'What is cross-validation?', options: ['Test data only', 'Train data only', 'Validate model', 'Clean data'], correct: 2 },
            { q: 'What is the purpose of correlation?', options: ['Prediction', 'Relationship measure', 'Classification', 'Clustering'], correct: 1 },
            { q: 'What is a scatter plot?', options: ['Trend display', 'Relationship display', 'Distribution', 'Comparison'], correct: 1 },
            { q: 'What is regularization?', options: ['Add features', 'Prevent overfitting', 'Reduce data', 'Increase complexity'], correct: 1 },
            { q: 'What is a pie chart?', options: ['Trend', 'Part-to-whole', 'Distribution', 'Comparison'], correct: 1 },
            { q: 'What is feature engineering?', options: ['Delete features', 'Create features', 'Select features', 'All of above'], correct: 3 },
            { q: 'What is random forest?', options: ['Single tree', 'Ensemble method', 'Linear model', 'Clustering'], correct: 1 },
            { q: 'What is gradient descent?', options: ['Feature scaling', 'Optimization', 'Classification', 'Clustering'], correct: 1 },
            { q: 'What is a line chart?', options: ['Comparison', 'Trend over time', 'Distribution', 'Part-to-whole'], correct: 1 }
        ],
        advanced: [
            { q: 'What is deep learning?', options: ['Simple ML', 'ML with neural networks', 'Basic statistics', 'Traditional programming'], correct: 1 },
            { q: 'What is a neural network?', options: ['Computer network', 'Brain-inspired model', 'Internet connection', 'Database'], correct: 1 },
            { q: 'What does CNN stand for?', options: ['Computer Network', 'Convolutional Neural Network', 'Central Network', 'Cloud Network'], correct: 1 },
            { q: 'What is TensorFlow?', options: ['Database', 'ML framework', 'Web server', 'Programming language'], correct: 1 },
            { q: 'What is backpropagation?', options: ['Forward pass', 'Weight update method', 'Activation function', 'Loss function'], correct: 1 },
            { q: 'What is PyTorch?', options: ['Database', 'Deep learning framework', 'Web framework', 'Statistics'], correct: 1 },
            { q: 'What is LSTM?', options: ['Linear model', 'Long Short-Term Memory', 'Loss function', 'Learning rate'], correct: 1 },
            { q: 'What is a transformer?', options: ['Database', 'Neural architecture', 'Server', 'Hardware'], correct: 1 },
            { q: 'What is GPT?', options: ['Database', 'Language model', 'Server', 'Framework'], correct: 1 },
            { q: 'What is computer vision?', options: ['Visual effects', 'AI for images', 'Graphics design', 'Photo editing'], correct: 1 },
            { q: 'What is NLP?', options: ['Network Language', 'Natural Language Processing', 'New Learning Protocol', 'Numerical Logic'], correct: 1 },
            { q: 'What is reinforcement learning?', options: ['Supervised learning', 'Learning by rewards', 'Unsupervised learning', 'Transfer learning'], correct: 1 },
            { q: 'What is GAN?', options: ['General Algorithm', 'Generative Adversarial Network', 'Graphical Analysis', 'Global Activation'], correct: 1 },
            { q: 'What is transfer learning?', options: ['Moving data', 'Using pre-trained models', 'Sending files', 'Quick learning'], correct: 1 },
            { q: 'What is object detection?', options: ['Finding code', 'Identifying objects in images', 'Creating objects', 'Deleting objects'], correct: 1 }
        ]
    },
    'Artificial Intelligence': {
        beginner: [
            { q: 'What is the main goal of AI?', options: ['Create robots', 'Mimic human intelligence', 'Build computers', 'Process data'], correct: 1 },
            { q: 'What is machine learning?', options: ['Teaching machines', 'Subset of AI', 'Building hardware', 'Creating software'], correct: 1 },
            { q: 'What is a neural network?', options: ['Computer network', 'Brain-inspired algorithm', 'Internet', 'Database'], correct: 1 },
            { q: 'What does AI stand for?', options: ['Artificial Intelligence', 'Advanced Integration', 'Automated Input', 'Algorithmic Intelligence'], correct: 0 },
            { q: 'What is deep learning?', options: ['Simple learning', 'ML with layers', 'Basic math', 'Traditional code'], correct: 1 },
            { q: 'What is TensorFlow?', options: ['Database', 'ML framework', 'Web server', 'Language'], correct: 1 },
            { q: 'What does NLP stand for?', options: ['New Language', 'Natural Language Processing', 'Network Link', 'Node Logic'], correct: 1 },
            { q: 'What is PyTorch?', options: ['Database', 'Deep learning framework', 'Web tool', 'Statistics'], correct: 1 },
            { q: 'What is computer vision?', options: ['Visual effects', 'AI for images', 'Graphics', 'Photo editing'], correct: 1 },
            { q: 'What is machine learning?', options: ['Hardware', 'Software that learns', 'Data storage', 'Network'], correct: 1 },
            { q: 'What is an algorithm?', options: ['Data', 'Step-by-step procedure', 'Server', 'Database'], correct: 1 },
            { q: 'What is training data?', options: ['Test files', 'Data for learning', 'Storage', 'Output'], correct: 1 },
            { q: 'What is a model in ML?', options: ['Database', 'Trained system', 'Server', 'Hardware'], correct: 1 },
            { q: 'What is prediction?', options: ['Looking back', 'Forecasting future', 'Storing data', 'Processing'], correct: 1 },
            { q: 'What is classification?', options: ['Grouping data', 'Ranking', 'Sorting', 'Filtering'], correct: 0 }
        ],
        intermediate: [
            { q: 'What is CNN?', options: ['Computer Network', 'Convolutional Neural Network', 'Central Network', 'Cloud Network'], correct: 1 },
            { q: 'What is RNN?', options: ['Random Network', 'Recurrent Neural Network', 'Regional Network', 'Real Network'], correct: 1 },
            { q: 'What is the activation function?', options: ['Activate computers', 'Introduce non-linearity', 'Speed processing', 'Reduce memory'], correct: 1 },
            { q: 'What is transfer learning?', options: ['Moving data', 'Using pre-trained models', 'Sending files', 'Quick learning'], correct: 1 },
            { q: 'What is the purpose of dropout?', options: ['Remove data', 'Prevent overfitting', 'Speed training', 'Reduce accuracy'], correct: 1 },
            { q: 'What is computer vision?', options: ['Visual effects', 'AI for understanding images', 'Graphics design', 'Photo editing'], correct: 1 },
            { q: 'What is NLP?', options: ['New Language Processing', 'Natural Language Processing', 'Network Language', 'Node Language'], correct: 1 },
            { q: 'What is reinforcement learning?', options: ['Learning by rewards', 'Learning by examples', 'Unsupervised', 'Manual'], correct: 0 },
            { q: 'What is object detection?', options: ['Finding code', 'Finding objects in images', 'Creating objects', 'Deleting objects'], correct: 1 },
            { q: 'What is a perceptron?', options: ['Robot component', 'Single neuron', 'Database', 'Cable'], correct: 1 },
            { q: 'What is feature extraction?', options: ['Delete features', 'Create features', 'Select features', 'All of above'], correct: 3 },
            { q: 'What is data augmentation?', options: ['Delete data', 'Create more data', 'Compress data', 'Encrypt data'], correct: 1 },
            { q: 'What is batch normalization?', options: ['Batch processing', 'Normalize inputs', 'Delete batch', 'Create batch'], correct: 1 },
            { q: 'What is attention mechanism?', options: ['Focus area', 'Memory allocation', 'Processing unit', 'Storage'], correct: 0 },
            { q: 'What is tokenization?', options: ['Combine words', 'Split text into words', 'Delete words', 'Translate words'], correct: 1 }
        ],
        advanced: [
            { q: 'What is transformer architecture?', options: ['Database', 'Neural architecture', 'Server', 'Hardware'], correct: 1 },
            { q: 'What is GPT?', options: ['Database', 'Language generation model', 'Server', 'Framework'], correct: 1 },
            { q: 'What is BERT?', options: ['Database', 'Language model', 'Server', 'Algorithm'], correct: 1 },
            { q: 'What is GAN?', options: ['General Network', 'Generative Adversarial Network', 'Graphical Network', 'Global Network'], correct: 1 },
            { q: 'What is autonomous AI?', options: ['AI that learns', 'AI that acts independently', 'AI that stores', 'AI that processes'], correct: 1 },
            { q: 'What is AGI?', options: ['Advanced Graphics', 'Artificial General Intelligence', 'Automated Generation', 'Algorithmic Growth'], correct: 1 },
            { q: 'What is multimodal learning?', options: ['Single mode', 'Learning from multiple types', 'One type', 'No mode'], correct: 1 },
            { q: 'What is few-shot learning?', options: ['Learning with many examples', 'Learning with few examples', 'No learning', 'Quick learning'], correct: 1 },
            { q: 'What is zero-shot learning?', options: ['Learning with all', 'Learning with none', 'Learning without examples', 'No learning'], correct: 2 },
            { q: 'What is prompt engineering?', options: ['Coding prompts', 'Creating inputs for AI', 'Debugging', 'Testing'], correct: 1 },
            { q: 'What is LLM?', options: ['Large Language Model', 'Long Learning Method', 'Linear Logic Model', 'Layer Learning Model'], correct: 0 },
            { q: 'What is quantization?', options: ['Add quality', 'Reduce precision', 'Increase size', 'Delete data'], correct: 1 },
            { q: 'What is fine-tuning?', options: ['Delete tuning', 'Adjust for specific task', 'Remove features', 'Add noise'], correct: 1 },
            { q: 'What is hallucination in AI?', options: ['Good output', 'Incorrect output', 'No output', 'Perfect output'], correct: 1 },
            { q: 'What is retrieval-augmented generation?', options: ['Delete data', 'Add external knowledge', 'Remove context', 'Reduce size'], correct: 1 }
        ]
    },
    'Mobile Development': {
        beginner: [
            { q: 'What is Flutter developed by?', options: ['Facebook', 'Google', 'Microsoft', 'Apple'], correct: 1 },
            { q: 'What language does Flutter use?', options: ['Swift', 'Kotlin', 'Dart', 'Java'], correct: 2 },
            { q: 'What is React Native for?', options: ['Web apps', 'Mobile apps', 'Desktop apps', 'Servers'], correct: 1 },
            { q: 'What does XML stand for?', options: ['eXtensible Markup Language', 'Extra Metal', 'Extended Meta', 'Express Markup'], correct: 0 },
            { q: 'What is Android Studio?', options: ['Text editor', 'IDE for Android', 'Database', 'Browser'], correct: 1 },
            { q: 'What is a widget in Flutter?', options: ['Small app', 'UI component', 'Database tool', 'Network tool'], correct: 1 },
            { q: 'What does API stand for?', options: ['Application Programming Interface', 'Advanced Program', 'Application Program', 'Active Program'], correct: 0 },
            { q: 'What is Firebase?', options: ['Database', 'Backend-as-a-Service', 'UI Framework', 'Language'], correct: 1 },
            { q: 'What is Material Design?', options: ['Design system', 'Database', 'Language', 'Network'], correct: 0 },
            { q: 'What does APK stand for?', options: ['Android Package', 'Application Package', 'Android Program', 'App Program'], correct: 0 },
            { q: 'What is Swift?', options: ['Database', 'iOS language', 'Web framework', 'Design tool'], correct: 1 },
            { q: 'What is hot reload?', options: ['Refresh page', 'Update without restart', 'Load data', 'Restart app'], correct: 1 },
            { q: 'What is responsive design?', options: ['Quick loading', 'Adapting to screen', 'Fast processing', 'Memory management'], correct: 1 },
            { q: 'What is SQLite?', options: ['Database', 'Language', 'Framework', 'Network'], correct: 0 },
            { q: 'What is a debug APK?', options: ['Final release', 'Testing build', 'Beta version', 'Old version'], correct: 1 }
        ],
        intermediate: [
            { q: 'What is state management?', options: ['Saving files', 'Managing app data', 'Running servers', 'Creating databases'], correct: 1 },
            { q: 'What is an Intent in Android?', options: ['Message between components', 'Database', 'UI element', 'Network request'], correct: 0 },
            { q: 'What is push notification?', options: ['Email', 'Server message to device', 'SMS', 'Call'], correct: 1 },
            { q: 'What is Gradle?', options: ['Language', 'Build tool', 'Database', 'Network'], correct: 1 },
            { q: 'What is ViewModel?', options: ['Database view', 'Architecture component', 'UI element', 'Network view'], correct: 1 },
            { q: 'What is REST API?', options: ['Database', 'Web service', 'Server', 'Framework'], correct: 1 },
            { q: 'What is JSON?', options: ['Programming language', 'Data format', 'Server', 'Database'], correct: 1 },
            { q: 'What is API integration?', options: ['Delete API', 'Connect to external service', 'Remove service', 'Block connection'], correct: 1 },
            { q: 'What is local storage?', options: ['Server storage', 'Device storage', 'Cloud storage', 'Network storage'], correct: 1 },
            { q: 'What is navigation component?', options: ['Database', 'Screen flow', 'Network', 'Server'], correct: 1 },
            { q: 'What is MVVM?', options: ['Database', 'Architecture pattern', 'Server', 'Network'], correct: 1 },
            { q: 'What is testing APK?', options: ['Release build', 'Debug build', 'Beta build', 'All builds'], correct: 1 },
            { q: 'What is background service?', options: ['Foreground task', 'Background task', 'Stopped task', 'No task'], correct: 1 },
            { q: 'What is Firebase Auth?', options: ['Database', 'Authentication', 'Storage', 'Hosting'], correct: 1 },
            { q: 'What is dependency injection?', options: ['Delete dependency', 'Add dependencies', 'Manage dependencies', 'Remove dependencies'], correct: 2 }
        ],
        advanced: [
            { q: 'What is Jetpack Compose?', options: ['Database', 'Modern UI toolkit', 'Server', 'Network'], correct: 1 },
            { q: 'What is Kotlin Coroutines?', options: ['Database', 'Async programming', 'Server', 'UI'], correct: 1 },
            { q: 'What is Clean Architecture?', options: ['Database', 'Code organization', 'Server', 'Network'], correct: 1 },
            { q: 'What is CI/CD?', options: ['Code Integration', 'Continuous Integration/Deployment', 'Database', 'Styling'], correct: 1 },
            { q: 'What is Firebase Firestore?', options: ['Real-time database', 'Authentication', 'Storage', 'Hosting'], correct: 0 },
            { q: 'What is ProGuard?', options: ['Database', 'Code obfuscation', 'Server', 'Build tool'], correct: 1 },
            { q: 'What is Koin?', options: ['Database', 'Dependency injection', 'Server', 'Network'], correct: 1 },
            { q: 'What is Room database?', options: ['Network', 'Local database', 'Cloud database', 'Remote database'], correct: 1 },
            { q: 'What is Hilt?', options: ['Database', 'Dependency injection', 'Server', 'Network'], correct: 1 },
            { q: 'What is WorkManager?', options: ['Database', 'Background task scheduler', 'Server', 'Network'], correct: 1 },
            { q: 'What is DataStore?', options: ['Server storage', 'Preferences storage', 'Network storage', 'Cache storage'], correct: 1 },
            { q: 'What is Navigation Compose?', options: ['Database', 'In-app navigation', 'Web navigation', 'Network'], correct: 1 },
            { q: 'What is Compose Material 3?', options: ['Database', 'UI design system', 'Server', 'Network'], correct: 1 },
            { q: 'What is memory leak?', options: ['Fast memory', 'Unreleased memory', 'Small memory', 'No memory'], correct: 1 },
            { q: 'What is Profiler?', options: ['Database', 'Performance tool', 'Server', 'Network'], correct: 1 }
        ]
    },
    'Cloud Computing': {
        beginner: [
            { q: 'What is AWS?', options: ['Web Service', 'Amazon Web Services', 'Advanced Web', 'Application Service'], correct: 1 },
            { q: 'What does SaaS stand for?', options: ['Software as a Service', 'System as a Service', 'Server as a Service', 'Storage as a Service'], correct: 0 },
            { q: 'What is cloud computing?', options: ['Weather computing', 'Computing via internet', 'Desktop computing', 'Offline computing'], correct: 1 },
            { q: 'What is Amazon S3?', options: ['Storage service', 'Compute service', 'Database service', 'Network service'], correct: 0 },
            { q: 'What is EC2?', options: ['Elastic Compute Cloud', 'Enhanced Computing', 'Elastic Cloud', 'Edge Computing'], correct: 0 },
            { q: 'What is Docker?', options: ['Container platform', 'Virtual machine', 'Database', 'Programming language'], correct: 0 },
            { q: 'What is Kubernetes?', options: ['Container orchestration', 'Database', 'Language', 'Server'], correct: 0 },
            { q: 'What is serverless?', options: ['No server', 'Computing without servers', 'Cloud service', 'Offline mode'], correct: 1 },
            { q: 'What is PaaS?', options: ['Platform as a Service', 'Process as a Service', 'Product as a Service', 'Programming as Service'], correct: 0 },
            { q: 'What is IaaS?', options: ['Internet as Service', 'Infrastructure as Service', 'Instance as Service', 'Integration as Service'], correct: 1 },
            { q: 'What is Azure?', options: ['Cloud platform', 'Database', 'Language', 'Server'], correct: 0 },
            { q: 'What is load balancing?', options: ['Weighing data', 'Distributing traffic', 'Storage management', 'Computing'], correct: 1 },
            { q: 'What is DevOps?', options: ['Development Operations', 'Development + Operations', 'Device Operations', 'Data Operations'], correct: 1 },
            { q: 'What is CDN?', options: ['Content Delivery Network', 'Central Delivery', 'Cloud Delivery', 'Computer Delivery'], correct: 0 },
            { q: 'What is GCP?', options: ['General Cloud Platform', 'Google Cloud Platform', 'Global Cloud Provider', 'General Compute Platform'], correct: 1 }
        ],
        intermediate: [
            { q: 'What is auto-scaling?', options: ['Automatic resizing', 'Manual scaling', 'Data scaling', 'Network scaling'], correct: 0 },
            { q: 'What is a VPC?', options: ['Virtual Private Cloud', 'Virtual Public Cloud', 'Very Private Cloud', 'Virtual Personal Cloud'], correct: 0 },
            { q: 'What is microservices?', options: ['Small services', 'Architecture approach', 'Database service', 'Network service'], correct: 1 },
            { q: 'What is Docker Compose?', options: ['Docker file', 'Multi-container tool', 'Database', 'Network'], correct: 1 },
            { q: 'What is Terraform?', options: ['Infrastructure as Code', 'Programming language', 'Database tool', 'Network tool'], correct: 0 },
            { q: 'What is CI/CD?', options: ['Continuous Integration/Continuous Deployment', 'Code Integration/Code Delivery', 'Central Integration', 'Computer Integration'], correct: 0 },
            { q: 'What is a virtual machine?', options: ['Physical computer', 'Software computer', 'Network', 'Database'], correct: 1 },
            { q: 'What is container registry?', options: ['Docker Hub', 'Image storage', 'Server', 'Database'], correct: 1 },
            { q: 'What is a load balancer?', options: ['Data balancer', 'Traffic distributor', 'Storage device', 'Computing device'], correct: 1 },
            { q: 'What is cloud storage?', options: ['Local storage', 'Online storage', 'Network storage', 'All of above'], correct: 3 },
            { q: 'What is IAM?', options: ['Internet Access Management', 'Identity and Access Management', 'Internal Application', 'Infrastructure Access'], correct: 1 },
            { q: 'What is a security group?', options: ['Firewall rules', 'Database group', 'Network group', 'User group'], correct: 0 },
            { q: 'What is backup?', options: ['Delete data', 'Copy data', 'Move data', 'Hide data'], correct: 1 },
            { q: 'What is disaster recovery?', options: ['Cause disaster', 'Recover from disaster', 'Create disaster', 'Prevent disaster'], correct: 1 },
            { q: 'What is high availability?', options: ['Low uptime', 'Maximum uptime', 'No uptime', 'Scheduled downtime'], correct: 1 }
        ],
        advanced: [
            { q: 'What is Kubernetes K8s?', options: ['Database', 'Container orchestration', 'Server', 'Programming'], correct: 1 },
            { q: 'What is Helm?', options: ['Database', 'Package manager', 'Server', 'Network'], correct: 1 },
            { q: 'What is Istio?', options: ['Database', 'Service mesh', 'Server', 'Network'], correct: 1 },
            { q: 'What is Prometheus?', options: ['Database', 'Monitoring tool', 'Server', 'Framework'], correct: 1 },
            { q: 'What is Grafana?', options: ['Database', 'Visualization', 'Server', 'Network'], correct: 1 },
            { q: 'What is ELK stack?', options: ['Database', 'Logging stack', 'Server', 'Network'], correct: 1 },
            { q: 'What is container security?', options: ['Delete container', 'Protect containers', 'Compress container', 'Share container'], correct: 1 },
            { q: 'What is GitOps?', options: ['Git usage', 'Operations via Git', 'Database', 'Network'], correct: 1 },
            { q: 'What is infrastructure automation?', options: ['Manual infrastructure', 'Automated infrastructure', 'No infrastructure', 'Basic infrastructure'], correct: 1 },
            { q: 'What is multi-cloud?', options: ['Single cloud', 'Multiple clouds', 'No cloud', 'Local cloud'], correct: 1 },
            { q: 'What is hybrid cloud?', options: ['Public cloud', 'Private cloud', 'Combined clouds', 'No cloud'], correct: 2 },
            { q: 'What is edge computing?', options: ['Central computing', 'Edge device computing', 'Database', 'Network'], correct: 1 },
            { q: 'What is serverless functions?', options: ['Physical functions', 'Stateless functions', 'Database', 'Network'], correct: 1 },
            { q: 'What is container orchestration?', options: ['Delete containers', 'Manage containers', 'Compress containers', 'Share containers'], correct: 1 },
            { q: 'What is cloud migration?', options: ['Delete cloud', 'Move to cloud', 'Keep locally', 'Ignore cloud'], correct: 1 }
        ]
    },
    'Cybersecurity': {
        beginner: [
            { q: 'What is a firewall?', options: ['Wall of fire', 'Security system', 'Network tool', 'Data storage'], correct: 1 },
            { q: 'What does VPN stand for?', options: ['Virtual Private Network', 'Very Private', 'Virtual Public', 'Visual Private'], correct: 0 },
            { q: 'What is encryption?', options: ['Data conversion for security', 'Data deletion', 'Data storage', 'Data sharing'], correct: 0 },
            { q: 'What is phishing?', options: ['Fishing activity', 'Social engineering attack', 'Network protocol', 'Security tool'], correct: 1 },
            { q: 'What is malware?', options: ['Bad software', 'Malicious software', 'Good software', 'Hardware'], correct: 1 },
            { q: 'What is a virus?', options: ['Biological virus', 'Malicious program', 'Security tool', 'Protocol'], correct: 1 },
            { q: 'What is two-factor authentication?', options: ['Login twice', 'Two verification methods', 'Password only', 'Biometric only'], correct: 1 },
            { q: 'What is cybersecurity?', options: ['Online safety', 'Protection from threats', 'Internet usage', 'Computer use'], correct: 1 },
            { q: 'What is a password?', options: ['Username', 'Secret phrase', 'Email', 'ID'], correct: 1 },
            { q: 'What is a strong password?', options: ['Short word', 'Complex word', 'Single letter', 'Number only'], correct: 1 },
            { q: 'What is SSL/TLS?', options: ['Security protocol', 'Programming language', 'Database', 'Network'], correct: 0 },
            { q: 'What is a security audit?', options: ['Financial audit', 'Security assessment', 'Performance review', 'Code review'], correct: 1 },
            { q: 'What is vulnerability?', options: ['Strength', 'Weakness in security', 'Network issue', 'Software bug'], correct: 1 },
            { q: 'What is ransomware?', options: ['Random software', 'Data encryption attack', 'Download tool', 'Network tool'], correct: 1 },
            { q: 'What is a breach?', options: ['Build', 'Security incident', 'Network issue', 'Software update'], correct: 1 }
        ],
        intermediate: [
            { q: 'What is SQL injection?', options: ['Database query', 'Code injection attack', 'Network attack', 'Storage method'], correct: 1 },
            { q: 'What is a DDoS attack?', options: ['Direct attack', 'Distributed denial of service', 'Database attack', 'Design attack'], correct: 1 },
            { q: 'What is penetration testing?', options: ['Testing hardware', 'Security testing', 'Network testing', 'Software testing'], correct: 1 },
            { q: 'What is a password hash?', options: ['Password protection', 'Encrypted password', 'Plain password', 'Deleted password'], correct: 1 },
            { q: 'What is honeypot?', options: ['Sweet trap', 'Decoy system', 'Security tool', 'Password method'], correct: 1 },
            { q: 'What is social engineering?', options: ['Engineering skills', 'Psychological manipulation', 'Social media', 'Community building'], correct: 1 },
            { q: 'What is endpoint security?', options: ['End point', 'Mobile device security', 'Network endpoint', 'Desktop security'], correct: 1 },
            { q: 'What is Zero Trust?', options: ['No trust', 'Always verify', 'One time verify', 'No verify'], correct: 1 },
            { q: 'What is network segmentation?', options: ['Single network', 'Divide network', 'Merge network', 'Remove network'], correct: 1 },
            { q: 'What is SIEM?', options: ['Security tool', 'Threat detection', 'Database', 'Network'], correct: 1 },
            { q: 'What is threat hunting?', options: ['Wait for threats', 'Proactively find threats', 'Delete threats', 'Ignore threats'], correct: 1 },
            { q: 'What is incident response?', options: ['Cause incident', 'Handle security event', 'Create incident', 'No response'], correct: 1 },
            { q: 'What is a security policy?', options: ['Random rules', 'Security guidelines', 'Database', 'Network rules'], correct: 1 },
            { q: 'What is access control?', options: ['Delete access', 'Manage access', 'Block all', 'Allow all'], correct: 1 },
            { q: 'What is malware detection?', options: ['Create malware', 'Find malware', 'Delete malware', 'Share malware'], correct: 1 }
        ],
        advanced: [
            { q: 'What is zero-day exploit?', options: ['Day zero', 'Unknown vulnerability', 'Fixed issue', 'New feature'], correct: 1 },
            { q: 'What is APT?', options: ['Advanced Threat', 'Advanced Persistent Threat', 'Alert Protocol', 'Attack Prevention'], correct: 1 },
            { q: 'What is security automation?', options: ['Manual security', 'Automated security', 'No security', 'Basic security'], correct: 1 },
            { q: 'What is SIEM?', options: ['Simple Event Management', 'Security Information', 'System Integration', 'Server Infrastructure'], correct: 1 },
            { q: 'What is threat intelligence?', options: ['Ignore threats', 'Understand threats', 'Delete threats', 'Create threats'], correct: 1 },
            { q: 'What is forensics?', options: ['Future investigation', 'Crime investigation', 'Security audit', 'Network analysis'], correct: 1 },
            { q: 'What is cryptography?', options: ['Hidden writing', 'Secure communication', 'Database', 'Network'], correct: 1 },
            { q: 'What is public key?', options: ['Public cryptography', 'Public address', 'Private address', 'Secret code'], correct: 1 },
            { q: 'What is private key?', options: ['Public key', 'Secret key', 'Access key', 'Login key'], correct: 1 },
            { q: 'What is digital signature?', options: ['Handwritten signature', 'Electronic verification', 'Password', 'ID'], correct: 1 },
            { q: 'What is penetration test?', options: ['Basic test', 'Ethical hacking test', 'No test', 'Simple test'], correct: 1 },
            { q: 'What is security certification?', options: ['No certification', 'Professional certification', 'Basic certification', 'Fake certification'], correct: 1 },
            { q: 'What is incident response?', options: ['Wait for incident', 'Handle incident', 'Create incident', 'No response'], correct: 1 },
            { q: 'What is threat hunting?', options: ['Wait for threats', 'Actively seek threats', 'Delete threats', 'Ignore threats'], correct: 1 },
            { q: 'What is security governance?', options: ['No rules', 'Security management', 'Delete security', 'Reduce security'], correct: 1 }
        ]
    },
    'DevOps': {
        beginner: [
            { q: 'What is DevOps?', options: ['Developer Operations', 'Development + Operations', 'Device Operations', 'Data Operations'], correct: 1 },
            { q: 'What is Docker?', options: ['Container platform', 'Virtual machine', 'Programming language', 'Database'], correct: 0 },
            { q: 'What is Git?', options: ['Version control', 'Database', 'Network', 'Operating system'], correct: 0 },
            { q: 'What is CI/CD?', options: ['Continuous Integration/Delivery', 'Code Integration/Code Delivery', 'Central Integration', 'Computer Integration'], correct: 0 },
            { q: 'What is Jenkins?', options: ['Build tool', 'Programming language', 'Database', 'Web server'], correct: 0 },
            { q: 'What is Ansible?', options: ['Configuration tool', 'Database', 'Language', 'Network tool'], correct: 0 },
            { q: 'What is a repository?', options: ['Data storage', 'Code storage location', 'Network storage', 'System storage'], correct: 1 },
            { q: 'What is version control?', options: ['Control versions', 'Version management', 'Both of above', 'Neither'], correct: 2 },
            { q: 'What is automation?', options: ['Manual work', 'Automatic work', 'Monitoring', 'Testing'], correct: 1 },
            { q: 'What is monitoring?', options: ['Watching systems', 'Testing', 'Building', 'Deploying'], correct: 0 },
            { q: 'What is a fork?', options: ['Kitchen tool', 'Repository copy', 'Branch', 'Merge'], correct: 1 },
            { q: 'What is a pull request?', options: ['Request to pull', 'Code review request', 'Data request', 'Network request'], correct: 1 },
            { q: 'What is a commit?', options: ['Sending code', 'Saving changes', 'Downloading', 'Uploading'], correct: 1 },
            { q: 'What is a branch?', options: ['Tree part', 'Code version', 'Network', 'Database'], correct: 1 },
            { q: 'What is merging?', options: ['Delete code', 'Combine code', 'Split code', 'Remove code'], correct: 1 }
        ],
        intermediate: [
            { q: 'What is Kubernetes?', options: ['Container orchestration', 'Database', 'Programming language', 'Web server'], correct: 0 },
            { q: 'What is Docker Compose?', options: ['Docker file', 'Multi-container tool', 'Database', 'Network'], correct: 1 },
            { q: 'What is a pipeline?', options: ['Water pipeline', 'CI/CD process', 'Network flow', 'Data flow'], correct: 1 },
            { q: 'What is Maven?', options: ['Build tool', 'Database', 'Programming language', 'Network'], correct: 0 },
            { q: 'What is Gradle?', options: ['Build automation tool', 'Database', 'Language', 'Network'], correct: 0 },
            { q: 'What is Terraform?', options: ['Infrastructure as Code', 'Programming language', 'Database tool', 'Network tool'], correct: 0 },
            { q: 'What is configuration management?', options: ['Delete config', 'Manage config', 'No config', 'Basic config'], correct: 1 },
            { q: 'What is continuous deployment?', options: ['Manual deployment', 'Automatic deployment', 'No deployment', 'One-time deployment'], correct: 1 },
            { q: 'What is continuous testing?', options: ['Manual testing', 'Automated testing', 'No testing', 'Once testing'], correct: 1 },
            { q: 'What is GitHub?', options: ['Database', 'Code hosting platform', 'Server', 'Network'], correct: 1 },
            { q: 'What is GitLab?', options: ['Database', 'DevOps platform', 'Server', 'Network'], correct: 1 },
            { q: 'What is Artifactory?', options: ['Database', 'Build storage', 'Server', 'Network'], correct: 1 },
            { q: 'What is container registry?', options: ['Docker Hub', 'Image storage', 'Server', 'Database'], correct: 1 },
            { q: 'What is webhook?', options: ['Web hook', 'Event trigger', 'Database', 'Network'], correct: 1 },
            { q: 'What is environment?', options: ['Code only', 'Runtime context', 'Database', 'Network'], correct: 1 }
        ],
        advanced: [
            { q: 'What is GitOps?', options: ['Git usage', 'Operations via Git', 'Database', 'Network'], correct: 1 },
            { q: 'What is Infrastructure as Code?', options: ['Physical code', 'Manage infrastructure', 'Network code', 'Database code'], correct: 1 },
            { q: 'What is a service mesh?', options: ['Database', 'Service network', 'Server', 'Network'], correct: 1 },
            { q: 'What is Istio?', options: ['Database', 'Service mesh', 'Server', 'Network'], correct: 1 },
            { q: 'What is Prometheus?', options: ['Database', 'Monitoring', 'Server', 'Network'], correct: 1 },
            { q: 'What is Grafana?', options: ['Database', 'Visualization', 'Server', 'Network'], correct: 1 },
            { q: 'What is ELK stack?', options: ['Database', 'Logging stack', 'Server', 'Network'], correct: 1 },
            { q: 'What is Splunk?', options: ['Monitoring tool', 'Programming language', 'Database', 'Network'], correct: 0 },
            { q: 'What is Chaos Engineering?', options: ['Order operations', 'Deliberate failure testing', 'Database', 'Network'], correct: 1 },
            { q: 'What isArgo CD?', options: ['Database', 'GitOps tool', 'Server', 'Network'], correct: 1 },
            { q: 'What is Vault?', options: ['Database', 'Secrets management', 'Server', 'Network'], correct: 1 },
            { q: 'What is SRE?', options: ['Simple Reliability', 'Site Reliability Engineering', 'Server Reliability', 'System Reliability'], correct: 1 },
            { q: 'What is observability?', options: ['Visibility', 'System insight', 'Network', 'Database'], correct: 1 },
            { q: 'What is canary deployment?', options: ['Full deployment', 'Gradual rollout', 'No deployment', 'One-time deployment'], correct: 1 },
            { q: 'What is blue-green deployment?', options: ['Single deployment', 'Two environment deployment', 'No deployment', 'Minimal deployment'], correct: 1 }
        ]
    },
    'Blockchain': {
        beginner: [
            { q: 'What is Bitcoin?', options: ['Currency', 'Cryptocurrency', 'Bank', 'Coin'], correct: 1 },
            { q: 'What is blockchain?', options: ['Chain of blocks', 'Database', 'Network', 'Currency'], correct: 0 },
            { q: 'What is decentralization?', options: ['Central control', 'Distributed control', 'No control', 'Single control'], correct: 1 },
            { q: 'What is a smart contract?', options: ['Legal contract', 'Self-executing contract', 'Digital contract', 'Paper contract'], correct: 1 },
            { q: 'What is Ethereum?', options: ['Currency', 'Blockchain platform', 'Company', 'Network'], correct: 1 },
            { q: 'What is crypto mining?', options: ['Mining coins', 'Validating transactions', 'Creating coins', 'Finding coins'], correct: 1 },
            { q: 'What is a wallet?', options: ['Physical wallet', 'Software for crypto', 'Bank account', 'Card'], correct: 1 },
            { q: 'What is a block?', options: ['Building block', 'Data unit', 'Transaction', 'Currency'], correct: 1 },
            { q: 'What is a hash?', options: ['Encryption', 'One-way function', 'Password', 'Key'], correct: 1 },
            { q: 'What is consensus?', options: ['Agreement', 'Disagreement', 'Transaction', 'Block'], correct: 0 },
            { q: 'What is NFT?', options: ['Network File', 'Non-Fungible Token', 'New File', 'Network Fund'], correct: 1 },
            { q: 'What is Web3?', options: ['Web version', 'Decentralized web', 'Internet', 'Network'], correct: 1 },
            { q: 'What is cryptocurrency?', options: ['Physical money', 'Digital money', 'Bank card', 'Credit'], correct: 1 },
            { q: 'What is decentralization?', options: ['Central control', 'Distributed control', 'No control', 'One control'], correct: 1 },
            { q: 'What is a public address?', options: ['Private data', 'Wallet identifier', 'Bank account', 'ID'], correct: 1 }
        ],
        intermediate: [
            { q: 'What is DeFi?', options: ['Digital Finance', 'Decentralized Finance', 'Direct Finance', 'Data Finance'], correct: 1 },
            { q: 'What is gas?', options: ['Fuel', 'Transaction fee', 'Currency', 'Token'], correct: 1 },
            { q: 'What is proof of stake?', options: ['Stake proof', 'Consensus mechanism', 'Transaction proof', 'Currency'], correct: 1 },
            { q: 'What is proof of work?', options: ['Work proof', 'Consensus mechanism', 'Transaction proof', 'Block proof'], correct: 1 },
            { q: 'What is a DAO?', options: ['Organization', 'Distributed Organization', 'Database', 'Network'], correct: 1 },
            { q: 'What is a private key?', options: ['Public cryptography', 'Secret key', 'Access key', 'Login key'], correct: 1 },
            { q: 'What is trading?', options: ['Buy/sell', 'Hold', 'Delete', 'Share'], correct: 0 },
            { q: 'What is a token?', options: ['Coin only', 'Digital asset', 'Physical item', 'ID'], correct: 1 },
            { q: 'What is staking?', options: ['Delete', 'Lock crypto for reward', 'Withdraw', 'Transfer'], correct: 1 },
            { q: 'What is a DEX?', options: ['Database', 'Decentralized Exchange', 'Digital Exchange', 'Direct Exchange'], correct: 1 },
            { q: 'What is liquidity?', options: ['No liquidity', 'Ease of conversion', 'Frozen assets', 'Lost assets'], correct: 1 },
            { q: 'What is yield farming?', options: ['Delete farming', 'Earn rewards', 'Lose money', 'No farming'], correct: 1 },
            { q: 'What is minting?', options: ['Destroy', 'Create tokens', 'Delete tokens', 'No action'], correct: 1 },
            { q: 'What is burning?', options: ['Create tokens', 'Destroy tokens', 'No action', 'Transfer'], correct: 1 },
            { q: 'What is bridging?', options: ['Delete connection', 'Connect blockchains', 'No connection', 'Single chain'], correct: 1 }
        ],
        advanced: [
            { q: 'What is Web3.js?', options: ['Web library', 'Blockchain library', 'Network library', 'Database library'], correct: 1 },
            { q: 'What is Solidity?', options: ['Database', 'Smart contract language', 'Server language', 'Network language'], correct: 1 },
            { q: 'What is a smart contract?', options: ['Paper contract', 'Code contract', 'No contract', 'Legal contract'], correct: 1 },
            { q: 'What is an oracle?', options: ['Database', 'External data source', 'Server', 'Network'], correct: 1 },
            { q: 'What is Layer 2?', options: ['Main chain add-on', 'Database', 'Network', 'Server'], correct: 0 },
            { q: 'What is sharding?', options: ['Delete data', 'Split data', 'Combine data', 'No action'], correct: 1 },
            { q: 'What is a protocol?', options: ['Rules only', 'Set of rules', 'Database', 'Network'], correct: 1 },
            { q: 'What is interop?', options: ['Delete interop', 'Cross-chain', 'No interop', 'Single chain'], correct: 1 },
            { q: 'What is a multi-sig?', options: ['Single signature', 'Multiple signatures', 'No signature', 'Basic signature'], correct: 1 },
            { q: 'What is governance?', options: ['No rules', 'Decision making', 'Delete rules', 'Single rule'], correct: 1 },
            { q: 'What is a token standard?', options: ['No standard', 'Technical specification', 'Database', 'Network'], correct: 1 },
            { q: 'What is an ABI?', options: ['Database', 'Interface', 'Server', 'Network'], correct: 1 },
            { q: 'What is bytecode?', options: ['Source code', 'Compiled code', 'Human code', 'Network code'], correct: 1 },
            { q: 'What is EVM?', options: ['Virtual Machine', 'Ethereum Virtual Machine', 'External VM', 'Network VM'], correct: 1 },
            { q: 'What is gas optimization?', options: ['Increase gas', 'Reduce transaction fees', 'No optimization', 'More complexity'], correct: 1 }
        ]
    }
};

// Function to determine difficulty based on user details
function getDifficulty(user) {
    const year = user.yearOfStudy || '';
    if (year.includes('Passed') || year.includes('4') || year.includes('3')) {
        return 'advanced';
    } else if (year.includes('2')) {
        return 'intermediate';
    } else {
        return 'beginner';
    }
}

// AI Question Generator - creates exactly 20 UNIQUE questions
function generateAIQuestions(user) {
    const userInterest = user.interest || 'Web Development';
    const difficulty = getDifficulty(user);
    
    // Collect all unique questions
    let allQuestions = [];
    const seenQuestions = new Set();
    
    // First get questions for user's interest all difficulties
    const interestQuestions = AI_QUESTION_TEMPLATES[userInterest] || AI_QUESTION_TEMPLATES['Web Development'];
    
    // Add all difficulty levels
    ['beginner', 'intermediate', 'advanced'].forEach(level => {
        if (interestQuestions[level]) {
            interestQuestions[level].forEach(q => {
                const qKey = q.q.trim().toLowerCase();
                if (!seenQuestions.has(qKey)) {
                    seenQuestions.add(qKey);
                    allQuestions.push({...q});
                }
            });
        }
    });
    
    // Add from other categories
    Object.keys(AI_QUESTION_TEMPLATES).forEach(category => {
        if (category !== userInterest) {
            const catQuestions = AI_QUESTION_TEMPLATES[category];
            ['beginner', 'intermediate', 'advanced'].forEach(level => {
                if (catQuestions[level]) {
                    catQuestions[level].forEach(q => {
                        const qKey = q.q.trim().toLowerCase();
                        if (!seenQuestions.has(qKey)) {
                            seenQuestions.add(qKey);
                            allQuestions.push({...q});
                        }
                    });
                }
            });
        }
    });
    
    // Shuffle thoroughly using Fisher-Yates
    for (let i = allQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [allQuestions[i], allQuestions[j]] = [allQuestions[j], allQuestions[i]];
    }
    
    // Take exactly 20 unique questions
    const selectedQuestions = allQuestions.slice(0, 20).map((q, index) => ({
        ...q,
        id: index + 1
    }));
    
    return selectedQuestions;
}

// Export for use in quiz.js
window.generateAIQuestions = generateAIQuestions;
window.getDifficulty = getDifficulty;