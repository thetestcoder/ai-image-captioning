import { useState } from "react";

function App() {
  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!image) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await fetch("//localhost:8000/caption", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setCaption(data.caption);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      console.log(file);
      setImage(file);
      setPreviewImage(URL.createObjectURL(file));
      setCaption("");
    }
  };

  return (
    <>
      <div className="container">
        <div className="d-flex justify-content-center">
          <h1>AI Image Captioning</h1>
        </div>

        <div className="d-flex justify-content-center">
          <p>Upload an image to generate a caption.</p>
        </div>

        <div className="d-flex justify-content-center">
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {loading ? (
            <button className="btn btn-primary" disabled>
              Uploading . . .
            </button>
          ) : (
            <button className="btn btn-primary" onClick={handleUpload}>
              Upload Image
            </button>
          )}
        </div>

        {caption && (
          <div className="d-flex justify-content-center align-items-center flex-column mt-3 ">
            <div className="border border-dark rounded p-3">
              <img
                src={previewImage}
                alt="Uploaded Image"
                className="rounded mb-2"
                width={600}
                height="auto"
              />
              <p style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
                {caption}
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
