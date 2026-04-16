const RESOURCES = {
    'Web Development': {
        platforms: [
            { name: 'freeCodeCamp', link: 'https://www.freecodecamp.org' },
            { name: 'MDN Web Docs', link: 'https://developer.mozilla.org' },
            { name: 'W3Schools', link: 'https://www.w3schools.com' },
            { name: 'Codecademy', link: 'https://www.codecademy.com' }
        ],
        courses: [
            { name: 'Full Stack Web Development', link: 'https://www.coursera.org/browse/web-development' },
            { name: 'JavaScript Algorithms', link: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/' },
            { name: 'React Tutorial', link: 'https://react.dev/' }
        ]
    },
    'App Development': {
        platforms: [
            { name: 'Flutter', link: 'https://flutter.dev' },
            { name: 'React Native', link: 'https://reactnative.dev' },
            { name: 'Android Developers', link: 'https://developer.android.com' },
            { name: 'Apple Developer', link: 'https://developer.apple.com' }
        ],
        courses: [
            { name: 'Flutter Bootcamp', link: 'https://www.udemy.com/course/flutter-bootcamp-complete-guide/' },
            { name: 'React Native Course', link: 'https://www.reactnative.guide/' },
            { name: 'Android Kotlin', link: 'https://developer.android.com/kotlin' }
        ]
    },
    'Data Science': {
        platforms: [
            { name: 'Kaggle', link: 'https://www.kaggle.com' },
            { name: 'Coursera', link: 'https://www.coursera.org/browse/data-science' },
            { name: 'DataCamp', link: 'https://www.datacamp.com' },
            { name: 'Jupyter', link: 'https://jupyter.org' }
        ],
        courses: [
            { name: 'Python for Data Science', link: 'https://www.coursera.org/learn/python-for-applied-data-science' },
            { name: 'Machine Learning', link: 'https://www.coursera.org/learn/machine-learning' },
            { name: 'Data Visualization', link: 'https://www.kaggle.com/learn/data-visualization' }
        ]
    },
    'Artificial Intelligence': {
        platforms: [
            { name: 'Coursera', link: 'https://www.coursera.org/browse/artificial-intelligence' },
            { name: 'Kaggle', link: 'https://www.kaggle.com' },
            { name: 'TensorFlow', link: 'https://www.tensorflow.org' },
            { name: 'PyTorch', link: 'https://pytorch.org' }
        ],
        courses: [
            { name: 'AI For Everyone', link: 'https://www.coursera.org/learn/ai-for-everyone' },
            { name: 'Deep Learning Specialization', link: 'https://www.coursera.org/specializations/deep-learning' },
            { name: 'Neural Networks', link: 'https://www.coursera.org/learn/neural-networks-deep-learning' }
        ]
    },
    'Mobile Development': {
        platforms: [
            { name: 'Flutter', link: 'https://flutter.dev' },
            { name: 'React Native', link: 'https://reactnative.dev' },
            { name: 'Android Developers', link: 'https://developer.android.com' },
            { name: 'Apple Developer', link: 'https://developer.apple.com' }
        ],
        courses: [
            { name: 'Flutter Bootcamp', link: 'https://www.udemy.com/course/flutter-bootcamp-complete-guide/' },
            { name: 'React Native Course', link: 'https://www.reactnative.guide/' },
            { name: 'Android Kotlin', link: 'https://developer.android.com/kotlin' }
        ]
    },
    'Cloud Computing': {
        platforms: [
            { name: 'AWS', link: 'https://aws.amazon.com' },
            { name: 'Azure', link: 'https://azure.microsoft.com' },
            { name: 'Google Cloud', link: 'https://cloud.google.com' },
            { name: 'DigitalOcean', link: 'https://www.digitalocean.com' }
        ],
        courses: [
            { name: 'AWS Fundamentals', link: 'https://www.coursera.org/learn/aws-fundamentals' },
            { name: 'Cloud Computing', link: 'https://www.coursera.org/learn/cloud-computing' },
            { name: 'AWS Solutions Architect', link: 'https://aws.amazon.com/training/' }
        ]
    },
    'Cybersecurity': {
        platforms: [
            { name: 'Cybrary', link: 'https://www.cybrary.it' },
            { name: 'Offensive Security', link: 'https://www.offensive-security.com' },
            { name: 'SANS', link: 'https://www.sans.org' },
            { name: 'NIST', link: 'https://csrc.nist.gov/publications/sp800-53' }
        ],
        courses: [
            { name: 'Introduction to Cyber Security', link: 'https://www.coursera.org/learn/introduction-to-cyber-security' },
            { name: 'Ethical Hacking', link: 'https://www.cybrary.it/course/ethical-hacking/' },
            { name: 'Security+', link: 'https://www.comptia.org/training/exam-codes/security' }
        ]
    },
    'DevOps': {
        platforms: [
            { name: 'Docker', link: 'https://www.docker.com' },
            { name: 'Kubernetes', link: 'https://kubernetes.io' },
            { name: 'Jenkins', link: 'https://www.jenkins.io' },
            { name: 'GitLab', link: 'https://gitlab.com' }
        ],
        courses: [
            { name: 'DevOps Essentials', link: 'https://www.coursera.org/learn/devops' },
            { name: 'Docker for Beginners', link: 'https://www.docker.com/try-docker/' },
            { name: 'Kubernetes Tutorial', link: 'https://kubernetes.io/docs/tutorials/' }
        ]
    },
    'Blockchain': {
        platforms: [
            { name: 'Ethereum', link: 'https://ethereum.org' },
            { name: 'Blockchain Demo', link: 'https://andersbrownworth.com/blockchain' },
            { name: 'CryptoZombies', link: 'https://cryptozombies.io' },
            { name: 'Bit2Me', link: 'https://bit2me.com/academy' }
        ],
        courses: [
            { name: 'Blockchain Basics', link: 'https://www.coursera.org/learn/blockchain' },
            { name: 'Smart Contracts', link: 'https://www.alchemy.com/university/courses/solidity' },
            { name: 'DeFi', link: 'https://www.coindesk.com/learn/defi/' }
        ]
    }
};

const INTERNSHIPS = {
    beginner: [
        { name: 'Internshala', link: 'https://internshala.com' },
        { name: 'LetsGrowMore', link: 'https://letsgrowmore.in' },
        { name: 'The Sparks Foundation', link: 'https://www.thesparksfoundation.info' },
        { name: 'CodeSpeedy', link: 'https://www.codespeedy.com' }
    ],
    intermediate: [
        { name: 'TCS', link: 'https://www.tcs.com/careers' },
        { name: 'Infosys', link: 'https://www.infosys.com/careers' },
        { name: 'Wipro', link: 'https://careers.wipro.com' },
        { name: 'Cognizant', link: 'https://www.cognizant.com/us-en/careers' }
    ],
    advanced: [
        { name: 'Google Careers', link: 'https://careers.google.com' },
        { name: 'Microsoft Careers', link: 'https://careers.microsoft.com' },
        { name: 'Amazon Jobs', link: 'https://www.amazon.jobs' },
        { name: 'Meta Careers', link: 'https://metacareers.com' }
    ]
};

const NEWS = {
    'Web Development': [
        { title: 'How AI is Changing Web Development in 2026', desc: 'Explore how AI tools are transforming web development workflows.', link: 'https://dev.to/nagapuri_pavankiranp/how-ai-is-changing-web-development-in-2026-1oln', source: 'DEV Community' },
        { title: 'Next.js 16.2: AI Improvements', desc: 'New features for AI-assisted development.', link: 'https://nextjs.org/blog/next-16-2-ai', source: 'Next.js' },
        { title: 'VS Code Agents Practical Guide', desc: 'Making agents practical for real-world development.', link: 'https://code.visualstudio.com/blogs/2026/03/05/making-agents-practical-for-real-world-development', source: 'VS Code' },
        { title: 'WebStorm 2026.1 Release', desc: 'Native TypeScript engine and multi-agent AI support.', link: 'https://typescript.news/articles/2026-03-27-webstorm-2026-1-ai-typescript-engine', source: 'TypeScript News' }
    ],
    'App Development': [
        { title: 'Flutter 4.0 Released', desc: 'New features in Flutter for cross-platform development.', link: 'https://flutter.dev', source: 'Flutter' },
        { title: 'React Native 2026 Updates', desc: 'Latest updates in React Native ecosystem.', link: 'https://reactnative.dev', source: 'React Native' },
        { title: 'Mobile App Trends 2026', desc: 'Top mobile app development trends.', link: 'https://developer.android.com', source: 'Android' },
        { title: 'Swift 6.0 Released', desc: 'New features in Swift programming language.', link: 'https://developer.apple.com', source: 'Apple' }
    ],
    'Data Science': [
        { title: 'Python for Data Science - IBM', desc: 'Comprehensive Python course for data science.', link: 'https://www.coursera.org/learn/python-for-applied-data-science', source: 'Coursera' },
        { title: 'Machine Learning Specialization', desc: 'Stanford\'s deep dive into ML algorithms.', link: 'https://www.coursera.org/learn/machine-learning', source: 'Coursera' },
        { title: 'Kaggle Data Visualization', desc: 'Learn data visualization with Python.', link: 'https://www.kaggle.com/learn/data-visualization', source: 'Kaggle' },
        { title: 'Data Science Career Guide 2026', desc: 'Complete roadmap for data scientists.', link: 'https://www.kaggle.com', source: 'Kaggle' }
    ],
    'Artificial Intelligence': [
        { title: 'Cursor 3: AI Agent Workspace', desc: 'New coding workspace built around AI agents.', link: 'https://itbrief.news/story/cursor-3-retools-coding-workspace-around-ai-agents', source: 'IT Brief' },
        { title: 'GitHub Copilot SDK Preview', desc: 'Build AI agents with Copilot SDK.', link: 'https://github.blog/changelog/2026-04-02-copilot-sdk-in-public-preview/', source: 'GitHub' },
        { title: 'Gemma 4 on Vercel AI Gateway', desc: 'Google\'s open models with function-calling.', link: 'https://vercel.com/changelog/gemma-4-on-ai-gateway', source: 'Vercel' },
        { title: 'Claude Code: #1 AI Coding Tool', desc: 'Claude Code leads with 46% developer satisfaction.', link: 'https://anthropic.com/claude', source: 'Anthropic' }
    ],
    default: [
        { title: 'AWS Agent Plugin for Serverless', desc: 'Build serverless apps with AI coding assistants.', link: 'https://aws.amazon.com/about-aws/whats-new/2026/03/agent-plugin-aws-serverless/', source: 'AWS' },
        { title: 'Top Tech Skills in Demand 2026', desc: 'Most sought-after technical skills.', link: 'https://www.linkedin.com/learning/', source: 'LinkedIn Learning' },
        { title: 'Remote Work Statistics 2026', desc: 'Latest trends in remote work.', link: 'https://remoteworktools.com', source: 'Remote Work Hub' },
        { title: 'Free Programming Resources 2026', desc: 'Best free platforms to learn coding.', link: 'https://www.freecodecamp.org', source: 'freeCodeCamp' }
    ]
};

const YOUTUBE = {
    'Web Development': [
        { name: 'Traversy Media', channel: 'https://www.youtube.com/@TraversyMedia' },
        { name: 'freeCodeCamp', channel: 'https://www.youtube.com/@freecodecamp' },
        { name: 'The Net Ninja', channel: 'https://www.youtube.com/@NetNinja' },
        { name: 'Academind', channel: 'https://www.youtube.com/@Academind' }
    ],
    'App Development': [
        { name: 'Flutter', channel: 'https://www.youtube.com/@flutterdev' },
        { name: 'React Native', channel: 'https://www.youtube.com/@ReactNative' },
        { name: 'Android Developers', channel: 'https://www.youtube.com/@AndroidDevelopers' },
        { name: 'Swift', channel: 'https://www.youtube.com/@Apple' }
    ],
    'Data Science': [
        { name: 'Kaggle', channel: 'https://www.youtube.com/@kaggle' },
        { name: 'Data Science Dojo', channel: 'https://www.youtube.com/@DataScienceDojo' },
        { name: 'Simplilearn', channel: 'https://www.youtube.com/@Simplilearn' },
        { name: 'Corey Schafer', channel: 'https://www.youtube.com/@coreyms' }
    ],
    default: [
        { name: 'TechTFQ', channel: 'https://www.youtube.com/@TechTFQ' },
        { name: 'Fireship', channel: 'https://www.youtube.com/@Fireship' },
        { name: 'CS Dojo', channel: 'https://www.youtube.com/@CSDojo' },
        { name: 'Programming with Mosh', channel: 'https://www.youtube.com/@programmingwithmosh' }
    ]
};

const LIBRARY = {
    'Web Development': {
        pdfs: [
            { title: 'HTML5 Complete Guide', link: 'https://www.w3schools.com/html/', type: 'Article' },
            { title: 'CSS3 Mastery', link: 'https://developer.mozilla.org/en-US/docs/Web/CSS', type: 'Article' },
            { title: 'JavaScript Handbook', link: 'https://javascript.info/', type: 'Article' }
        ],
        videos: [
            { title: 'Full Web Development Course', channel: 'freeCodeCamp', link: 'https://www.youtube.com/watch?v=o3V5vvGe1lkA' },
            { title: 'React Tutorial', channel: 'Traversy Media', link: 'https://www.youtube.com/watch?v=w7ejDZ8SWv8' }
        ],
        articles: [
            { title: 'MDN Web Docs', link: 'https://developer.mozilla.org' },
            { title: 'CSS-Tricks', link: 'https://css-tricks.com' },
            { title: 'Dev.to Community', link: 'https://dev.to' }
        ]
    },
    'Data Science': {
        pdfs: [
            { title: 'Python for Data Science', link: 'https://www.python.org/about/', type: 'Article' },
            { title: 'Pandas Documentation', link: 'https://pandas.pydata.org/', type: 'Documentation' },
            { title: 'NumPy Tutorial', link: 'https://numpy.org/learn/', type: 'Article' }
        ],
        videos: [
            { title: 'Data Science Full Course', channel: 'Simplilearn', link: 'https://www.youtube.com/watch?v=ua-CiDNNj30' },
            { title: 'Machine Learning Tutorial', channel: 'Kaggle', link: 'https://www.youtube.com/watch?v=GwIo4gSfkHw' }
        ],
        articles: [
            { title: 'Kaggle Learn', link: 'https://www.kaggle.com/learn' },
            { title: 'Towards Data Science', link: 'https://towardsdatascience.com' },
            { title: 'Dataquest', link: 'https://www.dataquest.io' }
        ]
    },
    'Artificial Intelligence': {
        pdfs: [
            { title: 'AI Fundamentals', link: 'https://www.coursera.org/learn/ai-for-everyone', type: 'Course' },
            { title: 'Deep Learning Guide', link: 'https://www.deeplearning.ai/', type: 'Resource' },
            { title: 'TensorFlow Documentation', link: 'https://www.tensorflow.org/learn', type: 'Documentation' }
        ],
        videos: [
            { title: 'AI for Everyone', channel: 'DeepLearning.AI', link: 'https://www.youtube.com/watch?v=ai6B_pJJBvE4' },
            { title: 'Neural Networks Explained', channel: '3Blue1Brown', link: 'https://www.youtube.com/watch?v=aircAruvnKk' }
        ],
        articles: [
            { title: 'OpenAI Blog', link: 'https://openai.com/blog' },
            { title: 'Google AI', link: 'https://ai.google/' },
            { title: 'MIT AI News', link: 'https://news.mit.edu/topic/artificial-intelligence' }
        ]
    }
};

let currentUser = null;

function switchTab(tabName, btn) {
    document.querySelectorAll('.tab-btn').forEach(function(b) { b.classList.remove('active'); });
    if (btn) btn.classList.add('active');
    
    document.querySelectorAll('.dashboard-content').forEach(function(c) { c.classList.remove('active'); });
    document.getElementById(tabName).classList.add('active');
    
    if (tabName === 'chat') loadChatHistory();
    if (tabName === 'test') loadTestSection();
    if (tabName === 'library') loadLibrarySection();
}

function loadDashboard() {
    currentUser = getCurrentUser();
    
    if (!currentUser) {
        window.location.href = 'registration.html';
        return;
    }
    
    document.getElementById('welcomeName').textContent = currentUser.fullName || 'User';
    
    loadSkillSection();
    loadInternshipSection();
    loadNewsSection();
    loadYoutubeSection();
    loadSearchIndex();
    checkReminders();
}

function loadSkillSection() {
    var interest = currentUser && currentUser.interest ? currentUser.interest : 'Web Development';
    var resources = RESOURCES[interest] || RESOURCES['Web Development'];
    var userProfile = getPersonalizationData();
    var recommendations = getPersonalizedRecommendations(userProfile);
    
    var skillLevel = userProfile.skillLevel;
    var levelBadge = getSkillLevelBadge(skillLevel);
    
    var platformsContainer = document.getElementById('skillPlatforms');
    if (platformsContainer) {
        var platformsHtml = resources.platforms.map(function(p) {
            return '<a href="' + p.link + '" target="_blank" class="resource-item">' +
                '<span class="resource-name">' + p.name + '</span>' +
                '<span class="resource-link">Visit →</span></a>';
        }).join('');
        
        platformsHtml += '<div class="personalization-badge" style="margin-top: 16px; padding: 12px; background: linear-gradient(135deg, #f0f9ff, #e0f2fe); border-radius: 8px;">' +
            '<span style="font-weight: 600; color: #0284c7;">' + levelBadge + '</span>' +
            '<p style="font-size: 13px; color: #64748b; margin-top: 4px;">Based on your test performance</p></div>';
        
        platformsContainer.innerHTML = platformsHtml;
    }
    
    var coursesContainer = document.getElementById('recommendedCourses');
    if (coursesContainer) {
        var coursesHtml = '';
        if (recommendations.courses && recommendations.courses.length > 0) {
            coursesHtml = recommendations.courses.map(function(c) {
                return '<a href="' + c.link + '" target="_blank" class="resource-item">' +
                    '<span class="resource-name">' + c.name + ' <span style="color: #7c3aed; font-size: 12px;">' + c.reason + '</span></span>' +
                    '<span class="resource-link">Start →</span></a>';
            }).join('');
        } else {
            coursesHtml = resources.courses.map(function(c) {
                return '<a href="' + c.link + '" target="_blank" class="resource-item">' +
                    '<span class="resource-name">' + c.name + '</span>' +
                    '<span class="resource-link">Start →</span></a>';
            }).join('');
        }
        
        if (recommendations.advice) {
            coursesHtml += '<div class="personalization-advice" style="margin-top: 16px; padding: 16px; background: linear-gradient(135deg, #fef3c7, #fde68a); border-radius: 8px;">' +
                '<span style="font-weight: 600;">💡 ' + recommendations.advice.title + '</span>' +
                '<p style="font-size: 13px; color: #92400e; margin-top: 8px;">' + recommendations.advice.message + '</p></div>';
        }
        
        coursesContainer.innerHTML = coursesHtml;
    }
}

function getPersonalizationData() {
    var interest = currentUser && currentUser.interest ? currentUser.interest : 'Web Development';
    
    var quizResults = JSON.parse(localStorage.getItem('launchpath_quiz_results') || '[]');
    var dailyTests = JSON.parse(localStorage.getItem('launchpath_daily_tests') || '[]');
    var skillTests = JSON.parse(localStorage.getItem('launchpath_skill_tests') || '[]');
    var completedSkills = JSON.parse(localStorage.getItem('launchpath_completed_skills') || '[]');
    
    var allScores = [];
    var totalTests = 0;
    var totalCorrect = 0;
    
    quizResults.forEach(function(r) {
        allScores.push(r.percentage || 0);
    });
    dailyTests.forEach(function(t) {
        allScores.push(t.score || 0);
        totalTests++;
        totalCorrect += t.correct || 0;
    });
    skillTests.forEach(function(t) {
        allScores.push(t.score || 0);
        totalTests++;
        totalCorrect += t.correct || 0;
    });
    
    var avgScore = allScores.length > 0 ? Math.round(allScores.reduce(function(a, b) { return a + b; }, 0) / allScores.length) : 0;
    var skillLevel = 'Beginner';
    if (avgScore >= 80) skillLevel = 'Expert';
    else if (avgScore >= 60) skillLevel = 'Advanced';
    else if (avgScore >= 40) skillLevel = 'Intermediate';
    
    return {
        interest: interest,
        avgScore: avgScore,
        skillLevel: skillLevel,
        totalTests: totalTests,
        completedSkills: completedSkills,
        quizResults: quizResults,
        dailyTests: dailyTests,
        skillTests: skillTests
    };
}

function getSkillLevelBadge(level) {
    var badges = {
        'Expert': '🏆 Expert Level - You\'re top of the class!',
        'Advanced': '⭐ Advanced Level - Strong performance!',
        'Intermediate': '📈 Intermediate Level - Good progress!',
        'Beginner': '🌱 Beginner Level - Keep learning!'
    };
    return badges[level] || badges['Beginner'];
}

function getPersonalizedRecommendations(profile) {
    var interest = profile.interest;
    var courses = [];
    var advice = null;
    
    if (profile.skillLevel === 'Beginner') {
        advice = {
            title: 'Start Your Journey',
            message: 'Focus on fundamentals. Complete the Daily Test daily and mark courses as complete in Library to improve.'
        };
        
        if (RESOURCES[interest] && RESOURCES[interest].courses) {
            courses = RESOURCES[interest].courses.slice(0, 2).map(function(c) {
                return { name: c.name, link: c.link, reason: '📗 Beginner Friendly' };
            });
        }
    } else if (profile.skillLevel === 'Intermediate') {
        advice = {
            title: 'Level Up Your Skills',
            message: 'You\'re making great progress! Focus on advanced courses and start building projects.'
        };
        
        if (RESOURCES[interest] && RESOURCES[interest].courses) {
            courses = RESOURCES[interest].courses.slice(1, 3).map(function(c) {
                return { name: c.name, link: c.link, reason: '📙 Intermediate Level' };
            });
        }
    } else if (profile.skillLevel === 'Advanced') {
        advice = {
            title: 'Ready for Challenge',
            message: 'Excellent work! Take the Skill Completion Test and apply for internships.'
        };
        
        if (RESOURCES[interest] && RESOURCES[interest].courses) {
            courses = RESOURCES[interest].courses.slice(-2).map(function(c) {
                return { name: c.name, link: c.link, reason: '📕 Advanced Level' };
            });
        }
    } else if (profile.skillLevel === 'Expert') {
        advice = {
            title: 'Master Status!',
            message: 'You\'re a pro! Apply for top internships and consider mentoring others.'
        };
        
        courses = [];
    }
    
    return { courses: courses, advice: advice };
}

function loadInternshipSection() {
    var userProfile = getPersonalizationData();
    var result = currentUser && currentUser.lastResult;
    var level = 'beginner';
    
    if (userProfile.avgScore >= 70 || (result && result.percentage >= 70)) level = 'advanced';
    else if (userProfile.avgScore >= 50 || (result && result.percentage >= 50)) level = 'intermediate';
    
    var internships = INTERNSHIPS[level];
    var interest = currentUser && currentUser.interest ? currentUser.interest : 'Web Development';
    
    var internshipContainer = document.getElementById('internshipList');
    if (internshipContainer) {
        var introHtml = '<div class="internship-intro" style="margin-bottom: 16px; padding: 12px; background: linear-gradient(135deg, #f0fdf4, #dcfce7); border-radius: 8px;">' +
            '<span style="font-weight: 600; color: #16a34a;">Your Level: ' + level.charAt(0).toUpperCase() + level.slice(1) + '</span>' +
            '<p style="font-size: 13px; color: #64748b; margin-top: 4px;">Based on your test scores (' + userProfile.avgScore + '% avg)</p></div>';
        
        var internHtml = internshipContainer.innerHTML = internships.map(function(i) {
            return '<a href="' + i.link + '" target="_blank" class="resource-item">' +
                '<span class="resource-name">' + i.name + '</span>' +
                '<span class="resource-link">Apply →</span></a>';
        }).join('');
        
        internshipContainer.innerHTML = introHtml + internHtml;
    }
    
    var companiesContainer = document.getElementById('companyList');
    if (companiesContainer) {
        var companyIntro = '<div style="margin-bottom: 12px; padding: 8px; background: #f8fafc; border-radius: 6px;">' +
            '<span style="font-size: 12px; color: #64748b;">Recommended for your skill level</span></div>';
        
        companiesContainer.innerHTML = companyIntro +
            '<a href="https://www.linkedin.com/jobs" target="_blank" class="resource-item"><span class="resource-name">LinkedIn Jobs</span><span class="resource-link">Browse →</span></a>' +
            '<a href="https://www.naukri.com" target="_blank" class="resource-item"><span class="resource-name">Naukri</span><span class="resource-link">Browse →</span></a>' +
            '<a href="https://www.indeed.com" target="_blank" class="resource-item"><span class="resource-name">Indeed</span><span class="resource-link">Browse →</span></a>';
    }
}

function loadNewsSection() {
    var interest = currentUser && currentUser.interest ? currentUser.interest : 'default';
    var userProfile = getPersonalizationData();
    var news = NEWS[interest] || NEWS.default;
    
    var newsContainer = document.getElementById('techNews');
    if (newsContainer) {
        var newsIntro = '<div class="news-intro" style="margin-bottom: 16px; padding: 12px; background: linear-gradient(135deg, #f3e8ff, #ede9fe); border-radius: 8px;">' +
            '<span style="font-weight: 600; color: #9333ea;">📰 ' + interest + ' News</span>' +
            '<p style="font-size: 13px; color: #64748b; margin-top: 4px;">Curated for your ' + userProfile.skillLevel + ' level</p></div>';
        
        var newsHtml = news.map(function(n) {
            return '<div class="news-item">' +
                '<a href="' + n.link + '" target="_blank" class="news-content">' +
                '<span class="news-title">' + n.title + '</span>' +
                '<span class="news-desc">' + n.desc + '</span>' +
                '<span class="news-source">📰 ' + n.source + '</span></a></div>';
        }).join('');
        
        newsContainer.innerHTML = newsIntro + newsHtml;
    }
    
    var trendsContainer = document.getElementById('industryTrends');
    if (trendsContainer) {
        var trendsIntro = '<div style="margin-bottom: 12px; padding: 12px; background: #f8fafc; border-radius: 8px;">' +
            '<span style="font-weight: 600; color: #1e293b;">Based on your progress</span></div>';
        
        trendsContainer.innerHTML = trendsIntro +
            '<a href="https://www.linkedin.com/learning/" target="_blank" class="resource-item"><span class="resource-name">Top Skills in Demand 2026</span><span class="resource-link">Learn →</span></a>' +
            '<a href="https://www.glassdoor.com/" target="_blank" class="resource-item"><span class="resource-name">Salary Trends</span><span class="resource-link">View →</span></a>' +
            '<a href="https://remoteworktools.com" target="_blank" class="resource-item"><span class="resource-name">Remote Work Statistics</span><span class="resource-link">View →</span></a>';
    }
}

function loadYoutubeSection() {
    var interest = currentUser && currentUser.interest ? currentUser.interest : 'default';
    var userProfile = getPersonalizationData();
    var channels = YOUTUBE[interest] || YOUTUBE.default;
    
    var channelsContainer = document.getElementById('youtubeChannels');
    if (channelsContainer) {
        var channelsIntro = '<div class="youtube-intro" style="margin-bottom: 12px; padding: 12px; background: linear-gradient(135deg, #fef3c7, #fde68a); border-radius: 8px;">' +
            '<span style="font-weight: 600; color: #92400e;">🎥 Recommended for ' + userProfile.skillLevel + ' Level</span></div>';
        
        var channelsHtml = channels.map(function(c) {
            return '<a href="' + c.channel + '" target="_blank" class="resource-item">' +
                '<span class="resource-name">' + c.name + '</span>' +
                '<span class="resource-link">Visit →</span></a>';
        }).join('');
        
        channelsContainer.innerHTML = channelsIntro + channelsHtml;
    }
    
    var videosContainer = document.getElementById('youtubeVideos');
    var interestFinal = currentUser && currentUser.interest ? currentUser.interest : 'Web Development';
    
    var searchQueries = [];
    if (userProfile.skillLevel === 'Beginner') {
        searchQueries = [
            { name: interestFinal + ' Tutorial for Beginners', query: 'beginner ' + interestFinal },
            { name: interestFinal + ' Fundamentals', query: 'fundamentals ' + interestFinal }
        ];
    } else if (userProfile.skillLevel === 'Intermediate') {
        searchQueries = [
            { name: interestFinal + ' Advanced Tutorial', query: 'advanced ' + interestFinal },
            { name: 'Build Projects with ' + interestFinal, query: 'project based ' + interestFinal }
        ];
    } else {
        searchQueries = [
            { name: 'Expert ' + interestFinal + ' Tutorial', query: 'expert ' + interestFinal },
            { name: 'Master ' + interestFinal, query: 'complete ' + interestFinal + ' course' }
        ];
    }
    
    if (videosContainer) {
        var videosHtml = searchQueries.map(function(q) {
            return '<a href="https://www.youtube.com/results?search_query=' + encodeURIComponent(q.query) + '" target="_blank" class="resource-item">' +
                '<span class="resource-name">' + q.name + '</span>' +
                '<span class="resource-link">Watch →</span></a>';
        }).join('');
        
        videosContainer.innerHTML = videosHtml;
    }
}

function loadSearchIndex() {
    var interest = currentUser && currentUser.interest ? currentUser.interest : 'Web Development';
    var userProfile = getPersonalizationData();
    
    var resources = RESOURCES[interest] || RESOURCES['Web Development'];
    var news = NEWS[interest] || NEWS.default;
    var youtube = YOUTUBE[interest] || YOUTUBE.default;
    var library = LIBRARY[interest] || LIBRARY['Web Development'];
    
    var allItems = [];
    
    resources.platforms.forEach(function(p) {
        allItems.push({ name: p.name, type: 'Platform', link: p.link, level: userProfile.skillLevel });
    });
    resources.courses.forEach(function(c) {
        var level = userProfile.skillLevel === 'Beginner' ? 'Beginner' : userProfile.skillLevel === 'Intermediate' ? 'Intermediate' : 'Advanced';
        allItems.push({ name: c.name, type: 'Course - ' + level, link: c.link, level: level });
    });
    
    news.forEach(function(n) {
        allItems.push({ name: n.title, type: 'News', link: n.link, level: userProfile.skillLevel });
    });
    
    youtube.forEach(function(c) {
        allItems.push({ name: c.name, type: 'YouTube', link: c.channel, level: userProfile.skillLevel });
    });
    
    (library.pdfs || []).forEach(function(p) {
        allItems.push({ name: p.title, type: 'PDF', link: p.link, level: userProfile.skillLevel });
    });
    (library.videos || []).forEach(function(v) {
        allItems.push({ name: v.title, type: 'Video', link: v.link, level: userProfile.skillLevel });
    });
    (library.articles || []).forEach(function(a) {
        allItems.push({ name: a.title, type: 'Article', link: a.link, level: userProfile.skillLevel });
    });
    
    window.searchIndex = { all: allItems };
}

function performSearch(query) {
    var searchResults = document.getElementById('searchResults');
    if (!query || query.length < 2) {
        searchResults.innerHTML = '';
        searchResults.style.display = 'none';
        return;
    }
    
    var queryLower = query.toLowerCase();
    var results = [];
    
    if (window.searchIndex) {
        Object.keys(window.searchIndex).forEach(function(category) {
            window.searchIndex[category].forEach(function(item) {
                if (item.name.toLowerCase().indexOf(queryLower) !== -1) {
                    results.push({ name: item.name, type: item.type, link: item.link, category: category });
                }
            });
        });
    }
    
    if (results.length === 0) {
        searchResults.innerHTML = '<div class="search-no-results">No results found</div>';
    } else {
        searchResults.innerHTML = results.slice(0, 10).map(function(r) {
            return '<a href="' + r.link + '" target="_blank" class="search-result-item">' +
                '<span class="search-result-name">' + r.name + '</span>' +
                '<span class="search-result-type">' + r.type + '</span></a>';
        }).join('');
    }
    
    searchResults.style.display = 'block';
}

function loadTestSection() {
    var testContainer = document.getElementById('testContainer');
    if (!testContainer) return;
    
    var completedSkills = JSON.parse(localStorage.getItem('launchpath_completed_skills') || '[]');
    var interest = currentUser && currentUser.interest ? currentUser.interest : 'Web Development';
    var userProfile = getPersonalizationData();
    
    var userLevelBadge = '<div style="text-align: center; margin-bottom: 20px; padding: 16px; background: linear-gradient(135deg, #e0f2fe, #f0f9ff); border-radius: 12px;">' +
        '<span style="font-size: 24px;">' + (userProfile.skillLevel === 'Expert' ? '🏆' : userProfile.skillLevel === 'Advanced' ? '⭐' : userProfile.skillLevel === 'Intermediate' ? '📈' : '🌱') + '</span>' +
        '<div style="font-weight: 700; color: #0369a1; margin-top: 8px;">Current Level: ' + userProfile.skillLevel + '</div>' +
        '<div style="font-size: 14px; color: #64748b;">Average Score: ' + userProfile.avgScore + '% | Tests Taken: ' + userProfile.totalTests + '</div></div>';
    
    var dailyTestHtml = 
        '<div class="test-option-card" onclick="startDailyTest()">' +
        '<span class="test-icon">📝</span><h3>Daily Test</h3><p>10 questions to improve your ' + userProfile.skillLevel + ' level</p>' +
        '<span class="test-status">Take Daily to Improve</span></div>';
    
    var skillTestHtml = '';
    if (completedSkills.length > 0) {
        skillTestHtml = 
            '<div class="test-option-card" onclick="startSkillTest()">' +
            '<span class="test-icon">🏆</span><h3>Skill Completion Test</h3><p>50 questions on: ' + completedSkills.slice(0, 3).join(', ') + (completedSkills.length > 3 ? '...' : '') + '</p>' +
            '<span class="test-status">Available - ' + completedSkills.length + ' Skill(s) Completed</span></div>';
    } else {
        var unlockMessage = 'Complete courses in Library to unlock!';
        if (userProfile.avgScore >= 60) {
            unlockMessage = 'Score ' + (70 - userProfile.avgScore) + '% more in Daily Tests to unlock early!';
        }
        skillTestHtml = 
            '<div class="test-option-card" style="opacity: 0.7;">' +
            '<span class="test-icon">🏆</span><h3>Skill Completion Test</h3><p>' + unlockMessage + '</p>' +
            '<span class="test-status" style="background: #f3f4f6; color: #9ca3af;">Locked</span></div>';
    }
    
    var recommendationHtml = '<div style="margin-top: 24px; padding: 16px; background: linear-gradient(135deg, #fef3c7, #fde68a); border-radius: 12px;">' +
        '<span style="font-weight: 600; color: #92400e;">💡 Personalized Recommendation</span>' +
        '<p style="font-size: 14px; color: #78350f; margin-top: 8px;">';
    
    if (userProfile.skillLevel === 'Beginner') {
        recommendationHtml += 'Take Daily Tests regularly and mark courses as complete in Library. Your goal: reach 40% average to move to Intermediate!';
    } else if (userProfile.skillLevel === 'Intermediate') {
        recommendationHtml += 'Great progress! Focus on completing more courses and aim for 60% average to reach Advanced level.';
    } else if (userProfile.skillLevel === 'Advanced') {
        recommendationHtml += 'Excellent! You\'re ready for the Skill Completion Test. Complete it to earn certificates and apply for better internships!';
    } else {
        recommendationHtml += 'Master level achieved! Consider mentoring others and applying for senior internships.';
    }
    
    recommendationHtml += '</p></div>';
    
    testContainer.innerHTML = 
        userLevelBadge +
        '<div class="test-options">' + dailyTestHtml + skillTestHtml + '</div>' +
        recommendationHtml +
        '<div class="test-history"><h3>Your Test History</h3><div id="testHistoryContent"></div></div>';
    
    loadTestHistory();
}

function markSkillComplete(skillName) {
    var completedSkills = JSON.parse(localStorage.getItem('launchpath_completed_skills') || '[]');
    if (completedSkills.indexOf(skillName) === -1) {
        completedSkills.push(skillName);
        localStorage.setItem('launchpath_completed_skills', JSON.stringify(completedSkills));
        alert('🎉 Congratulations! You completed "' + skillName + '"! Now you can take the Skill Completion Test.');
        loadLibrarySection();
    } else {
        alert('This skill is already completed!');
    }
}

var currentTestQuestions = [];
var currentTestAnswers = [];
var testStartTime = null;

function startDailyTest() {
    var interest = currentUser && currentUser.interest ? currentUser.interest : 'Web Development';
    var questions = TEST_QUESTIONS && TEST_QUESTIONS[interest] ? TEST_QUESTIONS[interest] : getDefaultQuestions();
    currentTestQuestions = shuffleArray(questions.slice(0, 10));
    currentTestAnswers = [];
    testStartTime = Date.now();
    showTestModal(true);
    renderTestQuestion(0);
}

function startSkillTest() {
    var completedSkills = JSON.parse(localStorage.getItem('launchpath_completed_skills') || '[]');
    
    if (completedSkills.length === 0) {
        alert('Complete courses first to unlock Skill Completion Test!');
        return;
    }
    
    var interest = currentUser && currentUser.interest ? currentUser.interest : 'Web Development';
    var questions = TEST_QUESTIONS && TEST_QUESTIONS[interest] ? TEST_QUESTIONS[interest] : getDefaultQuestions();
    var repeated = [];
    for (var i = 0; i < 5; i++) {
        repeated = repeated.concat(questions);
    }
    currentTestQuestions = shuffleArray(repeated).slice(0, 50);
    currentTestAnswers = [];
    testStartTime = Date.now();
    showTestModal(true);
    renderTestQuestion(0);
}

function getDefaultQuestions() {
    return [
        { q: 'What is your learning goal?', options: ['Build career skills', 'Get a job', 'Learn new tech', 'Start a project'], correct: 0 },
        { q: 'How much time can you dedicate daily?', options: ['1-2 hours', '2-4 hours', '4+ hours', 'Weekends only'], correct: 0 },
        { q: 'What is your current skill level?', options: ['Beginner', 'Intermediate', 'Advanced', 'Expert'], correct: 0 },
        { q: 'Do you prefer theoretical or practical learning?', options: ['Theory', 'Practical', 'Both equally', 'Depends on topic'], correct: 1 },
        { q: 'What learning format do you prefer?', options: ['Videos', 'Articles', 'Interactive', 'Books'], correct: 0 },
        { q: 'Are you self-motivated or need guidance?', options: ['Very self-motivated', 'Somewhat self-motivated', 'Need some guidance', 'Need full guidance'], correct: 0 },
        { q: 'Do you prefer learning alone or in groups?', options: ['Alone', 'Sometimes group', 'Prefer groups', 'Either works'], correct: 0 },
        { q: 'How do you prefer to track progress?', options: ['Charts/graphs', 'Checklists', 'Mentor feedback', 'Projects'], correct: 0 },
        { q: 'What motivates you most?', options: ['Career growth', 'Problem solving', 'Building things', 'Helping others'], correct: 0 },
        { q: 'How do you handle difficulties?', options: ['Search online', 'Ask others', 'Keep trying', 'Take a break'], correct: 2 }
    ];
}

function shuffleArray(array) {
    for (var i = array.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    return array;
}

function renderTestQuestion(index) {
    var question = currentTestQuestions[index];
    var testContent = document.getElementById('testContent');
    if (!testContent) return;
    
    var progress = ((index + 1) / currentTestQuestions.length) * 100;
    
    var optionsHtml = question.options.map(function(opt, i) {
        return '<div class="test-option' + (currentTestAnswers[index] === i ? ' selected' : '') + '" onclick="selectAnswer(' + index + ', ' + i + ')">' +
            '<span class="option-letter">' + String.fromCharCode(65 + i) + '</span>' +
            '<span class="option-text">' + opt + '</span></div>';
    }).join('');
    
    var navButtons = '';
    if (index > 0) {
        navButtons += '<button class="btn btn-secondary" onclick="prevTestQuestion()">Previous</button>';
    }
    if (index < currentTestQuestions.length - 1) {
        navButtons += '<button class="btn btn-primary" onclick="nextTestQuestion()">Next</button>';
    } else {
        navButtons += '<button class="btn btn-success" onclick="submitTest()">Submit Test</button>';
    }
    
    testContent.innerHTML = 
        '<div class="test-progress-bar"><div class="test-progress-fill" style="width: ' + progress + '%"></div></div>' +
        '<div class="test-question-number">Question ' + (index + 1) + ' of ' + currentTestQuestions.length + '</div>' +
        '<div class="test-question-text">' + question.q + '</div>' +
        '<div class="test-options-grid">' + optionsHtml + '</div>' +
        '<div class="test-nav-buttons">' + navButtons + '</div>';
}

function selectAnswer(qIndex, optionIndex) {
    currentTestAnswers[qIndex] = optionIndex;
    renderTestQuestion(qIndex);
}

function nextTestQuestion() {
    var currentIndex = parseInt(document.querySelector('.test-question-number').textContent.match(/\d+/)[0]) - 1;
    if (currentIndex < currentTestQuestions.length - 1) {
        renderTestQuestion(currentIndex + 1);
    }
}

function prevTestQuestion() {
    var currentIndex = parseInt(document.querySelector('.test-question-number').textContent.match(/\d+/)[0]) - 1;
    if (currentIndex > 0) {
        renderTestQuestion(currentIndex - 1);
    }
}

function submitTest() {
    var correct = 0;
    currentTestQuestions.forEach(function(q, i) {
        if (currentTestAnswers[i] === q.correct) correct++;
    });
    
    var score = Math.round((correct / currentTestQuestions.length) * 100);
    var timeTaken = Math.round((Date.now() - testStartTime) / 1000);
    var isSkillTest = currentTestQuestions.length > 10;
    
    var result = {
        type: isSkillTest ? 'Skill Completion' : 'Daily',
        score: score,
        correct: correct,
        total: currentTestQuestions.length,
        time: timeTaken,
        date: new Date().toISOString(),
        interest: currentUser && currentUser.interest ? currentUser.interest : 'Web Development'
    };
    
    saveTestResult(result);
    showTestModal(false);
    showTestResult(result);
}

function showTestResult(result) {
    var testContainer = document.getElementById('testContainer');
    if (!testContainer) return;
    
    var analysis = '';
    if (result.score >= 70) {
        analysis = '<div class="test-analysis"><h4>🌟 Strengths</h4><p>You demonstrated strong understanding in ' + result.interest + '!</p>' +
            (result.score >= 90 ? '<p class="certificate-hint">🏆 Outstanding! You may be eligible for a skill certificate!</p>' : '') + '</div>';
    } else if (result.score >= 50) {
        analysis = '<div class="test-analysis"><h4>📈 Areas to Improve</h4><p>Focus on: Review fundamentals, Practice more exercises, Watch tutorial videos.</p></div>';
    } else {
        analysis = '<div class="test-analysis"><h4>💪 Let\'s Improve!</h4><p>Start with basic concepts, Use Library section, Practice daily.</p></div>';
    }
    
    var mins = Math.floor(result.time / 60);
    var secs = result.time % 60;
    var timeStr = mins + ':' + (secs < 10 ? '0' : '') + secs;
    
    testContainer.innerHTML = 
        '<div class="test-result-card">' +
        '<div class="result-score-display">' + result.score + '%</div>' +
        '<div class="result-label">' + (result.score >= 70 ? 'Great Job!' : result.score >= 50 ? 'Good Progress!' : 'Keep Practicing!') + '</div>' +
        '<div class="result-stats">' +
        '<div class="stat-item"><span class="stat-num">' + result.correct + '</span><span class="stat-label">Correct</span></div>' +
        '<div class="stat-item"><span class="stat-num">' + (result.total - result.correct) + '</span><span class="stat-label">Wrong</span></div>' +
        '<div class="stat-item"><span class="stat-num">' + timeStr + '</span><span class="stat-label">Time</span></div></div>' +
        analysis + '<button class="btn btn-primary" onclick="loadTestSection()">Back to Tests</button></div>';
}

var TEST_QUESTIONS = {};

function saveTestResult(result) {
    var key = result.type === 'Skill Completion' ? 'launchpath_skill_tests' : 'launchpath_daily_tests';
    var results = JSON.parse(localStorage.getItem(key) || '[]');
    results.push({ id: Date.now(), score: result.score, correct: result.correct, total: result.total, time: result.time, date: result.date, interest: result.interest, type: result.type });
    localStorage.setItem(key, JSON.stringify(results));
    
    if (result.type === 'Skill Completion' && result.score >= 70) {
        generateCertificate(result);
    }
}

function generateCertificate(result) {
    var certificates = JSON.parse(localStorage.getItem('launchpath_certificates') || '[]');
    var cert = {
        id: Date.now(),
        type: 'Skill Completion',
        skill: result.interest,
        score: result.score,
        date: result.date,
        certificateId: 'LP-' + Date.now().toString(36).toUpperCase()
    };
    certificates.push(cert);
    localStorage.setItem('launchpath_certificates', JSON.stringify(certificates));
}

function loadTestHistory() {
    var dailyTests = JSON.parse(localStorage.getItem('launchpath_daily_tests') || '[]');
    var skillTests = JSON.parse(localStorage.getItem('launchpath_skill_tests') || '[]');
    
    var allTests = dailyTests.concat(skillTests).sort(function(a, b) { return new Date(b.date) - new Date(a.date); }).slice(0, 10);
    
    var historyContent = document.getElementById('testHistoryContent');
    if (!historyContent) return;
    
    if (allTests.length === 0) {
        historyContent.innerHTML = '<p class="empty-state">No tests taken yet. Start your first test!</p>';
    } else {
        historyContent.innerHTML = allTests.map(function(t) {
            var color = t.score >= 70 ? 'var(--success)' : t.score >= 50 ? 'var(--warning)' : 'var(--danger)';
            return '<div class="history-item"><div><span class="history-type">' + t.type + '</span><span class="history-date">' + new Date(t.date).toLocaleDateString() + '</span></div><span class="history-score" style="color: ' + color + '">' + t.score + '%</span></div>';
        }).join('');
    }
}

function showTestModal(show) {
    var modal = document.getElementById('testModal');
    if (modal) {
        modal.style.display = show ? 'flex' : 'none';
        document.body.style.overflow = show ? 'hidden' : 'auto';
    }
}

function loadLibrarySection() {
    var interest = currentUser && currentUser.interest ? currentUser.interest : 'Web Development';
    var library = LIBRARY[interest] || LIBRARY['Web Development'];
    var completedSkills = JSON.parse(localStorage.getItem('launchpath_completed_skills') || '[]');
    
    var libraryContainer = document.getElementById('libraryContainer');
    if (!libraryContainer) return;
    
    var pdfsHtml = library.pdfs ? library.pdfs.map(function(p, index) {
        var isCompleted = completedSkills.indexOf(p.title) !== -1;
        var btnHtml = isCompleted ? 
            '<span class="completed-badge">✓ Completed</span>' : 
            '<button class="complete-btn" onclick="event.preventDefault(); markSkillComplete(\'' + p.title + '\')">Mark Complete</button>';
        return '<a href="' + p.link + '" target="_blank" class="library-item">' +
            '<span class="library-icon">📄</span><div class="library-info"><span class="library-name">' + p.title + '</span><span class="library-type">' + (p.type || 'PDF') + '</span></div><span class="library-link">' + btnHtml + '</span></a>';
    }).join('') : '<p style="color: var(--gray);">No PDFs available</p>';
    
    var videosHtml = library.videos ? library.videos.map(function(v, index) {
        var isCompleted = completedSkills.indexOf(v.title) !== -1;
        var btnHtml = isCompleted ? 
            '<span class="completed-badge">✓ Completed</span>' : 
            '<button class="complete-btn" onclick="event.preventDefault(); markSkillComplete(\'' + v.title + '\')">Mark Complete</button>';
        return '<a href="' + v.link + '" target="_blank" class="library-item">' +
            '<span class="library-icon">▶️</span><div class="library-info"><span class="library-name">' + v.title + '</span><span class="library-type">' + v.channel + '</span></div><span class="library-link">' + btnHtml + '</span></a>';
    }).join('') : '<p style="color: var(--gray);">No videos available</p>';
    
    var articlesHtml = library.articles ? library.articles.map(function(a, index) {
        var isCompleted = completedSkills.indexOf(a.title) !== -1;
        var btnHtml = isCompleted ? 
            '<span class="completed-badge">✓ Completed</span>' : 
            '<button class="complete-btn" onclick="event.preventDefault(); markSkillComplete(\'' + a.title + '\')">Mark Complete</button>';
        return '<a href="' + a.link + '" target="_blank" class="library-item">' +
            '<span class="library-icon">📖</span><div class="library-info"><span class="library-name">' + a.title + '</span><span class="library-type">Article</span></div><span class="library-link">' + btnHtml + '</span></a>';
    }).join('') : '<p style="color: var(--gray);">No articles available</p>';
    
    libraryContainer.innerHTML = 
        '<div class="library-section"><h3>📚 PDFs & Documentation</h3><div class="library-items">' + pdfsHtml + '</div></div>' +
        '<div class="library-section"><h3>🎥 Video Tutorials</h3><div class="library-items">' + videosHtml + '</div></div>' +
        '<div class="library-section"><h3>📰 Articles & Blogs</h3><div class="library-items">' + articlesHtml + '</div></div>';
}

var AI_CHAT_RESPONSES = {
    career: [
        { 
            answer: 'Based on your interest in {interest}, here are some promising career paths:', 
            details: [
                '→ {role1} - Great starting point with high demand',
                '→ {role2} - Growth potential in 2-3 years',
                '→ Consider certifications to boost your profile'
            ],
            links: [
                { text: 'Browse {interest} Jobs on LinkedIn', url: 'https://www.linkedin.com/jobs' },
                { text: 'Explore Career Paths', url: 'https://www.coursera.org/careers' }
            ]
        },
        {
            answer: 'Your career in {interest} can follow this path:',
            details: [
                '📍 Entry Level (0-2 yrs): Junior {role1}',
                '📍 Mid Level (2-5 yrs): {role1} or {role2}',
                '📍 Senior Level (5+ yrs): Tech Lead or Manager'
            ],
            links: [
                { text: 'Career Growth Guide', url: 'https://www.linkedin.com/learning/' }
            ]
        }
    ],
    skills: [
        {
            answer: 'Essential skills for {interest}:',
            details: [
                '1️⃣ Core Fundamentals - Master the basics first',
                '2️⃣ Problem Solving - Practice daily coding challenges',
                '3️⃣ Communication - Explain your work clearly',
                '4️⃣ Tools & Frameworks - Stay updated with latest tech'
            ],
            links: [
                { text: 'Practice {interest} Skills', url: 'https://www.freecodecamp.org' },
                { text: 'View Learning Paths', url: 'https://www.codecademy.com' }
            ]
        },
        {
            answer: 'To master {interest}, follow this progression:',
            details: [
                '🔹 Week 1-4: Learn fundamentals and basics',
                '🔹 Week 5-8: Build 2-3 small projects',
                '🔹 Week 9-12: Learn advanced concepts',
                '🔹 Ongoing: Contribute to open source'
            ],
            links: [
                { text: 'Full {interest} Course', url: 'https://www.coursera.org/browse/{interest.toLowerCase().replace(" ", "-")}' }
            ]
        }
    ],
    learning: [
        {
            answer: 'Best learning resources for {interest}:',
            details: [
                '📚 Structured Courses: Coursera, Udemy, freeCodeCamp',
                '🎥 YouTube: Traversy Media, freeCodeCamp, The Net Ninja',
                '📖 Documentation: MDN, Official docs',
                '💻 Practice: LeetCode, HackerRank, Project-based learning'
            ],
            links: [
                { text: 'freeCodeCamp {interest}', url: 'https://www.freecodecamp.org' },
                { text: 'Coursera {interest} Courses', url: 'https://www.coursera.org/browse/{interest.toLowerCase().replace(" ", "-")}' }
            ]
        },
        {
            answer: 'Your learning roadmap for {interest}:',
            details: [
                'Step 1: Start with fundamentals (2-4 weeks)',
                'Step 2: Build your first project (4-6 weeks)',
                'Step 3: Learn advanced topics (6-8 weeks)',
                'Step 4: Create a portfolio and apply for jobs'
            ],
            links: [
                { text: 'Project Ideas', url: 'https://github.com' },
                { text: 'Build Portfolio', url: 'https://www.linkedin.com' }
            ]
        }
    ],
    jobs: [
        {
            answer: 'Top job platforms for {interest} careers:',
            details: [
                '💼 LinkedIn - Most jobs, network with recruiters',
                '💼 Indeed - Apply to multiple positions easily',
                '💼 Glassdoor - Salary research and company reviews',
                '💼 Naukri - India-specific opportunities'
            ],
            links: [
                { text: 'Search Jobs on LinkedIn', url: 'https://www.linkedin.com/jobs' },
                { text: 'Search on Indeed', url: 'https://www.indeed.com' },
                { text: 'Check Glassdoor Salaries', url: 'https://www.glassdoor.com' }
            ]
        },
        {
            answer: 'Tips to get hired in {interest}:',
            details: [
                '✅ Build 3-4 strong portfolio projects',
                '✅ Contribute to open source',
                '✅ Practice coding interviews daily',
                '✅ Network on LinkedIn and GitHub',
                '✅ Prepare technical + behavioral questions'
            ],
            links: [
                { text: 'Interview Prep on LeetCode', url: 'https://leetcode.com' },
                { text: 'Resume Building Tips', url: 'https://www.linkedin.com' }
            ]
        }
    ],
    internship: [
        {
            answer: 'Best platforms to find {interest} internships:',
            details: [
                '🎯 Internshala - India\'s #1 internship platform',
                '🎯 LinkedIn - Company direct postings',
                '🎯 LetsGrowMore - Skills-based internships',
                '🎯 Company career pages - Google, Microsoft, etc.'
            ],
            links: [
                { text: 'Search Internships on Internshala', url: 'https://internshala.com' },
                { text: 'Google Internships', url: 'https://careers.google.com' },
                { text: 'Microsoft Internships', url: 'https://careers.microsoft.com' }
            ]
        },
        {
            answer: 'How to land your first {interest} internship:',
            details: [
                '📝 Build 2-3 projects for your portfolio',
                '📝 Create a professional resume',
                '📝 Apply at least 2 months before',
                '📝 Prepare for basic technical questions',
                '📝 Follow up with companies'
            ],
            links: [
                { text: 'Internship Tips', url: 'https://internshala.com' }
            ]
        }
    ],
    salary: [
        {
            answer: 'Salary trends for {interest} in 2026:',
            details: [
                '💰 Entry Level: ₹3-6 LPA (India) / $50-80K (US)',
                '💰 Mid Level: ₹8-15 LPA / $80-120K',
                '💰 Senior Level: ₹20-35 LPA / $130-200K',
                '📈 Demand is HIGH - salaries increasing 10-15% yearly'
            ],
            links: [
                { text: 'Check Salaries on Glassdoor', url: 'https://www.glassdoor.com' },
                { text: 'Salary Negotiation Tips', url: 'https://www.linkedin.com' }
            ]
        }
    ],
    tools: [
        {
            answer: 'Essential tools for {interest}:',
            details: [
                '🛠 Version Control: Git & GitHub',
                '🛠 IDE: VS Code (recommended)',
                '🛠 Collaboration: Slack, Notion',
                '🛠 Testing: Jest, Cypress'
            ],
            links: [
                { text: 'Download VS Code', url: 'https://code.visualstudio.com' },
                { text: 'Learn Git', url: 'https://git-scm.com' }
            ]
        }
    ],
    interview: [
        {
            answer: 'Interview preparation for {interest}:',
            details: [
                '📋 Technical: Problem-solving, Data Structures',
                '📋 Projects: Be ready to explain your portfolio',
                '📋 Behavioral: "Tell me about yourself"',
                '📋 Company Research: Know their products & culture'
            ],
            links: [
                { text: 'Practice on LeetCode', url: 'https://leetcode.com' },
                { text: 'Mock Interviews', url: 'https://pramp.com' }
            ]
        }
    ],
    default: [
        {
            answer: 'Great question! Here\'s some guidance for you:',
            details: [
                '💡 Focus on practical projects over theory',
                '💡 Consistent daily practice beats weekend marathons',
                '💡 Join communities - learning is faster together',
                '💡 Build a portfolio to showcase your skills'
            ],
            links: [
                { text: 'Start Learning', url: 'https://www.freecodecamp.org' },
                { text: 'Join Developer Community', url: 'https://dev.to' }
            ]
        },
        {
            answer: 'Let me help you with that!',
            details: [
                '📌 First, identify your specific interest within {interest}',
                '📌 Then, find the right learning resource',
                '📌 Finally, practice with real projects',
                '📌 Feel free to ask more specific questions!'
            ],
            links: [
                { text: 'Explore All Courses', url: 'https://www.coursera.org' }
            ]
        }
    ]
};

function generateSmartResponse(userMessage) {
    var interest = currentUser && currentUser.interest ? currentUser.interest : 'Web Development';
    var messageLower = userMessage.toLowerCase();
    var category = 'default';
    
    if (messageLower.indexOf('career') !== -1 || messageLower.indexOf('job') !== -1 || messageLower.indexOf('role') !== -1 || messageLower.indexOf('future') !== -1 || messageLower.indexOf('opportunity') !== -1) category = 'career';
    else if (messageLower.indexOf('skill') !== -1 || messageLower.indexOf('learn') !== -1 || messageLower.indexOf('practice') !== -1 || messageLower.indexOf('master') !== -1 || messageLower.indexOf('improve') !== -1) category = 'skills';
    else if (messageLower.indexOf('study') !== -1 || messageLower.indexOf('tutorial') !== -1 || messageLower.indexOf('course') !== -1 || messageLower.indexOf('how to') !== -1 || messageLower.indexOf('teach') !== -1 || messageLower.indexOf('start') !== -1) category = 'learning';
    else if (messageLower.indexOf('internship') !== -1 || messageLower.indexOf('intern') !== -1 || messageLower.indexOf('fresher') !== -1 || messageLower.indexOf('entry level') !== -1) category = 'internship';
    else if (messageLower.indexOf('salary') !== -1 || messageLower.indexOf('package') !== -1 || messageLower.indexOf('pay') !== -1 || messageLower.indexOf('earn') !== -1 || messageLower.indexOf('stipend') !== -1) category = 'salary';
    else if (messageLower.indexOf('tool') !== -1 || messageLower.indexOf('software') !== -1 || messageLower.indexOf('language') !== -1 || messageLower.indexOf('framework') !== -1) category = 'tools';
    else if (messageLower.indexOf('interview') !== -1 || messageLower.indexOf('resume') !== -1 || messageLower.indexOf('cv') !== -1 || messageLower.indexOf('placement') !== -1 || messageLower.indexOf('campus') !== -1) category = 'interview';
    else if (messageLower.indexOf('job') !== -1) category = 'jobs';
    
    var responses = AI_CHAT_RESPONSES[category] || AI_CHAT_RESPONSES.default;
    var selected = responses[Math.floor(Math.random() * responses.length)];
    
    var roles = {
        'Web Development': 'Frontend Developer, Full Stack Developer',
        'App Development': 'Mobile App Developer, iOS Developer',
        'Data Science': 'Data Analyst, Data Scientist',
        'Artificial Intelligence': 'ML Engineer, AI Researcher',
        'Machine Learning': 'ML Engineer, Data Scientist',
        'Cloud Computing': 'Cloud Engineer, DevOps Engineer',
        'Cyber Security': 'Security Analyst, Ethical Hacker',
        'DevOps': 'DevOps Engineer, Site Reliability Engineer',
        'Blockchain': 'Blockchain Developer, Smart Contract Developer'
    };
    
    var roleList = roles[interest] || 'Developer';
    var role1 = roleList.split(', ')[0];
    var role2 = roleList.split(', ')[1] || roleList.split(', ')[0];
    
    var answer = selected.answer.replace(/{interest}/g, interest).replace(/{role1}/g, role1).replace(/{role2}/g, role2);
    
    var detailsHtml = selected.details.map(function(d) {
        var detail = d.replace(/{interest}/g, interest).replace(/{role1}/g, role1).replace(/{role2}/g, role2);
        return '<li>' + detail + '</li>';
    }).join('');
    
    var linksHtml = '';
    if (selected.links && selected.links.length > 0) {
        linksHtml = '<div class="ai-response-links"><span>🔗 Learn More:</span><div class="ai-links-container">' + 
            selected.links.map(function(l) {
                var url = l.url.replace(/{interest\.toLowerCase\.replace\(" ", "-"\)}/g, interest.toLowerCase().replace(/ /g, '-'));
                return '<a href="' + url + '" target="_blank" class="ai-link-btn">' + l.text + '</a>';
            }).join('') + 
            '</div></div>';
    }
    
    var html = '<div class="ai-response-main">' + answer + '</div>';
    html += '<ul class="ai-response-details">' + detailsHtml + '</ul>';
    html += linksHtml;
    
    return html;
}

function initChatbot() {
    var chatInput = document.getElementById('chatInput');
    var sendBtn = document.getElementById('sendChatBtn');
    
    if (chatInput && sendBtn) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendChatMessage();
        });
        sendBtn.addEventListener('click', sendChatMessage);
    }
}

