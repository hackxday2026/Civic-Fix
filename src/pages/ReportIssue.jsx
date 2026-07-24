import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { addIssue } from "../data/issuesStore";

export default function ReportIssue() {
  const navigate = useNavigate();
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const [imageAnalysis, setImageAnalysis] = useState(null); // { authenticity, staleness, reasons: [], summary }
  const [analyzingImage, setAnalyzingImage] = useState(false);
  const [analysisError, setAnalysisError] = useState(null);

  const analyzeImage = async (dataUrl) => {
    setAnalyzingImage(true);
    setAnalysisError(null);
    setImageAnalysis(null);
    try {
      const [, mediaType, base64Data] = dataUrl.match(/^data:(.+);base64,(.*)$/) || [];
      if (!base64Data) throw new Error("Could not read image data.");

      // Calls our own backend (server/index.js), which holds the real
      // Anthropic API key and forwards the request. The browser never
      // talks to api.anthropic.com directly.
      const response = await fetch("http://localhost:3001/api/analyze-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ base64Data, mediaType }),
      });

      if (!response.ok) {
        const errBody = await response.json().catch(() => ({}));
        throw new Error(errBody.error || `Request failed with status ${response.status}`);
      }

      const parsed = await response.json();
      setImageAnalysis(parsed);
    } catch (err) {
      console.error("Image analysis error:", err);
      setAnalysisError("Couldn't run AI photo review right now. You can still submit your report.");
    } finally {
      setAnalyzingImage(false);
    }
  };

  const processFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setPhotoFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      setPhotoPreview(reader.result);
      analyzeImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e) => {
    processFile(e.target.files?.[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    processFile(e.dataTransfer.files?.[0]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const [locating, setLocating] = useState(false);
  const [coords, setCoords] = useState(null);

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCoords({ latitude, longitude });
        // Reverse geocoding would normally happen here (e.g. via a
        // Nominatim/Google Geocoding API call) to auto-fill district,
        // municipality, and ward. For now we just fill the address field
        // with the raw coordinates so the user can see it worked.
        const addressInput = document.getElementById("address");
        if (addressInput) {
          addressInput.value = `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
        }
        setLocating(false);
      },
      (err) => {
        alert("Could not get your location: " + err.message);
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value;
    const ward = document.getElementById("ward")?.value || "";
    const address = document.getElementById("address")?.value || "";
    const priority =
      document.querySelector('input[name="priority"]:checked')?.value || "Medium";

    addIssue({
      title,
      description,
      category,
      priority,
      location: `${ward} ${address}`.trim(),
      photoDataUrl: photoPreview,
      photoAiReview: imageAnalysis || null,
    });

    navigate("/report-submitted");
  };

  return (
    <main className="flex-grow w-full max-w-container-max mx-auto px-gutter py-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
        {/* Left: Report Form */}
        <div className="lg:col-span-7 bg-surface p-xl rounded-xl border border-outline-variant shadow-sm">
          <div className="mb-xl">
            <h1 className="text-headline-lg font-headline-lg text-on-surface">Submit New Issue</h1>
            <p className="text-body-md text-on-surface-variant mt-xs">
              Provide details about the infrastructure or safety concern in your area.
            </p>
          </div>

          <form className="space-y-lg" id="issueForm" onSubmit={handleSubmit}>
            {/* Title */}
            <div className="space-y-xs">
              <label
                className="text-label-md font-label-md text-on-surface-variant block uppercase tracking-wider"
                htmlFor="title"
              >
                Issue Title
              </label>
              <input
                className="w-full px-md py-sm border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary-container focus:border-primary outline-none transition-all placeholder:text-outline font-body-md"
                id="title"
                placeholder="e.g., Pothole on Maple Street"
                type="text"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
              {/* Category */}
              <div className="space-y-xs">
                <label
                  className="text-label-md font-label-md text-on-surface-variant block uppercase tracking-wider"
                  htmlFor="category"
                >
                  Category
                </label>
                <select
                  className="w-full px-md py-sm border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary-container focus:border-primary outline-none transition-all bg-surface font-body-md"
                  id="category"
                  defaultValue=""
                >
                  <option disabled value="">
                    Select category
                  </option>
                  <option value="Roads &amp; Sidewalks">Roads &amp; Sidewalks</option>
                  <option value="Sanitation">Sanitation</option>
                  <option value="Public Safety">Public Safety</option>
                  <option value="Graffiti">Graffiti</option>
                  <option value="Street Lighting">Street Lighting</option>
                </select>
              </div>

              {/* Priority */}
              <div className="space-y-xs">
                <label
                  className="text-label-md font-label-md text-on-surface-variant block uppercase tracking-wider"
                  htmlFor="priority"
                >
                  Priority
                </label>
                <div className="flex gap-sm">
                  <label className="flex-1">
                    <input className="sr-only peer" name="priority" type="radio" value="Low" />
                    <div className="text-center py-sm border border-outline-variant rounded-lg peer-checked:bg-secondary-container peer-checked:border-secondary peer-checked:text-on-secondary-container cursor-pointer hover:bg-surface-container transition-all text-body-md">
                      Low
                    </div>
                  </label>
                  <label className="flex-1">
                    <input
                      defaultChecked
                      className="sr-only peer"
                      name="priority"
                      type="radio"
                      value="Medium"
                    />
                    <div className="text-center py-sm border border-outline-variant rounded-lg peer-checked:bg-primary-container peer-checked:border-primary peer-checked:text-on-primary-container cursor-pointer hover:bg-surface-container transition-all text-body-md">
                      Med
                    </div>
                  </label>
                  <label className="flex-1">
                    <input className="sr-only peer" name="priority" type="radio" value="High" />
                    <div className="text-center py-sm border border-outline-variant rounded-lg peer-checked:bg-error-container peer-checked:border-error peer-checked:text-on-error-container cursor-pointer hover:bg-surface-container transition-all text-body-md">
                      High
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-xs">
              <label
                className="text-label-md font-label-md text-on-surface-variant block uppercase tracking-wider"
                htmlFor="description"
              >
                Description
              </label>
              <textarea
                className="w-full px-md py-sm border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary-container focus:border-primary outline-none transition-all placeholder:text-outline font-body-md"
                id="description"
                placeholder="Describe the issue in detail..."
                rows="4"
              ></textarea>
            </div>

            {/* Photo Upload */}
            <div className="space-y-xs">
              <label className="text-label-md font-label-md text-on-surface-variant block uppercase tracking-wider">
                Photo evidence
              </label>
              <div
                className={`border-2 border-dashed rounded-xl p-xl flex flex-col items-center justify-center bg-surface-container-lowest hover:border-primary transition-all cursor-pointer ${
                  isDragging ? "drag-over border-primary" : "border-outline-variant"
                }`}
                id="dropzone"
                onClick={() => fileInputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
              >
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Selected evidence"
                    className="max-h-40 rounded-lg object-cover mb-sm"
                  />
                ) : (
                  <span
                    className="material-symbols-outlined text-[48px] text-outline mb-sm"
                    style={{ fontVariationSettings: "'wght' 200" }}
                  >
                    add_a_photo
                  </span>
                )}
                <p className="text-body-md text-on-surface">
                  {photoFile ? (
                    photoFile.name
                  ) : (
                    <>
                      Drag and drop images or <span className="text-primary font-bold">browse</span>
                    </>
                  )}
                </p>
                <p className="text-caption text-outline-variant mt-xs">Supports JPG, PNG up to 10MB</p>
                <input
                  ref={fileInputRef}
                  accept="image/*"
                  className="hidden"
                  id="fileInput"
                  type="file"
                  onChange={handleFileInputChange}
                />
              </div>

              {/* AI Photo Review */}
              {photoPreview && (
                <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-md mt-sm">
                  {analyzingImage && (
                    <div className="flex items-center gap-sm text-body-md text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px] animate-spin">progress_activity</span>
                      Running AI photo review...
                    </div>
                  )}

                  {!analyzingImage && analysisError && (
                    <p className="text-caption text-on-surface-variant">{analysisError}</p>
                  )}

                  {!analyzingImage && imageAnalysis && (
                    <div className="space-y-sm">
                      <div className="flex items-center gap-sm">
                        <span
                          className={`material-symbols-outlined text-[20px] ${
                            imageAnalysis.authenticity === "likely_genuine"
                              ? "text-secondary"
                              : imageAnalysis.authenticity === "uncertain"
                              ? "text-tertiary"
                              : "text-error"
                          }`}
                        >
                          {imageAnalysis.authenticity === "likely_genuine"
                            ? "verified"
                            : imageAnalysis.authenticity === "uncertain"
                            ? "help"
                            : "warning"}
                        </span>
                        <p className="text-body-md font-bold text-on-surface">
                          {imageAnalysis.authenticity === "likely_genuine" && "Looks like a genuine photo"}
                          {imageAnalysis.authenticity === "uncertain" && "Authenticity uncertain"}
                          {imageAnalysis.authenticity === "likely_not_genuine" &&
                            "May not be a genuine on-site photo"}
                        </p>
                      </div>

                      {imageAnalysis.staleness !== "low_risk" && (
                        <div className="flex items-center gap-sm">
                          <span
                            className={`material-symbols-outlined text-[20px] ${
                              imageAnalysis.staleness === "medium_risk" ? "text-tertiary" : "text-error"
                            }`}
                          >
                            history
                          </span>
                          <p className="text-body-md text-on-surface">
                            {imageAnalysis.staleness === "medium_risk"
                              ? "This photo may be old or already resolved — please double-check."
                              : "This photo shows strong signs of being outdated or already resolved."}
                          </p>
                        </div>
                      )}

                      <p className="text-caption text-on-surface-variant">{imageAnalysis.summary}</p>

                      {imageAnalysis.reasons?.length > 0 && (
                        <ul className="list-disc list-inside text-caption text-on-surface-variant space-y-0.5">
                          {imageAnalysis.reasons.map((reason, i) => (
                            <li key={i}>{reason}</li>
                          ))}
                        </ul>
                      )}

                      <p className="text-caption text-outline-variant italic">
                        AI review is a suggestion only — it does not block submission and may be wrong.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Location */}
            <div className="space-y-md border-t border-outline-variant pt-lg">
              <div className="flex justify-between items-center">
                <label className="text-label-md font-label-md text-on-surface-variant block uppercase tracking-wider">
                  Location Details
                </label>
                <button
                  className="flex items-center gap-xs text-primary font-bold text-label-md hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                  type="button"
                  onClick={handleUseCurrentLocation}
                  disabled={locating}
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    my_location
                  </span>
                  {locating ? "Locating..." : "Use Current Location"}
                </button>
              </div>

              {coords && (
                <div className="w-full h-48 rounded-lg overflow-hidden border border-outline-variant">
                  <iframe
                    title="location-map"
                    className="w-full h-full border-0"
                    loading="lazy"
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                      coords.longitude - 0.01
                    },${coords.latitude - 0.01},${coords.longitude + 0.01},${
                      coords.latitude + 0.01
                    }&layer=mapnik&marker=${coords.latitude},${coords.longitude}`}
                  />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                <div className="space-y-xs">
                  <label className="text-caption text-on-surface-variant" htmlFor="ward">
                    Ward No. / District
                  </label>
                  <input
                    className="w-full px-md py-sm border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary-container outline-none transition-all font-body-md"
                    id="ward"
                    placeholder="e.g. Ward No. 10, Kathmandu"
                    type="text"
                  />
                </div>
                <div className="space-y-xs">
                  <label className="text-caption text-on-surface-variant" htmlFor="address">
                    Tole / Landmark / Address
                  </label>
                  <input
                    className="w-full px-md py-sm border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary-container outline-none transition-all font-body-md"
                    id="address"
                    placeholder="e.g. New Baneshwor, near City Center"
                    type="text"
                  />
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-md rounded-lg bg-primary text-on-primary font-bold text-body-md hover:opacity-90 transition-all"
            >
              Submit Report
            </button>
          </form>
        </div>

        {/* Right: Preview Panel */}
        <div className="lg:col-span-5 space-y-lg sticky top-24">
          <div className="bg-surface-container p-xl rounded-xl border border-outline-variant">
            <h2 className="text-title-lg font-title-lg text-on-surface mb-lg">Report Preview</h2>
            <div className="space-y-xl">
              {/* Image Preview */}
              <div
                className="aspect-video w-full rounded-lg bg-surface-container-highest flex items-center justify-center overflow-hidden border border-outline-variant relative"
                id="imagePreviewContainer"
              >
                {photoPreview ? (
                  <img
                    className="object-cover w-full h-full"
                    alt="Evidence preview"
                    id="previewImage"
                    src={photoPreview}
                  />
                ) : (
                  <div className="flex flex-col items-center text-outline-variant" id="previewPlaceholder">
                    <span className="material-symbols-outlined text-[40px] mb-xs">image_not_supported</span>
                    <span className="text-caption">No image uploaded</span>
                  </div>
                )}
              </div>

              {/* Info Summary */}
              <div className="space-y-md">
                <div className="flex justify-between items-start border-b border-outline-variant pb-md">
                  <div>
                    <p className="text-label-md text-on-surface-variant uppercase tracking-tighter">Status</p>
                    <span className="inline-flex items-center px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container text-caption font-bold mt-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-sm"></span> DRAFT
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-label-md text-on-surface-variant uppercase tracking-tighter">Report ID</p>
                    <p className="font-bold text-body-md mt-xs">CP-2024-AUTO</p>
                  </div>
                </div>
                <div className="space-y-sm">
                  <div className="flex justify-between">
                    <span className="text-body-md text-on-surface-variant">Priority Est.</span>
                    <span className="font-bold text-body-md" id="previewPriority">
                      Medium
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-body-md text-on-surface-variant">SLA Response</span>
                    <span className="font-bold text-body-md text-primary">48 Hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-body-md text-on-surface-variant">Assigned Dept.</span>
                    <span className="font-bold text-body-md">Public Works</span>
                  </div>
                </div>
              </div>

              {/* Map Preview Small */}
              <div className="bg-surface rounded-lg p-md border border-outline-variant flex items-center gap-md">
                <div className="w-12 h-12 rounded bg-surface-container-highest flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary">map</span>
                </div>
                <div className="overflow-hidden">
                  <p className="text-caption font-bold text-on-surface truncate" id="previewLocation">
                    Location not set
                  </p>
                  <p className="text-caption text-on-surface-variant truncate">Civic Ward 04 • Downtown Area</p>
                </div>
              </div>

              <div className="p-md rounded-lg bg-surface-container-low border border-outline-variant text-caption text-on-surface-variant italic">
                "Accuracy in reporting helps the city prioritize and resolve issues faster. Your contact
                information is only shared with relevant municipal departments."
              </div>
            </div>
          </div>

          {/* Quick FAQ / Guidelines */}
          <div className="px-md">
            <h3 className="text-label-md font-bold text-on-surface uppercase mb-sm">Guidelines</h3>
            <ul className="space-y-sm text-caption text-on-surface-variant">
              <li className="flex gap-sm items-start">
                <span className="material-symbols-outlined text-[16px] mt-0.5 text-secondary">check_circle</span>
                Ensure photos are clear and show the issue in context.
              </li>
              <li className="flex gap-sm items-start">
                <span className="material-symbols-outlined text-[16px] mt-0.5 text-secondary">check_circle</span>
                Double-check the map pin for accurate dispatch.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}