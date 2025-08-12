import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './App.css';

function HomePage() {
  useEffect(() => {
    const starContainer = document.getElementById('starContainer');
    if (!starContainer) {
      console.error('Star container not found!');
      return;
    }

    const numStars = 100;

    const starColors = [
      '#FFFFFF', // White
      '#FFE600', // Yellow
      '#7140B5', // Purple
      '#8E235C'  // Dark Pink/Maroon
    ];

    function createStar() {
      const star = document.createElement('div');
      star.classList.add('star');

      star.style.backgroundColor = starColors[Math.floor(Math.random() * starColors.length)];

      const size = Math.random() * 3 + 1;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;

      star.style.left = '50vw';
      star.style.top = '50vh';

      const targetX = (Math.random() * 400) - 200;
      const targetY = (Math.random() * 400) - 200;

      const finalScale = Math.random() * 2.5 + 0.8;

      star.style.setProperty('--target-x', `${targetX}vw`);
      star.style.setProperty('--target-y', `${targetY}vh`);
      star.style.setProperty('--final-scale', finalScale);

      const duration = Math.random() * 2 + 1;
      const delay = Math.random() * 0.5;

      star.style.animation = `moveStar ${duration}s linear ${delay}s infinite`;

      starContainer.appendChild(star);
    }

    // Generate stars
    for (let i = 0; i < numStars; i++) {
      createStar();
    }

    // remove stars when the component unmounts
    return () => {
      while (starContainer.firstChild) {
        starContainer.removeChild(starContainer.firstChild);
      }
    };
  }, []); // Empty dependency array ensures this runs once on mount

  return (
    <>
      <div className="star-container" id="starContainer"></div>

      <div className="z-10 p-4 bg-black/50 rounded-lg">
        <h1 className='title'>Welcome, Space Trooper!</h1>
        <Link to="/game" className="game-button">
          Let's Destroy some rocks :)
        </Link>
      </div>
    </>
  );
}

export default HomePage; 