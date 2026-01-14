import { Loader2, CheckCircle2, Save } from "lucide-react";

const SaveButton = ({ saving, saveSuccess, onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30"
  >
    {saving ? (
      <>
        <Loader2 className="w-4 h-4 animate-spin" />
        <span>Saving...</span>
      </>
    ) : saveSuccess ? (
      <>
        <CheckCircle2 className="w-4 h-4" />
        <span>Saved!</span>
      </>
    ) : (
      <>
        <Save className="w-4 h-4" />
        <span>Save Changes</span>
      </>
    )}
  </button>
);

export default SaveButton;
