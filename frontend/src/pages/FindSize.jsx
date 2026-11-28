
import { useState, useEffect } from "react";
import API from "../api/axios";
import { createWorker } from "tesseract.js";

function FindSize({ onBack }) {
  const [measurements, setMeasurements] = useState(null);
  const [loading, setLoading] = useState(true);

  const [category, setCategory] = useState("");
  const [productName, setProductName] = useState("");
  const [productUrl, setProductUrl] = useState("");
  const [urlStatus, setUrlStatus] = useState("");
const [platform, setPlatform] = useState("");
const [productStatus, setProductStatus] = useState("");
  const [chartImage, setChartImage] = useState(null);
const [ocrLoading, setOcrLoading] = useState(false);
const [ocrText, setOcrText] = useState("");
  const [brandName, setBrandName] = useState("");
  const [chartType, setChartType] = useState("body");
  const [recommendedSize, setRecommendedSize] = useState("");
  const [measurementBreakdown, setMeasurementBreakdown] = useState([]);
  const [matchScore, setMatchScore] = useState(null);
  const [fitQuality, setFitQuality] = useState("");
  const [recommendationReason, setRecommendationReason] = useState("");
  const [message, setMessage] = useState("");

 const [sizeChart, setSizeChart] = useState([
  { size: "S", chest: "", waist: "", hip: "", shoulder: "", inseam: "" },
  { size: "M", chest: "", waist: "", hip: "", shoulder: "", inseam: "" },
  { size: "L", chest: "", waist: "", hip: "", shoulder: "", inseam: "" },
  { size: "XL", chest: "", waist: "", hip: "", shoulder: "", inseam: "" },
  { size: "2XL", chest: "", waist: "", hip: "", shoulder: "", inseam: "" },
]);

  useEffect(() => {
    const fetchMeasurements = async () => {
      try {
        const token = sessionStorage.getItem("token");

        const response = await API.get("profile/", {
          headers: {
            Authorization: `Token ${token}`,
          },
        });

        setMeasurements(response.data);
      } catch (error) {
       
      } finally {
        setLoading(false);
      }
    };

    fetchMeasurements();
  }, []);

const convertToCm = (value, unit) => {
  const number = Number(value);

  if (unit.toLowerCase() === "in") {
    return (number * 2.54).toFixed(1);
  }

  return number.toFixed(1);
};
  const fieldsByCategory = {
    tops: ["chest", "shoulder"],
    bottoms: ["waist", "hip", "inseam"],
    dresses: ["chest", "waist", "hip", "shoulder"],
    outerwear: ["chest", "shoulder"],
  };

  const relevantFields = fieldsByCategory[category] || [];



const parseSizeChart = (text) => {
  const normalizedText = text
    .replace(/\s+/g, " ")
    .replace(/(\d)\s+(\d)/g, "$1 $2");

  const rowPattern =
    /\b(2XL|XXL|XL|XS|S|M|L)\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)/gi;

  const extractedRows = [];
  let match;

  while ((match = rowPattern.exec(normalizedText)) !== null) {
    const size = match[1].toUpperCase();

    const chest = Number(match[2]);
    const shoulder = Number(match[4]);

    extractedRows.push({
      size,
      chest: (chest * 2.54).toFixed(1),
      waist: "",
      hip: "",
      shoulder: (shoulder * 2.54).toFixed(1),
      inseam: "",
    });
  }

  if (extractedRows.length === 0) {
    setMessage(
      "Could not identify size measurements. Please enter them manually."
    );
    return;
  }

  setSizeChart(extractedRows);
  setChartType("garment");

  setMessage(
    `${extractedRows.length} sizes extracted successfully! Please review the measurements.`
  );
};

