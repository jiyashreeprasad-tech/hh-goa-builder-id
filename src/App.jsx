import React, { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  const [photo, setPhoto] = useState(null);
  const [generated, setGenerated] = useState(null);

  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const [dragging, setDragging] = useState(false);

  const dragStart = useRef({
    x: 0,
    y: 0,
  });

  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const [builderName, setBuilderName] = useState("");
  const [builderRole, setBuilderRole] = useState("");

  /* =========================
     UPLOAD PHOTO
  ========================= */

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setPhoto(reader.result);

      setGenerated(null);

      setZoom(1);

      setPosition({
        x: 0,
        y: 0,
      });
    };

    reader.readAsDataURL(file);
  };

  /* =========================
     DRAG PHOTO
  ========================= */

  const startDrag = (event) => {
  if (!photo) return;

  event.preventDefault();

  setDragging(true);

  dragStart.current = {
    x: event.clientX - position.x,
    y: event.clientY - position.y,
  };

  event.currentTarget.setPointerCapture(
    event.pointerId
  );
};

  const moveDrag = (event) => {
    if (!dragging) return;

    setPosition({
      x: event.clientX - dragStart.current.x,
      y: event.clientY - dragStart.current.y,
    });
  };

  const stopDrag = (event) => {
  setDragging(false);

  try {
    event.currentTarget.releasePointerCapture(
      event.pointerId
    );
  } catch {
    // Ignore
  }
};

  useEffect(() => {
    window.addEventListener("mousemove", moveDrag);
    window.addEventListener("mouseup", stopDrag);

    return () => {
      window.removeEventListener("mousemove", moveDrag);
      window.removeEventListener("mouseup", stopDrag);
    };
  });

  /* =========================
     RESET
  ========================= */

  const resetPhoto = () => {
    setZoom(1);

    setPosition({
      x: 0,
      y: 0,
    });
  };

  /* =========================
     LOAD IMAGE HELPER
  ========================= */

  const loadImage = (src) => {
    return new Promise((resolve, reject) => {
      const img = new Image();

      img.onload = () => resolve(img);

      img.onerror = () => reject();

      img.src = src;
    });
  };

  /* =========================
     DRAW GOA BACKGROUND
  ========================= */

  const drawGoaBackground = (ctx, width, height) => {
    /* SKY */

    const sky = ctx.createLinearGradient(
      0,
      0,
      0,
      height * 0.65
    );

    sky.addColorStop(0, "#35bddd");
    sky.addColorStop(0.45, "#80d8e4");
    sky.addColorStop(0.75, "#ffc09b");
    sky.addColorStop(1, "#f7a56d");

    ctx.fillStyle = sky;

    ctx.fillRect(
      0,
      0,
      width,
      height
    );

    /* SUN */

    ctx.beginPath();

    ctx.arc(
      width * 0.78,
      height * 0.20,
      width * 0.075,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = "#ff9b45";

    ctx.fill();

    /* SEA */

    ctx.fillStyle = "#119db8";

    ctx.fillRect(
      0,
      height * 0.62,
      width,
      height * 0.38
    );

    /* BEACH */

    ctx.fillStyle = "#e8bd78";

    ctx.beginPath();

    ctx.moveTo(0, height * 0.58);

    ctx.quadraticCurveTo(
      width * 0.25,
      height * 0.63,
      width * 0.48,
      height * 0.73
    );

    ctx.quadraticCurveTo(
      width * 0.70,
      height * 0.80,
      width,
      height * 0.68
    );

    ctx.lineTo(width, height);

    ctx.lineTo(0, height);

    ctx.closePath();

    ctx.fill();

    /* WAVES */

    ctx.strokeStyle =
      "rgba(255,255,255,0.8)";

    ctx.lineWidth = 5;

    for (
      let y = height * 0.68;
      y < height;
      y += 55
    ) {
      ctx.beginPath();

      for (
        let x = 0;
        x <= width;
        x += 30
      ) {
        const waveY =
          y +
          Math.sin(x / 25) * 6;

        if (x === 0) {
          ctx.moveTo(x, waveY);
        } else {
          ctx.lineTo(x, waveY);
        }
      }

      ctx.stroke();
    }

    /* LEFT PALM */

    ctx.strokeStyle = "#31582f";
    ctx.lineWidth = 18;

    ctx.beginPath();

    ctx.moveTo(
      width * 0.10,
      height * 0.72
    );

    ctx.quadraticCurveTo(
      width * 0.08,
      height * 0.35,
      width * 0.17,
      height * 0.18
    );

    ctx.stroke();

    /* RIGHT PALM */

    ctx.beginPath();

    ctx.moveTo(
      width * 0.90,
      height * 0.72
    );

    ctx.quadraticCurveTo(
      width * 0.93,
      height * 0.38,
      width * 0.83,
      height * 0.20
    );

    ctx.stroke();

    /* PALM LEAVES */

    ctx.fillStyle = "#245b35";

    const drawPalmLeaves = (
      cx,
      cy
    ) => {
      for (
        let i = 0;
        i < 8;
        i++
      ) {
        const angle =
          (Math.PI * 2 * i) / 8;

        ctx.beginPath();

        ctx.moveTo(cx, cy);

        ctx.quadraticCurveTo(
          cx +
            Math.cos(angle) * 65,
          cy +
            Math.sin(angle) * 65,
          cx +
            Math.cos(angle) * 120,
          cy +
            Math.sin(angle) * 90
        );

        ctx.quadraticCurveTo(
          cx +
            Math.cos(angle) * 70,
          cy +
            Math.sin(angle) * 50,
          cx,
          cy
        );

        ctx.fill();
      }
    };

    drawPalmLeaves(
      width * 0.17,
      height * 0.18
    );

    drawPalmLeaves(
      width * 0.83,
      height * 0.20
    );
  };

  /* =========================
     GENERATE PFP
  ========================= */

  const generatePFP = async () => {
    if (!photo) {
      alert("Please upload your photo first.");
      return;
    }

    try {
      const canvas =
        canvasRef.current;

      const ctx =
        canvas.getContext("2d");

      const size = 1000;

      canvas.width = size;
      canvas.height = size;

      drawGoaBackground(
        ctx,
        size,
        size
      );

      const image =
        await loadImage(photo);

      /* PHOTO */

      ctx.save();

      ctx.beginPath();

      ctx.arc(
        500,
        470,
        310,
        0,
        Math.PI * 2
      );

      ctx.clip();

      const scale =
        Math.max(
          620 / image.width,
          620 / image.height
        ) * zoom;

      const width =
        image.width * scale;

      const height =
        image.height * scale;

      const x =
        500 -
        width / 2 +
        position.x * 2;

      const y =
        470 -
        height / 2 +
        position.y * 2;

      ctx.drawImage(
        image,
        x,
        y,
        width,
        height
      );

      ctx.restore();

      /* WHITE FRAME */

      ctx.beginPath();

      ctx.arc(
        500,
        470,
        325,
        0,
        Math.PI * 2
      );

      ctx.strokeStyle =
        "#ffffff";

      ctx.lineWidth = 25;

      ctx.stroke();

      /* EVENT TITLE */

      ctx.textAlign =
        "center";

      ctx.fillStyle =
        "#ffffff";

      ctx.font =
        "bold 46px Arial";

      ctx.fillText(
        "HH GOA 2026",
        500,
        875
      );

      /* HASHTAG */

      ctx.font =
        "bold 38px Arial";

      ctx.fillText(
        "#FrameInGoa",
        500,
        925
      );

      /* FOOTER */

      ctx.font =
        "bold 25px Arial";

      ctx.fillText(
        "BUILD • CREATE • CONNECT",
        500,
        965
      );

      setGenerated(
        canvas.toDataURL(
          "image/png"
        )
      );
    } catch {
      alert(
        "Something went wrong while generating the image."
      );
    }
  };

  /* =========================
     GENERATE BUILDER ID
  ========================= */

  const generateBuilderID =
    async () => {
      setPosition({
  x: 0,
  y: 0,
});

setZoom(1);
      if (!photo) {
        alert(
          "Please upload your photo first."
        );
        return;
      }

      if (!builderName.trim()) {
        alert(
          "Please enter your name."
        );
        return;
      }

      try {
        const canvas =
          canvasRef.current;

        const ctx =
          canvas.getContext("2d");

        const width = 900;
        const height = 1200;

        canvas.width = width;
        canvas.height = height;

        /* GOA BACKGROUND */

        drawGoaBackground(
          ctx,
          width,
          height
        );

        /* WHITE CARD */

        ctx.fillStyle =
          "rgba(255,248,240,0.96)";

        ctx.beginPath();

        ctx.roundRect(
          100,
          70,
          700,
          1060,
          45
        );

        ctx.fill();

        /* HEADER */

        ctx.fillStyle =
          "#07354b";

        ctx.beginPath();

        ctx.roundRect(
          100,
          70,
          700,
          180,
          45
        );

        ctx.fill();

        /* TITLE */

        ctx.textAlign =
          "center";

        ctx.fillStyle =
          "#ffffff";

        ctx.font =
          "bold 42px Arial";

        ctx.fillText(
          "HH GOA 2026",
          450,
          135
        );

        ctx.font =
          "bold 30px Arial";

        ctx.fillText(
          "BUILDER ID",
          450,
          185
        );

        /* PHOTO */

        const image =
          await loadImage(photo);

        ctx.save();

        ctx.beginPath();

        ctx.roundRect(
          220,
          290,
          460,
          460,
          35
        );

        ctx.clip();

        const scale =
          Math.max(
            460 / image.width,
            460 / image.height
          ) * zoom;

        const imageWidth =
          image.width * scale;

        const imageHeight =
          image.height * scale;

        const imageX =
          450 -
          imageWidth / 2 +
          position.x*1.5;

        const imageY =
          520 -
          imageHeight / 2 +
          position.y*1.5;

        ctx.drawImage(
          image,
          imageX,
          imageY,
          imageWidth,
          imageHeight
        );

        ctx.restore();

        /* PHOTO BORDER */

        ctx.strokeStyle =
          "#07354b";

        ctx.lineWidth = 10;

        ctx.beginPath();

        ctx.roundRect(
          220,
          290,
          460,
          460,
          35
        );

        ctx.stroke();

        /* NAME */

        ctx.fillStyle =
          "#07354b";

        ctx.font =
          "bold 48px Arial";

        ctx.fillText(
          builderName.trim(),
          450,
          835
        );

        /* ROLE */

        if (builderRole.trim()) {
          ctx.fillStyle =
            "#5a6870";

          ctx.font =
            "28px Arial";

          ctx.fillText(
            builderRole.trim(),
            450,
            880
          );
        }

        /* BUILDER BADGE */

        ctx.fillStyle =
          "#159db8";

        ctx.beginPath();

        ctx.roundRect(
          250,
          925,
          400,
          70,
          35
        );

        ctx.fill();

        ctx.fillStyle =
          "#ffffff";

        ctx.font =
          "bold 27px Arial";

        ctx.fillText(
          "GOA BUILDER",
          450,
          970
        );

        /* IMPORTANT HASHTAG */

        ctx.fillStyle =
          "#07354b";

        ctx.font =
          "bold 34px Arial";

        ctx.fillText(
          "#FrameInGoa",
          450,
          1045
        );

        /* FOOTER */

        ctx.fillStyle =
          "#6b777c";

        ctx.font =
          "20px Arial";

        ctx.fillText(
          "BUILD • CREATE • CONNECT",
          450,
          1085
        );

        /* SAVE */

        setGenerated(
          canvas.toDataURL(
            "image/png"
          )
        );
      } catch {
        alert(
          "Something went wrong while generating your Builder ID."
        );
      }
    };

  /* =========================
     DOWNLOAD
  ========================= */

  const downloadImage = () => {
    if (!generated) {
      alert(
        "Generate your image first."
      );

      return;
    }

    const link =
      document.createElement("a");

    link.download =
      page === "builder"
        ? "HH-Goa-2026-Builder-ID.png"
        : "HH-Goa-2026-PFP.png";

    link.href = generated;

    link.click();
  };

  /* =========================
     SHARE X
  ========================= */

  const shareOnX = () => {
    const text =
      page === "builder"
        ? "I just created my HH Goa 2026 Builder ID! 🌴☀️🌊 #FrameInGoa #HHGoa2026"
        : "I just created my HH Goa 2026 PFP! 🌴☀️🌊 #FrameInGoa #HHGoa2026";

    const url =
      "https://twitter.com/intent/tweet?text=" +
      encodeURIComponent(text);

    window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );
  };

  /* =========================
     HOME
  ========================= */

  if (page === "home") {
    return (
      <div className="goa-page">

        <div className="sun">
          ☀️
        </div>

        <div className="tree tree-left">
          🌴
        </div>

        <div className="tree tree-right">
          🌴
        </div>

        <div className="home-content">

          <p className="small-title">
            HH GOA 2026
          </p>

          <h1>
            What do you want
            <br />
            to create?
          </h1>

          <div className="choice-container">

            <button
              className="choice-card"
              onClick={() => {
                setPage("pfp");
                setGenerated(null);
              }}
            >
              <div className="choice-icon">
                🏝️
              </div>

              <h2>
                PFP FRAME
              </h2>

              <p>
                Create a profile picture
                <br />
                with the HH Goa frame.
              </p>
            </button>

            <button
              className="choice-card"
              onClick={() => {
                setPage("builder");
                setGenerated(null);
              }}
            >
              <div className="choice-icon">
                🪪
              </div>

              <h2>
                BUILDER ID
              </h2>

              <p>
                Create your personal
                <br />
                HH Goa builder card.
              </p>
            </button>

          </div>

        </div>

        <div className="waves-bottom">
          ≋ ≋ ≋ ≋ ≋ ≋ ≋ ≋
        </div>

      </div>
    );
  }

  /* =========================
     PFP PAGE
  ========================= */

  if (page === "pfp") {
    return (
      <div className="editor-page">

        <div className="editor-header">

          <button
            className="back-button"
            onClick={() => setPage("home")}
          >
            ← Back
          </button>

          <div>
            <span>
              HH GOA 2026
            </span>

            <h1>
              PFP FRAME
            </h1>
          </div>

        </div>

        <div className="editor-layout">

          <div className="controls">

            <h2>
              Create your Goa PFP 🌴
            </h2>

            <p className="instruction">
              Upload your photo and
              drag it to position it.
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              hidden
            />

            <button
              className="upload-button"
              onClick={() =>
                fileInputRef.current.click()
              }
            >
              📷 Upload Your Photo
            </button>

            <div className="control-box">

              <label>
                🔍 Zoom
              </label>

              <div className="zoom-controls">

                <button
                  onClick={() =>
                    setZoom((z) =>
                      Math.max(
                        0.5,
                        z - 0.1
                      )
                    )
                  }
                >
                  −
                </button>

                <input
                  type="range"
                  min="0.5"
                  max="2.5"
                  step="0.1"
                  value={zoom}
                  onChange={(e) =>
                    setZoom(
                      Number(
                        e.target.value
                      )
                    )
                  }
                />

                <button
                  onClick={() =>
                    setZoom((z) =>
                      Math.min(
                        2.5,
                        z + 0.1
                      )
                    )
                  }
                >
                  +
                </button>

              </div>

              <span className="zoom-value">
                {zoom.toFixed(1)}x
              </span>

            </div>

            <button
              className="reset-button"
              onClick={resetPhoto}
            >
              ↺ Reset Position
            </button>

            <button
              className="generate-button"
              onClick={generatePFP}
            >
              ✨ Generate My PFP
            </button>

            {generated && (
              <>
                <button
                  className="download-button"
                  onClick={downloadImage}
                >
                  ⬇️ Download
                </button>

                <button
                  className="x-button"
                  onClick={shareOnX}
                >
                  𝕏 Share on X
                </button>
              </>
            )}

          </div>

          <div className="preview-area">

            <div
  className="pfp-preview"
  onPointerDown={startDrag}
  onPointerMove={moveDrag}
  onPointerUp={stopDrag}
  onPointerCancel={stopDrag}
>

              <div className="preview-sky"></div>

              <div className="preview-sun">
                ☀️
              </div>

              <div className="preview-sea">
                <span>
                  〰〰〰〰〰
                </span>

                <span>
                  〰〰〰〰〰
                </span>

                <span>
                  〰〰〰〰〰
                </span>
              </div>

              <div className="preview-beach"></div>

              {photo ? (
                <img
                  src={photo}
                  alt="Uploaded"
                  className="preview-photo"
                  style={{
                    transform:
                      `translate(
                        calc(-50% + ${position.x}px),
                        calc(-50% + ${position.y}px)
                      ) scale(${zoom})`,
                  }}
                  draggable="false"
                />
              ) : (
                <div className="upload-placeholder">
                  <div>
                    📷
                  </div>

                  <p>
                    Upload your photo
                  </p>

                  <small>
                    Then drag it to position
                  </small>
                </div>
              )}

              <div className="preview-frame"></div>

              <div className="preview-title">
                HH GOA 2026
                <br />
                #FrameInGoa
              </div>

            </div>

            {generated && (
              <div className="generated-section">

                <h3>
                  🎉 Your PFP is ready!
                </h3>

                <img
                  src={generated}
                  alt="Generated PFP"
                  className="generated-image"
                />

              </div>
            )}

          </div>

        </div>

        <canvas
          ref={canvasRef}
          style={{
            display: "none",
          }}
        />

      </div>
    );
  }

  /* =========================
     BUILDER ID PAGE
  ========================= */

  /* =========================
     BUILDER ID PAGE
  ========================= */

  return (
    <div className="builder-page">

      <button
        className="back-button"
        onClick={() => setPage("home")}
      >
        ← Back
      </button>

      <div className="builder-layout">

        {/* =========================
            BUILDER CONTROLS
        ========================= */}

        <div className="builder-card">

          <p className="builder-event">
            HH GOA 2026
          </p>

          <h1>BUILDER ID</h1>

          <p className="builder-description">
            Create your official Goa Builder identity 🌴
          </p>

          {/* PHOTO UPLOAD */}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            hidden
          />

          <button
            className="upload-button"
            onClick={() =>
              fileInputRef.current?.click()
            }
          >
            📷 Upload Your Photo
          </button>

          {/* NAME */}

          <input
            className="builder-input"
            type="text"
            placeholder="Your Name"
            value={builderName}
            onChange={(e) =>
              setBuilderName(e.target.value)
            }
          />

          {/* ROLE */}

          <input
            className="builder-input"
            type="text"
            placeholder="Your Role / Skill"
            value={builderRole}
            onChange={(e) =>
              setBuilderRole(e.target.value)
            }
          />

          {/* ZOOM */}

          {photo && (
            <div className="control-box">

              <label>
                🔍 Photo Zoom
              </label>

              <div className="zoom-controls">

                <button
                  onClick={() =>
                    setZoom((z) =>
                      Math.max(0.5, z - 0.1)
                    )
                  }
                >
                  −
                </button>

                <input
                  type="range"
                  min="0.5"
                  max="2.5"
                  step="0.1"
                  value={zoom}
                  onChange={(e) =>
                    setZoom(Number(e.target.value))
                  }
                />

                <button
                  onClick={() =>
                    setZoom((z) =>
                      Math.min(2.5, z + 0.1)
                    )
                  }
                >
                  +
                </button>

              </div>

              <span className="zoom-value">
                {zoom.toFixed(1)}×
              </span>

            </div>
          )}

          <button
            className="reset-button"
            onClick={resetPhoto}
          >
            ↺ Reset Photo
          </button>

          <button
            className="generate-button"
            onClick={generateBuilderID}
          >
            ✨ Generate Builder ID
          </button>

        </div>

        {/* =========================
            LIVE BUILDER ID PREVIEW
        ========================= */}

        <div className="builder-preview-area">

          <h2>Live Preview</h2>

          <div className="builder-preview-card">

            {/* Goa background decoration */}

            <div className="preview-sunset"></div>

            <div className="preview-sun">
              ☀️
            </div>

            <div className="preview-palm palm-one">
              🌴
            </div>

            <div className="preview-palm palm-two">
              🌴
            </div>

            <div className="preview-sea">
              〰〰〰〰〰〰〰
            </div>

            <div className="preview-yacht">
              ⛵
            </div>

            {/* CARD CONTENT */}

            <div className="preview-builder-content">

              <div className="preview-event">
                HH GOA 2026
              </div>

              <div className="preview-builder-title">
                BUILDER ID
              </div>

              {/* PHOTO */}

              <div
  className="pfp-preview"
  onPointerDown={startDrag}
  onPointerMove={moveDrag}
  onPointerUp={stopDrag}
  onPointerCancel={stopDrag}
>

                {photo ? (
                  <img
                    src={photo}
                    alt="Builder"
                    className="builder-preview-photo"
                    style={{
                      transform:
                        `translate(
                          calc(-50% + ${position.x}px),
                          calc(-50% + ${position.y}px)
                        ) scale(${zoom})`,
                    }}
                    draggable="false"
                  />
                ) : (
                  <div className="builder-photo-placeholder">
                    <span>📷</span>
                    <p>Your Photo</p>
                  </div>
                )}

              </div>

              {/* NAME */}

              <div className="preview-builder-name">
                {builderName.trim()
                  ? builderName
                  : "Your Name"}
              </div>

              {/* ROLE */}

              <div className="preview-builder-role">
                {builderRole.trim()
                  ? builderRole
                  : "Your Role / Skill"}
              </div>

              {/* BADGE */}

              <div className="preview-builder-badge">
                GOA BUILDER
              </div>

              {/* HASHTAG */}

              <div className="preview-builder-hashtag">
                #FrameInGoa
              </div>

              <div className="preview-builder-footer">
                BUILD • CREATE • CONNECT
              </div>

            </div>

          </div>

          {/* GENERATED RESULT */}

          {generated && (
            <div className="generated-section">

              <h3>
                🎉 Your Builder ID is ready!
              </h3>

              <img
                src={generated}
                alt="Generated Builder ID"
                className="generated-image"
              />

              <button
                className="download-button"
                onClick={downloadImage}
              >
                ⬇️ Download Builder ID
              </button>

              <button
                className="x-button"
                onClick={shareOnX}
              >
                𝕏 Share on X
              </button>

            </div>
          )}

        </div>

      </div>

      <canvas
        ref={canvasRef}
        style={{
          display: "none",
        }}
      />

    </div>
  );
}


export default App;