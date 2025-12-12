import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import AgentSelector from './components/AgentSelector';
import CodeEditor from './components/CodeEditor';
import AgentThoughts from './components/AgentThoughts';
import ActivityTabs from './components/ActivityTabs';
import AgentChat from './components/AgentChat';
import TaskProgress from './components/TaskProgress';
import MetricsPanel from './components/MetricsPanel';
import InterventionControls from './components/InterventionControls';
import ProjectInput from './components/ProjectInput';
import Scene3D from '../../components/three/Scene3D';

const AgentWorkspace = () => {
    const [selectedAgent, setSelectedAgent] = useState(null);
    const [activeTab, setActiveTab] = useState('project-setup');
    const [isTyping, setIsTyping] = useState(false);
    const [messages, setMessages] = useState([]);
    const [interventions, setInterventions] = useState([]);
    const [isProjectLoading, setIsProjectLoading] = useState(false);
    const [currentProject, setCurrentProject] = useState(null);

    // Mock data for agents
    const agents = [
        {
            id: 1,
            name: "CodeCraft AI",
            role: "Senior Developer",
            status: "active",
            icon: "Code",
            specialization: "Frontend Development"
        },
        {
            id: 2,
            name: "ReviewBot Pro",
            role: "Code Reviewer",
            status: "active",
            icon: "Eye",
            specialization: "Code Quality"
        },
        {
            id: 3,
            name: "TestMaster AI",
            role: "QA Engineer",
            status: "idle",
            icon: "TestTube",
            specialization: "Test Automation"
        },
        {
            id: 4,
            name: "DevOps Sage",
            role: "DevOps Engineer",
            status: "active",
            icon: "Server",
            specialization: "CI/CD Pipeline"
        }
    ];

    // Mock code being written
    const currentCode = `import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const UserDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('/api/users');
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchUsers();
  }, []);
  
  if (loading) {
    return <div className="loading-spinner">Loading...</div>;
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="dashboard-container"
    >
      <h1>User Dashboard</h1>
      <div className="user-grid">
        {users.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </motion.div>
  );
};

export default UserDashboard;`;

    // Mock agent thoughts
    const agentThoughts = [
        {
            type: "analysis",
            content: "Analyzing the user dashboard requirements. Need to implement responsive grid layout with proper loading states and error handling.",
            timestamp: "16:45:23",
            codeSnippet: "const [loading, setLoading] = useState(true);"
        },
        {
            type: "decision",
            content: "Choosing React hooks pattern over class components for better performance and cleaner code. Adding Framer Motion for smooth animations.",
            timestamp: "16:46:15"
        },
        {
            type: "implementation",
            content: "Implementing async data fetching with proper error boundaries. Using try-catch for robust error handling.",
            timestamp: "16:47:02",
            codeSnippet: "const response = await fetch('/api/users');"
        },
        {
            type: "review",
            content: "Code looks good so far. Need to add PropTypes validation and consider memoization for the UserCard component to prevent unnecessary re-renders.",
            timestamp: "16:47:45"
        }
    ];

    // Mock tasks
    const tasks = [
        {
            title: "Implement User Dashboard",
            description: "Create responsive dashboard with user management features",
            status: "in-progress",
            priority: "high",
            estimatedTime: "2.5 hrs",
            assignee: "CodeCraft AI",
            progress: 65
        },
        {
            title: "Add Authentication Logic",
            description: "Implement JWT-based authentication system",
            status: "pending",
            priority: "high",
            estimatedTime: "3 hrs",
            assignee: "CodeCraft AI",
            progress: 0
        },
        {
            title: "Write Unit Tests",
            description: "Create comprehensive test suite for dashboard components",
            status: "pending",
            priority: "medium",
            estimatedTime: "1.5 hrs",
            assignee: "TestMaster AI",
            progress: 0
        },
        {
            title: "Code Review - Dashboard",
            description: "Review dashboard implementation for best practices",
            status: "completed",
            priority: "medium",
            estimatedTime: "30 mins",
            assignee: "ReviewBot Pro",
            progress: 100
        }
    ];

    // Mock metrics
    const metrics = {
        codeQuality: 8.7,
        linesWritten: 1247,
        testsPassed: 23,
        totalTests: 28,
        techDebt: 4.2,
        productivity: 87
    };

    // Mock activity counts - updated with new project-setup tab
    const activities = {
        'project-setup': 1,
        coding: 3,
        review: 2,
        testing: 1,
        docs: 1
    };

    // Mock chat messages
    const initialMessages = [
        {
            sender: "agent",
            agentName: "CodeCraft AI",
            content: "Starting implementation of the user dashboard component. I\'ll focus on responsive design and proper state management.",
            timestamp: "16:42:15"
        },
        {
            sender: "agent",
            agentName: "ReviewBot Pro",
            content: "I've reviewed the authentication module. Looks good overall, but consider adding rate limiting for login attempts.",
            timestamp: "16:43:30"
        },
        {
            sender: "user",
            content: "Great work! Please prioritize the dashboard completion and ensure mobile responsiveness.",
            timestamp: "16:44:12"
        }
    ];

    useEffect(() => {
        setSelectedAgent(agents?.[0]);
        setMessages(initialMessages);

        // Simulate typing effect
        const typingInterval = setInterval(() => {
            setIsTyping(prev => !prev);
        }, 8000);

        return () => clearInterval(typingInterval);
    }, []);

    const handleAgentSelect = (agent) => {
        setSelectedAgent(agent);
    };

    const handleSendMessage = (message) => {
        const newMessage = {
            sender: "user",
            content: message,
            timestamp: new Date()?.toLocaleTimeString()
        };
        setMessages(prev => [...prev, newMessage]);

        // Simulate agent response
        setTimeout(() => {
            const agentResponse = {
                sender: "agent",
                agentName: selectedAgent?.name || "AI Agent",
                content: "Understood. I\'ll incorporate your feedback into the current task and adjust my approach accordingly.",
                timestamp: new Date()?.toLocaleTimeString()
            };
            setMessages(prev => [...prev, agentResponse]);
        }, 2000);
    };

    const handleIntervention = (intervention) => {
        setInterventions(prev => [...prev, intervention]);

        // Add intervention to chat
        const interventionMessage = {
            sender: "user",
            content: `Intervention: ${intervention?.content || intervention?.action}`,
            timestamp: new Date()?.toLocaleTimeString()
        };
        setMessages(prev => [...prev, interventionMessage]);
    };

    const handleProjectSubmit = (projectData) => {
        setIsProjectLoading(true);
        setCurrentProject(projectData);

        // Add project submission to chat
        const projectMessage = {
            sender: "user",
            content: projectData?.mode === 'text'
                ? `New project: ${projectData?.description}`
                : `New project with ${projectData?.files?.length || 0} uploaded files`,
            timestamp: new Date()?.toLocaleTimeString()
        };
        setMessages(prev => [...prev, projectMessage]);

        // Simulate AI processing
        setTimeout(() => {
            const agentResponse = {
                sender: "agent",
                agentName: selectedAgent?.name || "AI Agent",
                content: `Project received and analyzed. I'll start working on your ${projectData?.mode === 'text' ? 'requirements' : 'uploaded files'}. Let me break this down into manageable tasks.`,
                timestamp: new Date()?.toLocaleTimeString()
            };
            setMessages(prev => [...prev, agentResponse]);
            setIsProjectLoading(false);

            // Switch to coding tab after project setup
            setTimeout(() => {
                setActiveTab('coding');
            }, 1500);
        }, 3000);
    };

    const breadcrumbItems = [
        { label: 'Dashboard', path: '/simulation-dashboard' },
        { label: 'Agent Workspace', path: '/agent-workspace' }
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* 3D Background Animation */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <Scene3D isActive={true} theme="ai-devops" />
            </div>

            <Header />

            <main className="pt-16 relative z-10">
                <div className="container mx-auto px-4 py-6">
                    <Breadcrumb items={breadcrumbItems} />

                    <div className="mb-6">
                        <h1 className="text-3xl font-bold text-foreground mb-2">Agent Workspace</h1>
                        <p className="text-muted-foreground">
                            Monitor and interact with AI agents in real-time development workflows
                        </p>
                    </div>

                    <AgentSelector
                        agents={agents}
                        selectedAgent={selectedAgent}
                        onAgentSelect={handleAgentSelect}
                    />

                    <ActivityTabs
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                        activities={activities}
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Content Area */}
                        <div className="lg:col-span-2 space-y-6">
                            {activeTab === 'project-setup' && (
                                <ProjectInput
                                    onProjectSubmit={handleProjectSubmit}
                                    isLoading={isProjectLoading}
                                />
                            )}

                            {activeTab === 'coding' && (
                                <CodeEditor
                                    agent={selectedAgent}
                                    currentCode={currentCode}
                                    isTyping={isTyping}
                                />
                            )}

                            {activeTab === 'review' && (
                                <div className="bg-card border border-border rounded-lg p-6">
                                    <h3 className="text-lg font-semibold text-foreground mb-4">Code Review Activity</h3>
                                    <p className="text-muted-foreground">
                                        Review activities and discussions will be displayed here when agents are performing code reviews.
                                    </p>
                                </div>
                            )}

                            {activeTab === 'testing' && (
                                <div className="bg-card border border-border rounded-lg p-6">
                                    <h3 className="text-lg font-semibold text-foreground mb-4">Testing Execution</h3>
                                    <p className="text-muted-foreground">
                                        Test execution results and coverage reports will be shown here during testing phases.
                                    </p>
                                </div>
                            )}

                            {activeTab === 'docs' && (
                                <div className="bg-card border border-border rounded-lg p-6">
                                    <h3 className="text-lg font-semibold text-foreground mb-4">Documentation Generation</h3>
                                    <p className="text-muted-foreground">
                                        Automated documentation generation and technical writing activities will appear here.
                                    </p>
                                </div>
                            )}

                            <TaskProgress tasks={tasks} />
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            <AgentThoughts
                                agent={selectedAgent}
                                thoughts={agentThoughts}
                            />

                            <MetricsPanel metrics={metrics} />

                            <InterventionControls onIntervention={handleIntervention} />
                        </div>
                    </div>

                    {/* Bottom Section - Chat */}
                    <div className="mt-6">
                        <AgentChat
                            messages={messages}
                            onSendMessage={handleSendMessage}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AgentWorkspace;