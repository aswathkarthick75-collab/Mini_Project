import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CodeEditor = ({ agent, currentCode, isTyping }) => {
    const [displayedCode, setDisplayedCode] = useState('');
    const [currentLine, setCurrentLine] = useState(1);

    useEffect(() => {
        if (isTyping && currentCode) {
            let index = 0;
            const interval = setInterval(() => {
                if (index < currentCode?.length) {
                    setDisplayedCode(currentCode?.substring(0, index + 1));
                    if (currentCode?.[index] === '\n') {
                        setCurrentLine(prev => prev + 1);
                    }
                    index++;
                } else {
                    clearInterval(interval);
                }
            }, 50);
            return () => clearInterval(interval);
        } else {
            setDisplayedCode(currentCode || '');
        }
    }, [currentCode, isTyping]);

    const lineNumbers = displayedCode?.split('\n')?.map((_, index) => index + 1);

    return (
        <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="flex items-center justify-between p-3 border-b border-border bg-muted/30">
                <div className="flex items-center space-x-3">
                    <Icon name="Code" size={18} />
                    <span className="font-medium text-foreground">
                        {agent?.name} - Active Coding
                    </span>
                    {isTyping && (
                        <div className="flex items-center space-x-2 text-success">
                            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                            <span className="text-sm">Typing...</span>
                        </div>
                    )}
                </div>
                <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                        <Icon name="Copy" size={14} />
                    </Button>
                    <Button variant="ghost" size="sm">
                        <Icon name="Download" size={14} />
                    </Button>
                    <Button variant="ghost" size="sm">
                        <Icon name="Maximize2" size={14} />
                    </Button>
                </div>
            </div>
            <div className="relative">
                <div className="flex">
                    {/* Line Numbers */}
                    <div className="bg-muted/50 px-3 py-4 text-right text-sm text-muted-foreground font-mono min-w-[60px] border-r border-border">
                        {lineNumbers?.map((num) => (
                            <div key={num} className={`leading-6 ${num === currentLine && isTyping ? 'text-primary font-semibold' : ''}`}>
                                {num}
                            </div>
                        ))}
                    </div>

                    {/* Code Content */}
                    <div className="flex-1 p-4 font-mono text-sm bg-background overflow-x-auto">
                        <pre className="text-foreground leading-6 whitespace-pre-wrap">
                            {displayedCode}
                            {isTyping && <span className="animate-pulse bg-primary w-2 h-5 inline-block ml-1"></span>}
                        </pre>
                    </div>
                </div>
            </div>
            {/* Status Bar */}
            <div className="flex items-center justify-between px-4 py-2 bg-muted/30 border-t border-border text-sm text-muted-foreground">
                <div className="flex items-center space-x-4">
                    <span>Lines: {lineNumbers?.length}</span>
                    <span>Characters: {displayedCode?.length}</span>
                    <span>Language: JavaScript</span>
                </div>
                <div className="flex items-center space-x-2">
                    <Icon name="CheckCircle" size={14} className="text-success" />
                    <span>No syntax errors</span>
                </div>
            </div>
        </div>
    );
};

export default CodeEditor;