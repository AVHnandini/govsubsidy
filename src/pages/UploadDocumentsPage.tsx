import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, FileText, Upload, Trash2, CheckCircle2, CloudLightning, ArrowRight } from 'lucide-react';
import { DashboardLayout } from '../components/DashboardLayout';

interface UploadState {
  [docType: string]: {
    name: string;
    progress: number;
    uploaded: boolean;
  };
}

export const UploadDocumentsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { schemes, applyToScheme } = useApp();
  const navigate = useNavigate();

  const scheme = schemes.find(s => s.id === id);

  const [draft, setDraft] = useState<any>(null);
  const [uploads, setUploads] = useState<UploadState>({});
  const [dragActive, setDragActive] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Load the draft application from local storage
  useEffect(() => {
    const saved = localStorage.getItem('gov_draft_application');
    if (saved) {
      setDraft(JSON.parse(saved));
    }
  }, []);

  if (!scheme) {
    return (
      <DashboardLayout>
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
          <p className="text-gray-400 font-bold mb-3">Scheme reference not found</p>
          <Link to="/schemes" className="text-purple-800 underline font-bold text-xs">Return to Catalog</Link>
        </div>
      </DashboardLayout>
    );
  }

  // Simulate progress uploading
  const handleFileChange = (docType: string, fileName: string) => {
    // Set initial uploading state
    setUploads(prev => ({
      ...prev,
      [docType]: { name: fileName, progress: 10, uploaded: false }
    }));

    // Trigger progressive tick up
    const interval = setInterval(() => {
      setUploads(prev => {
        const current = prev[docType];
        if (!current) {
          clearInterval(interval);
          return prev;
        }
        if (current.progress >= 100) {
          clearInterval(interval);
          return {
            ...prev,
            [docType]: { ...current, progress: 100, uploaded: true }
          };
        }
        return {
          ...prev,
          [docType]: { ...current, progress: current.progress + 30 }
        };
      });
    }, 200);
  };

  const handleDelete = (docType: string) => {
    setUploads(prev => {
      const copy = { ...prev };
      delete copy[docType];
      return copy;
    });
  };

  // Drag and drop handlers
  const handleDrag = (e: React.DragEvent, docType: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(docType);
    } else if (e.type === "dragleave") {
      setDragActive(null);
    }
  };

  const handleDrop = (e: React.DragEvent, docType: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(null);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      handleFileChange(docType, file.name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Ensure all required documents are uploaded
    const missingDocs = scheme.requiredDocuments.filter(doc => !uploads[doc]?.uploaded);
    if (missingDocs.length > 0) {
      alert(`Please upload all required certificates before submitting:\n- ${missingDocs.join('\n- ')}`);
      return;
    }

    setLoading(true);

    setTimeout(() => {
      // Prepare details
      const personal = draft?.personalDetails || {
        fullName: 'Rajesh Kumar Sharma',
        aadhaar: '5432-8765-1092',
        phone: '+91 98765 43210',
        income: 180000,
        state: 'Uttar Pradesh',
        district: 'Gorakhpur'
      };

      const bank = draft?.bankDetails || {
        bankName: 'State Bank of India',
        accountNumber: '30291827461',
        ifsc: 'SBIN0001234'
      };

      const filesList = scheme.requiredDocuments.map(doc => ({
        name: uploads[doc].name,
        type: doc
      }));

      // Apply
      const newAppId = applyToScheme(scheme.id, personal, bank, filesList);

      // Clear draft
      localStorage.removeItem('gov_draft_application');
      setLoading(false);

      alert(`Application filed successfully! Your Reference ID is ${newAppId}. Forwarded to sub-division Verification Officer.`);
      navigate('/citizen/tracking');
    }, 1500);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6" id="upload_documents_page_root">
        
        {/* Header navigation and status info */}
        <div className="space-y-3">
          <Link to={`/schemes/${scheme.id}/apply`} className="inline-flex items-center text-xs font-bold text-purple-800 hover:text-purple-900 transition">
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            <span>Return to Form Details</span>
          </Link>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 flex justify-between items-center">
            <div>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-sm">KYC Attachments</span>
              <h1 className="text-lg font-extrabold text-slate-900 mt-1.5">Upload Required Certificates</h1>
              <p className="text-xs text-gray-500 mt-0.5">Scheme: <span className="font-semibold text-slate-800">{scheme.title}</span></p>
            </div>
            <div className="hidden sm:block text-right text-xs">
              <p className="text-slate-400">Step 2 of 2</p>
              <p className="font-bold text-slate-800">Document Upload</p>
            </div>
          </div>
        </div>

        {/* Step progress bar */}
        <div className="bg-gray-200 h-1 rounded-full overflow-hidden">
          <div className="w-full h-full bg-purple-800 animate-pulse"></div>
        </div>

        {/* Upload Container Grid */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main upload list */}
          <div className="lg:col-span-8 space-y-4">
            
            {scheme.requiredDocuments.map((docType) => {
              const fileUpload = uploads[docType];
              const isDrag = dragActive === docType;

              return (
                <div 
                  key={docType}
                  className={`bg-white p-5 rounded-2xl border transition ${
                    fileUpload?.uploaded 
                      ? 'border-emerald-200 bg-emerald-50/5' 
                      : isDrag 
                        ? 'border-purple-500 bg-purple-50/30' 
                        : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onDragEnter={(e) => handleDrag(e, docType)}
                  onDragOver={(e) => handleDrag(e, docType)}
                  onDragLeave={(e) => handleDrag(e, docType)}
                  onDrop={(e) => handleDrop(e, docType)}
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-800 uppercase tracking-wide">{docType}</p>
                      <p className="text-[11px] text-gray-400 font-semibold">Accepted formats: PDF, JPG, PNG (Max 5MB)</p>
                    </div>

                    <div className="w-full md:w-auto">
                      {!fileUpload ? (
                        <div className="relative">
                          <input 
                            type="file"
                            id={`file-${docType}`}
                            className="hidden"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                handleFileChange(docType, e.target.files[0].name);
                              }
                            }}
                          />
                          <label 
                            htmlFor={`file-${docType}`}
                            className="text-xs font-bold text-purple-800 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 border border-purple-200 px-4 py-2.5 rounded-lg transition flex items-center justify-center space-x-1.5 cursor-pointer"
                          >
                            <Upload className="w-4 h-4" />
                            <span>Select Document File</span>
                          </label>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-3 bg-gray-50 border border-gray-100 p-2 rounded-xl">
                          <FileText className="w-4 h-4 text-purple-800" />
                          <div className="leading-none text-left">
                            <p className="text-xs font-bold text-gray-800 max-w-[150px] truncate">{fileUpload.name}</p>
                            <p className="text-[9px] text-gray-400 font-semibold mt-1">{fileUpload.progress}% Uploaded</p>
                          </div>
                          
                          {fileUpload.uploaded ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border-2 border-slate-300 border-t-purple-800 animate-spin"></div>
                          )}

                          <button 
                            type="button" 
                            onClick={() => handleDelete(docType)}
                            className="p-1.5 hover:bg-red-50 text-red-500 rounded-lg transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Progress bar indicator */}
                  {fileUpload && !fileUpload.uploaded && (
                    <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden mt-4">
                      <div className="h-full bg-purple-800" style={{ width: `${fileUpload.progress}%` }}></div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Submission triggers */}
            <div className="flex justify-between items-center bg-white p-5 rounded-2xl border border-gray-100">
              <span className="text-xs text-gray-400 font-semibold">Confirm uploads before submitting to registry.</span>
              <button 
                type="submit"
                disabled={loading}
                className="bg-[#138808] hover:bg-emerald-600 text-white text-xs font-bold px-6 py-3 rounded-xl transition flex items-center space-x-1.5 shadow-sm cursor-pointer"
              >
                {loading ? (
                  <span>Saving application to cloud...</span>
                ) : (
                  <>
                    <span>Submit Completed Application</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

          </div>

          {/* Right sidebar instructions */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-[#0f172a] text-white p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4 text-sky-400">
                <CloudLightning className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm">Self-Attestation Rule</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Ensure uploaded scans are self-attested (signed by you at the margin) where applicable. Document clarity is important; blurry files trigger immediate verifier rejections.
              </p>
              <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl text-[10px] text-slate-400">
                Uploaded data is encrypted with SHA-256 signatures before forwarding to district offices.
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-100 text-xs text-gray-600 leading-relaxed">
              <p className="font-bold text-slate-800 mb-2">Need Help Uploading?</p>
              Visit your local Common Service Centre (CSC) for support with land document scans and mobile Aadhaar seeding triggers.
            </div>

          </div>

        </form>
      </div>
    </DashboardLayout>
  );
};
