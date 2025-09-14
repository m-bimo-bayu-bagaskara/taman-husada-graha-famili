import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Upload,
    File,
    Image,
    X,
    AlertCircle,
    Leaf,
    FileText,
    Eye,
    Trash2,
} from "lucide-react";
import { FileInputProps } from "./types";

const FileInput = React.forwardRef<HTMLInputElement, FileInputProps>(
    (
        {
            id,
            name,
            label,
            accept,
            multiple = false,
            disabled = false,
            readOnly = false,
            required = false,
            error,
            hint,
            className = "",
            containerClassName = "",
            labelClassName = "",
            onChange,
            onBlur,
            onFocus,
            maxSize,
            maxFiles = 5,
            preview = true,
            dragDrop = true,
            buttonText = "Choose Files",
            dropzoneText = "Drag & drop files here",
            loading = false,
            previewSize = "md",
            initialPreview,
            onRemoveFile,
            validateFile,
            size = "md",
            ...props
        },
        ref
    ) => {
        const [dragActive, setDragActive] = useState(false);
        const [files, setFiles] = useState<File[]>([]);
        const [previews, setPreviews] = useState<string[]>([]);
        const [fileErrors, setFileErrors] = useState<string[]>([]);
        const [focused, setFocused] = useState(false);
        const [hasInitialPreview, setHasInitialPreview] = useState(false);
        const [initialPreviewRemoved, setInitialPreviewRemoved] =
            useState(false);

        const inputRef = useRef<HTMLInputElement>(null);
        const inputId = id || `file-input-${name}`;

        // Merge refs
        React.useImperativeHandle(ref, () => inputRef.current!);

        // Initialize with initial preview
        useEffect(() => {
            if (initialPreview && !initialPreviewRemoved) {
                if (Array.isArray(initialPreview)) {
                    setPreviews(initialPreview);
                    setHasInitialPreview(initialPreview.length > 0);
                } else {
                    setPreviews([initialPreview]);
                    setHasInitialPreview(true);
                }
            }
        }, [initialPreview, initialPreviewRemoved]);

        // Clean up object URLs on unmount
        useEffect(() => {
            return () => {
                previews.forEach((url) => {
                    if (url.startsWith("blob:")) {
                        URL.revokeObjectURL(url);
                    }
                });
            };
        }, [previews]);

        const validateFileItem = (file: File): string | null => {
            // Custom validation
            if (validateFile) {
                const result = validateFile(file);
                if (typeof result === "string") return result;
                if (result === false) return "Invalid file";
            }

            // Size validation
            if (maxSize && file.size > maxSize) {
                const sizeMB = (maxSize / (1024 * 1024)).toFixed(2);
                return `File size exceeds ${sizeMB}MB limit`;
            }

            // Accept validation
            if (accept) {
                const acceptedTypes = accept
                    .split(",")
                    .map((type) => type.trim());
                const isAccepted = acceptedTypes.some((type) => {
                    if (type.startsWith(".")) {
                        return file.name
                            .toLowerCase()
                            .endsWith(type.toLowerCase());
                    }
                    if (type.includes("/*")) {
                        const mainType = type.split("/")[0];
                        return file.type.startsWith(mainType);
                    }
                    return file.type === type;
                });
                if (!isAccepted) {
                    return `File type not accepted. Accepted: ${accept}`;
                }
            }

            return null;
        };

        const processFiles = (fileList: FileList) => {
            const newFiles = Array.from(fileList);
            const currentFileCount = files.length;

            // Check max files limit
            if (!multiple && newFiles.length > 1) {
                setFileErrors(["Only one file allowed"]);
                return;
            }

            if (currentFileCount + newFiles.length > maxFiles) {
                setFileErrors([`Maximum ${maxFiles} files allowed`]);
                return;
            }

            const validFiles: File[] = [];
            const errors: string[] = [];
            const newPreviews: string[] = [];

            newFiles.forEach((file) => {
                const error = validateFileItem(file);
                if (error) {
                    errors.push(`${file.name}: ${error}`);
                } else {
                    validFiles.push(file);

                    // Create preview for images
                    if (preview && file.type.startsWith("image/")) {
                        newPreviews.push(URL.createObjectURL(file));
                    }
                }
            });

            if (errors.length > 0) {
                setFileErrors(errors);
                return;
            }

            // Update state
            const updatedFiles = multiple
                ? [...files, ...validFiles]
                : validFiles;

            // For single file, replace previews. For multiple, append.
            const updatedPreviews = multiple
                ? [
                      ...previews.filter((_, index) => index < files.length),
                      ...newPreviews,
                  ]
                : newPreviews;

            setFiles(updatedFiles);
            setPreviews(updatedPreviews);
            setFileErrors([]);
            setHasInitialPreview(false); // Mark that initial preview is replaced
            setInitialPreviewRemoved(false);

            // Trigger onChange
            if (onChange) {
                const dataTransfer = new DataTransfer();
                updatedFiles.forEach((file) => dataTransfer.items.add(file));
                onChange(dataTransfer.files);
            }
        };

        const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const fileList = e.target.files;
            if (fileList && fileList.length > 0) {
                processFiles(fileList);
            }
        };

        const handleDragEvents = (e: React.DragEvent) => {
            e.preventDefault();
            e.stopPropagation();

            if (disabled || readOnly) return;

            if (e.type === "dragenter" || e.type === "dragover") {
                setDragActive(true);
            } else if (e.type === "dragleave") {
                setDragActive(false);
            }
        };

        const handleDrop = (e: React.DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
            setDragActive(false);

            if (disabled || readOnly) return;

            const droppedFiles = e.dataTransfer.files;
            if (droppedFiles && droppedFiles.length > 0) {
                processFiles(droppedFiles);
            }
        };

        const removeFile = (index: number) => {
            const newFiles = files.filter((_, i) => i !== index);
            const newPreviews = previews.filter((_, i) => i !== index);

            // Revoke object URL
            if (previews[index] && previews[index].startsWith("blob:")) {
                URL.revokeObjectURL(previews[index]);
            }

            setFiles(newFiles);
            setPreviews(newPreviews);

            // Clear input if no files left
            if (newFiles.length === 0 && inputRef.current) {
                inputRef.current.value = "";
            }

            onRemoveFile?.(index);

            // Trigger onChange
            if (onChange) {
                const dataTransfer = new DataTransfer();
                newFiles.forEach((file) => dataTransfer.items.add(file));
                onChange(dataTransfer.files);
            }
        };

        const removeInitialPreview = () => {
            setInitialPreviewRemoved(true);
            setHasInitialPreview(false);
            setPreviews([]);

            if (inputRef.current) {
                inputRef.current.value = "";
            }

            // Trigger onChange with empty FileList for initial preview removal
            if (onChange) {
                onChange(null);
            }

            // Trigger onRemoveFile callback
            onRemoveFile?.(0);
        };

        const clearAllFiles = () => {
            // Revoke all object URLs
            previews.forEach((url) => {
                if (url.startsWith("blob:")) {
                    URL.revokeObjectURL(url);
                }
            });

            setFiles([]);
            setPreviews([]);
            setFileErrors([]);
            setHasInitialPreview(false);
            setInitialPreviewRemoved(true);

            if (inputRef.current) {
                inputRef.current.value = "";
            }

            // Trigger onChange with empty FileList
            if (onChange) {
                onChange(null);
            }
        };

        const getFileIcon = (file: File) => {
            if (file.type.startsWith("image/"))
                return <Image className="w-5 h-5" />;
            if (file.type.includes("pdf"))
                return <FileText className="w-5 h-5" />;
            return <File className="w-5 h-5" />;
        };

        const formatFileSize = (bytes: number) => {
            if (bytes === 0) return "0 Bytes";
            const k = 1024;
            const sizes = ["Bytes", "KB", "MB", "GB"];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            return (
                parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
            );
        };

        const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
            setFocused(true);
            onFocus?.(e);
        };

        const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
            setFocused(false);
            onBlur?.(e);
        };

        // Size configurations
        const sizeConfig = {
            sm: {
                dropzone: "p-4",
                preview: "h-16 w-16",
                label: "text-xs",
            },
            md: {
                dropzone: "p-6",
                preview: "h-20 w-20",
                label: "text-sm",
            },
            lg: {
                dropzone: "p-8",
                preview: "h-24 w-24",
                label: "text-base",
            },
        };

        const currentSize = sizeConfig[size];

        return (
            <motion.div
                className={`relative ${containerClassName} ${className}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
            >
                {label && (
                    <motion.label
                        htmlFor={inputId}
                        className={`
                            block font-medium mb-3 transition-all duration-200
                            ${currentSize.label}
                            ${
                                error || fileErrors.length > 0
                                    ? "text-red-700"
                                    : focused
                                    ? "text-emerald-700"
                                    : "text-gray-700"
                            }
                            ${labelClassName}
                        `}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                    >
                        <span className="flex items-center gap-2">
                            <Upload className="w-4 h-4 text-emerald-500" />
                            {label}
                            {required && (
                                <span className="text-red-500 ml-1">*</span>
                            )}
                        </span>
                    </motion.label>
                )}

                {/* File Input */}
                <input
                    ref={inputRef}
                    id={inputId}
                    name={name}
                    type="file"
                    accept={accept}
                    multiple={multiple}
                    disabled={disabled}
                    required={required}
                    className="hidden"
                    onChange={handleFileChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    {...props}
                />

                {/* Initial Preview Display */}
                {hasInitialPreview && !initialPreviewRemoved && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-4 p-4 bg-emerald-50/50 rounded-xl border border-emerald-200/50"
                    >
                        <div className="flex items-start gap-4">
                            <div
                                className={`${currentSize.preview} rounded-lg overflow-hidden border border-emerald-200 shadow-sm`}
                            >
                                <img
                                    src={
                                        previews[0]?.startsWith("blob:")
                                            ? previews[0]
                                            : previews[0]?.startsWith(
                                                  "/storage/"
                                              )
                                            ? previews[0]
                                            : `/storage/images/plants/${previews[0]}`
                                    }
                                    alt="Current Preview"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex-1">
                                <h4 className="text-sm font-medium text-emerald-800 mb-1">
                                    Gambar Saat Ini
                                </h4>
                                <p className="text-sm text-emerald-600/80 mb-3">
                                    Upload gambar baru untuk mengganti atau
                                    hapus gambar ini.
                                </p>
                                <div className="flex gap-2">
                                    <motion.button
                                        type="button"
                                        onClick={() =>
                                            window.open(
                                                previews[0]?.startsWith("blob:")
                                                    ? previews[0]
                                                    : previews[0]?.startsWith(
                                                          "/storage/"
                                                      )
                                                    ? previews[0]
                                                    : `/storage/images/plants/${previews[0]}`,
                                                "_blank"
                                            )
                                        }
                                        className="inline-flex items-center px-2 py-1 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 text-xs font-medium border border-emerald-200 transition-colors"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <Eye className="w-3 h-3 mr-1" />
                                        Lihat
                                    </motion.button>
                                    <motion.button
                                        type="button"
                                        onClick={removeInitialPreview}
                                        className="inline-flex items-center px-2 py-1 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 text-xs font-medium border border-red-200 transition-colors"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <Trash2 className="w-3 h-3 mr-1" />
                                        Hapus
                                    </motion.button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Dropzone */}
                {dragDrop ? (
                    <motion.div
                        className={`
                            relative border-2 border-dashed rounded-2xl transition-all duration-300
                            ${currentSize.dropzone}
                            ${
                                dragActive
                                    ? "border-emerald-400 bg-emerald-50/50 scale-[1.02]"
                                    : error || fileErrors.length > 0
                                    ? "border-red-300 bg-red-50/30 hover:border-red-400"
                                    : "border-emerald-200 bg-emerald-50/20 hover:border-emerald-300 hover:bg-emerald-50/30"
                            }
                            ${
                                disabled
                                    ? "opacity-50 cursor-not-allowed"
                                    : "cursor-pointer hover:shadow-lg"
                            }
                            ${loading ? "animate-pulse" : ""}
                        `}
                        onDragEnter={handleDragEvents}
                        onDragLeave={handleDragEvents}
                        onDragOver={handleDragEvents}
                        onDrop={handleDrop}
                        onClick={() =>
                            !disabled && !readOnly && inputRef.current?.click()
                        }
                        whileHover={!disabled ? { scale: 1.01 } : {}}
                        whileTap={!disabled ? { scale: 0.99 } : {}}
                    >
                        <div className="flex flex-col items-center justify-center text-center">
                            <motion.div
                                className={`
                                    mb-4 p-4 rounded-full
                                    ${
                                        dragActive
                                            ? "bg-emerald-100"
                                            : "bg-emerald-50"
                                    }
                                `}
                                animate={
                                    dragActive ? { scale: [1, 1.1, 1] } : {}
                                }
                                transition={{
                                    duration: 0.5,
                                    repeat: dragActive ? Infinity : 0,
                                }}
                            >
                                <Upload
                                    className={`
                                    w-8 h-8
                                    ${
                                        dragActive
                                            ? "text-emerald-600"
                                            : "text-emerald-500"
                                    }
                                `}
                                />
                            </motion.div>

                            <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                {hasInitialPreview
                                    ? "Upload Gambar Baru"
                                    : dropzoneText}
                            </h3>

                            <p className="text-emerald-600 font-medium mb-1">
                                or{" "}
                                <span className="underline decoration-emerald-400 underline-offset-2">
                                    {buttonText}
                                </span>
                            </p>

                            <div className="text-sm text-emerald-600/70 space-y-1">
                                {accept && (
                                    <p>
                                        Accepted: {accept.replace(/,/g, ", ")}
                                    </p>
                                )}
                                <div className="flex items-center justify-center gap-4 text-xs">
                                    {maxSize && (
                                        <span>
                                            Max size: {formatFileSize(maxSize)}
                                        </span>
                                    )}
                                    {multiple && (
                                        <span>Max files: {maxFiles}</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        className="flex items-center gap-3"
                        whileHover={{ scale: 1.01 }}
                    >
                        <motion.button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            disabled={disabled || readOnly}
                            className={`
                                px-4 py-2 rounded-xl font-medium transition-all duration-200
                                flex items-center gap-2
                                ${
                                    disabled
                                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                        : "bg-emerald-500 text-white hover:bg-emerald-600 hover:shadow-md"
                                }
                            `}
                            whileHover={!disabled ? { scale: 1.02 } : {}}
                            whileTap={!disabled ? { scale: 0.98 } : {}}
                        >
                            <Upload className="w-4 h-4" />
                            {buttonText}
                        </motion.button>

                        <span className="text-sm text-gray-500">
                            {files.length > 0
                                ? `${files.length} file${
                                      files.length > 1 ? "s" : ""
                                  } selected`
                                : hasInitialPreview
                                ? "Current image available"
                                : "No files selected"}
                        </span>
                    </motion.div>
                )}

                {/* File List */}
                <AnimatePresence>
                    {files.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-4 space-y-3"
                        >
                            <div className="flex items-center justify-between">
                                <h4 className="text-sm font-semibold text-gray-800">
                                    Selected Files ({files.length})
                                </h4>
                                {files.length > 1 && (
                                    <motion.button
                                        type="button"
                                        onClick={clearAllFiles}
                                        className="text-xs text-red-500 hover:text-red-700 font-medium flex items-center gap-1"
                                        whileHover={{ scale: 1.05 }}
                                    >
                                        <Trash2 className="w-3 h-3" />
                                        Clear All
                                    </motion.button>
                                )}
                            </div>

                            <div className="space-y-2 max-h-64 overflow-y-auto">
                                {files.map((file, index) => (
                                    <motion.div
                                        key={`${file.name}-${index}`}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex items-center gap-3 p-3 bg-white rounded-xl border border-emerald-100 hover:border-emerald-200 transition-all duration-200"
                                    >
                                        {/* File Icon/Preview */}
                                        <div
                                            className={`flex-shrink-0 ${currentSize.preview} rounded-lg overflow-hidden`}
                                        >
                                            {preview &&
                                            previews[
                                                index +
                                                    (hasInitialPreview ? 1 : 0)
                                            ] &&
                                            file.type.startsWith("image/") ? (
                                                <img
                                                    src={
                                                        previews[
                                                            index +
                                                                (hasInitialPreview
                                                                    ? 1
                                                                    : 0)
                                                        ]
                                                    }
                                                    alt={file.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                                    {getFileIcon(file)}
                                                </div>
                                            )}
                                        </div>

                                        {/* File Info */}
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-800 truncate">
                                                {file.name}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {formatFileSize(file.size)}
                                            </p>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex items-center gap-1">
                                            {preview &&
                                                previews[
                                                    index +
                                                        (hasInitialPreview
                                                            ? 1
                                                            : 0)
                                                ] &&
                                                file.type.startsWith(
                                                    "image/"
                                                ) && (
                                                    <motion.button
                                                        type="button"
                                                        onClick={() =>
                                                            window.open(
                                                                previews[
                                                                    index +
                                                                        (hasInitialPreview
                                                                            ? 1
                                                                            : 0)
                                                                ],
                                                                "_blank"
                                                            )
                                                        }
                                                        className="p-2 text-emerald-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors"
                                                        whileHover={{
                                                            scale: 1.1,
                                                        }}
                                                        whileTap={{
                                                            scale: 0.9,
                                                        }}
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                    </motion.button>
                                                )}

                                            <motion.button
                                                type="button"
                                                onClick={() =>
                                                    removeFile(index)
                                                }
                                                className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <X className="w-4 h-4" />
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Error Messages */}
                <AnimatePresence>
                    {(error || fileErrors.length > 0 || hint) && (
                        <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="mt-3 space-y-1"
                        >
                            {error || fileErrors.length > 0 ? (
                                <div className="space-y-1">
                                    {error && (
                                        <div className="flex items-center gap-1.5 text-sm text-red-600">
                                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                            <span>{error}</span>
                                        </div>
                                    )}
                                    {fileErrors.map((err, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-1.5 text-sm text-red-600"
                                        >
                                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                            <span>{err}</span>
                                        </div>
                                    ))}
                                </div>
                            ) : hint ? (
                                <div className="flex items-center gap-1.5 text-sm text-emerald-600/80">
                                    <Leaf className="w-3 h-3 flex-shrink-0" />
                                    <span>{hint}</span>
                                </div>
                            ) : null}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        );
    }
);

FileInput.displayName = "FileInput";
export default FileInput;