const handleCheckUrl = () => {
  setUrlStatus("");
  setPlatform("");

  if (!productUrl.trim()) {
    setUrlStatus("Please enter a product URL.");
    return;
  }

  try {
    const url = new URL(productUrl);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      throw new Error("Invalid URL");
    }

    const hostname = url.hostname.toLowerCase();

    if (hostname.includes("amazon.")) {
      setPlatform("Amazon");
    } else if (hostname.includes("flipkart.")) {
      setPlatform("Flipkart");
    } else if (hostname.includes("myntra.")) {
      setPlatform("Myntra");
    } else {
      setPlatform(hostname);
    }
setProductStatus(
  "Please confirm the product name and brand below."
);
    setUrlStatus("Valid product URL detected!");
  } catch {
    setUrlStatus("Please enter a valid product URL.");
    setProductStatus("");
  }
};
const handleExtractChart = async () => {
  if (!chartImage) {
    setMessage("Please upload a size-chart screenshot.");
    return;
  }

  setOcrLoading(true);
  setMessage("");
  setOcrText("");

  let worker;

  try {
    worker = await createWorker("eng");

    const result = await worker.recognize(chartImage);

    setOcrText(result.data.text);
    parseSizeChart(result.data.text);

    setMessage("Screenshot processed! Please review the extracted text.");
  } catch (error) {
    console.error("OCR error:", error);
    setMessage("Unable to read the image. Please try another screenshot.");
  } finally {
    if (worker) {
      await worker.terminate();
    }

    setOcrLoading(false);
  }
};


  const handleGetSize = async () => {
    setMessage("");
    setRecommendedSize("");
    setMatchScore(null);
    setMeasurementBreakdown([]);

    if (!category) {
      setMessage("Please select a clothing category.");
      return;
    }

    if (!productName.trim() || !brandName.trim()) {
      setMessage("Please enter the product name and brand name.");
      return;
    }
    if (productUrl.trim()) {
  try {
    const url = new URL(productUrl);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("Invalid URL");
    }
  } catch {
    setMessage("Please enter a valid product URL.");
    return;
  }
}

    if (!measurements) {
      setMessage("Measurements are not available.");
      return;
    }

    if (relevantFields.length === 0) {
      setMessage("Invalid clothing category.");
      return;
    }

    const missingMeasurements = relevantFields.filter(
      (field) => measurements[field] === null ||
                 measurements[field] === undefined ||
                 measurements[field] === ""
    );

    if (missingMeasurements.length > 0) {
      setMessage(
        `Please update your profile with: ${missingMeasurements.join(", ")}.`
      );
      return;
    }

    const incompleteSizes = sizeChart.filter((row) =>
      relevantFields.some(
        (field) => row[field] === "" || Number(row[field]) <= 0
      )
    );

    if (incompleteSizes.length > 0) {
      setMessage("Please enter all required size-chart measurements.");
      return;
    }
