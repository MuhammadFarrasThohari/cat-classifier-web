import { useRef, useState } from "react";

const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/png", "image/jpeg"];

const UploadBox = ({ setFiles }) => {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [rejected, setRejected] = useState(false);

  const handleFile = (file) => {
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      alert("Cuma PNG atau JPEG ya");
      return;
    }
    if (file.size > MAX_SIZE) {
      alert("Maksimal 5MB");
      return;
    }
    setFiles(file);
  };

  const handleOnChange = (e) => {
    handleFile(e.target.files?.[0]);
    e.target.value = ""; // biar bisa pilih file yang sama lagi
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    setDragging(true);
    // file isi nggak kebaca pas drag, tapi type-nya bisa dicek via items
    const type = e.dataTransfer.items?.[0]?.type;
    setRejected(!!type && !ALLOWED_TYPES.includes(type));
  };

  const handleDragOver = (e) => {
    e.preventDefault(); // wajib, biar drop jalan
  };

  const handleDragLeave = (e) => {
    // abaikan kalau cuma pindah ke child di dalam box
    if (e.currentTarget.contains(e.relatedTarget)) return;
    setDragging(false);
    setRejected(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    setRejected(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const borderClass = dragging
    ? rejected
      ? "border-red-500 bg-red-500/10"
      : "border-[#44A194] bg-[#44A194]/10"
    : "";

  return (
    <div className="bg-white p-2 rounded-2xl m-8 drop-shadow-xl/40">
      <div
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`bg-white md:text-4xl text-2xl md:p-12 p-4 rounded-2xl border-dashed border-4 text-center flex flex-col md:gap-8 gap-4 items-center transition-colors ${borderClass}`}
      >
        <p>Drag & drop your cat's photo here</p>
        <p className="md:text-3xl text-xl">or</p>
        <button
          type="button"
          className="bg-[#44A194] w-fit md:px-8 md:py-2 px-4 py-1 rounded-xl hover:bg-[#29665d] transition-all ease-in"
          onClick={() => inputRef.current?.click()}
        >
          Upload Image
        </button>
        <input
          type="file"
          ref={inputRef}
          hidden
          onChange={handleOnChange}
          accept="image/png,image/jpeg"
        />
        <p>*PNG or JPEG, max 5mb</p>
      </div>
    </div>
  );
};

export default UploadBox;
