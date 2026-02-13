"use client";

import { useState } from "react";
import { Search, MapPin, Layers, CheckSquare, Plus, Loader2, Navigation, Database } from "lucide-react";

interface ScraperFormProps {
    onStart: (data: any) => void;
    isLoading: boolean;
}

export default function ScraperForm({ onStart, isLoading }: ScraperFormProps) {
    const [source, setSource] = useState("google-maps");
    const [customSource, setCustomSource] = useState("");
    const [location, setLocation] = useState("");
    const [range, setRange] = useState("5km");
    const [categories, setCategories] = useState<string[]>([]);
    const [customCategory, setCustomCategory] = useState("");
    const [fields, setFields] = useState<string[]>(["Name", "Address", "Website", "Phone Number", "Location"]);
    const [customField, setCustomField] = useState("");

    const defaultCategories = ["Schools", "Colleges", "Universities", "Coaching Centers", "Hospitals", "Restaurants"];
    const defaultFields = ["Name", "Address", "Website", "Phone Number", "Location"];

    const handleToggleCategory = (cat: string) => {
        setCategories(prev =>
            prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
        );
    };

    const handleAddCustomCategory = () => {
        if (customCategory && !categories.includes(customCategory)) {
            setCategories([...categories, customCategory]);
            setCustomCategory("");
        }
    };

    const handleToggleField = (field: string) => {
        setFields(prev =>
            prev.includes(field) ? prev.filter(f => f !== field) : [...prev, field]
        );
    };

    const handleAddCustomField = () => {
        if (customField && !fields.includes(customField)) {
            setFields([...fields, customField]);
            setCustomField("");
        }
    };

    const handleUseLocation = () => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition((position) => {
                setLocation(`${position.coords.latitude}, ${position.coords.longitude}`);
            });
        }
    };

    return (
        <div className="space-y-8">
            {/* Section 1: Select Source */}
            <section className="space-y-4">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 uppercase tracking-wider">
                    <Database className="w-4 h-4 text-primary" />
                    Select Source
                </label>
                <div className="space-y-3">
                    <select
                        value={source}
                        onChange={(e) => setSource(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-700 appearance-none cursor-pointer"
                        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.5rem' }}
                    >
                        <option value="google-maps">Google Maps</option>
                        <option value="other">Other Source</option>
                    </select>
                    {source === "other" && (
                        <input
                            type="text"
                            placeholder="Enter custom source URL or platform name"
                            value={customSource}
                            onChange={(e) => setCustomSource(e.target.value)}
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-700"
                        />
                    )}
                </div>
            </section>

            {/* Section 2: Location Settings */}
            <section className="space-y-4">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 uppercase tracking-wider">
                    <MapPin className="w-4 h-4 text-primary" />
                    Location Settings
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Area / Address (e.g. Hyderabad)"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-700"
                            />
                            <Search className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                        </div>
                        <button
                            onClick={handleUseLocation}
                            className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-hover transition-colors p-1"
                        >
                            <Navigation className="w-4 h-4" />
                            Use My Current Location
                        </button>
                    </div>
                    <div className="space-y-3">
                        <select
                            value={range}
                            onChange={(e) => setRange(e.target.value)}
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-700 appearance-none cursor-pointer"
                            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.5rem' }}
                        >
                            <option value="1km">1km Radius</option>
                            <option value="5km">5km Radius</option>
                            <option value="10km">10km Radius</option>
                            <option value="20km">20km Radius</option>
                            <option value="custom">Custom Range</option>
                        </select>
                        {range === "custom" && (
                            <input
                                type="text"
                                placeholder="Enter custom radius (e.g. 50km)"
                                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-700"
                            />
                        )}
                    </div>
                </div>
            </section>

            {/* Section 3: Category Selection */}
            <section className="space-y-4">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 uppercase tracking-wider">
                    <Layers className="w-4 h-4 text-primary" />
                    Category Selection
                </label>
                <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {defaultCategories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => handleToggleCategory(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${categories.includes(cat)
                                    ? "bg-primary text-white border-primary shadow-sm"
                                    : "bg-white text-slate-600 border-slate-200 hover:border-primary/40"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Add custom category"
                            value={customCategory}
                            onChange={(e) => setCustomCategory(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleAddCustomCategory()}
                            className="flex-1 px-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-700 text-sm"
                        />
                        <button
                            onClick={handleAddCustomCategory}
                            className="px-4 py-2 bg-slate-100 text-slate-700 font-medium rounded-xl hover:bg-slate-200 transition-colors text-sm flex items-center gap-2"
                        >
                            <Plus className="w-4 h-4" /> Add
                        </button>
                    </div>
                    {categories.filter(c => !defaultCategories.includes(c)).length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                            {categories.filter(c => !defaultCategories.includes(c)).map(cat => (
                                <span key={cat} className="px-3 py-1 bg-blue-50 text-primary text-xs font-semibold rounded-lg border border-blue-100 flex items-center gap-1">
                                    {cat}
                                    <button onClick={() => handleToggleCategory(cat)} className="hover:text-red-500">×</button>
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Section 4: Fields to Extract */}
            <section className="space-y-4">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 uppercase tracking-wider">
                    <CheckSquare className="w-4 h-4 text-primary" />
                    Fields to Extract
                </label>
                <div className="space-y-4">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {defaultFields.map(field => (
                            <label key={field} className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                                <input
                                    type="checkbox"
                                    checked={fields.includes(field)}
                                    onChange={() => handleToggleField(field)}
                                    className="w-4 h-4 rounded text-primary focus:ring-primary border-slate-300"
                                />
                                <span className="text-sm text-slate-700 font-medium">{field}</span>
                            </label>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Add custom field (e.g. Email)"
                            value={customField}
                            onChange={(e) => setCustomField(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleAddCustomField()}
                            className="flex-1 px-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-700 text-sm"
                        />
                        <button
                            onClick={handleAddCustomField}
                            className="px-4 py-2 bg-slate-100 text-slate-700 font-medium rounded-xl hover:bg-slate-200 transition-colors text-sm flex items-center gap-2"
                        >
                            <Plus className="w-4 h-4" /> Add
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                        {fields.map(field => (
                            <span key={field} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-lg border border-slate-200 flex items-center gap-2">
                                {field}
                                <button onClick={() => handleToggleField(field)} className="text-slate-400 hover:text-red-500">×</button>
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Action Button */}
            <div className="pt-6">
                <button
                    onClick={() => onStart({ source, location, range, categories, fields })}
                    disabled={isLoading || !location}
                    className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-hover disabled:bg-slate-300 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-3 text-lg"
                >
                    {isLoading ? (
                        <><Loader2 className="w-6 h-6 animate-spin" /> Scraping Data...</>
                    ) : (
                        <>Start Extraction</>
                    )}
                </button>
            </div>
        </div>
    );
}
