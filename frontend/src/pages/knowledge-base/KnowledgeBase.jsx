import { BookOpen, Upload, MessageSquare } from 'lucide-react';

export default function KnowledgeBase() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-8 h-8 text-cyan-400" />
          <h1 className="text-3xl font-bold">Startup Knowledge Base</h1>
        </div>
        <p className="text-slate-400">RAG-powered document intelligence</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upload Section */}
        <div className="glass-effect rounded-2xl p-8 border border-slate-700">
          <div className="flex items-center gap-2 mb-4">
            <Upload className="w-5 h-5 text-cyan-400" />
            <h3 className="font-semibold">Upload Documents</h3>
          </div>
          <p className="text-sm text-slate-400 mb-4">Upload PDFs, DOCX, PPTX files</p>
          <button className="w-full border-2 border-dashed border-slate-600 rounded-lg py-8 text-slate-400 hover:border-indigo-500 transition-all">
            Click to upload or drag and drop
          </button>
        </div>

        {/* Query Section */}
        <div className="glass-effect rounded-2xl p-8 border border-slate-700">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="w-5 h-5 text-cyan-400" />
            <h3 className="font-semibold">Query Documents</h3>
          </div>
          <p className="text-sm text-slate-400 mb-4">Ask questions about your documents</p>
          <input
            type="text"
            placeholder="Ask a question..."
            className="w-full px-4 py-2 rounded-lg glass-effect border border-slate-600 focus:border-indigo-500 transition-all"
          />
        </div>
      </div>
    </div>
  );
}
