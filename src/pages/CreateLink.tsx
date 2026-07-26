import React, { useState } from "react";

const CreateLink = () => {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
const handleCreate = async () => {

  console.log("INPUT URL =", url);

  if (!url) {
    alert("Please enter URL");
    return;
  }

  try {
      setLoading(true);

      const token = localStorage.getItem("jte_token");

      const response = await fetch(
        "http://localhost:5000/api/url/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            originalUrl: url,
          }),
        }
      );

      const data = await response.json();

      console.log("API RESPONSE:", data);

      if (response.ok && data.success) {
        // backend response: data.url.shortUrl
        setShortUrl(data.url.shortUrl);
      } else {
        alert(data.message || "Failed to create link");
      }

    } catch (error) {
      console.log("ERROR:", error);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div style={{ padding: "30px" }}>

      <h1>Create Short Link</h1>

      <input
        type="url"
        placeholder="Enter your long URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{
          width: "400px",
          padding: "10px",
          marginRight: "10px"
        }}
      />


      <button
        onClick={handleCreate}
        disabled={loading}
      >
        {loading ? "Creating..." : "Shorten Link"}
      </button>


      {shortUrl && (
        <div style={{ marginTop: "30px" }}>

          <h3>Your Short Link:</h3>

          <a
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {shortUrl}
          </a>

        </div>
      )}

    </div>
  );
};

export default CreateLink;