const measurementWeights = {
  chest: 1.5,
  bust: 1.5,
  waist: 1.5,
  hip: 1.5,
  shoulder: 1.2,
  inseam: 1.2,
  thigh: 1,
  arm_length: 1,
  neck: 0.8,
};
    let scoredSizes;

    if (chartType === "garment") {
      const easeByCategory = {
        tops: {
          slim: 2,
          regular: 6,
          relaxed: 10,
          oversized: 14,
        },
        outerwear: {
          slim: 4,
          regular: 8,
          relaxed: 12,
          oversized: 16,
        },
        bottoms: {
          slim: 1,
          regular: 4,
          relaxed: 7,
          oversized: 10,
        },
        dresses: {
          slim: 2,
          regular: 5,
          relaxed: 8,
          oversized: 12,
        },
      };

      const easeByFit =
        easeByCategory[category] || easeByCategory.tops;

      const desiredEase =
        easeByFit[measurements.fit_preference] ?? easeByFit.regular;

      scoredSizes = sizeChart.map((row) => {
        let totalDifference = 0;
let totalWeight = 0;

        relevantFields.forEach((field) => {
          const bodyValue = Number(measurements[field]);
          const garmentValue = Number(row[field]);

          let expectedValue = bodyValue;

          if (["chest", "waist", "hip"].includes(field)) {
            expectedValue = bodyValue + desiredEase;
          }

          const difference =
  Math.abs(garmentValue - expectedValue) / expectedValue;

const weight = measurementWeights[field] || 1;

totalDifference += difference * weight;
totalWeight += weight;
        });

        return {
          size: row.size,
         score: totalDifference / totalWeight,
        };
      });
    } else {
      const fitAdjustments = {
        slim: -0.02,
        regular: 0,
        relaxed: 0.02,
        oversized: 0.04,
      };

      const fitAdjustment =
        fitAdjustments[measurements.fit_preference] ?? 0;

      scoredSizes = sizeChart.map((row) => {
        let totalDifference = 0;
let totalWeight = 0;

        relevantFields.forEach((field) => {
          const bodyValue = Number(measurements[field]);
          const chartValue = Number(row[field]);
          const adjustedBodyValue = bodyValue * (1 + fitAdjustment);

          const difference =
  Math.abs(adjustedBodyValue - chartValue) / adjustedBodyValue;

const weight = measurementWeights[field] || 1;

totalDifference += difference * weight;
totalWeight += weight;
        });

        return {
          size: row.size,
          score: totalDifference / totalWeight,
        };
      });
    }

    scoredSizes.sort((a, b) => a.score - b.score);

const bestMatch = scoredSizes[0];

// If the closest size is still too far from the measurements
if (bestMatch.score > 0.15) {
  setRecommendedSize("");
  setMessage("No suitable size found. Please try another size chart.");
  return;
}

const bestSize = bestMatch.size;
const selectedRow = sizeChart.find(
  (row) => row.size === bestSize
);

const results = relevantFields.map((field) => {
  const bodyValue = Number(measurements[field]);
  const chartValue = Number(selectedRow[field]);

  let expectedValue = bodyValue;

  if (chartType === "garment") {
    const easeByCategory = {
      tops: { slim: 2, regular: 6, relaxed: 10, oversized: 14 },
      outerwear: { slim: 4, regular: 8, relaxed: 12, oversized: 16 },
      bottoms: { slim: 1, regular: 4, relaxed: 7, oversized: 10 },
      dresses: { slim: 2, regular: 5, relaxed: 8, oversized: 12 },
    };

    const desiredEase =
      easeByCategory[category][measurements.fit_preference] ??
      easeByCategory[category].regular;

    if (["chest", "waist", "hip"].includes(field)) {
      expectedValue = bodyValue + desiredEase;
    }
  } else {
    const fitAdjustments = {
      slim: -0.02,
      regular: 0,
      relaxed: 0.02,
      oversized: 0.04,
    };

    expectedValue =
      bodyValue * (1 + (fitAdjustments[measurements.fit_preference] ?? 0));
  }

 const difference =
  (Math.abs(chartValue - bodyValue) / bodyValue) * 100;
 return {
  field,
  bodyValue: bodyValue.toFixed(1),
  chartValue: chartValue.toFixed(1),
  difference: difference.toFixed(1),
  quality:
      difference <= 3
        ? "Excellent"
        : difference <= 7
        ? "Good"
        : "Fair",
  };
});
setMeasurementBreakdown(results);

const calculatedMatchScore = Math.max(
  0,
  Math.round((1 - bestMatch.score) * 100)
);
let fitQuality = "";

if (calculatedMatchScore >= 90) {
  fitQuality = "Excellent Match";
} else if (calculatedMatchScore >= 80) {
  fitQuality = "Good Match";
} else {
  fitQuality = "Fair Match";
}
setFitQuality(fitQuality);
const matchedFields = relevantFields.join(", ");

setRecommendationReason(
  `Size ${bestSize} provides the closest overall match based on your ${matchedFields} measurements.`
);

