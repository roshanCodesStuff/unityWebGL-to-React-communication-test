import './App.css';
import React, { useState, useEffect } from 'react';
import { Unity, useUnityContext } from 'react-unity-webgl';

function App() {
  const [score, setScore] = useState(0);

  const { unityProvider } = useUnityContext({
    loaderUrl: "Build/newClickerBuild.loader.js",
    dataUrl: "Build/newClickerBuild.data",
    frameworkUrl: "Build/newClickerBuild.framework.js",
    codeUrl: "Build/newClickerBuild.wasm",
  });

  useEffect(() => {
    const handleScoreUpdate = (event) => {
      setScore(event.detail);
    };

    window.addEventListener("ScoreUpdate", handleScoreUpdate);
    return () => {
      window.removeEventListener("ScoreUpdate", handleScoreUpdate);
    };
  }, []);
  // Adding a sound feature when score reaches a 100
  // Image for different score milestones
  const imageData = [
    { threshold: 10, src: "/img/lvlOne.png", alt: "10 Hits Achievement", label: "10 Hits" },
    { threshold: 25, src: "/img/lvlTwo.png", alt: "25 Hits Achievement", label: "25 Hits" },
    { threshold: 50, src: "/img/lvlThree.png", alt: "50 Hits Achievement", label: "50 Hits" },
    { threshold: 80, src: "/img/lvlFour.png", alt: "80 Hits Achievement", label: "80 Hits" },
    { threshold: 100, src: "/img/lvlFinal.png", alt: "100 Hits Achievement", label: "MASTER!" }
  ];

  // Function to get background style based on score
  const getBackgroundStyle = () => {
    if (score < 10) {
      return {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      };
    } else if (score < 25) {
      return {
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
      };
    } else if (score < 50) {
      return {
        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
      };
    } else if (score < 80) {
      return {
        background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
      };
    } else if (score < 100) {
      return {
        background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
      };
    } else {
      return {
        background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%)',
        animation: 'rainbow 3s ease-in-out infinite'
      };
    }
  };

  // Function to get score color based on value
  const getScoreColor = () => {
    if (score < 10) return '#ffffff';
    if (score < 25) return '#ffff00';
    if (score < 50) return '#00ffff';
    if (score < 80) return '#00ff00';
    if (score < 100) return '#ff6600';
    return '#ff0080';
  };

  // Function to get score size based on value
  const getScoreSize = () => {
    if (score < 10) return '2rem';
    if (score < 25) return '2.5rem';
    if (score < 50) return '3rem';
    if (score < 80) return '3.5rem';
    if (score < 100) return '4rem';
    return '4.5rem';
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '20px',
      gap: '40px',
      transition: 'all 0.8s ease-in-out',
      ...getBackgroundStyle()
    }}>
      {/* Left Side - Unity Game and Score */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flex: '1',
        maxWidth: '60%'
      }}>
        {/* Score Display */}
        <div style={{
          marginBottom: '30px',
          textAlign: 'center'
        }}>
          <p style={{ 
            fontSize: getScoreSize(),
            fontWeight: 'bold',
            color: getScoreColor(),
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
            margin: '0',
            transition: 'all 0.5s ease-in-out',
            fontFamily: 'Press Start 2P, sans-serif'
          }}>
            Hits: {score}
          </p>
          {score >= 100 && (
            <p style={{
              fontSize: '1.2rem',
              color: '#ffffff',
              textShadow: '1px 1px 2px rgba(0,0,0,0.7)',
              margin: '10px 0 0 0',
              fontFamily: 'Press Start 2P, sans-serif'
            }}>
               ASTEROID DESTROYER!! 
            </p>
          )}
        </div>

        {/* Unity Game Container */}
        <div 
          className="unity-container"
          style={{
            border: '4px solid rgba(255,255,255,0.3)',
            borderRadius: '15px',
            padding: '10px',
            backgroundColor: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
            transition: 'transform 0.3s ease-in-out',
          }}
        >
          <Unity unityProvider={unityProvider} style={{
            borderRadius: '10px',
            display: 'block'
          }} />
        </div>

        {/* Score Milestones */}
        <div style={{
          marginTop: '20px',
          textAlign: 'center',
          color: 'rgba(255,255,255,0.8)',
          fontSize: '0.9rem'
        }}>
          <p style={{ margin: '5px 0', fontWeight: 'bold', color: 'black' }}>
            Next milestone: {score < 10 ? '10 hits' : 
                            score < 25 ? '25 hits' :
                            score < 50 ? '50 hits' :
                            score < 80 ? '80 hits' :
                            score < 100 ? '100 hits' : 'MAX LEVEL! (refresh to play again :) '}
          </p>
        </div>
      </div>

      {/* Right Side Images Table */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flex: '1',
        maxWidth: '40%'
      }}>
        <h2 style={{
          textShadow: '2px 2px 4px rgba(0,0,0,0.7)',
          marginBottom: '20px',
          fontFamily:'Press Start 2P sans-serif',
          color: 'orange',
          fontSize: '1.5rem'
        }}>
          🏆 Achievements 🏆
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '15px',
          padding: '20px',
          backgroundColor: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '15px',
          border: '2px solid rgba(255,255,255,0.3)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
        }}>
          {imageData.map((item, index) => (
            <div 
              key={index}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '10px',
                borderRadius: '10px',
                backgroundColor: score >= item.threshold 
                  ? 'rgba(0,255,0,0.2)' 
                  : 'rgba(128,128,128,0.2)',
                border: score >= item.threshold 
                  ? '2px solid rgba(0,255,0,0.5)' 
                  : '2px solid rgba(128,128,128,0.3)',
                transition: 'all 0.3s ease-in-out',
                transform: score >= item.threshold ? 'scale(1.05)' : 'scale(1)',
                gridColumn: item.threshold === 100 ? '1 / -1' : 'auto'
              }}
            >
              <div style={{
                width: item.threshold === 100 ? '250px' : '100px',
                height: item.threshold === 100 ? '' :  '100px',
                borderRadius: '8px',
                overflow: 'hidden',
                marginBottom: '8px',
                border: '2px solid rgba(255,255,255,0.4)',
                opacity: score >= item.threshold ? 1 : 0.3,
                filter: score >= item.threshold ? 'none' : 'grayscale(100%)',
                transition: 'all 0.5s ease-in-out'
              }}>
                <img 
                  src={item.src}
                  alt={item.alt}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>
              <span style={{
                fontSize: '0.8rem',
                fontWeight: 'bold',
                color: '#000000',
                textShadow: '1px 1px 2px rgba(255,255,255,0.7)',
                textAlign: 'center'
              }}>
                {item.label}
              </span>
              {score >= item.threshold && (
                <span style={{
                  fontSize: '1.2rem',
                  marginTop: '4px'
                }}>
                  ✅
                </span>
              )}
            </div>
          ))}
          

        </div>
      </div>

      <style jsx>{`
        @keyframes rainbow {
          0% { filter: hue-rotate(0deg); }
          50% { filter: hue-rotate(180deg); }
          100% { filter: hue-rotate(360deg); }
        }
        
        @media (max-width: 768px) {
          .main-container {
            flex-direction: column !important;
          }
          .left-side, .right-side {
            max-width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
}

export default App;