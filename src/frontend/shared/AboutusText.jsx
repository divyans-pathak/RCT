import React, { useState, useEffect } from "react";

const AboutusText = ({ showFullContent = false }) => {
  const [pageContent, setPageContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await fetch(
          "http://164.52.201.69/rct_application/public/api/v1/get-pagemanagement/20"
        );
        if (!response.ok) throw new Error("Network response was not ok");
        const result = await response.json();
        if (result.status === 200 && result.data) setPageContent(result.data);
        else throw new Error("Invalid data format");
        setLoading(false);
      } catch (err) {
        setError("Error fetching content: " + err.message);
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!pageContent) return <div>No content available</div>;

  // Extract first <p>...</p> block from HTML string
  const extractFirstParagraphHtml = (html) => {
    if (!html) return "";
    const match = html.match(/<p[^>]*>[\s\S]*?<\/p>/i);
    if (match) return match[0];
    // fallback: take content up to first closing tag occurrence
    const idx = html.indexOf("</p>");
    return idx === -1 ? html : html.substring(0, idx + 4);
  };

  if (!showFullContent) {
    // Home: find first available paragraph (search sub_pages first, then main description)
    let firstParaHtml = "";
    for (const content of pageContent) {
      if (Array.isArray(content.sub_pages)) {
        for (const sp of content.sub_pages) {
          firstParaHtml = extractFirstParagraphHtml(sp.description);
          if (firstParaHtml) break;
        }
      }
      if (firstParaHtml) break;
      // try main description
      firstParaHtml = extractFirstParagraphHtml(content.description);
      if (firstParaHtml) break;
    }

    // Convert the HTML paragraph to plain text and split on double line breaks
    if (!firstParaHtml) return null;
    const tmp = document.createElement("div");
    // replace <br> tags with newlines to detect paragraph breaks
    tmp.innerHTML = firstParaHtml.replace(
      /<br\s*\/?>(\s*<br\s*\/?>)*/gi,
      "\n\n"
    );
    const rawText = (tmp.textContent || tmp.innerText || "")
      .replace(/\u00a0/g, " ")
      .trim();
    const firstLogicalPara = rawText.split(/\n\s*\n/)[0].trim();

    return (
      <div className="content-section">
        <p>{firstLogicalPara}</p>
      </div>
    );
  }

  // About page: render full content
  return (
    <>
      {Array.isArray(pageContent) &&
        pageContent.map((content) => (
          <div key={content.id} className="content-section">
            {Array.isArray(content.sub_pages) &&
              content.sub_pages.map((subPage) => (
                <div key={subPage.id} className="sub-content-section mt-4">
                  <div
                    dangerouslySetInnerHTML={{ __html: subPage.description }}
                  />
                </div>
              ))}
            {!content.sub_pages && content.description && (
              <div dangerouslySetInnerHTML={{ __html: content.description }} />
            )}
          </div>
        ))}
    </>
  );
};

export default AboutusText;