setRecommendedSize(bestSize);
setMatchScore(calculatedMatchScore);
    try {
      const token = sessionStorage.getItem("token");

      await API.post(
        "recommendations/",
        {
          product_name: productName,
          product_url: productUrl,
          brand_name: brandName,
          category: category,
          recommended_size: bestSize,
        },
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      setMessage("Your size recommendation is ready!");
    } catch (error) {
      setRecommendedSize("");
      setMessage("Recommendation calculated, but saving failed. Please try again.");
      console.log("Unable to save recommendation", error);
    }
  };

  if (loading) {
    return <p>Loading your measurements...</p>;
  }

  if (!measurements) {
    return <p>Unable to load your measurements. Please try again.</p>;
  }

 return (
    <div className="findsize-page">
     <nav className="findsize-nav">
  <h2 className="brand-logo">UniversalFit<span>.</span></h2>

  <button onClick={onBack} className="back-btn">
    ← Back to Dashboard
  </button>
</nav>

      <div className="findsize-header">
  <p className="eyebrow">PERSONALIZED SIZE ASSISTANT</p>
  <h1>Find Your Perfect Fit.</h1>
  <p>
    Your measurements, your style, your perfect size.
    Discover the right fit across brands.
  </p>
</div>
      <section className="measurements-section">
  <div className="section-title">
    <p className="eyebrow">YOUR PROFILE</p>
    <h2>Saved Measurements</h2>
    <p>Your measurements are ready to personalize your size recommendations.</p>
  </div>

  <div className="measurement-grid">
    {[
      ["Height", measurements.height],
      ["Chest", measurements.chest],
      ["Waist", measurements.waist],
      ["Hip", measurements.hip],
      ["Shoulder", measurements.shoulder],
      ["Thigh", measurements.thigh],
      ["Inseam", measurements.inseam],
    ].map(([label, value]) => (
      <div className="measurement-card" key={label}>
        <span>{label}</span>
        <strong>{value || "—"}</strong>
        <small>cm</small>
      </div>
    ))}

    <div className="measurement-card fit-card">
      <span>Preferred Fit</span>
      <strong>{measurements.fit_preference || "—"}</strong>
    </div>
  </div>
</section>

     <section className="form-section">
  <div className="section-title">
    <p className="eyebrow">STEP 01</p>
    <h2>Choose Your Category</h2>
    <p>Select the type of clothing you're shopping for.</p>
  </div>

  <select
    className="form-select"
    value={category}
    onChange={(e) => {
      setCategory(e.target.value);
      setRecommendedSize("");
      setMessage("");
    }}
  >
    <option value="">Choose Category</option>
    <option value="tops">Tops</option>
    <option value="bottoms">Bottoms</option>
    <option value="dresses">Dresses</option>
    <option value="outerwear">Outerwear</option>
  </select>
</section>


<section className="form-section">
  <div className="section-title">
    <p className="eyebrow">STEP 02</p>
    <h2>Size Chart & Measurements</h2>
    <p>Review your extracted measurements or enter them manually.</p>
  </div>

  <div className="section-title">
    <h3>Enter Size Chart Manually</h3>
<p>Enter or edit the measurements for each available size in centimetres.</p>
  </div>

  <div className="chart-type-control">
  <label>Chart Type</label>

  <select
    className="form-select"
    value={chartType}
    onChange={(e) => setChartType(e.target.value)}
  >
    <option value="body">Body Measurements</option>
    <option value="garment">Garment Measurements</option>
  </select>
</div>

  <div className="size-chart-table">
    <table>
      <thead>
        <tr>
          <th>Size</th>
          {relevantFields.map((field) => (
            <th key={field}>
              {field.charAt(0).toUpperCase() + field.slice(1)} (cm)
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {sizeChart.map((row, index) => (
          <tr key={row.size}>
            <td>
              <input
                value={row.size}
                onChange={(e) => {
                  const updated = [...sizeChart];
                  updated[index] = {
                    ...updated[index],
                    size: e.target.value
                  };
                  setSizeChart(updated);
                }}
              />
            </td>

            {relevantFields.map((field) => (
              <td key={field}>
                <input
                  type="number"
                  step="0.1"
                  value={row[field]}
                  onChange={(e) => {
                    const updated = [...sizeChart];
                    updated[index] = {
                      ...updated[index],
                      [field]: e.target.value
                    };
                    setSizeChart(updated);
                  }}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</section>


<section className="form-section">
  <div className="section-title">
    <p className="eyebrow">STEP 03</p>
    <h2>Product Details</h2>
    <p>Enter product information or upload a size chart to get your recommendation.</p>
  </div>

  <div className="product-input-group">

    <input
      className="form-input"
      type="url"
      placeholder="Paste Product URL (Amazon, Flipkart, Myntra, etc.)"
      value={productUrl}
      onChange={(e) => setProductUrl(e.target.value)}
    />

    <button className="secondary-btn" onClick={handleCheckUrl}>
      Check Product URL
    </button>

    {urlStatus && <p>{urlStatus}</p>}
    {platform && <p>Detected Platform: {platform}</p>}

    {productUrl && platform && (
      <button
        className="secondary-btn"
        onClick={() => window.open(productUrl, "_blank")}
      >
        Open Product Page
      </button>
    )}

    {productStatus && <p>{productStatus}</p>}

<div className="upload-area">
  <p className="upload-heading">Upload Size Chart</p>

  <input
    type="file"
    accept="image/*"
    onChange={(e) => setChartImage(e.target.files[0])}
  />

  {chartImage && (
    <p>Selected image: {chartImage.name}</p>
  )}

  <button
    className="secondary-btn"
    onClick={handleExtractChart}
    disabled={ocrLoading}
  >
    {ocrLoading ? "Reading Size Chart..." : "Extract Size Chart"}
  </button>
</div>

{ocrText && (
  <div>
    <h3>Extracted Size Chart Text</h3>
    <pre>{ocrText}</pre>
  </div>
)}


    {platform && <h3>Confirm Product Details</h3>}

    <input
      className="form-input"
      type="text"
      placeholder="Enter Product Name"
      value={productName}
      onChange={(e) => setProductName(e.target.value)}
    />

    <input
      className="form-input"
      type="text"
      placeholder="Enter Brand Name"
      value={brandName}
      onChange={(e) => setBrandName(e.target.value)}
    />

    <button className="primary-btn" onClick={handleGetSize}>
      Get My Size →
    </button>

  </div>

</section>

      {message && (
  <p className="findsize-message">{message}</p>
)}

      {recommendedSize && (
       <div className="result-section">

  <div className="result-header">
    <p className="eyebrow">YOUR PERSONALIZED RESULT</p>
    <h2>Your Size Recommendation</h2>
    <div className="recommended-size">
      {recommendedSize}
    </div>
    <p className="match-score">
      Measurement Match: {matchScore}%
    </p>
    <h3>{fitQuality}</h3>
    <p>{recommendationReason}</p>
  </div>

  <div className="breakdown-section">
    <h3>Measurement Breakdown</h3>

    <div className="breakdown-grid">
      {measurementBreakdown.map((item) => (
        <div className="breakdown-card" key={item.field}>
          <h4>
            {item.field.charAt(0).toUpperCase() + item.field.slice(1)}
          </h4>

          <p>Your Measurement: {item.bodyValue}</p>
          <p>Chart Measurement: {item.chartValue}</p>
          <p>Difference: {item.difference}%</p>
          <p>Match Quality: {item.quality} Match</p>
        </div>
      ))}
    </div>
  </div>

  <div className="result-product">
    <h3>Product Information</h3>
    <p>Product: {productName}</p>

    {productUrl && (
      <p>
        Product URL:{" "}
        <a href={productUrl} target="_blank" rel="noopener noreferrer">
          View Product
        </a>
      </p>
    )}

    <p>Brand: {brandName}</p>
    <p>Category: {category}</p>
  </div>

</div>
)}
</div>
  );
}

export default FindSize;
