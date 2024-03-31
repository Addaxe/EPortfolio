import React, { useEffect, useState } from "react";
import "../styles/works.css";

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const Works = () => {

  const [currentCellIndex, setCurrentCellIndex] = useState(0);
  const [currentCellSize, setCurrentCellSize] = useState(600);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const updateCellSize = () => {
      const windowWidth = window.innerWidth;
      setCurrentCellSize(
        windowWidth <= 480 ? 340 :
          windowWidth <= 768 ? 400 :
            600
      );
    };

    updateCellSize();
    window.addEventListener("resize", updateCellSize);

    return () => {
      window.removeEventListener("resize", updateCellSize);
    };
  }, []);

  const cellInfo = [
    {
      title: "MY FIRST E-PORTFOLIO",
      months: "JAN - FEB",
      year: "2024",
      techStack: ["ReactJS", "ThreeJS", "Figma"],
      images: [],
      description: "Lorem ipsum"
    },
    {
      title: "TEAMWORK TOOL UI/UX REDESIGN",
      months: "AUG - DEC",
      year: "2023",
      techStack: ["ReactJS", "PHP", "MySQL"],
      images: [
        "/assets/work_images/teamwork_tool/club_penguin_gang.png",
        "/assets/work_images/teamwork_tool/logo.png",
      ],
      description: "Revamped an entire website used by multiple instructors at my university"
    },
    {
      title: "TEAMWORK TOOL UI/UX REDESIGN",
      months: "AUG - DEC",
      year: "2023",
      techStack: ["ReactJS", "PHP", "MySQL"],
      images: [],
      description: "Lorem ipsum"
    },
    {
      title: "TEAMWORK TOOL UI/UX REDESIGN",
      months: "AUG - DEC",
      year: "2023",
      techStack: ["ReactJS", "PHP", "MySQL"],
      images: [],
      description: "Lorem ipsum"
    },
    {
      title: "TEAMWORK TOOL UI/UX REDESIGN",
      months: "AUG - DEC",
      year: "2023",
      techStack: ["ReactJS", "PHP", "MySQL"],
      images: [],
      description: "Lorem ipsum"
    },
    {
      title: "TEAMWORK TOOL UI/UX REDESIGN",
      months: "AUG - DEC",
      year: "2023",
      techStack: ["ReactJS", "PHP", "MySQL"],
      images: [],
      description: "Lorem ipsum"
    },

  ]

  console.log(cellInfo[1].images[currentImageIndex][0])

  const cellSize = currentCellSize;
  const numberOfCells = cellInfo.length;
  const transformZValue = Math.round((cellSize / 2) / Math.tan(Math.PI / numberOfCells));
  const cellRotationDegree = 360 / numberOfCells;

  const handleCarouselPrevButton = () => {
    setCurrentCellIndex(currentCellIndex - 1);
    setCurrentImageIndex(0);
  }

  const handleCarouselNextButton = () => {
    setCurrentCellIndex(currentCellIndex + 1);
    setCurrentImageIndex(0);
  }

  const handleImagePrevButton = () => {
    setCurrentImageIndex(currentImageIndex - 1);
  }

  const handleImageNextButton = () => {
    setCurrentImageIndex(currentImageIndex + 1);
  }

  return (
    <div className="works_page__container">
      <div className="works__content_container">
        <div className="carousel__prev_container">
          <button className="carousel__cell_prev" onClick={() => handleCarouselPrevButton()}>
            <ArrowBackIcon className="arrow_icon" />
          </button>
        </div>
        <div className="carousel__container">
          <div
            className="scene"
            id="scene"
            style={{ width: `${cellSize}px` }}
          >
            <div
              className="carousel"
              style={{
                transform: `translateZ(-${transformZValue}px) rotateY(${currentCellIndex / numberOfCells * -360}deg)`
              }}
            >
              {cellInfo && cellInfo.map((data, index) => (
                <div
                  className="carousel__cell"
                  key={index}
                  id="carousel__cell"
                  style={{
                    boxShadow: index !== (((currentCellIndex % numberOfCells) + numberOfCells) % numberOfCells) ? "none" : "0px 0px 10px #7d97ff",
                    opacity: index !== (((currentCellIndex % numberOfCells) + numberOfCells) % numberOfCells) ? 0.5 : 1,
                    transform: `rotateY(${index * cellRotationDegree}deg) translateZ(${transformZValue}px)`,
                    width: `${cellSize - 20}px`
                  }}
                >
                  <div className="carousel__cell_content">
                    <div className="carousel__cell_header">
                      <div className="carousel__cell_timeline">
                        <h1>{data.year}</h1>
                        <h2>{data.months}</h2>
                      </div>
                      <div className="carousel__cell_headings">
                        <div className="carousel__cell_title">
                          {data.title}
                        </div>
                        <div className="carousel__cell_techstack">
                          {
                            Object.values(data.techStack).map((techName) => (
                              <h1>{techName}</h1>
                            ))
                          }
                        </div>
                      </div>
                    </div>
                    <div className="carousel__cell_images">
                      {data.images && data.images.length > 0 && (
                        <img
                          className="work_image"
                          src={data.images[currentImageIndex]}
                          alt={data.images[currentImageIndex].split("/").pop().split(".")[0].replace(/_/g, ' ')} // Using the file name as the caption without the extension
                        />
                      )}

                      <button
                        className="carousel__image_prev_button"
                        style={{
                          display: ((index !== (((currentCellIndex % numberOfCells) + numberOfCells) % numberOfCells)) || currentImageIndex === 0) ? "none" : "block",
                        }}
                      >
                        <ArrowBackIcon className="arrow_icon" onClick={() => handleImagePrevButton()} />
                      </button>
                      <button
                        className="carousel__image_next_button"
                        style={{
                          display: ((data.images && data.images.length === 0) || (index !== (((currentCellIndex % numberOfCells) + numberOfCells) % numberOfCells)) || currentImageIndex === data.images.length - 1) ? "none" : "block",
                        }}
                      >
                        <ArrowForwardIcon className="arrow_icon" onClick={() => handleImageNextButton()} />
                      </button>
                    </div>
                    <div className="carousel__cell_description">
                      {data.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="carousel__next_container">
          <button className="carousel__cell_next" onClick={() => handleCarouselNextButton()}>
            <ArrowForwardIcon className="arrow_icon" />
          </button>
        </div>
        <div className="works__carousel_buttons_mobile">
          <div className="carousel__prev_container">
            <button className="carousel__cell_prev" onClick={() => handleCarouselPrevButton()}>
              <ArrowBackIcon className="arrow_icon"/>
            </button>
          </div>
          <div className="carousel__next_container">
            <button className="carousel__cell_next" onClick={() => handleCarouselNextButton()}>
              <ArrowForwardIcon className="arrow_icon" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Works;