function sendChatMessage() {
    var input = document.getElementById('chatInput');
    var message = input.value.trim();
    if (!message) return;
    
    addChatMessage('user', message);
    input.value = '';
    
    setTimeout(function() {
        generateAIResponse(message);
    }, 500);
}

function addChatMessage(sender, message) {
    var chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    var messageDiv = document.createElement('div');
    messageDiv.className = 'chat-message ' + sender;
    messageDiv.innerHTML = '<div class="message-content">' + message + '</div><div class="message-time">' + new Date().toLocaleTimeString() + '</div>';
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateAIResponse(userMessage) {
    var interest = currentUser && currentUser.interest ? currentUser.interest : 'Web Development';
    var messageLower = userMessage.toLowerCase();
    
    var category = 'default';
    if (messageLower.indexOf('career') !== -1 || messageLower.indexOf('job') !== -1 || messageLower.indexOf('role') !== -1) category = 'career';
    else if (messageLower.indexOf('skill') !== -1 || messageLower.indexOf('learn') !== -1 || messageLower.indexOf('practice') !== -1) category = 'skills';
    else if (messageLower.indexOf('study') !== -1 || messageLower.indexOf('tutorial') !== -1 || messageLower.indexOf('course') !== -1) category = 'learning';
    else if (messageLower.indexOf('internship') !== -1 || messageLower.indexOf('intern') !== -1) category = 'internship';
    
    var responses = AI_CHAT_RESPONSES[category] || AI_CHAT_RESPONSES.default;
    var response = responses[Math.floor(Math.random() * responses.length)];
    
    var roles = {
        'Web Development': 'Frontend Developer, Full Stack Developer',
        'Data Science': 'Data Analyst, Data Scientist',
        'Artificial Intelligence': 'ML Engineer, AI Researcher',
        'Mobile Development': 'Mobile App Developer, iOS Developer',
        'Cloud Computing': 'Cloud Engineer, DevOps Engineer',
        'Cybersecurity': 'Security Analyst, Ethical Hacker',
        'DevOps': 'DevOps Engineer, Site Reliability Engineer',
        'Blockchain': 'Blockchain Developer, Smart Contract Developer'
    };
    
    var roleList = roles[interest] || 'Developer';
    response = response.replace(/{interest}/g, interest);
    response = response.replace(/{role1}/g, roleList.split(', ')[0]);
    response = response.replace(/{role2}/g, roleList.split(', ')[1] || roleList.split(', ')[0]);
    
    var sources = 'Source: Based on your profile in ' + interest + '. ' + (new Date().toLocaleDateString());
    
    addChatMessage('ai', response + '<div class="message-sources">' + sources + '</div>');
    
    saveChatHistory({ role: 'user', content: message, time: new Date().toISOString() });
    saveChatHistory({ role: 'ai', content: response, time: new Date().toISOString() });
}

function saveChatHistory(message) {
    var history = JSON.parse(localStorage.getItem('launchpath_chat_history') || '[]');
    history.push(message);
    if (history.length > 100) history.shift();
    localStorage.setItem('launchpath_chat_history', JSON.stringify(history));
}

function loadChatHistory() {
    var chatMessages = document.getElementById('chatMessages');
    var history = JSON.parse(localStorage.getItem('launchpath_chat_history') || '[]');
    
    if (chatMessages) {
        chatMessages.innerHTML = history.map(function(m) {
            return '<div class="chat-message ' + m.role + '"><div class="message-content">' + m.content + '</div><div class="message-time">' + new Date(m.time).toLocaleTimeString() + '</div></div>';
        }).join('');
        
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

function checkReminders() {
    var reminders = [];
    var dailyTests = JSON.parse(localStorage.getItem('launchpath_daily_tests') || '[]');
    var lastTest = dailyTests[dailyTests.length - 1];
    
    if (!lastTest || new Date(lastTest.date).toDateString() !== new Date().toDateString()) {
        reminders.push({ type: 'test', message: 'Daily test available! Test your skills today.' });
    }
    
    var badge = document.getElementById('reminderBadge');
    if (badge) {
        if (reminders.length > 0) {
            badge.style.display = 'inline-flex';
            badge.textContent = reminders.length;
        } else {
            badge.style.display = 'none';
        }
    }
    
    if (reminders.length > 0) {
        showReminderNotification(reminders);
    }
}

function showReminderNotification(reminders) {
    var existing = document.querySelector('.reminder-notification');
    if (existing) existing.remove();
    
    var notification = document.createElement('div');
    notification.className = 'reminder-notification';
    notification.innerHTML = 
        '<div class="reminder-header"><span>🔔 Reminders</span><button onclick="this.parentElement.parentElement.remove()">×</button></div>' +
        reminders.map(function(r) { return '<div class="reminder-item">' + r.message + '</div>'; }).join('');
    document.body.appendChild(notification);
    
    setTimeout(function() { notification.remove(); }, 8000);
}

document.addEventListener('DOMContentLoaded', function() {
    loadDashboard();
    
    var searchInput = document.getElementById('globalSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) { performSearch(e.target.value); });
        searchInput.addEventListener('blur', function() {
            setTimeout(function() {
                var results = document.getElementById('searchResults');
                if (results) results.style.display = 'none';
            }, 200);
        });
    }
});

// Section Search Function
function searchInSection(query) {
    var activeTab = document.querySelector('.dashboard-content.active');
    if (!activeTab) return;
    
    var items = activeTab.querySelectorAll('.resource-item, .news-item, .library-item');
    var searchTerm = query.toLowerCase();
    
    if (!searchTerm) {
        items.forEach(function(item) {
            item.style.display = '';
        });
        return;
    }
    
    items.forEach(function(item) {
        var text = item.textContent.toLowerCase();
        if (text.indexOf(searchTerm) !== -1) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
}

// AI Assistant Functions
function openAIAssistant() {
    var popup = document.getElementById('aiPopup');
    if (popup) {
        popup.style.display = 'flex';
    }
}

function closeAIAssistant() {
    var popup = document.getElementById('aiPopup');
    if (popup) {
        popup.style.display = 'none';
    }
}

function sendAIPopupMessage() {
    var input = document.getElementById('aiPopupInput');
    var message = input.value.trim();
    if (!message) return;
    
    var messagesContainer = document.getElementById('aiPopupMessages');
    
    var userMsg = document.createElement('div');
    userMsg.className = 'ai-message user';
    userMsg.innerHTML = '<div class="ai-message-content">' + message + '</div>';
    messagesContainer.appendChild(userMsg);
    
    input.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    setTimeout(function() {
        generateAIResponseForPopup(message);
    }, 500);
}

function generateAIResponseForPopup(userMessage) {
    var interest = currentUser && currentUser.interest ? currentUser.interest : 'Web Development';
    
    var responseHtml = generateSmartResponse(userMessage);
    
    var messagesContainer = document.getElementById('aiPopupMessages');
    var aiMsg = document.createElement('div');
    aiMsg.className = 'ai-message ai';
    aiMsg.innerHTML = responseHtml;
    messagesContainer.appendChild(aiMsg);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    saveChatHistory({ role: 'user', content: message, time: new Date().toISOString() });
    saveChatHistory({ role: 'ai', content: 'Response with links', time: new Date().toISOString() });
}

function openAIChatPage() {
    closeAIAssistant();
    var chatPage = document.getElementById('aiChatPage');
    if (chatPage) {
        chatPage.style.display = 'block';
        loadAIChatHistory();
    }
}

function closeAIChatPage() {
    var chatPage = document.getElementById('aiChatPage');
    if (chatPage) {
        chatPage.style.display = 'none';
    }
}

function sendAIChatMessage() {
    var input = document.getElementById('aiChatInput');
    var message = input.value.trim();
    if (!message) return;
    
    var messagesContainer = document.getElementById('aiChatMessages');
    
    var userMsg = document.createElement('div');
    userMsg.className = 'ai-message user';
    userMsg.innerHTML = '<div class="ai-message-content">' + message + '</div><div class="ai-message-time">You</div>';
    messagesContainer.appendChild(userMsg);
    
    input.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    setTimeout(function() {
        generateAIResponseForChat(message);
    }, 500);
}

function generateAIResponseForChat(userMessage) {
    var interest = currentUser && currentUser.interest ? currentUser.interest : 'Web Development';
    
    var responseHtml = generateSmartResponse(userMessage);
    
    var sources = '<div class="ai-message-sources">📚 Based on your ' + interest + ' profile</div>';
    
    var messagesContainer = document.getElementById('aiChatMessages');
    var aiMsg = document.createElement('div');
    aiMsg.className = 'ai-message ai';
    aiMsg.innerHTML = responseHtml + sources;
    messagesContainer.appendChild(aiMsg);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    saveChatHistory({ role: 'user', content: message, time: new Date().toISOString() });
    saveChatHistory({ role: 'ai', content: response, time: new Date().toISOString() });
}

function loadAIChatHistory() {
    var chatMessages = document.getElementById('aiChatMessages');
    var history = JSON.parse(localStorage.getItem('launchpath_chat_history') || '[]');
    
    if (chatMessages && history.length > 0) {
        chatMessages.innerHTML = history.map(function(m) {
            var timeLabel = m.role === 'user' ? 'You' : 'LaunchPath AI';
            return '<div class="ai-message ' + m.role + '"><div class="ai-message-content">' + m.content + '</div><div class="ai-message-time">' + timeLabel + '</div></div>';
        }).join('');
        
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}