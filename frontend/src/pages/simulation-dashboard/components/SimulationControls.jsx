import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SimulationControls = () => {
    const [isRunning, setIsRunning] = useState(true);
    const [speed, setSpeed] = useState(1);
    const [showInterventionModal, setShowInterventionModal] = useState(false);

    const speedOptions = [
        { value: 0.5, label: '0.5x', description: 'Slow' },
        { value: 1, label: '1x', description: 'Normal' },
        { value: 2, label: '2x', description: 'Fast' },
        { value: 4, label: '4x', description: 'Very Fast' }
    ];

    const handlePlayPause = () => {
        setIsRunning(!isRunning);
    };

    const handleSpeedChange = (newSpeed) => {
        setSpeed(newSpeed);
    };

    const handleIntervention = () => {
        setShowInterventionModal(true);
    };

    const handleExportResults = () => {
        // Mock export functionality
        console.log('Exporting simulation results...');
    };

    const handleLoadTemplate = () => {
        // Mock template loading
        console.log('Loading project template...');
    };

    const handleNewSimulation = () => {
        // Mock new simulation
        console.log('Starting new simulation...');
    };

    return (
        <>
            <div className="bg-card rounded-lg border border-border shadow-subtle p-6">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-2">
                        <Icon name="Settings" size={20} className="text-primary" />
                        <h3 className="text-lg font-semibold text-foreground">Simulation Controls</h3>
                    </div>
                    <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm ${isRunning
                            ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                        }`}>
                        <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-success animate-pulse' : 'bg-warning'
                            }`}></div>
                        <span>{isRunning ? 'Running' : 'Paused'}</span>
                    </div>
                </div>

                {/* Primary Controls */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {/* Play/Pause Control */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Simulation State</label>
                        <Button
                            variant={isRunning ? "outline" : "default"}
                            onClick={handlePlayPause}
                            iconName={isRunning ? "Pause" : "Play"}
                            iconPosition="left"
                            fullWidth
                        >
                            {isRunning ? 'Pause' : 'Resume'}
                        </Button>
                    </div>

                    {/* Speed Control */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Speed</label>
                        <div className="grid grid-cols-4 gap-1">
                            {speedOptions?.map((option) => (
                                <button
                                    key={option?.value}
                                    onClick={() => handleSpeedChange(option?.value)}
                                    className={`px-2 py-2 text-xs font-medium rounded-md transition-smooth ${speed === option?.value
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
                                        }`}
                                    title={option?.description}
                                >
                                    {option?.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Intervention Control */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Manual Control</label>
                        <Button
                            variant="outline"
                            onClick={handleIntervention}
                            iconName="Hand"
                            iconPosition="left"
                            fullWidth
                        >
                            Intervene
                        </Button>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Button
                        variant="default"
                        onClick={handleNewSimulation}
                        iconName="Plus"
                        iconPosition="left"
                        fullWidth
                    >
                        New Simulation
                    </Button>

                    <Button
                        variant="outline"
                        onClick={handleLoadTemplate}
                        iconName="FileText"
                        iconPosition="left"
                        fullWidth
                    >
                        Load Template
                    </Button>

                    <Button
                        variant="secondary"
                        onClick={handleExportResults}
                        iconName="Download"
                        iconPosition="left"
                        fullWidth
                    >
                        Export Results
                    </Button>
                </div>

                {/* Current Simulation Info */}
                <div className="mt-6 pt-6 border-t border-border">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                            <div className="text-2xl font-bold text-foreground">2h 34m</div>
                            <div className="text-xs text-muted-foreground">Runtime</div>
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-foreground">1,247</div>
                            <div className="text-xs text-muted-foreground">Actions</div>
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-foreground">6</div>
                            <div className="text-xs text-muted-foreground">Active Agents</div>
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-foreground">94%</div>
                            <div className="text-xs text-muted-foreground">Success Rate</div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Intervention Modal */}
            {showInterventionModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-card rounded-lg border border-border shadow-elevated max-w-md w-full p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-lg font-semibold text-foreground">Manual Intervention</h4>
                            <button
                                onClick={() => setShowInterventionModal(false)}
                                className="text-muted-foreground hover:text-foreground"
                            >
                                <Icon name="X" size={20} />
                            </button>
                        </div>

                        <p className="text-sm text-muted-foreground mb-6">
                            Choose how you'd like to intervene in the current simulation workflow.
                        </p>

                        <div className="space-y-3">
                            <Button
                                variant="outline"
                                iconName="MessageSquare"
                                iconPosition="left"
                                fullWidth
                                onClick={() => {
                                    console.log('Providing guidance to agents');
                                    setShowInterventionModal(false);
                                }}
                            >
                                Provide Guidance
                            </Button>

                            <Button
                                variant="outline"
                                iconName="RotateCcw"
                                iconPosition="left"
                                fullWidth
                                onClick={() => {
                                    console.log('Rolling back last action');
                                    setShowInterventionModal(false);
                                }}
                            >
                                Rollback Action
                            </Button>

                            <Button
                                variant="outline"
                                iconName="Settings"
                                iconPosition="left"
                                fullWidth
                                onClick={() => {
                                    console.log('Adjusting parameters');
                                    setShowInterventionModal(false);
                                }}
                            >
                                Adjust Parameters
                            </Button>
                        </div>

                        <div className="mt-6 pt-4 border-t border-border">
                            <Button
                                variant="ghost"
                                fullWidth
                                onClick={() => setShowInterventionModal(false)}
                            >
                                Cancel
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default SimulationControls;