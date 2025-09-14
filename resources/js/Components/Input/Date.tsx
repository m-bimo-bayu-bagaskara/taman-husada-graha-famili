import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Calendar,
    Clock,
    X,
    ChevronLeft,
    ChevronRight,
    AlertCircle,
    Leaf,
    CalendarDays,
} from "lucide-react";
import { DateInputProps } from "./types";

const DateInput = React.forwardRef<HTMLInputElement, DateInputProps>(
    (
        {
            id,
            name,
            label,
            value,
            onChange,
            onBlur,
            onFocus,
            placeholder = "Pilih tanggal...",
            format = "YYYY-MM-DD",
            minDate,
            maxDate,
            showTime = false,
            timeFormat = "24",
            size = "md",
            clearable = true,
            disabled = false,
            readOnly = false,
            required = false,
            error,
            hint,
            className = "",
            containerClassName = "",
            labelClassName = "",
            inputClassName = "",
            ...props
        },
        ref
    ) => {
        const [focused, setFocused] = useState(false);
        const [showCalendar, setShowCalendar] = useState(false);
        const [internalValue, setInternalValue] = useState<string>("");
        const [currentMonth, setCurrentMonth] = useState(new Date());
        const [selectedTime, setSelectedTime] = useState({
            hours: 12,
            minutes: 0,
        });

        const inputRef = useRef<HTMLInputElement>(null);
        const calendarRef = useRef<HTMLDivElement>(null);
        const containerRef = useRef<HTMLDivElement>(null);
        const inputId = id || `date-input-${name}`;

        // Format date to display string
        const formatDate = (date: Date | string): string => {
            if (!date) return "";

            const d = typeof date === "string" ? new Date(date) : date;
            if (isNaN(d.getTime())) return "";

            const day = String(d.getDate()).padStart(2, "0");
            const month = String(d.getMonth() + 1).padStart(2, "0");
            const year = d.getFullYear();

            if (showTime) {
                const hours = String(d.getHours()).padStart(2, "0");
                const minutes = String(d.getMinutes()).padStart(2, "0");

                if (timeFormat === "12") {
                    const hour12 = d.getHours() % 12 || 12;
                    const ampm = d.getHours() >= 12 ? "PM" : "AM";
                    return `${day}/${month}/${year} ${hour12}:${minutes} ${ampm}`;
                }

                return `${day}/${month}/${year} ${hours}:${minutes}`;
            }

            return `${day}/${month}/${year}`;
        };

        // Parse date from string
        const parseDate = (dateString: string): Date | null => {
            if (!dateString) return null;

            const date = new Date(dateString);
            return isNaN(date.getTime()) ? null : date;
        };

        // Initialize internal value
        useEffect(() => {
            if (value) {
                const date = parseDate(
                    typeof value === "string" ? value : value.toISOString()
                );
                setInternalValue(date ? formatDate(date) : "");
                if (date) setCurrentMonth(date);
            } else {
                setInternalValue("");
            }
        }, [value, showTime, timeFormat]);

        const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
            setFocused(true);
            onFocus?.(e);
        };

        const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
            // Only blur if not clicking on calendar
            if (!calendarRef.current?.contains(e.relatedTarget as Node)) {
                setFocused(false);
                onBlur?.(e);
            }
        };

        const handleInputClick = (e: React.MouseEvent) => {
            e.preventDefault();
            e.stopPropagation();

            if (!disabled && !readOnly) {
                setShowCalendar(true);
                setFocused(true);
            }
        };

        const handleDateSelect = (date: Date) => {
            if (showTime) {
                date.setHours(selectedTime.hours);
                date.setMinutes(selectedTime.minutes);
            }

            const formattedDate = formatDate(date);
            setInternalValue(formattedDate);

            const isoDate = date.toISOString().split("T")[0];

            onChange?.(isoDate);

            if (!showTime) {
                setShowCalendar(false);
                inputRef.current?.blur();
            }
        };

        const handleTimeChange = (hours: number, minutes: number) => {
            setSelectedTime({ hours, minutes });

            if (value) {
                const currentDate = parseDate(
                    typeof value === "string" ? value : value.toISOString()
                );
                if (currentDate) {
                    currentDate.setHours(hours);
                    currentDate.setMinutes(minutes);

                    const isoDate = currentDate.toISOString().split("T")[0];
                    onChange?.(isoDate);
                }
            }
        };

        const handleClear = (e: React.MouseEvent) => {
            e.preventDefault();
            e.stopPropagation();

            setInternalValue("");

            onChange?.("");
        };

        const handlePrevMonth = () => {
            setCurrentMonth(
                (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1)
            );
        };

        const handleNextMonth = () => {
            setCurrentMonth(
                (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1)
            );
        };

        // Generate calendar days
        const generateCalendarDays = () => {
            const year = currentMonth.getFullYear();
            const month = currentMonth.getMonth();
            const firstDay = new Date(year, month, 1);
            const lastDay = new Date(year, month + 1, 0);
            const startDate = new Date(firstDay);
            startDate.setDate(startDate.getDate() - firstDay.getDay());

            const days = [];
            const currentDate = new Date(startDate);

            for (let i = 0; i < 42; i++) {
                days.push(new Date(currentDate));
                currentDate.setDate(currentDate.getDate() + 1);
            }

            return days;
        };

        const isDateDisabled = (date: Date) => {
            if (minDate) {
                const min =
                    typeof minDate === "string" ? new Date(minDate) : minDate;
                if (date < min) return true;
            }
            if (maxDate) {
                const max =
                    typeof maxDate === "string" ? new Date(maxDate) : maxDate;
                if (date > max) return true;
            }
            return false;
        };

        const isDateSelected = (date: Date) => {
            if (!value) return false;
            const selectedDate = parseDate(
                typeof value === "string" ? value : value.toISOString()
            );
            if (!selectedDate) return false;

            return (
                date.getDate() === selectedDate.getDate() &&
                date.getMonth() === selectedDate.getMonth() &&
                date.getFullYear() === selectedDate.getFullYear()
            );
        };

        // Close calendar when clicking outside
        useEffect(() => {
            const handleClickOutside = (event: MouseEvent) => {
                if (
                    containerRef.current &&
                    !containerRef.current.contains(event.target as Node)
                ) {
                    setShowCalendar(false);
                    setFocused(false);
                }
            };

            document.addEventListener("mousedown", handleClickOutside);
            return () =>
                document.removeEventListener("mousedown", handleClickOutside);
        }, []);

        // Handle keyboard events
        const handleKeyDown = (e: React.KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setShowCalendar(!showCalendar);
            } else if (e.key === "Escape") {
                setShowCalendar(false);
                inputRef.current?.blur();
            }
        };

        // Size configurations
        const sizeConfig = {
            sm: {
                container: "h-9",
                input: "text-sm py-1.5 px-3 pl-10 pr-10",
                icon: "w-4 h-4",
                label: "text-xs",
            },
            md: {
                container: "h-11",
                input: "text-sm py-2.5 px-3.5 pl-10 pr-10",
                icon: "w-5 h-5",
                label: "text-sm",
            },
            lg: {
                container: "h-12",
                input: "text-base py-3 px-4 pl-12 pr-12",
                icon: "w-6 h-6",
                label: "text-base",
            },
        };

        const currentSize = sizeConfig[size];
        const hasContent = internalValue !== "";

        const calendarDays = generateCalendarDays();
        const monthNames = [
            "Januari",
            "Februari",
            "Maret",
            "April",
            "Mei",
            "Juni",
            "Juli",
            "Agustus",
            "September",
            "Oktober",
            "November",
            "Desember",
        ];

        return (
            <motion.div
                ref={containerRef}
                className={`relative ${containerClassName} ${className}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
            >
                {label && (
                    <motion.label
                        htmlFor={inputId}
                        className={`
                            block font-medium mb-2 transition-all duration-200
                            ${currentSize.label}
                            ${
                                error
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
                        <span className="flex items-center gap-1">
                            <CalendarDays className="w-3 h-3 text-emerald-500" />
                            {label}
                            {required && (
                                <span className="text-red-500 ml-1">*</span>
                            )}
                        </span>
                    </motion.label>
                )}

                <div className="relative">
                    <motion.div
                        className={`
                            relative flex items-center w-full rounded-xl border-2
                            bg-white/80 backdrop-blur-sm shadow-sm
                            transition-all duration-300 ease-out cursor-pointer
                            ${currentSize.container}
                            ${
                                focused || showCalendar
                                    ? error
                                        ? "border-red-400 bg-red-50/30 shadow-red-100"
                                        : "border-emerald-400 bg-emerald-50/30 shadow-emerald-100"
                                    : error
                                    ? "border-red-300 hover:border-red-400"
                                    : hasContent
                                    ? "border-emerald-300 hover:border-emerald-400"
                                    : "border-gray-200 hover:border-emerald-300"
                            }
                            ${
                                disabled
                                    ? "bg-gray-50 border-gray-200 cursor-not-allowed"
                                    : "hover:shadow-md"
                            }
                        `}
                        onClick={handleInputClick}
                        whileHover={!disabled ? { scale: 1.01 } : {}}
                        whileTap={!disabled ? { scale: 0.99 } : {}}
                    >
                        {/* Calendar Icon */}
                        <div className="absolute left-3 flex items-center pointer-events-none z-10">
                            <Calendar
                                className={`
                                ${currentSize.icon}
                                ${
                                    error
                                        ? "text-red-500"
                                        : focused || hasContent
                                        ? "text-emerald-500"
                                        : "text-gray-400"
                                }
                            `}
                            />
                        </div>

                        {/* Input Field */}
                        <input
                            ref={inputRef}
                            id={inputId}
                            name={name}
                            type="text"
                            value={internalValue}
                            onChange={() => {}} // Controlled by calendar
                            onBlur={handleBlur}
                            onFocus={handleFocus}
                            onKeyDown={handleKeyDown}
                            disabled={disabled}
                            readOnly={true}
                            placeholder={placeholder}
                            required={required}
                            className={`
                                block w-full font-medium text-gray-800 
                                bg-transparent border-0 focus:outline-none focus:ring-0
                                placeholder:text-gray-400 placeholder:font-normal cursor-pointer
                                disabled:bg-transparent disabled:text-gray-500 disabled:cursor-not-allowed
                                ${currentSize.input}
                                ${inputClassName}
                            `}
                            {...props}
                        />

                        {/* Clear Button */}
                        <AnimatePresence>
                            {clearable && hasContent && !disabled && (
                                <motion.button
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    type="button"
                                    onClick={handleClear}
                                    className="absolute right-3 p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors z-20"
                                    tabIndex={-1}
                                >
                                    <X className="w-3 h-3" />
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Calendar Dropdown */}
                    <AnimatePresence>
                        {showCalendar && (
                            <motion.div
                                ref={calendarRef}
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                className="absolute z-50 mt-2 bg-white border border-emerald-200 rounded-2xl shadow-xl p-4 min-w-80"
                                onMouseDown={(e) => e.preventDefault()} // Prevent input blur
                            >
                                {/* Calendar Header */}
                                <div className="flex items-center justify-between mb-4">
                                    <motion.button
                                        type="button"
                                        onClick={handlePrevMonth}
                                        className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <ChevronLeft className="w-4 h-4" />
                                    </motion.button>

                                    <h3 className="text-lg font-semibold text-gray-800">
                                        {monthNames[currentMonth.getMonth()]}{" "}
                                        {currentMonth.getFullYear()}
                                    </h3>

                                    <motion.button
                                        type="button"
                                        onClick={handleNextMonth}
                                        className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <ChevronRight className="w-4 h-4" />
                                    </motion.button>
                                </div>

                                {/* Calendar Grid */}
                                <div className="grid grid-cols-7 gap-1 mb-4">
                                    {/* Week day headers */}
                                    {[
                                        "Min",
                                        "Sen",
                                        "Sel",
                                        "Rab",
                                        "Kam",
                                        "Jum",
                                        "Sab",
                                    ].map((day) => (
                                        <div
                                            key={day}
                                            className="p-2 text-center text-xs font-medium text-gray-500"
                                        >
                                            {day}
                                        </div>
                                    ))}

                                    {/* Calendar days */}
                                    {calendarDays.map((date, index) => {
                                        const isCurrentMonth =
                                            date.getMonth() ===
                                            currentMonth.getMonth();
                                        const isToday =
                                            date.toDateString() ===
                                            new Date().toDateString();
                                        const isSelected = isDateSelected(date);
                                        const isDisabled = isDateDisabled(date);

                                        return (
                                            <motion.button
                                                key={index}
                                                type="button"
                                                onClick={() =>
                                                    !isDisabled &&
                                                    handleDateSelect(date)
                                                }
                                                disabled={isDisabled}
                                                className={`
                                                    p-2 text-sm rounded-lg transition-all duration-200
                                                    ${
                                                        isCurrentMonth
                                                            ? isSelected
                                                                ? "bg-emerald-500 text-white shadow-md"
                                                                : isToday
                                                                ? "bg-emerald-100 text-emerald-800 font-semibold"
                                                                : isDisabled
                                                                ? "text-gray-300 cursor-not-allowed"
                                                                : "text-gray-700 hover:bg-emerald-50"
                                                            : "text-gray-300"
                                                    }
                                                `}
                                                whileHover={
                                                    !isDisabled
                                                        ? { scale: 1.05 }
                                                        : {}
                                                }
                                                whileTap={
                                                    !isDisabled
                                                        ? { scale: 0.95 }
                                                        : {}
                                                }
                                            >
                                                {date.getDate()}
                                            </motion.button>
                                        );
                                    })}
                                </div>

                                {/* Time Picker */}
                                {showTime && (
                                    <div className="border-t border-gray-200 pt-4">
                                        <div className="flex items-center gap-2 justify-center">
                                            <Clock className="w-4 h-4 text-emerald-500" />
                                            <span className="text-sm font-medium text-gray-700">
                                                Waktu:
                                            </span>

                                            {/* Hours */}
                                            <select
                                                value={selectedTime.hours}
                                                onChange={(e) =>
                                                    handleTimeChange(
                                                        parseInt(
                                                            e.target.value
                                                        ),
                                                        selectedTime.minutes
                                                    )
                                                }
                                                className="px-2 py-1 border border-emerald-200 rounded-lg text-sm focus:outline-none focus:border-emerald-400"
                                            >
                                                {Array.from(
                                                    {
                                                        length:
                                                            timeFormat === "12"
                                                                ? 12
                                                                : 24,
                                                    },
                                                    (_, i) => {
                                                        const hour =
                                                            timeFormat === "12"
                                                                ? i + 1
                                                                : i;
                                                        return (
                                                            <option
                                                                key={hour}
                                                                value={hour}
                                                            >
                                                                {String(
                                                                    hour
                                                                ).padStart(
                                                                    2,
                                                                    "0"
                                                                )}
                                                            </option>
                                                        );
                                                    }
                                                )}
                                            </select>

                                            <span className="text-gray-500">
                                                :
                                            </span>

                                            {/* Minutes */}
                                            <select
                                                value={selectedTime.minutes}
                                                onChange={(e) =>
                                                    handleTimeChange(
                                                        selectedTime.hours,
                                                        parseInt(e.target.value)
                                                    )
                                                }
                                                className="px-2 py-1 border border-emerald-200 rounded-lg text-sm focus:outline-none focus:border-emerald-400"
                                            >
                                                {Array.from(
                                                    { length: 60 },
                                                    (_, i) => (
                                                        <option
                                                            key={i}
                                                            value={i}
                                                        >
                                                            {String(i).padStart(
                                                                2,
                                                                "0"
                                                            )}
                                                        </option>
                                                    )
                                                )}
                                            </select>

                                            {timeFormat === "12" && (
                                                <select
                                                    value={
                                                        selectedTime.hours >= 12
                                                            ? "PM"
                                                            : "AM"
                                                    }
                                                    onChange={(e) => {
                                                        const isPM =
                                                            e.target.value ===
                                                            "PM";
                                                        const newHours = isPM
                                                            ? selectedTime.hours +
                                                              12
                                                            : selectedTime.hours -
                                                              12;
                                                        handleTimeChange(
                                                            newHours,
                                                            selectedTime.minutes
                                                        );
                                                    }}
                                                    className="px-2 py-1 border border-emerald-200 rounded-lg text-sm focus:outline-none focus:border-emerald-400"
                                                >
                                                    <option value="AM">
                                                        AM
                                                    </option>
                                                    <option value="PM">
                                                        PM
                                                    </option>
                                                </select>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Error/Hint Message */}
                <AnimatePresence>
                    {(error || hint) && (
                        <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="mt-2"
                        >
                            {error ? (
                                <div className="flex items-center gap-1.5 text-sm text-red-600">
                                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                    <span>{error}</span>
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

DateInput.displayName = "DateInput";
export default DateInput;
