import React, { useState, useRef } from 'react';
import { Upload, FileText, X, Send, Loader2, File, Image, Archive } from 'lucide-react';
import Button from '../../../components/ui/Button';

import { motion, AnimatePresence } from 'framer-motion';

const ProjectInput = ({ onProjectSubmit, isLoading = false }) => {
    const [inputMode, setInputMode] = useState('text'); // 'text' or 'file'
    const [projectText, setProjectText] = useState('');
    const [uploadedFiles, setUploadedFiles] = useState([]);
    const [isDragOver, setIsDragOver] = useState(false);
    const fileInputRef = useRef(null);

    const handleFileUpload = (files) => {
        const validFiles = Array.from(files)?.filter(file => {
            const isValidSize = file?.size <= 10 * 1024 * 1024; // 10MB limit
            const isValidType = [
                'text/plain',
                'application/pdf',
                'application/msword',
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                'text/markdown',
                'application/json',
                'text/csv',
                'image/jpeg',
                'image/png',
                'image/gif',
                'application/zip',
                'application/x-zip-compressed'
            ]?.includes(file?.type);

            return isValidSize && isValidType;
        });

        setUploadedFiles(prev => [...prev, ...validFiles]);
    };

    const handleDrop = (e) => {
        e?.preventDefault();
        setIsDragOver(false);
        const files = e?.dataTransfer?.files;
        handleFileUpload(files);
    };

    const handleDragOver = (e) => {
        e?.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = (e) => {
        e?.preventDefault();
        setIsDragOver(false);
    };

    const removeFile = (indexToRemove) => {
        setUploadedFiles(prev => prev?.filter((_, index) => index !== indexToRemove));
    };

    const getFileIcon = (file) => {
        if (file?.type?.startsWith('image/')) {
            return <Image className="w-4 h-4" />;
        }
        if (file?.type?.includes('pdf') || file?.type?.includes('document')) {
            return <FileText className="w-4 h-4" />;
        }
        if (file?.type?.includes('zip') || file?.type?.includes('compressed')) {
            return <Archive className="w-4 h-4" />;
        }
        return <File className="w-4 h-4" />;
    };

    const handleSubmit = (e) => {
        e?.preventDefault();

        const projectData = {
            mode: inputMode,
            description: projectText?.trim(),
            files: uploadedFiles,
            timestamp: new Date()?.toISOString()
        };

        if (inputMode === 'text' && !projectText?.trim()) {
            return;
        }

        if (inputMode === 'file' && uploadedFiles?.length === 0) {
            return;
        }

        onProjectSubmit?.(projectData);
    };

    const isSubmitDisabled =
        isLoading ||
        (inputMode === 'text' && !projectText?.trim()) ||
        (inputMode === 'file' && uploadedFiles?.length === 0);

    return (
        <div className="bg-card border border-border rounded-lg p-6">
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                    Project Description
                </h3>
                <p className="text-sm text-muted-foreground">
                    Provide your project requirements by typing a description or uploading files
                </p>
            </div>
            {/* Mode Selector */}
            <div className="flex gap-2 mb-4">
                <Button
                    variant={inputMode === 'text' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setInputMode('text')}
                    className="flex items-center gap-2"
                >
                    <FileText className="w-4 h-4" />
                    Type Description
                </Button>
                <Button
                    variant={inputMode === 'file' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setInputMode('file')}
                    className="flex items-center gap-2"
                >
                    <Upload className="w-4 h-4" />
                    Upload Files
                </Button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
                <AnimatePresence mode="wait">
                    {inputMode === 'text' && (
                        <motion.div
                            key="text-input"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            <textarea
                                value={projectText}
                                onChange={(e) => setProjectText(e?.target?.value)}
                                placeholder="Describe your project requirements, goals, and technical specifications here..."
                                className="w-full min-h-[120px] p-3 border border-border rounded-md bg-background text-foreground placeholder-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                disabled={isLoading}
                            />
                            <div className="flex justify-between items-center mt-2">
                                <span className="text-xs text-muted-foreground">
                                    {projectText?.length}/2000 characters
                                </span>
                            </div>
                        </motion.div>
                    )}

                    {inputMode === 'file' && (
                        <motion.div
                            key="file-input"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-4"
                        >
                            {/* File Drop Zone */}
                            <div
                                onDrop={handleDrop}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                className={`
                          border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer
                          ${isDragOver
                                        ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                                    }
                        `}
                                onClick={() => fileInputRef?.current?.click()}
                            >
                                <Upload className="w-8 h-8 mx-auto mb-4 text-muted-foreground" />
                                <div className="space-y-2">
                                    <p className="text-sm font-medium text-foreground">
                                        Drop files here or click to browse
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Supports: PDF, DOC, DOCX, TXT, MD, JSON, CSV, Images, ZIP (Max 10MB each)
                                    </p>
                                </div>
                            </div>

                            <input
                                ref={fileInputRef}
                                type="file"
                                multiple
                                className="hidden"
                                accept=".txt,.pdf,.doc,.docx,.md,.json,.csv,.jpg,.jpeg,.png,.gif,.zip"
                                onChange={(e) => handleFileUpload(e?.target?.files)}
                                disabled={isLoading}
                            />

                            {/* Uploaded Files List */}
                            {uploadedFiles?.length > 0 && (
                                <div className="space-y-2">
                                    <h4 className="text-sm font-medium text-foreground">
                                        Uploaded Files ({uploadedFiles?.length})
                                    </h4>
                                    <div className="space-y-2">
                                        {uploadedFiles?.map((file, index) => (
                                            <motion.div
                                                key={`${file?.name}-${index}`}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className="flex items-center justify-between p-3 bg-background border border-border rounded-md"
                                            >
                                                <div className="flex items-center gap-3 flex-1 min-w-0">
                                                    {getFileIcon(file)}
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-medium text-foreground truncate">
                                                            {file?.name}
                                                        </p>
                                                        <p className="text-xs text-muted-foreground">
                                                            {file?.size ? (file?.size / 1024)?.toFixed(1) : 0} KB
                                                        </p>
                                                    </div>
                                                </div>
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => removeFile(index)}
                                                    disabled={isLoading}
                                                    className="ml-2"
                                                >
                                                    <X className="w-4 h-4" />
                                                </Button>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex justify-end">
                    <Button
                        type="submit"
                        disabled={isSubmitDisabled}
                        className="flex items-center gap-2"
                    >
                        {isLoading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <Send className="w-4 h-4" />
                        )}
                        {isLoading ? 'Processing...' : 'Start Project'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default ProjectInput;