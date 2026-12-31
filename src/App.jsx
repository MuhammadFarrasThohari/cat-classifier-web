import { Route, Routes } from "react-router-dom";
import CatFrame from "./CatFrame";
import UploadBox from "./UploadBox";
import Results from "./Results";

function App() {
  const handleUpload = (files) => {
    // TODO: run prediction on uploaded file, then navigate with useNavigate:
    // navigate("/results", { state: { prediction, imageUrl } });
    if (files) {
      console.log("Uploading files");
      console.log("Masuk state loading");
    }
  };

  return (
    <>
      <CatFrame />
      <div className="flex flex-col justify-center items-center h-dvh">
        <h1 className="md:text-7xl text-4xl">What Breed is Your Cat?</h1>
        <Routes>
          <Route path="/" element={<UploadBox setFiles={handleUpload} />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
