import { useEffect, useRef, useState } from "react";
import { Camera, Loader2 } from "lucide-react";

const SIZES = {
  md: "w-20 h-20",
  lg: "w-24 h-24",
};

const ProfileImageUpload = ({
  image = "",
  name = "User",
  uploading = false,
  disabled = false,
  error = "",
  size = "md",
  helperText = "JPG or PNG · up to 5 MB",
  onSelect,
}) => {
  const inputRef = useRef(null);
  const previewUrlRef = useRef(null);
  const [preview, setPreview] = useState("");
  const [localError, setLocalError] = useState("");

  useEffect(
    () => () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    },
    [],
  );

  const initials =
    name
      ?.split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  const displaySrc = preview || image;
  const hasImage = Boolean(displaySrc);
  const shownError = error || localError;
  const sizeCls = SIZES[size] || SIZES.md;

  const handleChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setLocalError("Please choose an image file (JPG or PNG).");
      setPreview("");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setLocalError("Image is too large. Maximum size is 5 MB.");
      setPreview("");
      return;
    }

    setLocalError("");
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = URL.createObjectURL(file);
    setPreview(previewUrlRef.current);
    onSelect?.(file);
  };

  const pick = () => inputRef.current?.click();

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        disabled={disabled || uploading}
        className="hidden"
      />
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-4">
        <div className={`${sizeCls} relative shrink-0`}>
          {hasImage ? (
            <img
              src={displaySrc}
              alt={name}
              className={`${sizeCls} rounded-2xl object-cover border-4 border-white shadow-sm bg-white`}
            />
          ) : (
            <div
              className={`${sizeCls} rounded-2xl border-4 border-white shadow-sm bg-slate-700 text-white flex items-center justify-center text-2xl font-bold font-sans`}
            >
              {initials}
            </div>
          )}
          {uploading && (
            <div
              className={`absolute inset-0 rounded-2xl bg-black/50 flex items-center justify-center z-10`}
            >
              <Loader2 size={22} className="text-white animate-spin" />
            </div>
          )}
        </div>

        <div className="flex flex-col items-center sm:items-start gap-1.5">
          <button
            type="button"
            onClick={pick}
            disabled={disabled || uploading}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 font-sans transition-all duration-200 hover:border-[#0b1628] hover:bg-[#0b1628] hover:text-white disabled:cursor-not-allowed disabled:opacity-50 shadow-sm hover:shadow-md"
          >
            {uploading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Uploading…
              </>
            ) : (
              <>
                <Camera size={16} />
                {hasImage ? "Change Photo" : "Upload Photo"}
              </>
            )}
          </button>
          <p className="text-xs text-gray-400 font-sans">{helperText}</p>
        </div>
      </div>
      {shownError && (
        <p className="mt-2 text-xs font-medium text-red-500 font-sans">{shownError}</p>
      )}
    </div>
  );
};

export default ProfileImageUpload;