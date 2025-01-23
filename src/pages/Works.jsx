import React, { useEffect, useState } from "react";
import "../styles/works.css";

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import FullscreenIcon from '@mui/icons-material/Fullscreen';

import ModalImage from "../Components/ModalImage";

const Works = () => {

  const [currentCellIndex, setCurrentCellIndex] = useState(0);
  const [currentCellSize, setCurrentCellSize] = useState(600);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isModalImageOpen, setModalImageOpen] = useState(false);


  const cellInfo = [
    {
      title: "MY FIRST E-PORTFOLIO",
      months: "JAN - FEB",
      year: "2024",
      techStack: ["ReactJS", "ThreeJS", "Figma"],
      images: [
        "/assets/work_images/eportfolio_v1/figma_process.png",
        "/assets/work_images/eportfolio_v1/work_page_sketch.jpg",
        "/assets/work_images/eportfolio_v1/initial_works_page.jpg",
        "/assets/work_images/eportfolio_v1/logo_process.png",
      ],
      description: "I developed my e-portfolio to showcase my past experiences and programming skills. This is my first experience using Three.js to create an interactive 3D model.",
      cellColors: ["#ff79f7", "#fed32f", "ffd591"],
      backgroundColors: ["#6c3a7f", "#7f723a"],
    },
    {
      title: "TEAMWORK TOOL UI/UX REDESIGN",
      months: "AUG - DEC",
      year: "2023",
      techStack: ["ReactJS", "PHP", "MySQL"],
      images: [
        "/assets/work_images/teamwork_tool/home_page.png",
        "/assets/work_images/teamwork_tool/history_page.png",
        "/assets/work_images/teamwork_tool/library_page.png",
        "/assets/work_images/teamwork_tool/add_survey.png",
        "/assets/work_images/teamwork_tool/rubric_criteria.jpg",
        "/assets/work_images/teamwork_tool/rubric_levels.jpg",
        "/assets/work_images/teamwork_tool/extend_survey.png",
      ],
      description: "I redesigned and implemented the new UI for Teamwork Tool, a surveying website used by University at Buffalo instructors to ensure fair grading in group work.",
      cellColors: ["#e07339", "#4280f2", "#4280f2"],
      backgroundColors: ["#87431e", "#23437f"],
    },
    {
      title: "EXCALIBUR AUCTIONS WEBSITE",
      months: "FEB - MAY",
      year: "2023",
      techStack: ["HTML/CSS", "JavaScript", "Flask"],
      images: [
        "/assets/work_images/excalibur_auctions/home_page.jpg",
        "/assets/work_images/excalibur_auctions/create_auction.jpg",
        "/assets/work_images/excalibur_auctions/login_register_page.jpg",
        "/assets/work_images/excalibur_auctions/profile_page.jpg",
      ],
      description: "For my first front-end project, I designed and implemented a live auctioning website that allows users to big and create auctions in real-time.",
      cellColors: ["#5775ec", "#edd598", "#edd598"],
      backgroundColors: ["#19318c", "#8f7f55"],
    },
    {
      title: "BACKGROUND REMOVER @ lookthepart.tv",
      months: "SEPT - DEC",
      year: "2022",
      techStack: ["Python", "PyTorch", "Keras"],
      images: [
        "/assets/work_images/ltp_background_remover/background_before_after1.png",
        "/assets/work_images/ltp_background_remover/background_before_after2.png",
        "/assets/work_images/ltp_background_remover/background_before_after3.png",
        "/assets/work_images/ltp_background_remover/background_before_after4.jpg",
        "/assets/work_images/ltp_background_remover/background_before_after5.png",
      ],
      description: "I developed a background remover tool to improve the process of identifying clothing in photos.",
      cellColors: ["#d735a4", "#de994f", "#de994f"],
      backgroundColors: ["#682954", "#684a29"],
    },
    {
      title: "MAZE SOLVER (AI ALGORITHMS)",
      months: "SEPT - DEC",
      year: "2022",
      techStack: ["Python", "Matplotlib", "NumPy"],
      images: [
        "/assets/work_images/maze_solver/bfs_search.png",
        "/assets/work_images/maze_solver/dfs_search.png",
        "/assets/work_images/maze_solver/greedy_search.png",
        "/assets/work_images/maze_solver/astar_search.png",
      ],
      description: "Implemented and animated maze solving to demonstrate the efficiency of using four distinct search algorithms.",
      cellColors: ["#408fc8", "#ad28ce", "#fde724"],
      backgroundColors: ["#31668c", "#5e186e"],
    },


  ]

  const cellSize = currentCellSize;
  const numberOfCells = cellInfo.length;
  const transformZValue = Math.round((cellSize / 2) / Math.tan(Math.PI / numberOfCells));
  const cellRotationDegree = 360 / numberOfCells;
  const absoluteCurrentCellIndex = (((currentCellIndex % numberOfCells) + numberOfCells) % numberOfCells)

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
    <>
      <div className="works_page__container"
        style={{
          background: `radial-gradient(circle at bottom left, ${cellInfo[absoluteCurrentCellIndex]["backgroundColors"][0]}, transparent 300px),
          radial-gradient(circle at bottom right, ${cellInfo[absoluteCurrentCellIndex]["backgroundColors"][1] || 'transparent'}, transparent 300px)`
        }}
      >
        <div className="works__content_container">
          <div className="carousel__prev_container"
            style={{
              backgroundColor: cellInfo[absoluteCurrentCellIndex]["cellColors"][0],
            }}
          >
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
                      background: `linear-gradient(45deg, ${cellInfo[absoluteCurrentCellIndex]["cellColors"][0]}, ${cellInfo[absoluteCurrentCellIndex]["cellColors"][1]})`,
                      boxShadow: `0px 0px 10px ${cellInfo[absoluteCurrentCellIndex]["cellColors"][0]}`,
                      opacity: index !== absoluteCurrentCellIndex ? 0.5 : 1,
                      transform: `rotateY(${index * cellRotationDegree}deg) translateZ(${transformZValue}px)`,
                      width: `${cellSize - 20}px`
                    }}
                  >
                    <div className="carousel__cell_content">
                      <div className="carousel__cell_header">
                        <div className="carousel__cell_timeline"
                          style={{
                            border: `solid 2px ${cellInfo[index]["cellColors"][2]}`
                          }}
                        >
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
                      <div
                        className="carousel__cell_images"
                        style={{
                          backgroundImage: index !== absoluteCurrentCellIndex ? `url(${data.images[0]})` : `url(${data.images[currentImageIndex]})`,
                          backgroundPosition: "center center",
                          backgroundSize: "cover",
                        }}
                      >
                      </div>
                      <div className="carousel__cell_image_buttons">
                        <div className="carousel__cell_pagination">
                          <button
                            className={"carousel__image_prev_button" + ((index !== absoluteCurrentCellIndex || currentImageIndex === 0) ? " disabled" : "")}
                            onClick={() => handleImagePrevButton()}
                          >
                            <ArrowBackIcon className="arrow_icon" />
                          </button>
                          <h1
                            style={{
                              borderRadius: (index !== absoluteCurrentCellIndex || currentImageIndex === 0) ? "5px 0px 0px 5px" : ((data.images && data.images.length === 0) || (index !== (((currentCellIndex % numberOfCells) + numberOfCells) % numberOfCells) || currentImageIndex === data.images.length - 1) ? "0px 5px 5px 0px" : "0px")
                            }}
                          >
                            {index !== absoluteCurrentCellIndex ?
                              `PHOTO 0 of ${data.images.length}`
                              : `PHOTO ${currentImageIndex + 1} of ${data.images.length}`
                            }
                          </h1>
                          <button
                            className={"carousel__image_next_button" + ((data.images && data.images.length === 0) || (index !== (((currentCellIndex % numberOfCells) + numberOfCells) % numberOfCells) || currentImageIndex === data.images.length - 1) ? " disabled" : "")}
                            onClick={() => handleImageNextButton()}
                          >
                            <ArrowForwardIcon className="arrow_icon" />
                          </button>
                        </div>
                        <button
                          className="carousel__image_fullscreen_button"
                          onClick={() => setModalImageOpen(true)}
                        >
                          <FullscreenIcon className="fullscreen_icon" />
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
          <div className="carousel__next_container"
            style={{
              backgroundColor: cellInfo[absoluteCurrentCellIndex]["cellColors"][1],
            }}
          >
            <button className="carousel__cell_next" onClick={() => handleCarouselNextButton()}>
              <ArrowForwardIcon className="arrow_icon" />
            </button>
          </div>
          <div className="works__carousel_buttons_mobile">
            <div className="carousel__prev_container"
              style={{
                backgroundColor: cellInfo[absoluteCurrentCellIndex]["cellColors"][0],
              }}
            >
              <button className="carousel__cell_prev" onClick={() => handleCarouselPrevButton()}>
                <ArrowBackIcon className="arrow_icon" />
              </button>
            </div>
            <div className="carousel__next_container"
              style={{
                backgroundColor: cellInfo[absoluteCurrentCellIndex]["cellColors"][1],
              }}
            >
              <button className="carousel__cell_next" onClick={() => handleCarouselNextButton()}>
                <ArrowForwardIcon className="arrow_icon" />
              </button>
            </div>
          </div>
        </div>
      </div>
      {isModalImageOpen && (
        <ModalImage
          urls={cellInfo[currentCellIndex % numberOfCells].images}
          imageIndex={currentImageIndex}
          handleImagePrevButton={handleImagePrevButton}
          handleImageNextButton={handleImageNextButton}
          setModalImageOpen={setModalImageOpen}
        />
      )}
    </>
  );
};

export default Works;
