"use client";

import { useState } from "react";
import ScraperForm from "@/components/ScraperForm";
import DataTable from "@/components/DataTable";
import { Search, MapPin, Filter, Database, Download, Trash2, Loader2 } from "lucide-react";

export default function Home() {
    const [isScraping, setIsScraping] = useState(false);
    const [results, setResults] = useState<any[]>([]);

    const handleStartExtraction = async (formData: any) => {
        setIsScraping(true);
        try {
            const response = await fetch("/api/scrape", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            const result = await response.json();
            if (result.success) {
                setResults(result.data.map((item: any, index: number) => ({ ...item, id: index + 1 })));
            } else {
                alert("Extraction failed: " + result.error);
            }
        } catch (error) {
            console.error("Error during extraction:", error);
            alert("An error occurred during extraction.");
        } finally {
            setIsScraping(false);
        }
    };

    const handleExportCSV = async () => {
        try {
            const response = await fetch("/api/export", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ data: results }),
            });
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `scrapex-export-${new Date().toISOString().split('T')[0]}.csv`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Export failed:", error);
            alert("Failed to export data.");
        }
    };

    return (
        <main className="min-h-screen p-6 md:p-12 lg:p-20 bg-gray-50/50">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header section */}
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                        Google Maps Data Scraper
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Extract business and institutional data based on location, range, and category with ease.
                    </p>
                </div>

                {/* Scraper Form Card */}
                <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-lg">
                    <div className="p-6 md:p-8">
                        <ScraperForm onStart={handleStartExtraction} isLoading={isScraping} />
                    </div>
                </div>

                {/* Results Section */}
                {results.length > 0 && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-5 duration-500">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <h2 className="text-2xl font-semibold text-slate-800 flex items-center gap-2">
                                <Database className="w-6 h-6 text-primary" />
                                Extraction Results
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                <button
                                    onClick={() => { }}
                                    className="inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors gap-2"
                                >
                                    <Filter className="w-4 h-4" />
                                    Filter Data
                                </button>
                                <button
                                    onClick={() => setResults([])}
                                    className="inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors gap-2"
                                >
                                    <Trash2 className="w-4 h-4" />
                                    Clear Results
                                </button>
                                <button
                                    onClick={handleExportCSV}
                                    className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-primary rounded-xl hover:bg-primary-hover transition-colors shadow-sm gap-2"
                                >
                                    <Download className="w-4 h-4" />
                                    Export to CSV
                                </button>
                            </div>
                        </div>

                        <DataTable data={results} onRemoveRow={(id) => setResults(results.filter(r => r.id !== id))} />
                    </div>
                )}
            </div>
        </main>
    );
}
