import { useState } from "react";
import CatFrame from "./CatFrame";
import UploadBox from "./UploadBox";
import Results from "./Results";

function App() {
  const [files, setFiles] = useState();

  return (
    <>
      <CatFrame />
      <div className="flex flex-col justify-center items-center h-dvh">
        <h1 className="md:text-7xl text-4xl">What Breed is Your Cat?</h1>
        {true ? <Results /> : <UploadBox setFiles={setFiles} />}
      </div>
    </>
  );
}

export default App;
