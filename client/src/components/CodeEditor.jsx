import { useState } from "react";

const CodeEditor = ({ code, setCode, language, setLanguage, onSubmit, loading }) => {
    const languages = [
        { value: "cpp", label: "C++" },
        { value: "c", label: "C" },
        { value: "python", label: "Python" },
        { value: "java", label: "Java" },
        { value: "javascript", label: "JavaScript" },
    ];

    return (
        <div className="code-editor">
            <div className="editor-toolbar">
                <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="language-select"
                >
                    {languages.map((lang) => (
                        <option key={lang.value} value={lang.value}>
                            {lang.label}
                        </option>
                    ))}
                </select>
                <button
                    onClick={onSubmit}
                    disabled={loading}
                    className="btn btn-primary"
                >
                    {loading ? "⏳ Running..." : "▶ Submit Code"}
                </button>
            </div>
            <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="code-textarea"
                placeholder="Write your solution here..."
                spellCheck="false"
            />
        </div>
    );
};

export default CodeEditor;
