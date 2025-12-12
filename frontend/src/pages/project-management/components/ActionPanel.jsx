import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ActionPanel = ({ onScopeAdjust, onTaskReassign, onGenerateReport }) => {
    const [activeAction, setActiveAction] = useState(null);
    const [scopeData, setScopeData] = useState({
        sprintGoal: '',
        storyPoints: '',
        priority: 'medium'
    });
    const [reassignData, setReassignData] = useState({
        taskId: '',
        fromAgent: '',
        toAgent: '',
        reason: ''
    });
    const [reportData, setReportData] = useState({
        type: 'sprint-summary',
        format: 'pdf',
        includeMetrics: true
    });

    const priorityOptions = [
        { value: 'high', label: 'High Priority' },
        { value: 'medium', label: 'Medium Priority' },
        { value: 'low', label: 'Low Priority' }
    ];

    const agentOptions = [
        { value: 'frontend-dev', label: 'Frontend Developer AI' },
        { value: 'backend-dev', label: 'Backend Developer AI' },
        { value: 'devops-eng', label: 'DevOps Engineer AI' },
        { value: 'qa-tester', label: 'QA Tester AI' },
        { value: 'project-mgr', label: 'Project Manager AI' }
    ];

    const reportTypeOptions = [
        { value: 'sprint-summary', label: 'Sprint Summary' },
        { value: 'velocity-report', label: 'Velocity Report' },
        { value: 'resource-utilization', label: 'Resource Utilization' },
        { value: 'burndown-analysis', label: 'Burndown Analysis' },
        { value: 'team-performance', label: 'Team Performance' }
    ];

    const formatOptions = [
        { value: 'pdf', label: 'PDF Document' },
        { value: 'excel', label: 'Excel Spreadsheet' },
        { value: 'json', label: 'JSON Data' }
    ];

    const handleScopeSubmit = (e) => {
        e?.preventDefault();
        onScopeAdjust(scopeData);
        setActiveAction(null);
        setScopeData({ sprintGoal: '', storyPoints: '', priority: 'medium' });
    };

    const handleReassignSubmit = (e) => {
        e?.preventDefault();
        onTaskReassign(reassignData);
        setActiveAction(null);
        setReassignData({ taskId: '', fromAgent: '', toAgent: '', reason: '' });
    };

    const handleReportSubmit = (e) => {
        e?.preventDefault();
        onGenerateReport(reportData);
        setActiveAction(null);
    };

    const quickActions = [
        {
            id: 'add-task',
            title: 'Add New Task',
            description: 'Create a new task and assign to an agent',
            icon: 'Plus',
            color: 'bg-blue-500 hover:bg-blue-600'
        },
        {
            id: 'emergency-deploy',
            title: 'Emergency Deploy',
            description: 'Trigger emergency deployment process',
            icon: 'Zap',
            color: 'bg-red-500 hover:bg-red-600'
        },
        {
            id: 'pause-sprint',
            title: 'Pause Sprint',
            description: 'Temporarily halt all sprint activities',
            icon: 'Pause',
            color: 'bg-yellow-500 hover:bg-yellow-600'
        },
        {
            id: 'sync-agents',
            title: 'Sync All Agents',
            description: 'Force synchronization across all agents',
            icon: 'RefreshCw',
            color: 'bg-green-500 hover:bg-green-600'
        }
    ];

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Project Actions</h2>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Icon name="Settings" size={16} />
                    <span>Management Controls</span>
                </div>
            </div>
            {/* Primary Action Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Button
                    variant="default"
                    size="lg"
                    iconName="Target"
                    iconPosition="left"
                    onClick={() => setActiveAction('scope')}
                    className="h-16 flex-col space-y-1"
                >
                    <span className="font-medium">Adjust Sprint Scope</span>
                    <span className="text-xs opacity-80">Modify sprint goals and capacity</span>
                </Button>

                <Button
                    variant="outline"
                    size="lg"
                    iconName="UserCheck"
                    iconPosition="left"
                    onClick={() => setActiveAction('reassign')}
                    className="h-16 flex-col space-y-1"
                >
                    <span className="font-medium">Reassign Tasks</span>
                    <span className="text-xs opacity-80">Move tasks between agents</span>
                </Button>

                <Button
                    variant="secondary"
                    size="lg"
                    iconName="FileText"
                    iconPosition="left"
                    onClick={() => setActiveAction('report')}
                    className="h-16 flex-col space-y-1"
                >
                    <span className="font-medium">Generate Reports</span>
                    <span className="text-xs opacity-80">Export project analytics</span>
                </Button>
            </div>
            {/* Quick Actions */}
            <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-3">Quick Actions</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {quickActions?.map((action) => (
                        <button
                            key={action?.id}
                            className={`${action?.color} text-white rounded-lg p-3 text-left transition-colors`}
                            onClick={() => console.log(`Quick action: ${action?.id}`)}
                        >
                            <Icon name={action?.icon} size={20} className="mb-2" />
                            <p className="font-medium text-sm">{action?.title}</p>
                            <p className="text-xs opacity-90">{action?.description}</p>
                        </button>
                    ))}
                </div>
            </div>
            {/* Action Forms */}
            {activeAction === 'scope' && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium text-blue-900">Adjust Sprint Scope</h3>
                        <Button
                            variant="ghost"
                            size="sm"
                            iconName="X"
                            onClick={() => setActiveAction(null)}
                        />
                    </div>
                    <form onSubmit={handleScopeSubmit} className="space-y-4">
                        <Input
                            label="Sprint Goal"
                            type="text"
                            placeholder="Enter new sprint goal"
                            value={scopeData?.sprintGoal}
                            onChange={(e) => setScopeData({ ...scopeData, sprintGoal: e?.target?.value })}
                            required
                        />
                        <Input
                            label="Story Points"
                            type="number"
                            placeholder="Target story points"
                            value={scopeData?.storyPoints}
                            onChange={(e) => setScopeData({ ...scopeData, storyPoints: e?.target?.value })}
                            required
                        />
                        <Select
                            label="Priority Level"
                            options={priorityOptions}
                            value={scopeData?.priority}
                            onChange={(value) => setScopeData({ ...scopeData, priority: value })}
                        />
                        <div className="flex space-x-2">
                            <Button type="submit" size="sm">Apply Changes</Button>
                            <Button type="button" variant="outline" size="sm" onClick={() => setActiveAction(null)}>
                                Cancel
                            </Button>
                        </div>
                    </form>
                </div>
            )}
            {activeAction === 'reassign' && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium text-yellow-900">Reassign Task</h3>
                        <Button
                            variant="ghost"
                            size="sm"
                            iconName="X"
                            onClick={() => setActiveAction(null)}
                        />
                    </div>
                    <form onSubmit={handleReassignSubmit} className="space-y-4">
                        <Input
                            label="Task ID"
                            type="text"
                            placeholder="Enter task identifier"
                            value={reassignData?.taskId}
                            onChange={(e) => setReassignData({ ...reassignData, taskId: e?.target?.value })}
                            required
                        />
                        <Select
                            label="From Agent"
                            options={agentOptions}
                            value={reassignData?.fromAgent}
                            onChange={(value) => setReassignData({ ...reassignData, fromAgent: value })}
                            placeholder="Select current agent"
                        />
                        <Select
                            label="To Agent"
                            options={agentOptions}
                            value={reassignData?.toAgent}
                            onChange={(value) => setReassignData({ ...reassignData, toAgent: value })}
                            placeholder="Select new agent"
                        />
                        <Input
                            label="Reason"
                            type="text"
                            placeholder="Reason for reassignment"
                            value={reassignData?.reason}
                            onChange={(e) => setReassignData({ ...reassignData, reason: e?.target?.value })}
                        />
                        <div className="flex space-x-2">
                            <Button type="submit" size="sm">Reassign Task</Button>
                            <Button type="button" variant="outline" size="sm" onClick={() => setActiveAction(null)}>
                                Cancel
                            </Button>
                        </div>
                    </form>
                </div>
            )}
            {activeAction === 'report' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium text-green-900">Generate Report</h3>
                        <Button
                            variant="ghost"
                            size="sm"
                            iconName="X"
                            onClick={() => setActiveAction(null)}
                        />
                    </div>
                    <form onSubmit={handleReportSubmit} className="space-y-4">
                        <Select
                            label="Report Type"
                            options={reportTypeOptions}
                            value={reportData?.type}
                            onChange={(value) => setReportData({ ...reportData, type: value })}
                        />
                        <Select
                            label="Format"
                            options={formatOptions}
                            value={reportData?.format}
                            onChange={(value) => setReportData({ ...reportData, format: value })}
                        />
                        <div className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                id="includeMetrics"
                                checked={reportData?.includeMetrics}
                                onChange={(e) => setReportData({ ...reportData, includeMetrics: e?.target?.checked })}
                                className="rounded border-gray-300"
                            />
                            <label htmlFor="includeMetrics" className="text-sm text-gray-700">
                                Include detailed metrics
                            </label>
                        </div>
                        <div className="flex space-x-2">
                            <Button type="submit" size="sm">Generate Report</Button>
                            <Button type="button" variant="outline" size="sm" onClick={() => setActiveAction(null)}>
                                Cancel
                            </Button>
                        </div>
                    </form>
                </div>
            )}
            {/* Real-time Activity Feed */}
            <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-3">Recent Activity</h3>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                    <div className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-gray-600">Backend Developer AI completed task #247</span>
                        <span className="text-gray-400">2 min ago</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-gray-600">QA Tester AI started testing phase for feature X</span>
                        <span className="text-gray-400">5 min ago</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span className="text-gray-600">DevOps Engineer AI deployed to staging environment</span>
                        <span className="text-gray-400">8 min ago</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ActionPanel;