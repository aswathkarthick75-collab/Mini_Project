import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const AgentChat = ({ messages, onSendMessage }) => {
    const [newMessage, setNewMessage] = useState('');

    const handleSendMessage = () => {
        if (newMessage?.trim()) {
            onSendMessage(newMessage);
            setNewMessage('');
        }
    };

    const getMessageIcon = (sender) => {
        if (sender === 'user') return 'User';
        return 'Bot';
    };

    const getMessageColor = (sender) => {
        if (sender === 'user') return 'bg-primary text-primary-foreground';
        return 'bg-muted text-foreground';
    };

    return (
        <div className="bg-card border border-border rounded-lg">
            <div className="p-4 border-b border-border">
                <h3 className="text-lg font-semibold text-foreground flex items-center">
                    <Icon name="MessageSquare" size={20} className="mr-2" />
                    Agent Communication
                </h3>
            </div>
            <div className="p-4 h-80 overflow-y-auto">
                <div className="space-y-4">
                    {messages?.map((message, index) => (
                        <div key={index} className={`flex ${message?.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`flex items-start space-x-2 max-w-xs lg:max-w-md ${message?.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getMessageColor(message?.sender)}`}>
                                    <Icon name={getMessageIcon(message?.sender)} size={16} />
                                </div>
                                <div className={`px-3 py-2 rounded-lg ${getMessageColor(message?.sender)}`}>
                                    <div className="text-xs opacity-70 mb-1">{message?.sender === 'user' ? 'You' : message?.agentName}</div>
                                    <p className="text-sm">{message?.content}</p>
                                    <div className="text-xs opacity-60 mt-1">{message?.timestamp}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="p-4 border-t border-border">
                <div className="flex space-x-2">
                    <Input
                        type="text"
                        placeholder="Send guidance to agents..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e?.target?.value)}
                        onKeyPress={(e) => e?.key === 'Enter' && handleSendMessage()}
                        className="flex-1"
                    />
                    <Button onClick={handleSendMessage} disabled={!newMessage?.trim()}>
                        <Icon name="Send" size={16} />
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default AgentChat;